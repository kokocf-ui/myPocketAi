#!/usr/bin/env python3
"""Austrian school chemistry, approved-textbook topic mapping.

Only the school years in which Chemie is actually timetabled are authored:
4. Klasse (8. Schulstufe) in Mittelschule/AHS-Unterstufe, and 7./8. Klasse
(11./12. Schulstufe) in the AHS-Oberstufe (Gymnasium, Realgymnasium, ORG).
Wirtschaftskundliches Realgymnasium and the nine-year forms place Chemie in
other Schulstufen and are not claimed here.

The lessons are repository-owned original explanations from the German
chemistry bank, selected along the Austrian topic sequence, regrouped and
labelled in Austria. No textbook text is copied. Run with --check after the
normal pack builder has assigned content versions.
"""
import copy, json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[3]


def R(g, *ids):
    return [f'{g}:{i}' for i in ids]


# Austrian topic sequence. Grade 8 follows the Lehrplan 2023 Anwendungsbereiche
# (Stoffe/Eigenschaften, Atombau und Periodensystem, Bindungsmodelle, chemische
# Reaktion, Rohstoffe, Biochemie) as listed in the approved workbook's table of
# contents; grades 11 and 12 follow the Lehrplan 2018 Oberstufe sequence of the
# approved EL-MO volumes (Elemente 7. Klasse, Moleküle 8. Klasse).
PLAN = {
    '8': [
        ('Arbeiten im Labor und Eigenschaften von Stoffen',
         R(8, 1, 2, 3, 4)),
        ('Reinstoffe, Gemische und Trennverfahren',
         R(8, 6, 7, 8, 5)),
        ('Aufbau der Materie: Atome und Periodensystem',
         R(8, 14, 15) + R(9, 1, 3)),
        ('Atome verbinden sich: Bindungsmodelle',
         R(9, 6, 11)),
        ('Chemische Reaktionen und Energie',
         R(8, 11, 12, 13, 19)),
        ('Säuren, Basen und Salze',
         R(10, 1, 3) + R(9, 9)),
        ('Redox, Elektrolyse und Metalle',
         R(8, 24) + R(9, 21, 24) + R(8, 25) + R(9, 10)),
        ('Luft, Wasser und Klima',
         R(8, 16, 20, 21, 22, 23)),
        ('Rohstoffe und Kunststoffe',
         R(10, 6, 18, 21)),
        ('Ernährung und Biochemie',
         R(13, 11) + R(10, 16)),
    ],
    '11': [
        ('Atombau und Periodensystem',
         R(9, 2, 4, 5)),
        ('Bindung, Struktur und zwischenmolekulare Kräfte',
         R(9, 7, 8, 12, 13, 14, 15, 20)),
        ('Formeln, Stoffmenge und Reaktionsgleichungen',
         R(9, 16, 17, 18, 19)),
        ('Redoxreaktionen und Elektrochemie',
         R(9, 22, 23, 25)),
        ('Säuren und Basen',
         R(10, 2, 4, 5) + R(12, 1, 2, 3)),
        ('Reaktionsgeschwindigkeit',
         R(11, 11, 12, 13, 14)),
        ('Chemisches Gleichgewicht',
         R(11, 16, 17, 18, 19, 20)),
        ('Energetik chemischer Reaktionen',
         R(11, 21, 22, 23, 24, 25)),
    ],
    '12': [
        ('Kohlenwasserstoffe',
         R(10, 7, 8, 9, 10) + R(11, 6, 7)),
        ('Sauerstoffverbindungen der Organik',
         R(10, 11, 12, 13, 14, 15)),
        ('Fette, Tenside, Kunststoffe und Energieträger',
         R(10, 17, 19, 20, 22)),
        ('Funktionelle Gruppen und Nomenklatur',
         R(11, 1, 2, 3, 4, 5)),
        ('Reaktionsmechanismen',
         R(11, 8, 9, 10)),
        ('Aromaten und Farbstoffe',
         R(13, 1, 2, 3, 6, 7)),
        ('Naturstoffe und Biochemie',
         R(13, 12, 13, 14, 15)),
        ('Analytik und Strukturaufklärung',
         R(13, 10, 21, 22, 23, 24)),
    ],
}

# Approved Austrian teaching materials (publisher statements, retrieved 11 December 2026).
UNTERSTUFE = {
    'book': 'Chemie verstehen 4 (öbv), Schulbuch mit E-Book, Produktnummer 320912322',
    'source': 'https://www.oebv.at/produkte/chemie-verstehen-4-schulbuch-mit-e-book-2',
    'approval': ('laut Verlag approbiert für Mittelschule und AHS-Unterstufe, Chemie, 4. Klasse '
                 '(Lehrplan 2023); Arbeitsheft ISBN 978-3-209-12326-8, SBN 225537, Approbation '
                 '17. Dezember 2025, GZ 2025-0.258.945; ältere Schulbuchausgabe ISBN 978-3-209-10245-4, '
                 'SBN 195245, Approbation 18. März 2019, BMBWF-5.018/0089-Präs/14/2018'),
}
OBERSTUFE = {
    '11': {
        'book': 'EL-MO I Elemente (öbv), Schulbuch mit E-Book, Produktnummer 320910739',
        'source': 'https://www.oebv.at/produkte/el-mo-i-elemente-schulbuch',
        'approval': ('laut Verlag approbiert für AHS-Oberstufe, Chemie, 7. Klasse; Lehrwerk für den '
                     'Lehrplan 2018 neu überarbeitet; Doppelband EL-MO Elemente und Moleküle, '
                     'Produktnummer 320910738'),
    },
    '12': {
        'book': 'EL-MO II Moleküle (öbv), Schulbuch mit E-Book, Produktnummer 320910740',
        'source': 'https://www.oebv.at/produkte/el-mo-2-molekuele-schulbuch-mit-e-book',
        'approval': ('laut Verlag approbiert für AHS-Oberstufe, Chemie, 8. Klasse; Lehrwerk für den '
                     'Lehrplan 2018 neu überarbeitet; Doppelband EL-MO Elemente und Moleküle, '
                     'Produktnummer 320910738'),
    },
}

