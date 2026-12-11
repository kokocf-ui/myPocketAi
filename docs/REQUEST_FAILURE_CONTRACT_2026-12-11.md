# Contractul de eroare al cererilor — 11 decembrie 2026

## Ce a raportat utilizatorul (capturi 08:54–08:56, 11.12.2026)

| Ecran | Ce s-a afișat |
| --- | --- |
| Farmacii (Hărți/Travel → quick search) | „Căutarea nu s-a putut finaliza.” |
| Fast-food și mâncare la pachet | „Căutarea nu s-a putut finaliza.” |
| Conversație: „Case de închiriat în zona West Thurrock” | „Nu am putut obține un răspuns. Serverul a trimis un răspuns care nu poate fi citit.” + „Cererea nu a reușit.” |
| Conversație: „BMW seria 5 de vânzare în UK” | la fel |
| Locuri găsite (muzee, 3 rezultate) | funcționa |
| Prognoză meteo / vremea pe ore | funcționa |

Utilizatorul a estimat „răspuns negativ la interogare în raport de 90%” și a cerut verificarea backendului, amintind că ieri (10 decembrie) s-a lucrat la Asistent.

## Ce înseamnă exact mesajele (cod client, `index.js`)

Ambele texte apar **numai** când răspunsul HTTP primit de aplicație nu este JSON:

- conversație: `data = await response.json()` eșuează → „Serverul a trimis un răspuns care nu poate fi citit.”;
- căutare rapidă în modul: `fetchQuickPlaceResponse` aruncă aceeași eroare, iar `runModuleSearch` o afișează ca „Căutarea nu s-a putut finaliza.”.

Deci **nu** era „0 rezultate”, „lipsă surse” sau o limită de provider: aplicația primea HTML/text simplu (pagina de eroare a platformei sau un crash), nu contractul JSON.

## Cauza structurală găsită în backend

1. `backend.js` nu avea **niciun boundary de eroare**: `export default {fetch:handleBackendRequest}`. Orice excepție neașteptată, sau o terminare la nivel de platformă (limită de resurse / crash), ieșea din Worker ca pagină de eroare, fără CORS JSON, fără cod, fără diagnostic.
2. Proxy-ul de primă parte din `index.js` (`/api/chat`) returna răspunsul upstream **așa cum era**. Un 5xx HTML ajungea neschimbat în WebView.
3. Clientul trata „răspuns necitibil” ca un dead-end: fără buton de reîncercare (butonul exista doar pentru erori de rețea), fără cod de diagnostic.
4. Costul pe cerere al căutărilor grele a crescut pe 10 decembrie: `structured_offer_data.mjs` a început să ruleze `parse5` pe **fiecare** pagină citită (maximum 12 pagini × 350 KB), deși JSON-LD se poate citi direct.

Măsurători locale (Node 22, aceeași sursă):

| Cale | Cost CPU măsurat |
| --- | --- |
| page fără date structurate, parsare DOM completă | ~40 ms/pagină (parse5) |
| aceeași pagină, doar JSON-LD (calea nouă) | ~0,9 ms |
| căutare „muzeu” (3 rezultate) | ~6–13 ms |
| căutare „farmacie” (40 / 120 / 250 rezultate Geoapify) | ~162 / 355 / 845 ms |
| căutare imobiliare (12 pagini + lead-uri) | > 500 ms doar pentru extragere |

Cererile care depășesc bugetul de resurse al Workerului sunt terminate de platformă exact înainte de a putea răspunde JSON — de aceea muzee și meteo (ieftine) funcționau, iar farmacii, fast-food, imobiliare și auto (grele) nu. Aceasta este o **corelație argumentată cu măsurători**, nu o dovadă din jurnalele Cloudflare: probele live nu au putut fi rulate din sandbox (accesul la domeniul Workerului este blocat).

## Ce s-a schimbat

- `backend.js`: `safeHandleBackendRequest` — orice excepție devine JSON `{status:'error', error_code:'internal_error', retryable:true, diagnostic_id}` cu mesaj în limba cererii, CORS păstrat și log `request_unhandled_error`.
- `index.js` (Worker de frontend): `normalizeUpstreamJson` — un corp non-JSON de la backend (binding sau fetch public, inclusiv `/api/place-media` & co.) devine JSON `{error_code:'backend_non_json_response', backend_http_status, diagnostic_id, retryable:true}`; statusul real e păstrat, conținutul HTML nu ajunge la client.
- `index.js` (client): erorile de server primesc cod (`SERVER_RESPONSE_UNREADABLE`, `internal_error`, `backend_non_json_response`, `AI_CALL_FAILED`) și afișează butonul „Reîncearcă întrebarea”; căutările din module afișează codul de diagnostic lângă mesaj.
- `structured_offer_data.mjs`: parserul DOM complet rulează **numai** când pagina conține microdata/RDFa/OpenGraph de produs; JSON-LD se citește direct (regex mărginit). Arborii patologic de adânci nu mai aruncă `Maximum call stack size exceeded`.
- `tests_assistant_answer_depth.mjs`: verificările de versiune nu mai fixează un număr exact (v222 / 1.0.196), care pica la fiecare livrare ulterioară.
- Test nou: `tests_request_failure_contract_20261211.mjs` (în `npm test`).

## Ce NU s-a făcut / limite

- Nu s-a făcut deploy (backend sau frontend) și nu s-a construit APK: publicarea cere acordul explicit al utilizatorului.
- Nu s-a putut verifica live din sandbox; nu se pretinde că acoperirea pieței imobiliare sau a surselor de locuri este rezolvată. Contractul de eroare face următoarea încercare **diagnosticabilă**: dacă eroarea reapare, `diagnostic_id` din mesaj identifică intrarea din logul Workerului.
- Dacă după deploy eroarea persistă cu `error_code:'internal_error'`, cauza exactă este în logul Workerului la acel `diagnostic_id`; dacă apare `backend_non_json_response`, Workerul a fost terminat de platformă înainte de a răspunde (limită de resurse) și următorul pas este reducerea suplimentară a bugetului pe cerere (număr de pagini citite / candidați procesați).
