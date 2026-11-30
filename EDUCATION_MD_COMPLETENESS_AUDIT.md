# Audit completitudine educație — Republica Moldova (MD)

Dată: 29.11.2026. Obiectiv: materia pentru Republica Moldova, completă la același standard
cu România și Anglia — „după programă, manuale, clase specifice țării”.

## Inventar înainte de intervenție

| Materie | Stare înainte | Verdict |
|---|---|---|
| Matematică | 603 lecții (cel mai adânc set din app; Batch 2), 16 pachete cu textbooks+manualExample | completă |
| Științe (F/C/B/A) | pachete 1–12 + univ, toate cu T+M | completă |
| Istorie/Geografie | doar capitolul general (13 unități generice), zero clase specifice, fără sursă | gol → construit |
| Literatură | programe pe clase 1–12 cu conținut propriu (Vieru, Druță, Vangheli), dar fără marcaje „verificat" | marcaje lipsă |
| Examene | niciun examen MD | gol → construit |

## Surse oficiale verificate (extrase din documente, nu presupuse)

- **Istoria românilor și universală, gimnaziu** (Chișinău, 2019, ordin MECC 906/2019):
  mecc.gov.md/sites/default/files/istoria_rom_si_univ_gimnaziu_ro.pdf — conținut per clasă extras:
  V Preistorie și Antichitate (geto-dacii, Decebal, romanizarea), VI Epoca medievală
  (Ștefan cel Mare, Mihai Viteazul), VII Epoca modernă (1812, Basarabia, Tudor Vladimirescu),
  VIII (1848, Unirea Principatelor, independența), IX (Primul Război Mondial, Marea Unire,
  Basarabia în România Mare, RASSM).
- **Istoria românilor și universală, liceu X–XII** (Chișinău, 2020):
  mecc.gov.md/sites/default/files/istoria_roman_si_univ_liceu_ro.pdf — X Antichitate și Ev Mediu,
  XI Epoca Modernă, XII Epoca Contemporană (inclusiv independența RM din 1991).
- **Geografie gimnaziu V–IX** (Chișinău, 2019): geografie_curriculum_gimnaziu_rom.pdf —
  V geografie generală, VI–VII continente, VIII geografia fizică a RM, IX geografia umană a RM.
- **Geografie liceu X–XII** (Chișinău, 2020): geografie_liceu_ro.pdf — X fizică generală,
  XI geografia umană a lumii, XII RM și lumea contemporană.
- **Limba și literatura română** gimnaziu (2020) și liceu X–XII (2020): limba_si_lit_romana_sc_nat_gimnaziu.pdf,
  limba_si_lit._rom_nat_liceu.pdf.
- **Examene**: ANEE (ance.gov.md) — programa de examen la istorie pentru Examenul național de
  absolvire a gimnaziului (clasa IX) și programa de Bacalaureat (istoria românilor și universală).
- **Notă onestă**: curriculumul 2026 (componenta invariabilă, clasele IV–XII) găsit pe mec.gov.md
  este PROIECT (ordinul ministrului necompletat) — NU este marcat ca aprobat.

## Construit

1. `education_grade_lessons_md.mjs` — 144 de capitole bilingve RO/EN pe 8 clase × 2 materii
   (9 capitole/clasă), fiecare cu focus didactic; urmează structura modulelor din programele
   oficiale citate mai sus. Înregistrate în HG_SCHOOL_PLANS['MD'] + surse per clasă în
   HG_SCHOOL_SOURCES (gimnaziu vs liceu vs programa de examen).
2. Istorie/geografie MD clasa V–XII: `official-framework` cu sursa reală per clasă
   (gimnaziu 2019 / liceu 2020); clasa 1–4 rămâne onest `general-learning` (primarul MD nu are
   discipline separate de istorie/geografie).
3. Examene MD: Evaluarea Națională (clasa IX) + Bacalaureat (clasa XII) cu programe ANEE citate,
   + intrarea de admitere la universitate (advisory, fără examen unic național).
4. Literatură MD: marcaj „verificat" pentru clasele V–XII (programele adoptate 2020);
   clasele 1–4 rămân onest „partial" până când programul primar LLR este verificat aici.
   Notele precizează explicit diferența MD–RO și că programa 2026 e doar spre consultare.
5. Ghiduri de studiu offline: generate automat pentru toate capitolele MD (expandHgLessonGuides,
   641 total, 0 nepotrivite) — la fel ca RO/GB-ENG.

## Ce NU s-a atins (paritate cu RO, la fel ca la UK)

- Informatică/limbi străine MD rămân „general-learning" — în RO sunt la fel; nu am verificat
  încă programele TIC/informatică/limbi moderne cu URL oficial, deci nu se pretinde altceva.
- Fără APK: se construiește doar la finalizarea țării, la cererea utilizatorului.

## Teste și rezultat

- Suita educație (22 teste) + suita literatură (24 teste) + examene: toate PASS.
- Gate-urile transport/avatar/print: neatinse, PASS.
- Raportul de acoperire regenerat: 130 combinații „cadru verificat" (de la 106), gate global
  rămâne onest `ready:false` (materia pe 50 de sisteme nu este completă ca ansamblu).