BANK = {}
for path in sorted((ROOT / 'public/education/chemistry/authored/DE').glob('de-*.json')):
    for i, record in enumerate(json.loads(path.read_text())['chapters'].values(), 1):
        BANK[f'{path.stem[3:]}:{i}'] = record['de']


def make(grade):
    stage = 'lower' if int(grade) <= 8 else 'medium'
    chapters, units, n = {}, [], 0
    for title, keys in PLAN[grade]:
        ids = []
        for origin in keys:
            n += 1
            key = f'eu-year-at-{stage}-{grade}-l{n:02d}'
            ids.append(key)
            row = copy.deepcopy(BANK[origin])
            row['sample'] = row['sample'].removesuffix(' (eigenes Beispiel).').rstrip('.') + ' (eigenes Beispiel).'
            chapters[key] = {'de': row}
        units.append({'title': title, 'keys': ids})
    if stage == 'lower':
        info = UNTERSTUFE
        title = (f'{info["book"]}; Mittelschule und AHS-Unterstufe, 4. Klasse = 8. Schulstufe, '
                 f'Lehrplan 2023. Approbation: {info["approval"]}. Eigene ergänzende Erklärungen aus dem '
                 'eigenen Bestand, nach österreichischer Themenfolge ausgewählt und gruppiert; keine Texte '
                 'oder Aufgaben aus dem Schulbuch, keine vollständige Buchabdeckung, keine unabhängige '
                 'Fachbegutachtung. Andere Schulformen und neuere Ausgaben können abweichen.')
    else:
        info = OBERSTUFE[grade]
        volume = int(grade) - 4
        title = (f'{info["book"]}; AHS-Oberstufe {volume}. Klasse = {grade}. Schulstufe, Lehrplan 2018. '
                 f'Approbation: {info["approval"]}. Eigene ergänzende Erklärungen aus dem eigenen Bestand, '
                 'nach österreichischer Themenfolge ausgewählt und gruppiert; keine Texte oder Aufgaben aus '
                 'dem Schulbuch, keine vollständige Buchabdeckung, keine unabhängige Fachbegutachtung. '
                 'Wirtschaftskundliches Realgymnasium und neunjährige Formen verteilen Chemie auf andere '
                 'Schulstufen und können abweichen. Ob Chemie in einer konkreten Oberstufenklasse tatsächlich '
                 'als Pflichtgegenstand geführt wird, ergibt sich aus der Stundentafel der jeweiligen Schulform '
                 'und schulautonomen Regelungen; ein Anspruch auf Chemieunterricht in jeder Oberstufenklasse '
                 'wird nicht behauptet.')
    return {
        'schema': 'mypocket-literature-authored/v2', 'country': 'AT', 'stage': stage, 'grade': grade,
        'version': '', 'source': info['source'], 'sourceTitle': title,
        'status': 'partial-original-material-independent-review-pending', 'sourceLanguage': 'de',
        'labels': [f'Eigene Übungsaktivität · Österreich · Chemie · {grade}. Schulstufe',
                   'Wir lernen', 'Eigenes Beispiel', 'Erklärung', 'Übungen', 'Teste dich',
                   'Originale ergänzende Übungen zu Lehrbuchthemen; keine offiziellen Prüfungsaufgaben und kein Ersatz für das Schulbuch.',
                   'Wenn du es nicht verstanden hast: Schritt für Schritt'
                   if stage == 'lower' else
                   'Wenn Sie es nicht verstanden haben: Schritt für Schritt',
                   'Lösungen (erst nachschauen, wenn Sie fertig sind)'],
        'units': units, 'chapters': chapters,
    }


if __name__ == '__main__':
    for grade in PLAN:
        pack = make(grade)
        out = ROOT / f'public/education/chemistry/authored/AT/de-{grade}.json'
        if '--check' in sys.argv:
            existing = json.loads(out.read_text())
            existing['version'] = ''
            assert existing == pack, 'AT chemistry out of date: ' + grade
        else:
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(json.dumps(pack, ensure_ascii=False, indent=1) + '\n')
        print(('PASS ' if '--check' in sys.argv else 'WROTE ') + str(out.relative_to(ROOT))
              + ' ' + str(len(pack['chapters'])) + ' lessons')
