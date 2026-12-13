// Original VMBO 4 mathematics examples based on the current 2027 CvTE exam syllabus.
// The syllabus has BB, KB and GT variants; these shared examples are not a
// track-specific exam course and do not reproduce official exam questions.
export const NETHERLANDS_VMBO_2027_SOURCE =
  'https://www.examenblad.nl/2027/vmbo-gl/documenten/syllabus-wiskunde-vmbo-2027';

const FRAME = 'Țările de Jos · VMBO, anul 4. Exemple originale pentru competențele comune din syllabus-ul CvTE Wiskunde VMBO, examen 2027 (WI/K/3–8). Syllabus-ul diferențiază BB, KB și GT; aceste exerciții nu sunt calibrate separat pe traseu, nu reproduc subiecte oficiale și nu certifică acoperirea completă a examenului.';

const bank = {
  'number-relations': [
    ['Procentul dintr-o ofertă', 'Find a percentage in a sale', 'Un procent înseamnă o parte din 100. Pentru a afla 15% dintr-un preț, putem calcula 0,15 × prețul inițial.', '15% = 0,15', 'O geacă costă 80 €. Reducerea este 15% × 80 = 0,15 × 80 = 12 €. Prețul nou este 80 − 12 = 68 €.', 'O bicicletă costă 240 €. Prețul scade cu 12%. Calculează reducerea și prețul nou.', 'Reducerea este 0,12 × 240 = 28,80 €. Prețul nou este 211,20 €.', 'A scădea 12 din preț în loc de 12% din preț.'],
    ['Compară două rapoarte', 'Compare two ratios', 'Un raport compară mărimi. Pentru comparație, transformăm rapoartele în aceeași formă: fracție, număr zecimal sau procent.', '3 : 5 = 3/5 = 0,6 = 60%', 'Un amestec A are 3 părți sirop la 5 părți apă; B are 4 părți sirop la 7 părți apă. 3/5 = 0,60, iar 4/7 ≈ 0,571. A este mai concentrat.', 'Care amestec este mai concentrat: 2 părți suc la 3 părți apă sau 3 părți suc la 5 părți apă?', '2/3 ≈ 0,667; 3/5 = 0,6. Primul amestec este mai concentrat.', 'Compararea doar a numerelor din raport fără a ține cont de numitor.'],
    ['Fracții și numere zecimale în context', 'Fractions and decimals in context', 'O fracție poate reprezenta o parte dintr-un întreg sau o împărțire. Alege forma care face comparația și calculul clar.', '3/4 = 0,75', 'O rețetă cere 3/4 litru de lapte. Avem 0,6 litru. Diferența este 0,75 − 0,60 = 0,15 litru.', 'Un rezervor este plin în proporție de 2/5. Scrie proporția ca număr zecimal și procent.', '2/5 = 0,4 = 40%.', 'A transforma numărătorul și numitorul separat în zecimale, fără a calcula raportul.']
  ],
  measurement: [
    ['Transformă unități de lungime', 'Convert length units', 'În sistemul metric, fiecare pas între mm, cm, m și km schimbă unitatea printr-un factor de 10, 100 sau 1000.', '1 km = 1000 m; 1 m = 100 cm', 'O pistă are 1,8 km. În metri: 1,8 × 1000 = 1800 m.', 'O rolă are 275 cm de cablu. Câți metri și centimetri înseamnă?', '275 cm = 2 m și 75 cm = 2,75 m.', 'Mutarea virgulei în direcția greșită la trecerea spre o unitate mai mică.'],
    ['Viteză, timp și distanță', 'Speed, time and distance', 'La viteză constantă, distanța este viteza înmulțită cu timpul. Verifică unitățile înainte de calcul.', 'd = v × t', 'Un autobuz merge 60 km/h timp de 1,5 h. Distanța este 60 × 1,5 = 90 km.', 'Un scuter merge 18 km în 30 de minute. Care este viteza medie în km/h?', '30 minute = 0,5 h; 18 ÷ 0,5 = 36 km/h.', 'Folosirea minutelor ca și cum ar fi ore întregi.'],
    ['Estimare și precizie', 'Estimate and precision', 'Estimează înainte de calcul și raportează rezultatul cu precizia potrivită instrumentului și situației.', 'eroare absolută = |măsurare − valoare de referință|', 'O placă măsoară 1,98 m, iar pragul are 2,00 m. Diferența este 0,02 m = 2 cm; verifică dacă există spațiu pentru montaj.', 'Un drum are 4,86 km. Rotunjește la o zecimală și explică dacă rotunjirea în sus poate schimba o limită de 4,8 km.', '4,86 km ≈ 4,9 km; pentru verificarea limitei trebuie folosită valoarea exactă, nu valoarea rotunjită.', 'Rotunjirea prea devreme și apoi folosirea valorii rotunjite pentru o decizie de limită.']
  ],
  geometry: [
    ['Arie și perimetru', 'Area and perimeter', 'Perimetrul măsoară conturul; aria măsoară suprafața. Folosește unități liniare pentru perimetru și unități pătrate pentru arie.', 'A dreptunghi = lungime × lățime; P = 2(lungime + lățime)', 'O cameră are 4,2 m pe 3 m. Aria este 12,6 m², iar perimetrul este 14,4 m.', 'Un panou dreptunghiular are 2,4 m pe 1,5 m. Calculează aria și perimetrul.', 'Aria = 3,6 m²; perimetrul = 7,8 m.', 'Scrierea ariei în metri, nu în metri pătrați.'],
    ['Scara pe un plan', 'Scale on a plan', 'Scara arată raportul dintre distanța desenată și distanța reală. Păstrează aceeași unitate în ambele mărimi.', 'scara 1 : 100 înseamnă 1 cm pe plan = 100 cm în realitate', 'Un perete are 4,5 cm pe un plan la scara 1:100. Lungimea reală este 4,5 × 100 = 450 cm = 4,5 m.', 'Pe o hartă la scara 1:25 000, două puncte sunt la 3 cm. Ce distanță reală le separă?', '3 × 25 000 = 75 000 cm = 750 m.', 'Amestecarea centimetrilor de pe plan cu kilometrii fără conversie.'],
    ['Volum și capacitate', 'Volume and capacity', 'Volumul unui cuboid se calculează din trei dimensiuni. Un litru corespunde unui decimetru cub.', 'V = lungime × lățime × înălțime; 1 dm³ = 1 l', 'O cutie are 40 cm × 30 cm × 20 cm. Volumul este 24 000 cm³ = 24 dm³ = 24 l.', 'Un recipient măsoară 25 cm × 20 cm × 12 cm. Câți litri încap, dacă este umplut complet?', 'Volumul este 6000 cm³ = 6 dm³ = 6 l.', 'Conversia cm³ în litri fără a împărți la 1000.']
  ],
  algebra: [
    ['Înlocuiește o variabilă într-o formulă', 'Substitute into a formula', 'O formulă leagă mărimi. Înlocuiește variabila cu valoarea dată și calculează respectând ordinea operațiilor.', 'C = 2,50 + 0,18n', 'O călătorie costă 2,50 € pornire și 0,18 € pe kilometru. Pentru 12 km: C = 2,50 + 0,18 × 12 = 4,66 €.', 'Un abonament costă 7 € plus 0,35 € pentru fiecare zi de închiriere. Calculează costul pentru 8 zile.', '7 + 0,35 × 8 = 9,80 €.', 'Adunarea costului pe unitate înainte de a-l înmulți cu numărul de unități.'],
    ['Rezolvă o ecuație liniară', 'Solve a linear equation', 'O ecuație rămâne echivalentă dacă aplicăm aceeași operație ambelor părți. Scopul este să izolăm variabila.', '3x + 5 = 20', 'Scădem 5: 3x = 15. Împărțim la 3: x = 5. Verificare: 3 × 5 + 5 = 20.', 'Rezolvă 4x − 7 = 21 și verifică rezultatul.', '4x = 28, deci x = 7. Verificare: 28 − 7 = 21.', 'Schimbarea unui termen de parte fără a efectua operația inversă pe ambele părți.'],
    ['Reprezintă o relație cu un tabel', 'Represent a relation in a table', 'Un tabel poate arăta cum se schimbă o valoare când variabila independentă crește. Caută diferențe constante sau o regulă.', 'y = 2x + 3', 'Pentru x = 0, 1, 2 obținem y = 3, 5, 7. Diferența este 2 de fiecare dată, deci relația este liniară.', 'Completează y = 4x − 1 pentru x = 0, 2 și 5.', 'y = −1, 7 și 19.', 'Confundarea valorii lui x cu valoarea lui y sau omiterea termenului constant.']
  ],
  functions: [
    ['Desenează o dreaptă din tabel', 'Plot a line from a table', 'Perechile dintr-un tabel devin puncte (x,y). Marchează axele și scara, apoi unește punctele dacă relația este liniară.', 'y = 3x + 2', 'Pentru x = 0 și 2 obținem punctele (0,2) și (2,8). Dreapta urcă 6 unități când x crește cu 2.', 'Pentru y = 2x − 1, calculează trei puncte folosind x = 0, 1 și 3.', 'Punctele sunt (0,−1), (1,1) și (3,5).', 'Așezarea lui x pe axa verticală fără să schimbi ordinea perechii.'],
    ['Compară două tarife liniare', 'Compare two linear tariffs', 'Două tarife liniare pot fi comparate prin costul inițial și costul pe unitate. Punctul de intersecție arată când costurile sunt egale.', 'A: C = 5 + 2n; B: C = 11 + n', 'Egalăm: 5 + 2n = 11 + n, deci n = 6. La 6 unități, ambele costă 17 €.', 'Tariful A este 3 € pornire și 1,50 € pe zi; B este 9 € pornire și 0,75 € pe zi. După câte zile sunt egale?', '3 + 1,5d = 9 + 0,75d, deci 0,75d = 6 și d = 8 zile.', 'A alege tariful cu pornirea mai mică fără a compara durata totală.'],
    ['Interpretează panta într-un context', 'Interpret slope in context', 'Într-o formulă liniară y = ax + b, panta a arată schimbarea lui y pentru fiecare unitate în plus a lui x. Interpretarea depinde de unități.', 'a = (y₂ − y₁) / (x₂ − x₁)', 'Un rezervor conține 80 l și pierde 4 l pe minut: V = 80 − 4t. Panta −4 înseamnă că volumul scade cu 4 l/min.', 'Un taxi parcurge 12 km și costul crește de la 8 € la 26 €. Care este creșterea costului pe kilometru?', '(26 − 8) ÷ 12 = 1,50 €/km.', 'A trata panta ca valoare inițială, nu ca schimbare pe unitatea x.']
  ],
  statistics: [
    ['Citește și compară diagrame', 'Read and compare charts', 'Verifică titlul, axele, unitățile și scara unei diagrame înainte de a compara valorile. O scară trunchiată poate exagera diferențele.', 'diferență absolută = valoare A − valoare B', 'Un grafic arată 42 de călătorii luni și 56 marți. Creșterea este 14 călătorii, nu „aproape dublu”.', 'Un tabel arată 18, 24 și 30 de vizitatori în trei zile. Care este creșterea totală de la prima la ultima zi?', '30 − 18 = 12 vizitatori.', 'Ignorarea unității sau a începutului axei.'],
    ['Media, mediana și amplitudinea', 'Mean, median and range', 'Media împarte suma valorilor la numărul lor. Mediana este valoarea din mijloc după ordonare; amplitudinea este diferența dintre maxim și minim.', 'media = suma valorilor ÷ numărul valorilor', 'Timpii sunt 8, 9, 10, 11 și 22 minute. Media este 12, mediana 10, iar amplitudinea 14 minute. Valoarea 22 ridică media.', 'Pentru 4, 7, 7 și 14, calculează media, mediana și amplitudinea.', 'Media = 8; mediana = 7; amplitudinea = 10.', 'Folosirea medianei înainte de a ordona datele.'],
    ['Evaluează o concluzie din date', 'Evaluate a conclusion from data', 'O concluzie trebuie să țină cont de eșantion, metoda de colectare și comparația potrivită. Corelația sau un singur rezultat nu dovedește cauzalitate.', 'proporție = numărul cazurilor ÷ totalul cazurilor', 'Din 40 de răspunsuri, 28 preferă autobuzul: 28/40 = 70%. Dacă au răspuns doar pasageri ai autobuzului, eșantionul nu reprezintă toți călătorii.', 'Un sondaj între 20 de colegi găsește că 15 folosesc bicicleta. Ce procent este acesta și ce limită are concluzia?', '75%; eșantionul este mic și provine doar dintr-o singură clasă.', 'Generalizarea rezultatului unui eșantion părtinitor la toată populația.']
  ],
  'integrated-contexts': [
    ['Planifică bugetul unei activități', 'Plan a small event budget', 'Un buget adună costuri fixe și costuri per persoană. Calculează separat fiecare componentă și verifică totalul.', 'total = cost fix + cost per persoană × număr de persoane', 'Sala costă 45 €, iar fiecare participant costă 6 €. Pentru 12 persoane: 45 + 6 × 12 = 117 €.', 'O excursie costă 18 € pentru autobuz și 4,50 € pentru fiecare elev. Calculează pentru 24 de elevi.', '18 + 4,50 × 24 = 126 €.', 'Înmulțirea și a costului fix cu numărul de persoane.'],
    ['Alege drumul potrivit', 'Choose a suitable route', 'Compară distanțele cu timpul și viteza, nu doar cu lungimea traseului. Verifică dacă unitățile sunt compatibile.', 'timp = distanță ÷ viteză', 'Un traseu de 12 km la 24 km/h durează 0,5 h = 30 min fără opriri. Un traseu mai scurt poate dura mai mult dacă viteza medie este mai mică.', 'O rută de 9 km se parcurge cu viteza medie 18 km/h. Cât durează?', '9 ÷ 18 = 0,5 h = 30 minute.', 'Raportarea timpului în ore ca și cum ar fi minute.'],
    ['Verifică o afirmație numerică', 'Check a numerical claim', 'Înainte de a accepta o afirmație, estimează rezultatul, verifică datele și compară unitățile. Spune ce informații lipsesc.', 'procent de schimbare = (nou − vechi) ÷ vechi × 100%', 'Un afiș spune că un bilet de 20 € a crescut la 24 €, „cu 4%”. Creșterea este 4/20 × 100% = 20%, deci afirmația este greșită.', 'Un produs scade de la 50 € la 42 €. Cu ce procent a scăzut?', '(50 − 42) ÷ 50 × 100% = 16%.', 'Împărțirea schimbării la valoarea nouă în loc de valoarea inițială.']
  ]
};

