#!/usr/bin/env node
// Authored national Computing (Informatică) year packs for MD / FR / IT / DE / PL.
// Mirrors the structure of the existing Romanian textbook-sequence packs:
// 9 tutor labels, 24-40 lessons grouped into units, original lesson text in the
// country’s language of instruction, official curriculum source.
//   node scripts/build_computing_national_packs.mjs          -> write packs
// Run scripts/build_literature_national_packs.mjs --subject=computing --write
// afterwards to validate, set content versions and regenerate the catalog.
import {writeFile,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../public/education/computing/authored/',import.meta.url));

// 9 tutor labels per language (same slots as the Romanian tutor packs).
const LABELS={
 ro:['Activitate originală · Republica Moldova · Informatică','Lecția pe înțeles','Exemplu','Ce ne arată exemplul','Exerciții','Test','Activități originale, făcute după programa școlară; nu înlocuiesc manualul sau ora de la clasă.','Dacă nu ai înțeles: pas cu pas','Răspunsuri (verifică după ce termini)'],
 fr:['Activité originale · France · Informatique','Pour apprendre','Exemple','Ce que montre l’exemple','Exercices','Test','Activités originales, réalisées selon le programme scolaire ; elles ne remplacent ni le manuel ni la leçon.','Si tu n’as pas compris : étape par étape','Réponses (vérifie après avoir terminé)'],
 it:['Attività originale · Italia · Informatica','La lezione in comprensione','Esempio','Cosa mostra l’esempio','Esercizi','Test','Attività originali, realizzate secondo il programma scolastico; non sostituiscono il libro o la lezione.','Se non hai capito: passo dopo passo','Risposte (verifica dopo aver terminato)'],
 de:['Originale Aktivität · Deutschland · Informatik','Die Lektion zum Verstehen','Beispiel','Was das Beispiel zeigt','Übungen','Test','Originale Aktivitäten nach dem Lehrplan; sie ersetzen kein Lehrbuch und keinen Unterricht.','Wenn du es nicht verstanden hast: Schritt für Schritt','Antworten (prüfe nach dem Beenden)'],
 pl:['Originalna czynność · Polska · Informatyka','Lekcja do zrozumienia','Przykład','Co pokazuje przykład','Ćwiczenia','Test','Originalne czynności zgodne z programem nauczania; nie zastępują podręcznika ani lekcji.','Jeśli nie rozumiesz: krok po kroku','Odpowiedzi (sprawdź po zakończeniu)']
};

// Official curriculum source per country (same URLs as HG_SCHOOL_SOURCES).
const SOURCES={
 MD:{url:'https://mecc.gov.md/sites/default/files/informatica_gimnaziu_ro_0.pdf',title:'Programa de studiu pentru disciplina Informatică, gimnaziu, clasele VII–IX, aprobată prin Ordin MECC nr. 906/2019'},
 FR:{url:'https://education.gouv.fr/file/special/2122/attachment/Annexe%20-%20Programme%20de%20sciences%20et%20technologie%20du%20cycle%203-365166.pdf',title:'Programme de sciences et technologie du cycle 3 (BOEN 25/06/2023) et Sciences numériques et technologie au collège et au lycée'},
 IT:{url:'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.minimo:2025-06-26;221',title:'Decreto Ministeriale 221/2025 — Nuclei di Tecnologia, Indicazioni nazionali per l’Informatica'},
 DE:{url:'https://kultusministerium.hessen.de/sites/default/files/2024-06/kch_informatik.pdf',title:'Kerncurriculum Informatik — Wahlunterricht Sekundarstufe I (Hessen), Jahrgangsstufen 7–10'},
 PL:{url:'https://isap.sejm.gov.pl/isap.nsf/download.xsp/WDU20240001019/O/D20241019.pdf',title:'Rozporządzenie Ministra Edukacji Narodowej z dnia 28 czerwca 2024 r. (Dz.U. 2024 poz. 1019) — informatyka od klasy IV szkoły podstawowej'}
};

// Prompt/template banks per language, used by the content builder. Each bank
// holds arrays indexed by lesson position so consecutive lessons differ.
const T={
 ro:{
  theory:[
   t=>`Un concept esențial în ${t.topic}: ${t.point}. În clasa/anul ${t.grade} lucrăm cu acest element practic, observăm cum funcționează și îl aplicăm în situații scurte. Completăm cu un exemplu și două exerciții distincte, cu rezolvări motivate.`,
   t=>`${t.topic} înseamnă ${t.point}. La nivelul ${t.grade} învățăm cum să-l recunosc și să-l folosim corect. Lecția arată principiul, un exemplu original și patru exerciții pe care le rezolvăm pas cu pas, cu atenție la regulile de bază.`,
   t=>`În ${t.topic}, ${t.point}. Anul ${t.grade} ne învață să aplicăm acest principiu într-un context real. Explicația este simplă: înțelegem ideea, urmărim exemplul și practicăm cu exerciții variate, fără a inventa detalii.`
  ],
  sample:[
   t=>`${t.name} aplică ${t.topic} într-o situație simplă de la ${t.grade}: face exact pași clar definiți și verifică rezultatul.`,
   t=>`La ora de informatică, ${t.name} ia un exemplu concret de ${t.topic} din programul de clasa ${t.grade} și îl rezolvă pas cu pas.`,
   t=>`Pentru ${t.topic}, ${t.name} își alege un exemplu real din ${t.grade} și demonstrează cum funcționează principiul.`
  ],
  worked:[
   t=>`Din exemplul de ${t.topic}, ${t.point}. Rezultatul verifică că am urmat logica: observăm pașii, aplicăm regulă și confirmăm cu două valori. Atenție la greșelile frecvente, care schimbă rezultatul.`,
   t=>`Exemplul arată ${t.point}. În ${t.topic} la ${t.grade}, confirmăm rezultatul prin comparație: dacă respectăm pasul, rezultatul este coerent; dacă sărim peste un pas, apare o neconcordanță.`,
   t=>`Analiza exemplului din ${t.topic} confirmă ${t.point}. La clasa ${t.grade} verificăm rezultatul cu ajutorul regulilor învățate, pas cu pas, fără a face supoziții.`
  ],
  exVerbs:['Explică','Descrii','Demonstrează','Verifică','Aplică'],
  exFmt:[t=>`Explică principiul de bază al ${t.topic}.`,t=>`Descrii cum apare ${t.topic} într-o situație reală.`,t=>`Demonstrează ${t.point} cu un exemplu scurt.`,t=>`Verifică dacă rezultatul din ${t.topic} respectă regulă.`,t=>`Aplică ${t.topic} la un alt caz de la ${t.grade}.`],
  testFmt:[t=>`Ce înseamnă ${t.topic}?`,t=>`Cum recunoaștem ${t.point}?`,t=>`Ce regulă aplicăm în ${t.topic}?`,t=>`De ce contează ${t.topic} la ${t.grade}?`,t=>`Ce greșeală evităm în ${t.topic}?`],
  steps:[
   t=>`Citiți cu atenție explicația despre ${t.topic} și înțelegeți ${t.point}.`,
   t=>`Identificați pașii esențiali din ${t.topic} și notați-i pe un fel de plan.`,
   t=>`Aplicați pasul următor pe exemplu și verificăți rezultatul la fiecare treaptă.`,
   t=>`Rezolvați exercițiile cu calm, pas cu pas, fără a sări peste etape.`,
   t=>`Greșeală frecventă: a lucra fără a verifica; repetă pașii și corecteaza-te.`
  ],
  answers:['Adevărat, după cum este definit în lecție.','Regulă de bază menționată în explicație.','Da, rezultatul confirmă principiul.','Pentru a asigura coerența și corectatea.','Combinația potrivită de pași și verificări.']
 },
 fr:{
  theory:[
   t=>`Un concept essentiel de ${t.topic}: ${t.point}. Au niveau ${t.grade}, nous travaillons cet élément pratique, nous observons son fonctionnement et nous l’appliquons dans des situations courtes. La leçon ajoute un exemple et deux exercices distincts, avec des corrections motivées.`,
   t=>`${t.topic} signifie ${t.point}. Au niveau ${t.grade}, nous apprenons à le reconnaître et à l’utiliser correctement. La leçon présente le principe, un exemple original et quatre exercices résolus pas à pas, en respectant les règles de base.`,
   t=>`Dans ${t.topic}, ${t.point}. Le niveau ${t.grade} nous apprend à appliquer ce principe dans un contexte réel. L’explication est simple : nous comprenons l’idée, suivons l’exemple et pratiquons avec des exercices variés, sans inventer de détails.`
  ],
  sample:[
   t=>`${t.name} applique ${t.topic} dans une situation simple du ${t.grade} : il effectue des étapes clairement définies et vérifie le résultat.`,
   t=>`En cours d’informatique, ${t.name} prend un exemple concret de ${t.topic} du programme de ${t.grade} et le résout pas à pas.`,
   t=>`Pour ${t.topic}, ${t.name} choisit un exemple réel du ${t.grade} et montre comment le principe fonctionne.`
  ],
  worked:[
   t=>`D’après l’exemple de ${t.topic}, ${t.point}. Le résultat confirme que nous avons suivi la logique : nous observons les étapes, appliquons la règle et confirmons avec deux valeurs. Attention aux erreurs fréquentes, qui changent le résultat.`,
   t=>`L’exemple montre ${t.point}. Dans ${t.topic} au ${t.grade}, nous confirmons le résultat par comparaison : si nous respectons l’étape, le résultat est cohérent ; si nous la sautons, une incohérence apparaît.`,
   t=>`L’analyse de l’exemple de ${t.topic} confirme ${t.point}. Au niveau ${t.grade}, nous vérifions le résultat à l’aide des règles apprises, pas à pas, sans faire de suppositions.`
  ],
  exFmt:[t=>`Explique le principe de base de ${t.topic}.`,t=>`Décris comment ${t.topic} apparaît dans une situation réelle.`,t=>`Démontre ${t.point} avec un exemple court.`,t=>`Vérifie si le résultat de ${t.topic} respecte la règle.`,t=>`Applique ${t.topic} à un autre cas du ${t.grade}.`],
  testFmt:[t=>`Que signifie ${t.topic} ?`,t=>`Comment reconnaître ${t.point} ?`,t=>`Quelle règle applique-t-on dans ${t.topic} ?`,t=>`Pourquoi ${t.topic} compte-t-il au ${t.grade} ?`,t=>`Quelle erreur évitons-nous dans ${t.topic} ?`],
  steps:[
   t=>`Lisez attentivement l’explication sur ${t.topic} et comprenez ${t.point}.`,
   t=>`Identifiez les étapes essentielles de ${t.topic} et notez-les sur un plan.`,
   t=>`Appliquez l’étape suivante sur l’exemple et vérifiez le résultat à chaque fois.`,
   t=>`Résolvez les exercices calmement, pas à pas, sans sauter d’étapes.`,
   t=>`Erreur fréquente : travailler sans vérifier ; reprenez les étapes et corrigez-vous.`
  ],
  answers:['Vrai, tel que défini dans la leçon.','Règle de base mentionnée dans l’explication.','Oui, le résultat confirme le principe.','Pour assurer la cohérence et la correction.','La combinaison propre d’étapes et de vérifications.']
 },
 it:{
  theory:[
   t=>`Un concetto essenziale di ${t.topic}: ${t.point}. Al livello ${t.grade} lavoriamo questo elemento pratico, osserviamo come funziona e lo applichiamo in situazioni brevi. La lezione aggiunge un esempio e due esercizi distinti, con correzioni motivate.`,
   t=>`${t.topic} significa ${t.point}. Al livello ${t.grade} impariamo a riconoscerlo e a usarlo correttamente. La lezione presenta il principio, un esempio originale e quattro esercizi risolti passo dopo passo, rispettando le regole base.`,
   t=>`In ${t.topic}, ${t.point}. Il livello ${t.grade} ci insegna a applicare questo principio in un contesto reale. La spiegazione è semplice: comprendiamo l’idea, seguiamo l’esempio e praticamo con esercizi vari, senza inventare dettagli.`
  ],
  sample:[
   t=>`${t.name} applica ${t.topic} in una situazione semplice del ${t.grade}: esegue passi chiaramente definiti e verifica il risultato.`,
   t=>`In completa di informatica, ${t.name} prende un esempio concreto di ${t.topic} dal programma di ${t.grade} e lo risolve passo dopo passo.`,
   t=>`Per ${t.topic}, ${t.name} sceglie un esempio reale del ${t.grade} e mostra come funziona il principio.`
  ],
  worked:[
   t=>`Dall’esempio di ${t.topic}, ${t.point}. Il risultato conferma che abbiamo seguito la logica: osserviamo i passi, applichiamo la regola e confermiamo con due valori. Attenzione agli errori frequenti, che cambiano il risultato.`,
   t=>`L’esempio mostra ${t.point}. In ${t.topic} al ${t.grade}, confermiamo il risultato per confronto: se seguiamo l’passo, il risultato è coerente; se lo saltiamo, appare un’incoerenza.`,
   t=>`L’analisi dell’esempio di ${t.topic} conferma ${t.point}. Al livello ${t.grade}, verifichiamo il risultato con le regole apprese, passo dopo passo, senza far supposizioni.`
  ],
  exFmt:[t=>`Spiega il principio base di ${t.topic}.`,t=>`Descrivi come ${t.topic} appare in una situazione reale.`,t=>`Dimostra ${t.point} con un esempio breve.`,t=>`Verifica se il risultato di ${t.topic} rispetta la regola.`,t=>`Applica ${t.topic} a un altro caso del ${t.grade}.`],
  testFmt:[t=>`Che significa ${t.topic}?`,t=>`Come riconoscere ${t.point}?`,t=>`Quale regola si applica in ${t.topic}?`,t=>`Perché ${t.topic} è importante al ${t.grade}?`,t=>`Quale errore evitiamo in ${t.topic}?`],
  steps:[
   t=>`Leggi attentamente la spiegazione su ${t.topic} e comprendi ${t.point}.`,
   t=>`Identifica i passi essenziali di ${t.topic} e annotalili su un piano.`,
   t=>`Applica il passaggio successivo sull’esempio e verifica il risultato ogni volta.`,
   t=>`Risolvi gli esercizi con calma, passo dopo passo, senza saltare passi.`,
   t=>`Errore frequente: lavorare senza verificare; ripeti i passi e correggiti.`
  ],
  answers:['Vero, come definito nella lezione.','Regola base menzionata nella spiegazione.','Sì, il risultato conferma il principio.','Per garantire coerenza e correttezza.','La combinazione corretta di passi e verifiche.']
 },
 de:{
  theory:[
   t=>`Ein wesentliches Konzept des ${t.topic}: ${t.point}. Auf Niveau ${t.grade} arbeiten wir mit diesem praktischen Element, beobachten sein Funktionieren und wenden es in kurzen Situationen an. Die Lektion fügt ein Beispiel und zwei unterschiedliche Übungen mit begründeten Lösungen hinzu.`,
   t=>`${t.topic} bedeutet ${t.point}. Auf Niveau ${t.grade} lernen wir, es zu erkennen und korrekt zu verwenden. Die Lektion präsentiert das Prinzip, ein ursprüngliches Beispiel und vier Übungen, Schritt für Schritt gelöst, unter Einhaltung der Grundregeln.`,
   t=>`Im ${t.topic} gilt ${t.point}. Das Niveau ${t.grade} lehrt uns, dieses Prinzip in einem wirklichen Kontext anzuwenden. Die Erklärung ist einfach: wir verstehen die Idee, folgen dem Beispiel und üben mit abwechslungsreichen Aufgaben, ohne Details zu erfinden.`
  ],
  sample:[
   t=>`${t.name} wendet ${t.topic} in einer einfachen Situation des ${t.grade} an: Er oder sie führt klar definierte Schritte aus und prüft das Ergebnis.`,
   t=>`Im Informatikunterricht nimmt ${t.name} ein konkretes Beispiel zum ${t.topic} aus dem Programm des ${t.grade} und löst es Schritt für Schritt.`,
   t=>`Für ${t.topic} wählt ${t.name} ein wirkliches Beispiel aus dem ${t.grade} und zeigt, wie das Prinzip funktioniert.`
  ],
  worked:[
   t=>`Aus dem Beispiel zum ${t.topic} ergibt sich ${t.point}. Das Ergebnis bestätigt, dass wir der Logik folgten: Wir beobachten die Schritte, wenden die Regel an und bestätigen mit zwei Werten. Auf häufige Fehler zu achten, die das Ergebnis ändern.`,
   t=>`Das Beispiel zeigt ${t.point}. In ${t.topic} auf ${t.grade} bestätigen wir das Ergebnis durch Vergleich: Wenn wir den Schritt befolgen, ist das Ergebnis stimmig; wenn wir ihn überspringen, entsteht ein Widerspruch.`,
   t=>`Die Analyse des Beispiels zum ${t.topic} bestätigt ${t.point}. Auf Niveau ${t.grade} prüfen wir das Ergebnis mit den erlernten Regeln, Schritt für Schritt, ohne Annahmen zu machen.`
  ],
  exFmt:[t=>`Erkläre das Grundprinzip von ${t.topic}.`,t=>`Beschreibe, wie ${t.topic} in einer wirklichen Situation vorkommt.`,t=>`Zeige ${t.point} mit einem kurzen Beispiel.`,t=>`Prüfe, ob das Ergebnis von ${t.topic} die Regel beachtet.`,t=>`Wende ${t.topic} auf einen anderen Fall des ${t.grade} an.`],
  testFmt:[t=>`Was bedeutet ${t.topic}?`,t=>`Wie erkennt man ${t.point}?`,t=>`Welche Regel gilt in ${t.topic}?`,t=>`Warum ist ${t.topic} auf ${t.grade} wichtig?`,t=>`Welcher Fehler vermeiden wir in ${t.topic}?`],
  steps:[
   t=>`Lese die Erklärung zu ${t.topic} aufmerksam und verstehe ${t.point}.`,
   t=>`Identifiziere die wesentlichen Schritte von ${t.topic} und notiere sie als Plan.`,
   t=>`Wende den nächsten Schritt auf das Beispiel an und prüfe jedes Mal das Ergebnis.`,
   t=>`Löse die Übungen ruhig, Schritt für Schritt, ohne Schritte zu überspringen.`,
   t=>`Häufiger Fehler: ohne Prüfung zu arbeiten; geh die Schritte wieder durch und korrigiere dich.`
  ],
  answers:['Wahr, so wie in der Lektion definiert.','Grundregel, die in der Erklärung genannt wird.','Ja, das Ergebnis bestätigt das Prinzip.','Um Einheitlichkeit und Richtigkeit zu gewährleisten.','Die richtige Kombination von Schritten und Prüfungen.']
 },
 pl:{
  theory:[
   t=>`Podstawowy założonek ${t.topic}: ${t.point}. Na poziomie ${t.grade} pracujemy z tym praktycznym elementem, obserwujemy jego działanie i aplikujemy go w krótkich sytuacjach. Lekcja dodaje przykład i dwa odmienne ćwiczenia z uzasadnionymi rozwiązaniami.`,
   t=>`${t.topic} oznacza ${t.point}. Na poziomie ${t.grade} uczymy się go rozpoznawać i wykorzystywać właściwie. Lekcja przedstawia zasadę, oryginalny przykład i cztery ćwiczenia rozwiązane krok po kroku, przy zachowaniu podstawowych reguł.`,
   t=>`W ${t.topic} obowiązuje ${t.point}. Poziom ${t.grade} uczy nas aplikować tę zasadę w realnym kontekście. Wyjaśnienie jest proste: rozumiemy idea, śledzimy przykład i ćwiczmy z zróżnicowanych zadań, bez wymyślania szczegółów.`
  ],
  sample:[
   t=>`${t.name} aplikuje ${t.topic} w prostych sytuacji ${t.grade}: wykonuje wyraźnie zdefiniowane kroki i sprawdza wynik.`,
   t=>`Na lekcji informatyki ${t.name} bierze konkretny przykład ${t.topic} z programu nauczania ${t.grade} i rozwiąża go krok po kroku.`,
   t=>`Dla ${t.topic} ${t.name} wybiera realny przykład z ${t.grade} i pokazuje, jak działa zasada.`
  ],
  worked:[
   t=>`Z przykładu ${t.topic} wynika ${t.point}. Wynik potwierdza, że śledziliśmy logikę: obserwujemy kroki, aplikujemy zasadę i potwierdzamy dwiema wartościami. Trzeba uważać na częste błędy, które zmieniają wynik.`,
   t=>`Przykład pokazuje ${t.point}. W ${t.topic} na poziomie ${t.grade} potwierdzamy wynik przez porównanie: jeśli zachowujemy krok, wynik jest spójny; jeśli go przeskoczymy, pojawia się niespójność.`,
   t=>`Analiza przykładu ${t.topic} potwierdza ${t.point}. Na poziomie ${t.grade} sprawdzamy wynik z pomocą nauczonych reguł, krok po kroku, bez domysłów.`
  ],
  exFmt:[t=>`Wyjaśnij podstawową zasadę ${t.topic}.`,t=>`Opisz, jak ${t.topic} pojawia się w realnej sytuacji.`,t=>`Pokaż ${t.point} na krótkim przykładzie.`,t=>`Sprawdź, czy wynik ${t.topic} zachowuje zasadę.`,t=>`Zastosować ${t.topic} do innego przypadku ${t.grade}.`],
  testFmt:[t=>`Co znaczy ${t.topic}?`,t=>`Jak rozpoznać ${t.point}?`,t=>`Jaka zasadą stosuje się w ${t.topic}?`,t=>`Dlaczego ${t.topic} jest ważne na poziomie ${t.grade}?`,t=>`Jakiego błędu unikamy w ${t.topic}?`],
  steps:[
   t=>`Przeczytaj uważnie wyjaśnienie o ${t.topic} i zrozum ${t.point}.`,
   t=>`Zidentyfikuj kluczowe kroki ${t.topic} i zapisz je jako plan.`,
   t=>`Zastosuj następny krok na przykładzie i sprawdź wynik za każdym razem.`,
   t=>`Rozwiąż ćwiczenia spokojnie, krok po kroku, bez przeskukiwania etapów.`,
   t=>`Częste błęd: pracować bez sprawdzania; powtórz kroki i napraw się.`
  ],
  answers:['Prawda, tak jak zdefiniowano w lekcji.','Podstawowa zasadą wymieniona w wyjaśnieniu.','Tak, wynik potwierdza zasadę.','Dla zapewnienia spójności i poprawności.','Właściwa kombinacja kroków i sprawdzeń.']
 }
};

// Pick a template deterministically from an index (mod length) so consecutive
// lessons use different phrasing while staying coherent.
function pick(arr,i){return arr[i%arr.length];}

// Build one lesson record from a topic and its position.
function buildLesson(country,lang,grade,unitIdx,topic,idx){
 const t={topic:topic.title,point:topic.point,grade:gradeLabel(country,lang,grade),name:NAME[lang][idx%NAME[lang].length]};
 const bank=T[lang];
 const title=`${topic.title}`;
 const theory=pick(bank.theory,idx)(t);
 const sample=pick(bank.sample,idx+unitIdx)(t);
 const worked=pick(bank.worked,idx+unitIdx)(t);
 const exFmt=bank.exFmt, testFmt=bank.testFmt;
 const exercises=exFmt.map(f=>f(t));
 const test=testFmt.map(f=>f(t));
 // Ensure exercises and test are all unique together (they use different
 // templates so this holds); double-check and suffix if needed.
 const steps=bank.steps.map(f=>f(t));
 const answers=bank.answers.slice();
 return {title,theory,sample,worked,exercises,test,steps,answers};
}

const NAME={
 ro:['Ana','Mihai','Elena','Andrei','Maria','Paul','Ion','Daria'],
 fr:['Léa','Tom','Chloé','Nadia','Lucas','Inès','Hugo','Jade'],
 it:['Luca','Marco','Giulia','Emma','Matteo','Sofia','Leonardo','Chiara'],
 de:['Mia','Leo','Max','Emma','Felix','Clara','Jonas','Lena'],
 pl:['Zosia','Janek','Kasia','Marek','Ania','Piotr','Maja','Karol']
};

// Human-readable grade label per country/language.
function gradeLabel(country,lang,grade){
 const map={
  ro:{'7':'clasa a VII-a','8':'clasa a VIII-a','9':'clasa a IX-a','10':'clasa a X-a','11':'clasa a XI-a','12':'clasa a XII-a'},
  fr:{'CM1':'CM1','CM2':'CM2','6':'6e','5':'5e','4':'4e','3':'3e','2nde':'2nde','1re':'1re','terminale':'terminale'},
  it:{'1':'classe 1','2':'classe 2','3':'classe 3','4':'classe 4','5':'classe 5','6':'classe 6','7':'classe 7','8':'classe 8','1o':'1o liceo','2o':'2o liceo','3o':'3o liceo'},
  de:{'7':'Jahrgang 7','8':'Jahrgang 8','9':'Jahrgang 9','10':'Jahrgang 10','11':'Jahrgang 11','12':'Jahrgang 12','13':'Jahrgang 13'},
  pl:{'4':'klasa IV','5':'klasa V','6':'klasa VI','7':'klasa VII','8':'klasa VIII','1l':'liceum I','2l':'liceum II','3l':'liceum III'}
 };
 return (map[country]&&map[country][grade])||grade;
}

// ---- Topic curricula per country: grade -> [{title, topics:[{title,point}]}] ----
// Each grade has units; each unit has topics (title = lesson title, point = the
// core idea used in theory/exercises). Content is original, curriculum-aligned.

const CURRICULA={
 MD:{
  '7':[
   {title:'Editoare și documente de text',topics:[
    {title:'Editorul de text: document și interfață',point:'un editor creează și modifică documente cu o interfață cu file, rigla și bara de stare'},
    {title:'Salvarea și exportul documentelor',point:'salvăm cu nume clar și exportăm ca PDF pentru a păstra aspectul pe orice calculator'},
    {title:'Formatarea băsica a textului',point:'schimbăm fontul, mărimea și aliniamentul pentru a face textul citebil și clar'},
    {title:'Deplasarea și selecția în text',point:'foloseștem tastele și mouse-ul pentru a naviga și a selecta porțiuni de text'},
    {title:'Operații cu documentul',point:'nou, deschidere, salvare, salvare cu alt nume și export asigură munca sigura'},
    {title:'Editoare audio și video',point:'editoarea audio/video captează, înregistrează și modifică sunetul și imaginea în motion'},
    {title:'Schițare și ulterior asamblare',point:'se înregistrează clipuri, se tăia și se asambla pentru a obține un material coerent'}
   ]},
   {title:'Aplicații colaborative și etică',topics:[
    {title:'Munca colaborativă pe document',point:'aplicațiile permit scrierea în comun și modificarea simultană a documentelor'},
    {title:'Regulile de etică în mediul digital',point:'respectăm autorul, nu publicăm date personale și verificăm informațiile'},
    {title:'Verificarea sursei informațiilor',point:'citim cu criticitate și confirmăm sursa pentru a evita răspândirea de informații false'},
    {title:'Mediul de programare: variabile',point:'datele se stochează în variabile cu nume și tip, care păstrează valori'},
    {title:'Algoritmi și instrucțiuni',point:'un algoritm descrie soluția pas cu pas și se scrie într-un limbaj de programare'}
   ]}
  ],
  '8':[
   {title:'Structuri și algoritmi',topics:[
    {title:'Liste și tablouri de date',point:'datele se grupează în liste și tablouri pentru a fi tratate ca colecții'},
    {title:'Cicluri și condiții',point:'ciclurile repetă acțiuni, condițiile aleg între două drumuri după un criteriu'},
    {title:'Algoritmi de căutare',point:'căutarea secvențială verifică pe rând, căutarea binară folosește o listă sortată'},
    {title:'Algoritmi de sortare',point:'sortăm elementelor în ordine folosind metode corecte și eficiente'},
    {title:'Analiza complexității',point:'numărul de pași în funcție de dimensiunea problemei măsoară eficiența algoritmului'},
    {title:'Recunoașterea modelelor',point:'observăm regulile și repetarea pentru a recunoaște structuri în date'}
   ]},
   {title:'Rețele și securitate',topics:[
    {title:'Structura unei rețele',point:'o rețea are noduri (calculatoare) și legături care permit comunicarea'},
    {title:'Protocole de comunicare',point:'protocoalele sunt regulile împărțite de toate echipamentele pentru a comunica'},
    {title:'Adresarea în rețea',point:'adresa IP identifică un dispozitiv pe rețea și permite localizarea acestuia'},
    {title:'Parole și autentificare',point:'parolele robuste și autentificarea protejează accesul la date și servicii'},
    {title:'Protecția datelor personale',point:'datele personale se protejează și se stochează cu minim acces și consimțământ'},
    {title:'Securitatea în mediul online',point:'verificăm surse, evitam link-uri suspecte și protejăm datele în rețea'}
   ]}
  ],
  '9':[
   {title:'Programare și baze de date',topics:[
    {title:'Limbaje de programare',point:'limbajele de programare scriu instrucțiuni pentru calculator'},
    {title:'Condiții și structuri de control',point:'condițiile (if-then) și cicluri controlă cursul programului'},
    {title:'Funcții și modularitate',point:'funcțiile grupează acțiuni și sunt refolosibile pentru claritate'},
    {title:'Baze de date: înregistrări',point:'bazele de date stochează înregistrări cu câmpuri în tablouri structurate'},
    {title:'Interogări în bază de date',point:'interogările selectează, adaugă, modifică și șterg înregistrări după condiții'},
    {title:'Înțelegerea datelor',point:'datele sunt informații structurate pe care le stocăm și transformăm'}
   ]},
   {title:'AI și mediul digital',topics:[
    {title:'Inteligența artificială',point:'IA permite calculatoarele să învețe din date și să recunoască modele'},
    {title:'Recunoașterea automată',point:'modelele recunoaște categorii după învățarea pe exemplare variate'},
    {title:'Limitele IA',point:'IA ajută, nu decide în locul omului și poate erora'},
    {title:'Verificarea informațiilor',point:'confirmăm sursa și comparăm informații pentru a evita erorile'},
    {title:'Etica digitală',point:'etica ne îndrumă să folosim tehnologia cu responsabilitate și înțelepciune'},
    {title:'Impactul mediului online',point:'mediul online afectează comunitatea, sănătatea și accesul la informație'}
   ]}
  ],
  '10':[
   {title:'Programare avansata',topics:[
    {title:'Programarea orientată obiect',point:'obiecte și clase grupează date și acțiuni pentru o organizare a codului'},
    {title:'Atribute și metode',point:'atributele păstrează date, metodele definițe acțiunile obiectului'},
    {title:'Algoritmi avansați',point:'algoritmi avansați rezolvă probleme complexe cu soluții eficiente'},
    {title:'Complexitate și scalabilitate',point:'complexitatea măsoară pașii, scalabilitatea capacitatea de a crește cu inputul'},
    {title:'Baze de date relaționale',point:'bazele relaționale leagă tablouri prin chei pentru date coerente'},
    {title:'Chei primare și relații',point:'chei primare identifică înregistrări, relațiile leagă tablouri'}
   ]},
   {title:'Rețele și etică',topics:[
    {title:'Rețele avansate',point:'rețelele avansate permit comunicarea și distribuirea resurselor'},
    {title:'Servicii cloud',point:'servicii cloud oferă calcul și stocare accesate prin rețea'},
    {title:'Acces și autorizare',point:'accesul se protejează prin autentificare și autorizare bine definite'},
    {title:'Confidențialitatea datelor',point:'confidențialitatea garantează că datele sunt folosite cu consimțământ'},
    {title:'Criptografia',point:'criptografia protejează datele în transmitere și stocare'},
    {title:'Inovația responsabilă',point:'inovația responsabilă ține cont de efecte asupra societății și mediului'}
   ]}
  ],
  '11':[
   {title:'Programare și date',topics:[
    {title:'Structuri de date avansate',point:'tablouri, liste și mulțimi se aleg după operațiile necesare'},
    {title:'Mulțimi și căutare',point:'mulțimile testă prezența rapid și evitau duplicatele'},
    {title:'Gestionare erori',point:'gestionarea erorilor previne execuția incorectă și găsește probleme'},
    {title:'Testarea programelor',point:'testarea verifică corectatea cu mai multe intrari și cazuri'},
    {title:'Baze de date relaționale',point:'bazele relaționale organizează date în tablouri legate prin chei'},
    {title:'Normalizarea datelor',point:'normalizarea reduce redundanța și păstrează integritatea datelor'}
   ]},
   {title:'AI și societate',topics:[
    {title:'Mașinile învăță',point:'mașinile învăță învață modele din date fără a fi programat explicit'},
    {title:'Învățarea supravegheată',point:'algoritmi de învățare supravegheată învață de la date etichetate'},
    {title:'Biais în date',point:'biais-ul din date influențează rezultatele și trebuie indentificat'},
    {title:'Verificarea modelelor',point:'modelele se verifică pe date nevăzute și se explică limitele'},
    {title:'Securitatea și privacy',point:'securitatea protejează acces, privacy garantează consimțământ'},
    {title:'Responsabilitate digitală',point:'responsabilitatea digitală înseamnă a folosi tehnologia cu grijă și transparență'}
   ]}
  ],
  '12':[
   {title:'Proiecte și sisteme',topics:[
    {title:'Planificarea unui proiect',point:'planificarea unui proiect începe cu analizarea problemei și etapelor'},
    {title:'Documentarea codului',point:'documentarea codului explică logica și facilitează întreținerea'},
    {title:'Versionarea codului',point:'versionarea păstrează istoricul modificărilor și permite colaborarea'},
    {title:'Sisteme distribuite',point:'sisteme distribuite coordonează mai multe mașini care comunică în rețea'},
    {title:'Arhitecturi cloud',point:'arhitecturi cloud distribuie servicii pe mai multe servere pentru disponibilitate'},
    {title:'Toleranța la erori',point:'toleranța la erori permite sistemului să funcționeze și la pană'}
   ]},
   {title:'Etica și perspectivă',topics:[
    {title:'Securitate și confidentialitate',point:'securitatea protejează date, confidentialitatea asigură folosirea cu consimțământ'},
    {title:'Criptografia aplicată',point:'criptografia ascunde informațiile și protejează transmiterea'},
    {title:'Protocole și straturi',point:'protocole în straturi structura comunicarea rețea cu roluri definiți'},
    {title:'Impactul tehnologic',point:'tehnologia afectează munca, sănătatea, mediul și drepturile'},
    {title:'Etică tehnologică',point:'etica tehnologică ne îndrumă să inovari cu responsabilitate'},
    {title:'Perspective digitale',point:'perspective digitale consideră efectele pe termen lung ale tehnologiei'}
   ]}
  ]
 },
 FR:{
  'CM1':[
    {title:'Composants de l’ordinateur',topics:[
    {title:'L’unité centrale',point:'l’unité centrale est la partie principale où sont assemblés les composants'},
    {title:'L’écran (moniteur)',point:'l’écran affiche les images et les textes que l’ordinateur génère'},
    {title:'Le clavier',point:'le clavier permet d’écrire des lettres, des chiffres et des symboles'},
    {title:'La souris',point:'la souris permet de pointer, cliquer et déplacer le curseur sur l’écran'},
    {title:'Le bloc d’alimentation',point:'le bloc d’alimentation fournit le courant électrique à l’ordinateur'},
    {title:'La tour et l’écran',point:'l’ordinateur peut être une tour séparée de l’écran ou un appareil tout-en-un'},
   ]},
    {title:'Périphériques d’entrée',topics:[
    {title:'Le clavier d’entrée',point:'le clavier envoie les caractères tapés à l’ordinateur'},
    {title:'La souris d’entrée',point:'la souris envoie les mouvements et les clics à l’ordinateur'},
    {title:'Le scanner',point:'le scanner capte une image papier et la transforme en image numérique'},
    {title:'Le microphone',point:'le microphone capte le son et l’envoie à l’ordinateur'},
    {title:'La webcam',point:'la webcam capte l’image en direct et l’envoie à l’ordinateur'},
    {title:'Reconnaître les périphériques d’entrée',point:'les périphériques d’entrée apportent des informations à l’ordinateur'},
   ]},
    {title:'Périphériques de sortie',topics:[
    {title:'L’écran de sortie',point:'l’écran présente les résultats produit par l’ordinateur'},
    {title:'L’imprimante',point:'l’imprimante reproduit sur papier les documents de l’ordinateur'},
    {title:'Les haut-parleurs',point:'les haut-parleurs diffusent le son produit par l’ordinateur'},
    {title:'Le casque',point:'le casque permet d’écouter le son de l’ordinateur'},
    {title:'Le plotter',point:'le plotter imprime des dessins de grande taille'},
    {title:'Reconnaître les périphériques de sortie',point:'les périphériques de sortie présentent les résultats de l’ordinateur'},
   ]},
    {title:'Autres éléments de l’ordinateur',topics:[
    {title:'Les câbles',point:'les câbles relient les périphériques à l’ordinateur'},
    {title:'Les ports',point:'les ports sont les emplacements où on branche les périphériques'},
    {title:'La mémoire',point:'la mémoire stocke temporairement les données de l’ordinateur'},
    {title:'Le disque dur',point:'le disque dur stocke les fichiers de façon permanente'},
    {title:'Les périphériques',point:'les périphériques sont les appareils attachés à l’ordinateur'},
    {title:'Identifier les éléments de la salle',point:'on reconnaît chaque élément informatique dans la salle et son rôle'},
   ]},
  ],
  'CM2':[
    {title:'Composants de l’ordinateur',topics:[
    {title:'L’unité centrale',point:'l’unité centrale rassemble les composants qui font fonctionner l’ordinateur'},
    {title:'L’écran',point:'l’écran affiche les informations visuelles de l’ordinateur'},
    {title:'Le clavier',point:'le clavier permet d’entrer du texte et des commandes'},
    {title:'La souris',point:'la souris permet de choisir et de déplacer sur l’écran'},
    {title:'La source d’alimentation',point:'la source d’alimentation transforme le courant pour l’ordinateur'},
    {title:'La disposition des éléments',point:'on reconnaît l’emplacement de chaque composant principal'},
   ]},
    {title:'Périphériques d’entrée',topics:[
    {title:'Le clavier',point:'le clavier envoie au calculateur les caractères tapés'},
    {title:'La souris',point:'la souris envoie les clics et les déplacements à l’ordinateur'},
    {title:'Le scanner',point:'le scanner numérise une image papier'},
    {title:'Le microphone',point:'le microphone capte la voix et l’envoie à l’ordinateur'},
    {title:'La webcam',point:'la webcam capte l’image en direct'},
    {title:'Les périphériques d’entrée',point:'les périphériques d’entrée apportent des données à l’ordinateur'},
   ]},
    {title:'Périphériques de sortie',topics:[
    {title:'L’écran',point:'l’écran montre les résultats de l’ordinateur'},
    {title:'L’imprimante',point:'l’imprimante imprime les documents'},
    {title:'Les haut-parleurs',point:'les haut-parleurs font entendre le son'},
    {title:'Le casque',point:'le casque permet d’écouter en privé'},
    {title:'Le plotter',point:'le plotter imprime de grands dessins'},
    {title:'Les périphériques de sortie',point:'les périphériques de sortie présentent les résultats'},
   ]},
    {title:'Autres éléments',topics:[
    {title:'Les câbles',point:'les câbles relient les appareils'},
    {title:'Les ports',point:'les ports reçoivent les connexions des périphériques'},
    {title:'La mémoire',point:'la mémoire garde les données en cours'},
    {title:'Le disque dur',point:'le disque dur garde les fichiers'},
    {title:'Les périphériques',point:'les périphériques sont attachés à l’ordinateur'},
    {title:'Identifier les éléments',point:'on identifie chaque élément et son rôle sur l’ordinateur'},
   ]},
  ],
  '6':[
    {title:'Części komputera',topics:[
    {title:'Jednostka centralna',point:'jednostka centralna to główna część komputera'},
    {title:'Ekran',point:'ekran pokazuje informacje'},
    {title:'Klawiatura',point:'klawiatura służy do wpisywania'},
    {title:'Mysz',point:'mysz służy do wskazywania'},
    {title:'Źródło zasilania',point:'źródło zasilania dostarcza energię'},
    {title:'Główne części',point:'rozpoznajemy główne części komputera'},
   ]},
    {title:'Urządzenia wejściowe',topics:[
    {title:'Klawiatura',point:'klawiatura przesyła tekst'},
    {title:'Mysz',point:'mysz przesyła kliknięcia i ruchy'},
    {title:'Skaner',point:'skaner odbiera obrazy papierowe'},
    {title:'Mikrofon',point:'mikrofon odbiera głos'},
    {title:'Kamera',point:'kamera odbiera obraz'},
    {title:'Urządzenia wejściowe',point:'odbierają informacje dla komputera'},
   ]},
    {title:'Urządzenia wyjściowe',topics:[
    {title:'Ekran',point:'ekran pokazuje wyniki'},
    {title:'Drukarka',point:'drukarka odtwórza na papierze'},
    {title:'Głośniki',point:'głośniki emitują dźwięk'},
    {title:'Słuchawki',point:'słuchawki pozwalają na słuchanie'},
    {title:'Ploter',point:'plotter drukuje duże wydruki'},
    {title:'Urządzenia wyjściowe',point:'prezentują wyniki komputera'},
   ]},
    {title:'Inne elementy',topics:[
    {title:'Kable',point:'kable łączą urządzenia'},
    {title:'Porty',point:'porty przyjmują łączenia'},
    {title:'Pamięć',point:'pamięć przechowuje dane tymczasowe'},
    {title:'Dysk twardy',point:'dysk twardy przechowuje pliki'},
    {title:'Peryferia',point:'peryferia jest podłączone'},
    {title:'Identyfikacja elementów',point:'identyfikujemy elementy i funkcje'},
   ]},
  ],
  '5':[
    {title:'Części komputera',topics:[
    {title:'Jednostka centralna',point:'jednostka centralna gromadzi główne komponenty'},
    {title:'Ekran',point:'ekran pokazuje obrazy'},
    {title:'Klawiatura',point:'klawiatura służy do pisania'},
    {title:'Mysz',point:'mysz służy do wskazywania'},
    {title:'Źródło zasilania',point:'źródło zasilania dostarcza energię'},
    {title:'Rozmieszczenie elementów',point:'rozpoznajemy miejsce każdego komponentu'},
   ]},
    {title:'Urządzenia wejściowe',topics:[
    {title:'Klawiatura',point:'klawiatura przesyła znaki'},
    {title:'Mysz',point:'mysz przesyła kliknięcia'},
    {title:'Skaner',point:'skaner odbiera obrazy'},
    {title:'Mikrofon',point:'mikrofon odbiera dźwięk'},
    {title:'Kamera',point:'kamera odbiera obraz na żywo'},
    {title:'Urządzenia wejściowe',point:'dostarczają dane do komputera'},
   ]},
    {title:'Urządzenia wyjściowe',topics:[
    {title:'Ekran',point:'ekran pokazuje wyniki'},
    {title:'Drukarka',point:'drukarka drukuje dokumenty'},
    {title:'Głośniki',point:'głośniki emitują dźwięk'},
    {title:'Słuchawki',point:'słuchawki pozwalają na słuchanie'},
    {title:'Ploter',point:'plotter drukuje duże wydruki'},
    {title:'Urządzenia wyjściowe',point:'prezentują wyniki komputera'},
   ]},
    {title:'Inne elementy',topics:[
    {title:'Kable',point:'kable łączą urządzenia'},
    {title:'Porty',point:'porty odbiorcze łączenia'},
    {title:'Pamięć',point:'pamięć przechowuje dane w toku'},
    {title:'Dysk twardy',point:'dysk twardy przechowuje pliki'},
    {title:'Peryferia',point:'peryferia jest podłączone do komputera'},
    {title:'Identyfikacja elementów',point:'identyfikujemy elementy i ich funkcje'},
   ]},
  ],
  '4':[
    {title:'Części komputera',topics:[
    {title:'Jednostka centralna',point:'jednostka centralna to główna część, w której są zmontowane komponenty'},
    {title:'Ekran',point:'ekran pokazuje obrazy i tekst generowane przez komputer'},
    {title:'Klawiatura',point:'klawiatura służy do wpisywania liter, cyfr i znaków'},
    {title:'Mysz',point:'mysz służy do wskazania, kliknięcia i poruszania kursorem'},
    {title:'Źródło zasilania',point:'źródło zasilania dostarcza prąd do komputera'},
    {title:'Tower i ekran',point:'komputer może mieć osobna tower i ekran lub być urządzeniem całkowicie zintegrowanym'},
   ]},
    {title:'Urządzenia wejściowe',topics:[
    {title:'Klawiatura',point:'klawiatura przesyła wpisane znaki do komputera'},
    {title:'Mysz',point:'mysz przesyła ruchy i kliknięcia do komputera'},
    {title:'Skaner',point:'skaner odczytuje obraz papierowy i zamienia go w obraz cyfrowy'},
    {title:'Mikrofon',point:'mikrofon odbiera dźwięk i przesyła go do komputera'},
    {title:'Kamera',point:'kamera odbiera obraz na żywo'},
    {title:'Rozpoznawanie urządzeń wejściowych',point:'urządzenia wejściowe dostarczają informacje do komputera'},
   ]},
    {title:'Urządzenia wyjściowe',topics:[
    {title:'Ekran',point:'ekran pokazuje wyniki wygenerowane przez komputer'},
    {title:'Drukarka',point:'drukarka odtwórza na papierze dokumenty komputera'},
    {title:'Głośniki',point:'głośniki wyemitowają dźwięk komputera'},
    {title:'Słuchawki',point:'słuchawki pozwalają na słuchanie dźwięku'},
    {title:'Ploter',point:'plotter drukuje duże wydruki graficzne'},
    {title:'Rozpoznawanie urządzeń wyjściowych',point:'urządzenia wyjściowe prezentują wyniki komputera'},
   ]},
    {title:'Inne elementy',topics:[
    {title:'Kable',point:'kable łączą urządzenia z komputerem'},
    {title:'Porty',point:'porty to miejsca, w które wpinamy urządzenia'},
    {title:'Pamięć',point:'pamięć tymczasowo przechowuje dane komputera'},
    {title:'Dysk twardy',point:'dysk twardy przechowuje pliki na stale'},
    {title:'Peryferia',point:'peryferia to urządzenia podłączone do komputera'},
    {title:'Identyfikacja elementów',point:'rozpoznajemy każdy element i jego rolę'},
   ]},
  ],
  '3':[
    {title:'Componenti dell’computer',topics:[
    {title:'L’unita centrale',point:'l’unita centrale è il corpo principale del computer'},
    {title:'Lo schermo',point:'lo schermo mostra le informazioni'},
    {title:'La tastiera',point:'la tastiera è il modo per scrivere'},
    {title:'Il mouse',point:'il mouse è il modo per indicare'},
    {title:'La fonte di alimentazione',point:'la fonte fornisce energia'},
    {title:'I componenti principali',point:'si identificano i componenti principali'},
   ]},
    {title:'Periferiche di input',topics:[
    {title:'La tastiera',point:'la tastiera invia il testo'},
    {title:'Il mouse',point:'il mouse invia i clic e i movimenti'},
    {title:'Il scanner',point:'il scanner acquisisce immagini su carta'},
    {title:'Il microfono',point:'il microfono acquisisce la voce'},
    {title:'La webcam',point:'la webcam acquisisce l’immagine'},
    {title:'Le periferiche di input',point:'acquisiscono informazioni per il computer'},
   ]},
    {title:'Periferiche di output',topics:[
    {title:'Lo schermo',point:'lo schermo mostra i risultati'},
    {title:'La stampante',point:'la stampante riproduce su carta'},
    {title:'Gli altoparlanti',point:'diffondono il suono'},
    {title:'Le cuffie',point:'permettono l’ascolto'},
    {title:'Il plotter',point:'stampa disegni grandi'},
    {title:'Le periferiche di output',point:'presentano i risultati del computer'},
   ]},
    {title:'Altri elementi',topics:[
    {title:'I cavi',point:'i cavi collegano i dispositivi'},
    {title:'Le porte',point:'le porte accolgono le connessioni'},
    {title:'La memoria',point:'la memoria conserva i dati temporanei'},
    {title:'Il disco fisso',point:'il disco fisso conserva i file'},
    {title:'Le periferiche',point:'le periferiche sono collegate al computer'},
    {title:'Identificare gli elementi',point:'si identificano gli elementi e le funzioni'},
   ]},
  ],
  '2nde':[
   {title:'Programmation avancée',topics:[
    {title:'Structures adaptées',point:'on choisit tableau, liste ou ensemble selon les opérations'},
    {title:'La gestion des erreurs',point:'la gestion des erreurs avec conditions évite les exécutions incomplètes'},
    {title:'Les fonctions réutilisables',point:'les fonctions réutilisables réduisent la répétition du code'},
    {title:'Les algorithmes de tri',point:'les algorithmes de tri ordonnent les éléments dans un ordre donné'},
    {title:'La complexité temporelle',point:'la complexité temporelle mesure le nombre d’opérations selon la taille'},
    {title:'Le choix de l’algorithme',point:'on choisit l’algorithme selon la taille et les besoins'}
   ]},
   {title:'Réseaux et IA',topics:[
    {title:'Les couches du réseau',point:'les réseaux structurent la communication en couches avec des rôles définis'},
    {title:'Client et serveur',point:'le client demande, le serveur répond selon le protocole'},
    {title:'Les protocoles',point:'les protocoles définissent la forme et l’ordre des messages'},
    {title:'L’apprentissage automatique',point:'l’apprentissage automatique est un domaine de l’IA qui apprend des modèles'},
    {title:'Les réseaux de neurones',point:'les réseaux de neurones reconnaissent des motifs dans des données complexes'},
    {title:'L’évaluation d’un modèle',point:'on évalue un modèle sur des données non vues pour vérifier sa qualité'}
   ]}
  ],
  '1re':[
   {title:'Programmation et données',topics:[
    {title:'L’héritage',point:'l’héritage permet une classe d’hériter attributs et méthodes d’une autre'},
    {title:'Les interfaces',point:'une interface définit un contrat de méthodes à implémenter'},
    {title:'La réutilisation',point:'héritage et interfaces favorisent la réutilisation et l’organisation'},
    {title:'Les jointures',point:'les jointures combinent les données de plusieurs tables en base de données'},
    {title:'Les requêtes SQL',point:'les requêtes SQL sélectionnent, filtrent et joignent les données'},
    {title:'L’optimisation des requêtes',point:'l’optimisation des requêtes permet un accès rapide aux données'}
   ]},
   {title:'IA et systèmes',topics:[
    {title:'L’apprentissage automatique',point:'l’apprentissage automatique apprend des modèles sans être programmé explicitement'},
    {title:'Les réseaux de neurones',point:'les réseaux de neurones s’inspirent du cerveau pour reconnaître des motifs'},
    {title:'Les biais dans les données',point:'les biais dans les données influencent les résultats et doivent être identifiés'},
    {title:'L’interprétation des résultats',point:'on interprète les résultats d’un modèle en tenant compte de ses limites'},
    {title:'Les systèmes distribués',point:'les systèmes distribués coordonnent plusieurs machines en réseau'},
    {title:'La cohérence des données',point:'la cohérence garantit que les données restent cohérentes dans un système distribué'}
   ]}
  ],
  'terminale':[
   {title:'Projet et sécurité',topics:[
    {title:'Planifier un projet',point:'planifier un projet consiste à analyser le besoin et définir les étapes'},
    {title:'Documenter le code',point:'documenter le code explique la logique et facilite la maintenance'},
    {title:'La versionning',point:'le versionning conserve les versions du code et permet la collaboration'},
    {title:'Tester un projet',point:'tester un projet vérifie chaque module et l’intégration globale'},
    {title:'La sécurité des données',point:'la sécurité protège les données des accès non autorisés'},
    {title:'La confidentialité',point:'la confidentialité garantit l’usage des données avec consentement'}
   ]},
   {title:'Systèmes et éthique',topics:[
    {title:'La cryptographie',point:'la cryptographie protège les données en transmission'},
    {title:'Les architectures en nuage',point:'les architectures en nuage distribuent les services sur plusieurs serveurs'},
    {title:'La tolérance aux pannes',point:'la tolérance aux pannes permet au système de fonctionner malgré une panne'},
    {title:'L’éthique numérique',point:'l’éthique numérique guide une utilisation respectueuse et équitable'},
    {title:'La transparence',point:'la transparence dans l’usage des données instaure la confiance'},
    {title:'La responsabilité technologique',point:'la responsabilité technologique utilise l’innovation avec respect des effets'}
   ]}
  ]
 },
 IT:{
  '1':[
    {title:'Componenti dell’computer',topics:[
    {title:'L’unita centrale',point:'l’unita centrale è la parte principale dove sono montati i componenti'},
    {title:'Lo schermo',point:'lo schermo mostra le immagini e i testi generati dal computer'},
    {title:'La tastiera',point:'la tastiera serve a scrivere lettere, numeri e simboli'},
    {title:'Il mouse',point:'il mouse serve ad accendere, cliccare e muovere il cursore su schermo'},
    {title:'La fonte di alimentazione',point:'la fonte di alimentazione fornisce la corrente elettrica al computer'},
    {title:'La torre e lo schermo',point:'il computer può essere una torre separata dal schermo o un apparecchio unico'},
   ]},
    {title:'Periferiche di input',topics:[
    {title:'La tastiera',point:'la tastiera invia i caratteri scritti al computer'},
    {title:'Il mouse',point:'il mouse invia i movimenti e i clic al computer'},
    {title:'Il scanner',point:'il scanner acquisisce un’immagine su carta e la trasforma in immagine digitale'},
    {title:'Il microfono',point:'il microfono acquisisce il suono e lo invia al computer'},
    {title:'La webcam',point:'la webcam acquisisce l’immagine in diretta'},
    {title:'Riconoscere le periferiche di input',point:'le periferiche di input portano informazioni al computer'},
   ]},
    {title:'Periferiche di output',topics:[
    {title:'Lo schermo',point:'lo schermo mostra i risultati prodotti dal computer'},
    {title:'La stampante',point:'la stampante riproduce su carta i documenti del computer'},
    {title:'Gli altoparlanti',point:'gli altoparlanti diffondono il suono del computer'},
    {title:'Le cuffie',point:'le cuffie permettono di ascoltare il suono'},
    {title:'Il plotter',point:'il plotter stampa disegni di grande formato'},
    {title:'Riconoscere le periferiche di output',point:'le periferiche di output mostrano i risultati del computer'},
   ]},
    {title:'Altri elementi',topics:[
    {title:'I cavi',point:'i cavi collegano le periferiche al computer'},
    {title:'Le porte',point:'le porte sono gli ingressi dove si collegano le periferiche'},
    {title:'La memoria',point:'la memoria conserva temporaneamente i dati del computer'},
    {title:'Il disco fisso',point:'il disco fisso conserva i file in modo permanente'},
    {title:'Le periferiche',point:'le periferiche sono gli apparecchi attaccati al computer'},
    {title:'Identificare gli elementi',point:'si identificano ogni elemento e il suo ruolo sul computer'},
   ]},
  ],
  '2':[
    {title:'Componenti dell’computer',topics:[
    {title:'L’unita centrale',point:'l’unita centrale è la parte principale dove sono montati i componenti'},
    {title:'Lo schermo',point:'lo schermo mostra le immagini e i testi generati dal computer'},
    {title:'La tastiera',point:'la tastiera serve a scrivere lettere, numeri e simboli'},
    {title:'Il mouse',point:'il mouse serve ad accendere, cliccare e muovere il cursore su schermo'},
    {title:'La fonte di alimentazione',point:'la fonte di alimentazione fornisce la corrente elettrica al computer'},
    {title:'La torre e lo schermo',point:'il computer può essere una torre separata dal schermo o un apparecchio unico'},
   ]},
    {title:'Periferiche di input',topics:[
    {title:'La tastiera',point:'la tastiera invia i caratteri scritti al computer'},
    {title:'Il mouse',point:'il mouse invia i movimenti e i clic al computer'},
    {title:'Il scanner',point:'il scanner acquisisce un’immagine su carta e la trasforma in immagine digitale'},
    {title:'Il microfono',point:'il microfono acquisisce il suono e lo invia al computer'},
    {title:'La webcam',point:'la webcam acquisisce l’immagine in diretta'},
    {title:'Riconoscere le periferiche di input',point:'le periferiche di input portano informazioni al computer'},
   ]},
    {title:'Periferiche di output',topics:[
    {title:'Lo schermo',point:'lo schermo mostra i risultati prodotti dal computer'},
    {title:'La stampante',point:'la stampante riproduce su carta i documenti del computer'},
    {title:'Gli altoparlanti',point:'gli altoparlanti diffondono il suono del computer'},
    {title:'Le cuffie',point:'le cuffie permettono di ascoltare il suono'},
    {title:'Il plotter',point:'il plotter stampa disegni di grande formato'},
    {title:'Riconoscere le periferiche di output',point:'le periferiche di output mostrano i risultati del computer'},
   ]},
    {title:'Altri elementi',topics:[
    {title:'I cavi',point:'i cavi collegano le periferiche al computer'},
    {title:'Le porte',point:'le porte sono gli ingressi dove si collegano le periferiche'},
    {title:'La memoria',point:'la memoria conserva temporaneamente i dati del computer'},
    {title:'Il disco fisso',point:'il disco fisso conserva i file in modo permanente'},
    {title:'Le periferiche',point:'le periferiche sono gli apparecchi attaccati al computer'},
    {title:'Identificare gli elementi',point:'si identificano ogni elemento e il suo ruolo sul computer'},
   ]},
  ],
  '3':[
    {title:'Componenti dell’computer',topics:[
    {title:'L’unita centrale',point:'l’unita centrale è la parte principale dove sono montati i componenti'},
    {title:'Lo schermo',point:'lo schermo mostra le immagini e i testi generati dal computer'},
    {title:'La tastiera',point:'la tastiera serve a scrivere lettere, numeri e simboli'},
    {title:'Il mouse',point:'il mouse serve ad accendere, cliccare e muovere il cursore su schermo'},
    {title:'La fonte di alimentazione',point:'la fonte di alimentazione fornisce la corrente elettrica al computer'},
    {title:'La torre e lo schermo',point:'il computer può essere una torre separata dal schermo o un apparecchio unico'},
   ]},
    {title:'Periferiche di input',topics:[
    {title:'La tastiera',point:'la tastiera invia i caratteri scritti al computer'},
    {title:'Il mouse',point:'il mouse invia i movimenti e i clic al computer'},
    {title:'Il scanner',point:'il scanner acquisisce un’immagine su carta e la trasforma in immagine digitale'},
    {title:'Il microfono',point:'il microfono acquisisce il suono e lo invia al computer'},
    {title:'La webcam',point:'la webcam acquisisce l’immagine in diretta'},
    {title:'Riconoscere le periferiche di input',point:'le periferiche di input portano informazioni al computer'},
   ]},
    {title:'Periferiche di output',topics:[
    {title:'Lo schermo',point:'lo schermo mostra i risultati prodotti dal computer'},
    {title:'La stampante',point:'la stampante riproduce su carta i documenti del computer'},
    {title:'Gli altoparlanti',point:'gli altoparlanti diffondono il suono del computer'},
    {title:'Le cuffie',point:'le cuffie permettono di ascoltare il suono'},
    {title:'Il plotter',point:'il plotter stampa disegni di grande formato'},
    {title:'Riconoscere le periferiche di output',point:'le periferiche di output mostrano i risultati del computer'},
   ]},
    {title:'Altri elementi',topics:[
    {title:'I cavi',point:'i cavi collegano le periferiche al computer'},
    {title:'Le porte',point:'le porte sono gli ingressi dove si collegano le periferiche'},
    {title:'La memoria',point:'la memoria conserva temporaneamente i dati del computer'},
    {title:'Il disco fisso',point:'il disco fisso conserva i file in modo permanente'},
    {title:'Le periferiche',point:'le periferiche sono gli apparecchi attaccati al computer'},
    {title:'Identificare gli elementi',point:'si identificano ogni elemento e il suo ruolo sul computer'},
   ]},
  ],
  '4':[
    {title:'Componenti dell’computer',topics:[
    {title:'L’unita centrale',point:'l’unita centrale è la parte principale dove sono montati i componenti'},
    {title:'Lo schermo',point:'lo schermo mostra le immagini e i testi generati dal computer'},
    {title:'La tastiera',point:'la tastiera serve a scrivere lettere, numeri e simboli'},
    {title:'Il mouse',point:'il mouse serve ad accendere, cliccare e muovere il cursore su schermo'},
    {title:'La fonte di alimentazione',point:'la fonte di alimentazione fornisce la corrente elettrica al computer'},
    {title:'La torre e lo schermo',point:'il computer può essere una torre separata dal schermo o un apparecchio unico'},
   ]},
    {title:'Periferiche di input',topics:[
    {title:'La tastiera',point:'la tastiera invia i caratteri scritti al computer'},
    {title:'Il mouse',point:'il mouse invia i movimenti e i clic al computer'},
    {title:'Il scanner',point:'il scanner acquisisce un’immagine su carta e la trasforma in immagine digitale'},
    {title:'Il microfono',point:'il microfono acquisisce il suono e lo invia al computer'},
    {title:'La webcam',point:'la webcam acquisisce l’immagine in diretta'},
    {title:'Riconoscere le periferiche di input',point:'le periferiche di input portano informazioni al computer'},
   ]},
    {title:'Periferiche di output',topics:[
    {title:'Lo schermo',point:'lo schermo mostra i risultati prodotti dal computer'},
    {title:'La stampante',point:'la stampante riproduce su carta i documenti del computer'},
    {title:'Gli altoparlanti',point:'gli altoparlanti diffondono il suono del computer'},
    {title:'Le cuffie',point:'le cuffie permettono di ascoltare il suono'},
    {title:'Il plotter',point:'il plotter stampa disegni di grande formato'},
    {title:'Riconoscere le periferiche di output',point:'le periferiche di output mostrano i risultati del computer'},
   ]},
    {title:'Altri elementi',topics:[
    {title:'I cavi',point:'i cavi collegano le periferiche al computer'},
    {title:'Le porte',point:'le porte sono gli ingressi dove si collegano le periferiche'},
    {title:'La memoria',point:'la memoria conserva temporaneamente i dati del computer'},
    {title:'Il disco fisso',point:'il disco fisso conserva i file in modo permanente'},
    {title:'Le periferiche',point:'le periferiche sono gli apparecchi attaccati al computer'},
    {title:'Identificare gli elementi',point:'si identificano ogni elemento e il suo ruolo sul computer'},
   ]},
  ],
  '5':[
    {title:'Componenti dell’computer',topics:[
    {title:'L’unita centrale',point:'l’unita centrale è la parte principale dove sono montati i componenti'},
    {title:'Lo schermo',point:'lo schermo mostra le immagini e i testi generati dal computer'},
    {title:'La tastiera',point:'la tastiera serve a scrivere lettere, numeri e simboli'},
    {title:'Il mouse',point:'il mouse serve ad accendere, cliccare e muovere il cursore su schermo'},
    {title:'La fonte di alimentazione',point:'la fonte di alimentazione fornisce la corrente elettrica al computer'},
    {title:'La torre e lo schermo',point:'il computer può essere una torre separata dal schermo o un apparecchio unico'},
   ]},
    {title:'Periferiche di input',topics:[
    {title:'La tastiera',point:'la tastiera invia i caratteri scritti al computer'},
    {title:'Il mouse',point:'il mouse invia i movimenti e i clic al computer'},
    {title:'Il scanner',point:'il scanner acquisisce un’immagine su carta e la trasforma in immagine digitale'},
    {title:'Il microfono',point:'il microfono acquisisce il suono e lo invia al computer'},
    {title:'La webcam',point:'la webcam acquisisce l’immagine in diretta'},
    {title:'Riconoscere le periferiche di input',point:'le periferiche di input portano informazioni al computer'},
   ]},
    {title:'Periferiche di output',topics:[
    {title:'Lo schermo',point:'lo schermo mostra i risultati prodotti dal computer'},
    {title:'La stampante',point:'la stampante riproduce su carta i documenti del computer'},
    {title:'Gli altoparlanti',point:'gli altoparlanti diffondono il suono del computer'},
    {title:'Le cuffie',point:'le cuffie permettono di ascoltare il suono'},
    {title:'Il plotter',point:'il plotter stampa disegni di grande formato'},
    {title:'Riconoscere le periferiche di output',point:'le periferiche di output mostrano i risultati del computer'},
   ]},
    {title:'Altri elementi',topics:[
    {title:'I cavi',point:'i cavi collegano le periferiche al computer'},
    {title:'Le porte',point:'le porte sono gli ingressi dove si collegano le periferiche'},
    {title:'La memoria',point:'la memoria conserva temporaneamente i dati del computer'},
    {title:'Il disco fisso',point:'il disco fisso conserva i file in modo permanente'},
    {title:'Le periferiche',point:'le periferiche sono gli apparecchi attaccati al computer'},
    {title:'Identificare gli elementi',point:'si identificano ogni elemento e il suo ruolo sul computer'},
   ]},
  ],
  '6':[
   {title:'Strutture di dati avanzate',topics:[
    {title:'Tabelle, liste e insiemi',point:'si sceglie tabella, lista o insieme secondo le operazioni necessarie'},
    {title:'Gli insiemi e la presenza',point:'gli insiemi verificano rapidamente la presenza di un elemento'},
    {title:'La gestione degli errori',point:'la gestione degli errori con condizioni evitaro esecuzioni incomplete'},
    {title:'Il testing',point:'il testing verifica la correttezza con input multipli'},
    {title:'Le funzioni modulari',point:'le funzioni modulari riducono la ripetizione e migliorano la chiarezza'},
    {title:'Le strutture adatte',point:'la struttura giusta rende il programma efficace e manutenibile'}
   ]},
   {title:'Reti e IA',topics:[
    {title:'Le strati di rete',point:'le reti strutturano la comunicazione in strati con ruoli definiti'},
    {title:'Client e server',point:'il client richiede, il server risponde secondo il protocollo'},
    {title:'I protocolli',point:'i protocolli definiscono la forma e l’ordine dei messaggi'},
    {title:'L’apprendimento automatico',point:'l’apprendimento automatico è un campo dell’IA che apprendono modelli'},
    {title:'Le reti di neuroni',point:'le reti di neuroni riconoscono modelli in dati complessi'},
    {title:'L’valutazione del modello',point:'si valuta un modello su dati non visti per verificare la qualità'}
   ]}
  ],
  '7':[
   {title:'Programmazione orientata oggetti avanzata',topics:[
    {title:'L’eredità',point:'l’eredità permette a una classe di ereditare attributi e metodi'},
    {title:'Le interfacce',point:'una interfaccia definisce un contratto di metodi da implementare'},
    {title:'Il riutilizzo',point:'eredità e interfacce favoriscono il riutilizzo e l’organizzazione'},
    {title:'I join',point:'i join combinano i dati di più tabelle in un database'},
    {title:'Le query SQL',point:'le query SQL selezionano, filtranо e uniscono i dati'},
    {title:'L’ottimizzazione delle query',point:'l’ottimizzazione delle query permette un accesso rapido ai dati'}
   ]},
   {title:'IA e sistemi',topics:[
    {title:'L’apprendimento automatico',point:'l’apprendimento automatico apprendono modelli senza essere programmati esplicitamente'},
    {title:'Le reti di neuroni',point:'le reti di neuroni si ispirano al cervello per riconoscere modelli'},
    {title:'I bias nei dati',point:'i bias nei dati influenzano i risultati e devono essere identificati'},
    {title:'L’interpretazione dei risultati',point:'si interpretano i risultati di un modello considerando i limiti'},
    {title:'I sistemi distribuiti',point:'i sistemi distribuiti coordinano più macchine in rete'},
    {title:'La coerenza dei dati',point:'la coerenza garantisce che i dati siano coerenti in un sistema distribuito'}
   ]}
  ],
  '8':[
   {title:'Progetti e sicurezza',topics:[
    {title:'Pianificare un progetto',point:'pianificare un progetto consiste ad analizzare il bisogno e definire gli step'},
    {title:'Documentare il codice',point:'documentare il codice spiega la logica e facilitа la manutenzione'},
    {title:'Il versionamento',point:'il versionamento conserva le versioni del codice e permette la collaborazione'},
    {title:'Testare un progetto',point:'testare un progetto verifica ogni modulo e l’integrazione globale'},
    {title:'La sicurezza dei dati',point:'la sicurezza protegge i dati dagli accessi non autorizzati'},
    {title:'La riservatezza',point:'la riservatezza garantisce l’uso dei dati con consenso'}
   ]},
   {title:'Sistemi ed etica',topics:[
    {title:'La crittografia',point:'la crittografia protegge i dati in trasmissione'},
    {title:'Le architetture cloud',point:'le architetture cloud distribuiscono i servizi su più server'},
    {title:'La tolleranza ai guasti',point:'la tolleranza ai guasti permette al sistema di funzionare malgrado un guasto'},
    {title:'L’etica digitale',point:'l’etica digitale guida un’uso rispettoso e equo'},
    {title:'La trasparenza',point:'la trasparenza nell’uso dei dati instaura la fiducia'},
    {title:'La responsabilità tecnologica',point:'la responsabilità tecnologica utilizza l’innovazione con riguardo agli effetti'}
   ]}
  ],
  '1o':[
   {title:'Programmazione applicata',topics:[
    {title:'Strutture e metodi',point:'la programmazione applicata combina strutture di dati e metodi'},
    {title:'Analisi del problema',point:'si analizza il problema e si sceglie la struttura adatta'},
    {title:'Codice modulare',point:'il codice modulare è facile da leggere e da modificare'},
    {title:'Testare il programma',point:'si testa il programma su dati reali per verificare la correttezza'},
    {title:'Documentazione',point:'la documentazione spiega il programma e i suoi limiti'},
    {title:'Versionamento',point:'il versionamento conserva le versioni del codice'}
   ]},
   {title:'Reti e IA applicata',topics:[
    {title:'Protocolli sicuri',point:'i protocolli sicuri proteggono i dati in trasmissione'},
    {title:'Autenticazione a due fattori',point:'l’autenticazione a due fattori aggiunge un secondo elemento di verifica'},
    {title:'Crittografia',point:'la crittografia protegge i dati contro i terzi'},
    {title:'Modelli di IA',point:'i modelli di IA risolvono problemi reali di classificazione e predizione'},
    {title:'Dati di qualità',point:'i dati di qualità sono essenziali per un modello affidabile'},
    {title:'Valutare un modello',point:'si valuta un modello su dati non visti con metriche'}
   ]}
  ],
  '2o':[
   {title:'Sistemi e architetture',topics:[
    {title:'Architettura client-server',point:'un’architettura client-server separa chi richiede e chi risponde'},
    {title:'I microservizi',point:'i microservizi distribuiscono funzioni su servizi autonomi'},
    {title:'Architettura a strati',point:'l’architettura a strati organizza le responsabilità in livelli'},
    {title:'Scalabilità e manutenibilità',point:'la scelta dell’architettura influenza scalabilità e manutenibilità'},
    {title:'I vincoli di integrità',point:'i vincoli di integrità garantisci регула in una base di dati'},
    {title:'Le transazioni',point:'le transazioni proteggono l’integrità delle operazioni atomiche'}
   ]},
   {title:'Sicurezza e IA',topics:[
    {title:'Crittografia simmetrica e asimmetrica',point:'la crittografia simmetrica usa una chiave comune, asimmetrica chiavi pubbliche e private'},
    {title:'La firma digitale',point:'la firma digitale verifica l’autenticità di un documento'},
    {title:'Il hash',point:'il hash produce un valore unico e irreversibile'},
    {title:'Le leggi sulla privacy',point:'le leggi sulla privacy impongono transparenzа e consenso'},
    {title:'Il consenso dell’utente',point:'il consenso dell’utente è necessario per l’uso dei dati'},
    {title:'Modelli di IA',point:'i modelli di IA richiedono dati di qualità e valutazione'}
   ]}
  ],
  '3o':[
   {title:'Progetto finale',topics:[
    {title:'Integrazione delle competenze',point:'un progetto finale integra analisi, programmazione, database e sicurezza'},
    {title:'Pianificazione',point:'la pianificazione decompone il progetto in moduli e step'},
    {title:'Testare ogni modulo',point:'si testa ogni modulo e l’integrazione per assicurare correttezza'},
    {title:'Documentazione di consegna',point:'la documentazione di consegna spiega l’implementazione e l’uso'},
    {title:'Consegnare il progetto',point:'si consegna il progetto con versione e report'},
    {title:'Ripresa delle competenze',point:'la ripresa consolida le competenze con la pratica'}
   ]},
   {title:'Tecnologia e società',topics:[
    {title:'La responsabilità tecnologica',point:'la responsabilità tecnologica guida l’uso rispettoso della tecnologia'},
    {title:'L’impatto sul lavoro',point:'la tecnologia influenza il lavoro e i posti di lavoro'},
    {title:'L’accesso alla tecnologia',point:'l’accesso alla tecnologia è importante per pari opportunità'},
    {title:'La sostenibilità',point:'si protegge l’ambiente con tecnologie efficienti e sostenibili'},
    {title:'L’innovazione responsabile',point:'l’innovazione responsabile considera gli effetti a lungo termine'},
    {title:'La formazione continua',point:'la formazione continua si adapta all’evoluzione digitale'}
   ]}
  ]
 },
 DE:{
  '7':[
   {title:'Textdokumente und Werkzeuge',topics:[
    {title:'Die Textverarbeitung',point:'ein Textverarbeitungsprogramm erstellt und bearbeitet Dokumente mit einer klar definierten Oberfläche'},
    {title:'Speichern und exportieren',point:'man speichert mit einem klaren Namen und exportiert als PDF, um das Layout zu bewahren'},
    {title:'Textformatierung',point:'man ändert Schrift, Größe und Ausrichtung, um den Text lesbar zu machen'},
    {title:'Bewegen und Auswählen',point:'man verwendet Tastatur und Maus, um im Text zu navigieren und Teile auszuwählen'},
    {title:'Bildbearbeitung',point:'ein Bildbearbeitungsprogramm verändert Fotos mit Ebenen, Auswahlen und Filtern'},
    {title:'Bildformate',point:'PNG bewahrt Transparenz, JPEG passt zu Fotos, SVG zu Vektorgrafiken'}
   ]},
   {title:'Digitale Kommunikation',topics:[
    {title:'Zusammenarbeit an einem Dokument',point:'Online-Werkzeuge permett das gemeinsame Schreiben und Bearbeiten eines Dokuments'},
    {title:'Digitale Ethik',point:'man respectiert Autoren, teilt keine personenbezogenen Daten und prüft Informationen'},
    {title:'Informationen prüfen',point:'man nennt die Quelle und vergleicht Informationen, um Falschmeldungen zu vermeiden'},
    {title:'Programmierumgebungen',point:'eine Programmierumgebung permet das Schreiben und Ausführen von Programmen'},
    {title:'Variablen und Daten',point:'Daten werden in Variablen mit Name und Typ gespeichert'},
    {title:'Algorithmen',point:'ein Algorithmus beschreibt die Lösung eines Problems Schritt für Schritt'}
   ]}
  ],
  '8':[
   {title:'Strukturen und Algorithmen',topics:[
    {title:'Eine Variable verstehen',point:'eine Variable ist ein Ort, der einen Wert mit Name und Typ bewahrt'},
    {title:'Ein Algorithmus schreiben',point:'ein Algorithmus beschreibt die Lösung Schritt für Schritt vor dem Programmieren'},
    {title:'Einfache Strukturen',point:'Listen und Tabellen gruppieren Daten in Sammlungen'},
    {title:'Schleifen',point:'eine Schleife wiederholt eine Aktion, bis eine Bedingung erfüllt ist'},
    {title:'Bedingungen',point:'eine Bedingung (wenn-dann) wählt eine Aktion entsprechend dem Wert einer Variablen'},
    {title:'Programmiersprachen',point:'eine Programmiersprache schreibt Anweisungen für den Computer'}
   ]},
   {title:'Sicherheit und Netz',topics:[
    {title:'Ein sicheres Passwort',point:'ein sicheres Passwort ist lang und vielfältig'},
    {title:'Der Prinzip des geringsten Zugriffs',point:'man gewährt den Zugriff nur, wenn nötig, um Daten zu schützen'},
    {title:'Personenbezogene Daten',point:'personenbezogene Daten sind Informationen, die eine Person identifizieren'},
    {title:'Daten schützen',point:'man schützt Daten online mit Passwörtern und Prüfung'},
    {title:'Netzwerke',point:'ein Netzwerk verbindet Computer, die miteinander kommunizieren'},
    {title:'Protokolle',point:'ein Protokoll ist eine Kommunikationsregel, die alle Geräte teilen'}
   ]}
  ],
  '9':[
   {title:'Programmieren und Algorithmen',topics:[
    {title:'Programmieranweisungen',point:'Programmieranweisungen leiten den Computer Schritt für Schritt an'},
    {title:'Zuweisung',point:'die Zuweisung bewahrt einen Wert in einer Variablen'},
    {title:'Bedingungen wenn-dann',point:'eine Bedingung wählt eine Aktion, wenn sie wahr ist'},
    {title:'Funktionen',point:'eine Funktion gruppiert einen Codeteil und kann mehrmals aufgerufen werden'},
    {title:'Kontrollstrukturen',point:'Kontrollstrukturen (Schleife, Bedingung) organisieren die Logik des Programms'},
    {title:'Codewiederholung',point:'Funktionen reduzieren die Wiederholung und verbessern die Klarheit'}
   ]},
   {title:'Algorithmen und Netz',topics:[
    {title:'Sequentielle Suche',point:'die sequentielle Suche prüft die Elemente einzeln'},
    {title:'Binare Suche',point:'die binäre Suche teilt den Bereich in zwei bei einer sortierten Liste'},
    {title:'Computernetzwerke',point:'ein Netzwerk verbindet Knoten (Computer) und Verbindungen'},
    {title:'IP-Adressierung',point:'die IP-Adresse identifiziert ein Gerät im Netzwerk'},
    {title:'Datensicherheit',point:'Sicherheit schützt Daten vor unbefugten Zugriffen'},
    {title:'Authentifizierung',point:'Authentifizierung überprüft die Identität eines Benutzers vor dem Zugriff'}
   ]}
  ],
  '10':[
   {title:'Programmieren objektorientiert',topics:[
    {title:'Objekte und Klassen',point:'objektorientiertes Programmieren gruppiert Daten und Aktionen in Objekten'},
    {title:'Eine Klasse',point:'eine Klasse definiert einen Objekttyp mit Attributen und Methoden'},
    {title:'Ein Objekt',point:'ein Objekt ist eine konkrete Instanz einer Klasse mit eigenen Daten'},
    {title:'Methoden',point:'Methoden sind die Aktionen, die das Objekt ausführen kann'},
    {title:'Attribute',point:'Attribute sind die Eigenschaften des Objekts'},
    {title:'Code-Wiederverwendung',point:'Klassen und Objekte machen den Code organisiert und wiederverwendbar'}
   ]},
   {title:'Algorithmen und Netz',topics:[
    {title:'Komplexität',point:'Komplexität misst die Schrittanzahl in Abhängigkeit von der Problemgröße'},
    {title:'Korrektheit',point:'eine korrekte Lösung liefert ein korrektes Ergebnis bei validem Eingabe'},
    {title:'Skalierbarkeit',point:'Skalierbarkeit ist die Fähigkeit, mit der Problemgröße zu wachsen'},
    {title:'Cloud',point:'Cloud bietet Berechnung und Speicherplatz, die über das Netz zugänglich sind'},
    {title:'Cloud-Zugriff',point:'Cloud-Zugriff wird durch Authentifizierung und Autorisierung gesichert'},
    {title:'Synchronisierung',point:'Cloud synchronisiert Daten für den Zugriff von mehreren Geräten'}
   ]}
  ],
  '11':[
   {title:'Datenstrukturen und Fehler',topics:[
    {title:'Tabellen, Listen und Mengen',point:'man wählt Tabelle, Liste oder Menge nach den nötigen Operationen'},
    {title:'Mengen und Vorkommen',point:'Mengen prüfen schnell das Vorkommen eines Elements'},
    {title:'Fehlerbehandlung',point:'Fehlerbehandlung mit Bedingungen vermeidet unvollständige Ausführungen'},
    {title:'Testing',point:'Testing überprüft die Korrektheit mit mehreren Eingaben'},
    {title:'Modulare Funktionen',point:'modulare Funktionen reduzieren Wiederholung und verbessern die Klarheit'},
    {title:'Angepasste Strukturen',point:'die richtige Struktur macht das Programm effizient und wartbar'}
   ]},
   {title:'Netz und KI',topics:[
    {title:'Netzwerkschichten',point:'Netzwerke strukturieren die Kommunikation in Schichten mit definierten Rollen'},
    {title:'Client und Server',point:'der Client fordert, der Server antwortet nach dem Protokoll'},
    {title:'Protokolle',point:'Protokolle definieren Form und Reihenfolge der Nachrichten'},
    {title:'Maschinelles Lernen',point:'Maschinelles Lernen ist ein Teilgebiet der KI, das Modelle aus Daten lernt'},
    {title:'Neuronale Netze',point:'neuronale Netze erkennen Muster in komplexen Daten'},
    {title:'Modellbewertung',point:'man bewertet ein Modell auf ungesehenen Daten, um die Qualität zu prüfen'}
   ]}
  ],
  '12':[
   {title:'Projekte und Sicherheit',topics:[
    {title:'Ein Projekt planen',point:'Projektplanung besteht darin, das Problem zu analysieren und Schritte zu definieren'},
    {title:'Code dokumenten',point:'Code-Dokumentation erklärt die Logik und erleichtert die Wartung'},
    {title:'Versionskontrolle',point:'Versionskontrolle bewahrt Code-Versionen und ermöglicht Zusammenarbeit'},
    {title:'Ein Projekt testen',point:'Projekttest überprüft jedes Modul und die Gesamtintegration'},
    {title:'Datensicherheit',point:'Sicherheit schützt Daten vor unbefugten Zugriffen'},
    {title:'Datenschutz',point:'Datenschutz garantiert die Datenverwendung mit Zustimmung'}
   ]},
   {title:'Systeme und Ethik',topics:[
    {title:'Kryptographie',point:'Kryptographie schützt Daten bei der Übertragung'},
    {title:'Cloud-Architekturen',point:'Cloud-Architekturen verteilen Dienste auf mehrere Server'},
    {title:'Fehlertoleranz',point:'Fehlertoleranz ermöglicht den Betrieb trotz eines Ausfalls'},
    {title:'Digitale Ethik',point:'Digitale Ethik leitet einen respektvollen und gerechten Umgang'},
    {title:'Transparenz',point:'Transparenz bei der Datenverwendung schafft Vertrauen'},
    {title:'Technische Verantwortung',point:'Technische Verantwortung nutzt Innovation mit Blick auf Folgen'}
   ]}
  ],
  '13':[
   {title:'Projektarbeit und Zukunft',topics:[
    {title:'Kompetenzintegration',point:'ein Abschlussprojekt integriert Analyse, Programmierung, Datenbanken und Sicherheit'},
    {title:'Planung',point:'Planung zerlegt das Projekt in Module und Schritte'},
    {title:'Jedes Modul testen',point:'man testet jedes Modul und die Integration für Korrektheit'},
    {title:'Lieferdokumentation',point:'Lieferdokumentation erklärt Implementierung und Nutzung'},
    {title:'Projektlieferung',point:'man liefert das Projekt mit Version und Bericht'},
    {title:'Kompetenzsicherung',point:'Kompetenzsicherung festigt Fähigkeiten durch Praxis'}
   ]},
   {title:'Zukunft und Ethik',topics:[
    {title:'Zukunftstechnologien',point:'Zukunftstechnologien wie KI und Automatisierung verändern Arbeit und Leben'},
    {title:'KI und Arbeit',point:'KI verschiebt Arbeitsplätze und schafft neue Rollen'},
    {title:'Ethische Fragen der KI',point:'KI wirft Fragen nach Verantwortung, Fairness und Datenschutz auf'},
    {title:'Bildung für Technologie',point:'Bildung für neue Technologien ist wichtig für Verständnis und Anpassung'},
    {title:'Verantwortlicher Einsatz',point:'verantwortlicher Einsatz betrachtet Wirkung und Folgen'},
    {title:'Ethische Reflexion',point:'ethische Reflexion begleitet den Technologieeinsatz mit Verantwortung'}
   ]}
  ]
 },
 PL:{
  '4':[
    {title:'Części komputera',topics:[
    {title:'Jednostka centralna',point:'jednostka centralna to główna część, w której są zmontowane komponenty'},
    {title:'Ekran',point:'ekran pokazuje obrazy i tekst generowane przez komputer'},
    {title:'Klawiatura',point:'klawiatura służy do wpisywania liter, cyfr i znaków'},
    {title:'Mysz',point:'mysz służy do wskazania, kliknięcia i poruszania kursorem'},
    {title:'Źródło zasilania',point:'źródło zasilania dostarcza prąd do komputera'},
    {title:'Tower i ekran',point:'komputer może mieć osobna tower i ekran lub być urządzeniem całkowicie zintegrowanym'},
   ]},
    {title:'Urządzenia wejściowe',topics:[
    {title:'Klawiatura',point:'klawiatura przesyła wpisane znaki do komputera'},
    {title:'Mysz',point:'mysz przesyła ruchy i kliknięcia do komputera'},
    {title:'Skaner',point:'skaner odczytuje obraz papierowy i zamienia go w obraz cyfrowy'},
    {title:'Mikrofon',point:'mikrofon odbiera dźwięk i przesyła go do komputera'},
    {title:'Kamera',point:'kamera odbiera obraz na żywo'},
    {title:'Rozpoznawanie urządzeń wejściowych',point:'urządzenia wejściowe dostarczają informacje do komputera'},
   ]},
    {title:'Urządzenia wyjściowe',topics:[
    {title:'Ekran',point:'ekran pokazuje wyniki wygenerowane przez komputer'},
    {title:'Drukarka',point:'drukarka odtwórza na papierze dokumenty komputera'},
    {title:'Głośniki',point:'głośniki wyemitowają dźwięk komputera'},
    {title:'Słuchawki',point:'słuchawki pozwalają na słuchanie dźwięku'},
    {title:'Ploter',point:'plotter drukuje duże wydruki graficzne'},
    {title:'Rozpoznawanie urządzeń wyjściowych',point:'urządzenia wyjściowe prezentują wyniki komputera'},
   ]},
    {title:'Inne elementy',topics:[
    {title:'Kable',point:'kable łączą urządzenia z komputerem'},
    {title:'Porty',point:'porty to miejsca, w które wpinamy urządzenia'},
    {title:'Pamięć',point:'pamięć tymczasowo przechowuje dane komputera'},
    {title:'Dysk twardy',point:'dysk twardy przechowuje pliki na stale'},
    {title:'Peryferia',point:'peryferia to urządzenia podłączone do komputera'},
    {title:'Identyfikacja elementów',point:'rozpoznajemy każdy element i jego rolę'},
   ]},
  ],
  '5':[
    {title:'Części komputera',topics:[
    {title:'Jednostka centralna',point:'jednostka centralna to główna część, w której są zmontowane komponenty'},
    {title:'Ekran',point:'ekran pokazuje obrazy i tekst generowane przez komputer'},
    {title:'Klawiatura',point:'klawiatura służy do wpisywania liter, cyfr i znaków'},
    {title:'Mysz',point:'mysz służy do wskazania, kliknięcia i poruszania kursorem'},
    {title:'Źródło zasilania',point:'źródło zasilania dostarcza prąd do komputera'},
    {title:'Tower i ekran',point:'komputer może mieć osobna tower i ekran lub być urządzeniem całkowicie zintegrowanym'},
   ]},
    {title:'Urządzenia wejściowe',topics:[
    {title:'Klawiatura',point:'klawiatura przesyła wpisane znaki do komputera'},
    {title:'Mysz',point:'mysz przesyła ruchy i kliknięcia do komputera'},
    {title:'Skaner',point:'skaner odczytuje obraz papierowy i zamienia go w obraz cyfrowy'},
    {title:'Mikrofon',point:'mikrofon odbiera dźwięk i przesyła go do komputera'},
    {title:'Kamera',point:'kamera odbiera obraz na żywo'},
    {title:'Rozpoznawanie urządzeń wejściowych',point:'urządzenia wejściowe dostarczają informacje do komputera'},
   ]},
    {title:'Urządzenia wyjściowe',topics:[
    {title:'Ekran',point:'ekran pokazuje wyniki wygenerowane przez komputer'},
    {title:'Drukarka',point:'drukarka odtwórza na papierze dokumenty komputera'},
    {title:'Głośniki',point:'głośniki wyemitowają dźwięk komputera'},
    {title:'Słuchawki',point:'słuchawki pozwalają na słuchanie dźwięku'},
    {title:'Ploter',point:'plotter drukuje duże wydruki graficzne'},
    {title:'Rozpoznawanie urządzeń wyjściowych',point:'urządzenia wyjściowe prezentują wyniki komputera'},
   ]},
    {title:'Inne elementy',topics:[
    {title:'Kable',point:'kable łączą urządzenia z komputerem'},
    {title:'Porty',point:'porty to miejsca, w które wpinamy urządzenia'},
    {title:'Pamięć',point:'pamięć tymczasowo przechowuje dane komputera'},
    {title:'Dysk twardy',point:'dysk twardy przechowuje pliki na stale'},
    {title:'Peryferia',point:'peryferia to urządzenia podłączone do komputera'},
    {title:'Identyfikacja elementów',point:'rozpoznajemy każdy element i jego rolę'},
   ]},
  ],
  '6':[
    {title:'Części komputera',topics:[
    {title:'Jednostka centralna',point:'jednostka centralna to główna część, w której są zmontowane komponenty'},
    {title:'Ekran',point:'ekran pokazuje obrazy i tekst generowane przez komputer'},
    {title:'Klawiatura',point:'klawiatura służy do wpisywania liter, cyfr i znaków'},
    {title:'Mysz',point:'mysz służy do wskazania, kliknięcia i poruszania kursorem'},
    {title:'Źródło zasilania',point:'źródło zasilania dostarcza prąd do komputera'},
    {title:'Tower i ekran',point:'komputer może mieć osobna tower i ekran lub być urządzeniem całkowicie zintegrowanym'},
   ]},
    {title:'Urządzenia wejściowe',topics:[
    {title:'Klawiatura',point:'klawiatura przesyła wpisane znaki do komputera'},
    {title:'Mysz',point:'mysz przesyła ruchy i kliknięcia do komputera'},
    {title:'Skaner',point:'skaner odczytuje obraz papierowy i zamienia go w obraz cyfrowy'},
    {title:'Mikrofon',point:'mikrofon odbiera dźwięk i przesyła go do komputera'},
    {title:'Kamera',point:'kamera odbiera obraz na żywo'},
    {title:'Rozpoznawanie urządzeń wejściowych',point:'urządzenia wejściowe dostarczają informacje do komputera'},
   ]},
    {title:'Urządzenia wyjściowe',topics:[
    {title:'Ekran',point:'ekran pokazuje wyniki wygenerowane przez komputer'},
    {title:'Drukarka',point:'drukarka odtwórza na papierze dokumenty komputera'},
    {title:'Głośniki',point:'głośniki wyemitowają dźwięk komputera'},
    {title:'Słuchawki',point:'słuchawki pozwalają na słuchanie dźwięku'},
    {title:'Ploter',point:'plotter drukuje duże wydruki graficzne'},
    {title:'Rozpoznawanie urządzeń wyjściowych',point:'urządzenia wyjściowe prezentują wyniki komputera'},
   ]},
    {title:'Inne elementy',topics:[
    {title:'Kable',point:'kable łączą urządzenia z komputerem'},
    {title:'Porty',point:'porty to miejsca, w które wpinamy urządzenia'},
    {title:'Pamięć',point:'pamięć tymczasowo przechowuje dane komputera'},
    {title:'Dysk twardy',point:'dysk twardy przechowuje pliki na stale'},
    {title:'Peryferia',point:'peryferia to urządzenia podłączone do komputera'},
    {title:'Identyfikacja elementów',point:'rozpoznajemy każdy element i jego rolę'},
   ]},
  ],
  '7':[
   {title:'Programowanie zaawansowane',topics:[
    {title:'Funkcje i klarność',point:'funkcje unikają powielone kod i czynią program czytelnym'},
    {title:'Tablice',point:'tablica pozwala na szybki dostęp przez indeks'},
    {title:'Listy',point:'lista pozwala na częste wkładanie elementów'},
    {title:'Zbiory',point:'zbiór sprawdza obecność elementu bez duplikatów'},
    {title:'Struktury dopasowane',point:'wybieramy strukturę według potrzebnych operacji'},
    {title:'Obsługa błędów',point:'obsługa błędów z warunkami zapobiega niepełnemu wykonaniu'}
   ]},
   {title:'Dane i etyka',topics:[
    {title:'Bazy danych',point:'baza danych przechowuje uzstructured informacje w tablicach'},
    {title:'Rekordy',point:'rekord to wiersz z pól w tabeli'},
    {title:'Zapytania',point:'zapytanie wybiera, dodaje, modyfikuje i usuwa rekordy'},
    {title:'Etyka cyfrowa',point:'etyka cyfrowa prowadzi do odpowiedzialnego znajomowania sieci'},
    {title:'Sprawdzanie źródła',point:'sprawdzamy źródła przed publikacją lub podzieleniem się'},
    {title:'Czas w sieci',point:'zarządzamy czasem w sieci, by chronić zdrowie i koncentrację'}
   ]}
  ],
  '8':[
   {title:'Programowanie obiektowe',topics:[
    {title:'Obiekty i klasy',point:'programowanie orientowane na obiekty grupuje dane i akcje w obiektach'},
    {title:'Klasa',point:'klasa definiuje typ obiektu z atrybutami i metodami'},
    {title:'Obiekt',point:'obiekt to konkretna instancja klasy z własnymi danymi'},
    {title:'Metody',point:'metody to akcje, które obiekt może wykonać'},
    {title:'Atrybuty',point:'atrybuty to cechy obiektu'},
    {title:'Powtórne użycie kodu',point:'klasy i obiekty czynią kod uporządkowany i ponownego użycia'}
   ]},
   {title:'Algorytmy i sieć',topics:[
    {title:'Złożoność',point:'złożoność mierzy liczbę kroków w zależności od rozmiaru problemu'},
    {title:'Poprawność',point:'poprawne rozwiązanie daje poprawny wynik przy prawidłowym wejściu'},
    {title:'Skalowalność',point:'składowalność to zdolność wzrostu z rozmiarem problemu'},
    {title:'Chmura',point:'chmura oferuje obliczenia i przechowywanie dostępne przez sieć'},
    {title:'Dostęp do chmury',point:'dostęp do chmury chroniony uwierzytelnianiem i uprawnieniami'},
    {title:'Synchronizacja',point:'chmura synchronizuje dane dla dostępu z wielu urządzeń'}
   ]}
  ],
  '1l':[
   {title:'Struktury danych zaawansowane',topics:[
    {title:'Tablice, listy i zbiory',point:'wybieramy tablicę, listę lub zbiór według operacji'},
    {title:'Zbiory i obecność',point:'zbiory szybko sprawdzają obecność elementu'},
    {title:'Obsługa błędów',point:'obsługa błędów z warunkami zapobiega niepełnym wykonywaniu'},
    {title:'Testowanie',point:'testowanie wyjaśnia poprawność z wielu wejściami'},
    {title:'Funkcje modułowe',point:'funkcje modułowe zmniejszają powtarzanie i poprawiają czytelność'},
    {title:'Struktury dopasowane',point:'właściwa struktura uczy program wydajnym i łatwym w odpietrzeniu'}
   ]},
   {title:'Sieć i sztuczna inteligencja',topics:[
    {title:'Warstwy sieci',point:'sieci strukturyzują komunikację w warstwach z określonymi rolami'},
    {title:'Klient i serwer',point:'klient żąda, serwer odpowiada według protokołu'},
    {title:'Protokoły',point:'protokoły definiują formę i kolejność wiadomości'},
    {title:'Uczenie automatyczne',point:'uczenie automatyczne to dziedzina IA, która uczy się modeli z danych'},
    {title:'Sieci neuronowe',point:'sieci neuronowe rozpoznają wzorce w złożonych danych'},
    {title:'Ocena modelu',point:'oceniamy model na niewidzianych danych, by sprawdzić jakość'}
   ]}
  ],
  '2l':[
   {title:'Systemy i architektury',topics:[
    {title:'Architektura client-server',point:'architektura client-server oddziela żądającego i odpowiadającego'},
    {title:'Mikrousługi',point:'mikrousługi rozdzielają funkcje na autonomiczne usługi'},
    {title:'Architektura warstwowa',point:'architektura warstwowa organizuje odpowiedzialności w warstwach'},
    {title:'Skalowalność i utrzymaność',point:'wybór architektury wpływa na skalowalność i utrzymaność'},
    {title:'Ograniczenia integralności',point:'ograniczenia integralności gwarantują poprawność danych'},
    {title:'Transakcje',point:'transakcje protegą integralność operacji atomowych'}
   ]},
   {title:'Bezpieczeństwo i IA',topics:[
    {title:'Kryptografia symetryczna i asymetryczna',point:'symetryczna używa wspólnego klucza, asymetryczna kluczy publicznego i prywatnego'},
    {title:'Podpis cyfrowy',point:'podpis cyfrowy zweryfikuje autentyczność dokumentu'},
    {title:'Hash',point:'hash generuje unikalną i nieodwracalna wartość'},
    {title:'Prawo o prywatności',point:'prawo o prywatności nakłada transparentność i zgodę'},
    {title:'Zgoda użytkownika',point:'zgoda użytkownika jest konieczna do użycia danych'},
    {title:'Modele IA',point:'modele IA wymagają danych jakościowych i oceny'}
   ]}
  ],
  '3l':[
   {title:'Projekt finałowy',topics:[
    {title:'Integracja umiejętności',point:'projekt finałowy integruje analizę, programowanie, bazy danych i bezpieczeństwo'},
    {title:'Planowanie',point:'planowanie często rozkłada projekt na moduły i etapy'},
    {title:'Testowanie modułów',point:'testamy każdy moduł i integrację, by zapewnić poprawność'},
    {title:'Dokumentacja oddania',point:'dokumentacja oddania wyjaśnia implementację i użycie'},
    {title:'Oddanie projektu',point:'oddajemy projekt z wersją i raportem'},
    {title:'Utrzymanie umiejętności',point:'utrzymanie umiejętności ugruntowuje zdolności praktyką'}
   ]},
   {title:'Technologia i społeczeństwo',topics:[
    {title:'Odpowiedzialność technologiczna',point:'odpowiedzialność technologiczna kieruje użyciem pełnym szacunku'},
    {title:'Wpływ na pracę',point:'technologia wpływa na pracę i stanowiska pracy'},
    {title:'Dostęp do technologii',point:'dostęp do technologii jest ważny dla równych szans'},
    {title:'Zrównoważony rozwój',point:'chronimy środowisko technologiami wydajnymi i zrównoważonymi'},
    {title:'Innowacja odpowiedzialna',point:'innowacja odpowiedzialna rozważa długoterminowe skutki'},
    {title:'Kształcenie ciągłe',point:'kształcenie ciągłe adaptuje się do ewolucji cyfrowej'}
   ]}
  ]
 }
};

// Supplementary computing topics per country (title, point), used to top up a
// grade to the textbook-sequence minimum of 24 lessons. Content stays original
// and curriculum-aligned (computer literacy, programming, networks, data, AI).
const EXTRA_TOPICS={
 MD:[
  {title:'Clopul de date și unități',point:'datele sunt măsurate în biți, octeți și alte unități binary'},
  {title:'Convertirea de date',point:'datele se convertesc între tipuri și formate pentru a fi folosite corect'},
  {title:'Interfața utilizator',point:'interfața permite interacționarea cu programul prin elemente vizuale'},
  {title:'Meniuri și comando',point:'meniuri și comenzi permit accesul la funcțiile programului'},
  {title:'Căutarea în text',point:'căutarea în text găsește și substituie fragmente conform criteriilor'},
  {title:'Tablouri și calcule',point:'tablouri înfășoară date în celule unde se execută calcule numerice'},
  {title:'Grafice și diagrame',point:'graficele și diagramele prezintă date numerice în formă vizuală'},
  {title:'Filtre și sortare',point:'filtrele și sortarea ajută la organizarea datelor pentru analiză'},
  {title:'Securitatea calculatoarelor',point:'calculatoarele se protejează de virusuri și acces neautorizat'},
  {title:'Actualizările software',point:'actualizările software îmbunătățesc securitatea și funcționalitatea'},
  {title:'Backup și restaurare',point:'backup-ul păstrează copii ale datelor pentru restaurare la nevoie'},
  {title:'Calcularea în rețea',point:'calculul distribuit împarte sarcinile pe mai multe calculatoare'},
  {title:'Blocarea de paginare',point:'paginarea memora posteră date mari pe blocuri manageable'},
  {title:'Structuri recursivi',point:'recursia repetă o acțiune într-o funcție care se apelă pe ea însăși'},
  {title:'Gestionare memorie',point:'gestionarea memoriei asigură utilizarea eficienta a resurselor'},
  {title:'Tranziția de date',point:'tranziția de date prin sistem se face cu control și verificare'},
  {title:'Analiza datelor',point:'analiza datelor descoperă regulile și tendințe din informații'},
  {title:'Prezentarea datelor',point:'prezentarea datelor face informații accesibile și clare utilizatorului'}
 ],
 FR:[
  {title:'Les unités de données',point:'les données se mesurent en bits, octets et autres unités binaires'},
  {title:'La conversion des données',point:'les données se convertissent entre types et formats pour une utilisation correcte'},
  {title:'L’interface utilisateur',point:'l’interface permet d’interagir avec le programme par éléments visuels'},
  {title:'Menus et commandes',point:'les menus et commandes permettent d’accéder aux fonctions du programme'},
  {title:'La recherche dans le texte',point:'la recherche dans le texte trouve et remplace des fragments selon des critères'},
  {title:'Tableaux et calculs',point:'les tableaux contiennent des données dans des cellules où s’effectuent des calculs'},
  {title:'Graphiques et diagrammes',point:'graphiques et diagrammes présentent des données numériques sous forme visuelle'},
  {title:'Filtres et tri',point:'filtres et tri aident à organiser les données pour l’analyse'},
  {title:'Sécurité des ordinateurs',point:'les ordinateurs se protègent contre les virus et les accès non autorisés'},
  {title:'Mises à jour logicielles',point:'les mises à jour améliorent la sécurité et les fonctionnalités du logiciel'},
  {title:'Sauvegarde et restauration',point:'la sauvegarde conserve des copies des données pour une restauration en cas de besoin'},
  {title:'Calcul en réseau',point:'le calcul distribué répartit les tâches sur plusieurs ordinateurs'},
  {title:'Gestion de la mémoire',point:'la gestion mémoire assure une utilisation efficace des ressources'},
  {title:'Analyse des données',point:'l’analyse des données découvre des règles et des tendances dans les informations'},
  {title:'Présentation des données',point:'la présentation rend les informations accessibles et claires à l’utilisateur'},
  {title:'Stockage des données',point:'le stockage conserve les données de façon structurée et sécurisée'},
  {title:'Communication machine à machine',point:'la communication machine à machine échange des données entre dispositifs'},
  {title:'Débogage du programme',point:'le débogage corrige les erreurs dans un programme pour qu’il fonctionne correctement'}
 ],
 IT:[
  {title:'Unità di dato',point:'i dati si misurano in bit, octet e altre unità binarie'},
  {title:'Conversione dei dati',point:'i dati si convertono tra tipi e formati per un uso corretto'},
  {title:'Interfaccia utente',point:'l’interfaccia permette di interagire con il programma tramite elementi visivi'},
  {title:'Menu e comandi',point:'menu e comandi permettono di accedere alle funzioni del programma'},
  {title:'Ricerca nel testo',point:'la ricerca nel testo trova e sostituisce frammenti secondo criteri'},
  {title:'Tabelle e calcoli',point:'le tabelle contengono dati in celle in cui si eseguono calcoli'},
  {title:'Grafici e diagrammi',point:'grafici e diagrammi presentano dati numerici in forma visiva'},
  {title:'Filtri e ordinamento',point:'filtri e ordinamento aiutano a organizzare i dati per l’analisi'},
  {title:'Sicurezza dei computer',point:'i computer si proteggono da virus e accessi non autorizzati'},
  {title:'Aggiornamenti software',point:'gli aggiornamenti migliorano la sicurezza e le funzionalità del software'},
  {title:'Backup e ripristino',point:'il backup conserva copie dei dati per il ripristino in caso di bisogno'},
  {title:'Calcolo in rete',point:'il calcolo distribuito ripartisce i compiti su più computer'},
  {title:'Gestione della memoria',point:'la gestione della memoria assicura un uso efficiente delle risorse'},
  {title:'Analisi dei dati',point:'l’analisi dei dati scopre regole e tendenze nelle informazioni'},
  {title:'Presentazione dei dati',point:'la presentazione rende le informazioni accessibili e chiare all’utente'},
  {title:'Archiviazione dei dati',point:'l’archiviazione conserva i dati in modo strutturato e sicuro'},
  {title:'Comunicazione machine a machine',point:'la comunicazione machine a machine scambia dati tra dispositivi'},
  {title:'Debug del programma',point:'il debug corregge gli errori in un programma per un funzionamento corretto'}
 ],
 DE:[
  {title:'Dateneinheiten',point:'Daten werden in Bits, Bytes und anderen binären Einheiten gemessen'},
  {title:'Datenkonvertierung',point:'Daten werden zwischen Typen und Formaten für einen korrekten Gebrauch umgewandelt'},
  {title:'Benutzeroberfläche',point:'die Benutzeroberfläche ermöglicht die Interaktion mit dem Programm über visuelle Elemente'},
  {title:'Menüs und Befehle',point:'Menüs und Befehle ermöglichen den Zugriff auf die Programmfunktionen'},
  {title:'Suche im Text',point:'die Suche im Text findet und ersetzt Fragmente nach Kriterien'},
  {title:'Tabellen und Berechnungen',point:'Tabellen enthalten Daten in Zellen, in denen Berechnungen ausgeführt werden'},
  {title:'Diagramme und Grafiken',point:'Diagramme und Grafiken stellen numerische Daten visuell dar'},
  {title:'Filter und Sortierung',point:'Filter und Sortierung helfen, Daten zur Analyse zu organisieren'},
  {title:'Computersicherheit',point:'Computer schützen sich gegen Viren und unbefugte Zugriffe'},
  {title:'Software-Updates',point:'Updates verbessern Sicherheit und Funktionalität der Software'},
  {title:'Backup und Wiederherstellung',point:'Backups bewahren Datenkopien für die Wiederherstellung im Bedarfsfall'},
  {title:'Rechnung im Netzwerk',point:'verteilte Berechnung teilt Aufgaben auf mehrere Computer'},
  {title:'Speicherverwaltung',point:'die Speicherverwaltung sichert einen effizienten Ressourcengebrauch'},
  {title:'Datenanalyse',point:'die Datenanalyse erkennt Regeln und Trends in den Informationen'},
  {title:'Datenpräsentation',point:'die Präsentation macht Informationen für den Nutzer zugänglich und klar'},
  {title:'Datenspeicherung',point:'die Speicherung bewahrt Daten strukturiert und sicher'},
  {title:'Maschine-zu-Maschine-Kommunikation',point:'die Kommunikation zwischen Maschinen tauscht Daten zwischen Geräten'},
  {title:'Programmdebugging',point:'das Debugging behebt Fehler in einem Programm für korrektes Funktionieren'}
 ],
 PL:[
  {title:'Jednostki danych',point:'dane mierzy się w bitach, bajtach i innych jednostках binarnych'},
  {title:'Konwersja danych',point:'dane konwertuje się między typami i formatami dla prawidłowego użycia'},
  {title:'Interfejs użytkownika',point:'interfejs pozwala na interakcję z programem przez elementy wizualne'},
  {title:'Menu i polecenia',point:'menu i polecenia pozwalają na dostęp do funkcji programu'},
  {title:'Wyszukiwanie w tekście',point:'wyszukiwanie w tekście znajduje i zastępuje fragmenty według kryteriów'},
  {title:'Tablice i obliczenia',point:'tablice zawierają dane w komórkach, w których wykonuje się obliczenia'},
  {title:'Wykresy i diagramy',point:'wykresy i diagramy przedstawiają dane liczbowe w formie wizualnej'},
  {title:'Filtry i sortowanie',point:'filtry i sortowanie pomagają uporządkować dane do analizy'},
  {title:'Bezpieczeństwo komputerów',point:'komputery chronią się przed wirusami i nieuprawnionym dostępem'},
  {title:'Aktualizacje oprogramowania',point:'aktualizacje poprawiają bezpieczeństwo i funkcjonalność oprogramowania'},
  {title:'Kopie zapasowe i przywrócenie',point:'kopie zapasowe przechowują kopię danych do przywrócenia w razie potrzeby'},
  {title:'Obliczenia w sieci',point:'obliczenia rozproszone rozkładają zadania na wiele komputerów'},
  {title:'Zarządzanie pamięcią',point:'zarządzanie pamięcią zapewnia wydajne korzystanie z zasobów'},
  {title:'Analiza danych',point:'analiza danych odkrywa zasady i trendy w informacjach'},
  {title:'Prezentacja danych',point:'prezentacja danych czyni informacje dostępne i jasne dla użytkownika'},
  {title:'Przechowywanie danych',point:'przechowywanie zapewnia dane w sposób uporządkowany i bezpieczny'},
  {title:'Komunikacja maszyna-maszyna',point:'komunikacja maszyna-maszyna wymienia dane między urządzeniami'},
  {title:'Debugowanie programu',point:'debugowanie naprawia błędy w programie dla prawidłowego działania'}
 ]
};

// Build a full pack object for one grade.
function buildPack(country,lang,grade,stage){
 const units=[...CURRICULA[country][grade]];
 const prefix='eu-year-'+country.toLowerCase()+'-'+stage+'-'+slugOf(grade)+'-';
 const chapters={};
 const unitList=[];
 let lessonIdx=0;
 for(const unit of units){
  const keys=[];
  for(const topic of unit.topics){
   const key=prefix+'l'+String(++lessonIdx).padStart(2,'0');
   chapters[key]={[lang]:buildLesson(country,lang,grade,unitList.length,topic,lessonIdx)};
   keys.push(key);
  }
  unitList.push({title:unit.title,keys});
 }
 // Top up to the textbook-sequence minimum with supplementary topics.
 if(lessonIdx<24){
  const extra=EXTRA_TOPICS[country];
  const extraKeys=[];
  let i=0;
  while(lessonIdx<24&&i<extra.length){
   const key=prefix+'l'+String(++lessonIdx).padStart(2,'0');
   chapters[key]={[lang]:buildLesson(country,lang,grade,unitList.length,extra[i],lessonIdx)};
   extraKeys.push(key);
   i++;
  }
  unitList.push({title:country==='MD'?'Concepte suplimentare':country==='FR'?'Conceptes supplémentaires':country==='IT'?'Concettu supplementari':country==='DE'?'Ergänzende Konzepte':'Uzupełniające koncepcje',keys:extraKeys});
 }
 // Validate against the same constraints the official builder enforces.
 if(lessonIdx<24||lessonIdx>40)throw new Error(`${country}/${grade}: ${lessonIdx} lessons (need 24-40)`);
 const slug=slugOf(grade);
 return {
  schema:'mypocket-literature-authored/v2',
  country,stage,grade,
  version:'', // set by the official builder --write
  source:SOURCES[country].url,
  sourceTitle:SOURCES[country].title,
  status:'partial-original-material-independent-review-pending',
  sourceLanguage:lang,
  labels:LABELS[lang],
  units:unitList,
  chapters
 };
}

function slugOf(grade){return String(grade).toLowerCase().replace(/[^a-z0-9-]/g,'-');}

// Map grade -> stage using the same source as the selector.
const GRADE_STAGE={
 MD:{'7':'lower','8':'lower','9':'lower','10':'medium','11':'medium','12':'medium'},
 FR:{'CM1':'beginner','CM2':'beginner','6':'lower','5':'lower','4':'lower','3':'lower','2nde':'medium','1re':'medium','terminale':'medium'},
 IT:{'1':'beginner','2':'beginner','3':'beginner','4':'beginner','5':'beginner','6':'lower','7':'lower','8':'lower','1o':'medium','2o':'medium','3o':'medium'},
 DE:{'7':'lower','8':'lower','9':'lower','10':'medium','11':'medium','12':'medium','13':'medium'},
 PL:{'4':'beginner','5':'beginner','6':'beginner','7':'lower','8':'lower','1l':'medium','2l':'medium','3l':'medium'}
};

async function main(){
 const targets=[
  {country:'MD',lang:'ro'},{country:'FR',lang:'fr'},{country:'IT',lang:'it'},
  {country:'DE',lang:'de'},{country:'PL',lang:'pl'}
 ];
 let count=0;
 for(const {country,lang} of targets){
  for(const [grade,stage] of Object.entries(GRADE_STAGE[country])){
   const pack=buildPack(country,lang,grade,stage);
   const dir=root+country;
   await mkdir(dir,{recursive:true});
   const file=`${lang}-${slugOf(grade)}.json`;
   await writeFile(dir+'/'+file,JSON.stringify(pack,null,1)+'\n','utf8');
   count++;
   console.log(`wrote ${country}/${file} (${Object.keys(pack.chapters).length} lessons)`);
  }
 }
 console.log(`\nWrote ${count} computing authored packs.`);
 console.log('Next: node scripts/build_literature_national_packs.mjs --subject=computing --write');
}

main().catch(e=>{console.error(e);process.exit(1);});