const TOPIC_LABELS = Object.freeze({
  'number-relations': 'Getallen, breuken en verhoudingen',
  measurement: 'Rekenen, meten en schatten',
  geometry: 'Meetkunde',
  algebra: 'Algebraïsche verbanden',
  functions: 'Tabellen en grafieken',
  statistics: 'Informatieverwerking en statistiek',
  'integrated-contexts': 'Geïntegreerde wiskundige activiteiten'
});
const GOALS = Object.freeze({
  'number-relations': ['WI/K/3','WI/K/5'], measurement: ['WI/K/3','WI/K/5'],
  geometry: ['WI/K/3','WI/K/6'], algebra: ['WI/K/3','WI/K/4'],
  functions: ['WI/K/3','WI/K/4'], statistics: ['WI/K/3','WI/K/7'],
  'integrated-contexts': ['WI/K/3','WI/K/8']
});
const ENGLISH_DOMAIN = Object.freeze({
  'number-relations': 'Numbers, fractions and ratios', measurement: 'Calculating, measuring and estimating',
  geometry: 'Geometry', algebra: 'Algebraic relationships', functions: 'Tables and graphs',
  statistics: 'Information processing and statistics', 'integrated-contexts': 'Integrated mathematical activities'
});

export const NETHERLANDS_VMBO_2027_TOPICS = Object.freeze(Object.keys(bank));
export function netherlandsVmboMathLessons(topic) {
  const key = String(topic || '');
  const rows = bank[key] || [];
  return rows.map((row, index) => Object.freeze({
    id: `math-nl-vmbo4-2027-${key}-${String(index + 1).padStart(2, '0')}`,
    subject: 'math', level: 'intermediate', country: 'NL', stage: 'intermediate', grade: 'VMBO4', topic: key,
    unitTitle: TOPIC_LABELS[key], title: row[0], enTitle: row[1],
    statement: row[2], formula: row[3], worked: row[4], practice: row[5], answers: row[6], mistake: row[7],
    source: NETHERLANDS_VMBO_2027_SOURCE,
    sourceStatus: 'syllabus-topic-reference-not-validated', curriculumCompletion: 'partial-source-review',
    curriculumFrame: FRAME, curriculumGoalRefs: GOALS[key], aliases: []
  }));
}
