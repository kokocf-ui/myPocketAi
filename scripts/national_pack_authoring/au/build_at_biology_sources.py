#!/usr/bin/env python3
"""Austrian biology: eight school years plus the Vienna Bachelor study years.

School years follow the Austrian Stundentafel: Biologie und Umweltbildung is
taught in every Unterstufe class (5.-8. Schulstufe) and, with one documented
exception, in the AHS-Oberstufe (9.-12. Schulstufe). The Gymnasium timetable
shows Biologie 2/2/-/2, i.e. no Biologie in the 7. Klasse; the Realgymnasium
teaches 2/2/2/2. That exception is stated in every Oberstufe pack.

Content: repository-owned original explanations from the German biology bank,
selected along the Austrian topic sequence, plus repository-owned Austrian
lessons (heft at_biology_extra_a/b/c.py) where the German bank has no
counterpart. No textbook text is copied.

University: Universitaet Wien, Bachelorstudium Biologie, UA 033 630, Version
2015 (Stand Juli 2021). Study years are grouped didactically along the module
order (StEOP, Pflichtmodulgruppe, Schwerpunkt, Bachelorarbeit).

Run with --check after the normal pack builder has assigned content versions.
"""
import copy, json, pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from at_meta import uni_bio_meta
from at_biology_extra_a import EXTRA_A
from at_biology_extra_b import EXTRA_B
from at_biology_extra_c import EXTRA_C

ROOT = pathlib.Path(__file__).resolve().parents[3]

EXTRA = {**EXTRA_A, **EXTRA_B, **EXTRA_C}

BANK = {}
for path in sorted((ROOT / 'public/education/biology/authored/DE').glob('de-*.json')):
    for i, record in enumerate(json.loads(path.read_text())['chapters'].values(), 1):
        BANK[f'{path.stem[3:]}:{i}'] = record['de']


def N(i):
    """Key of the i-th Austrian extra lesson of the year being built."""
    return f'new:{i}'


PLAN = {
    '5': [
        ('Lebendiges erkennen und untersuchen (5:1,2,4,5)', [('5', 1), ('5', 2), ('5', 4), ('5', 5)]),
        ('Wirbeltiere im Überblick', [('5', 3), N(1)]),
        ('Säugetiere', [('5', i) for i in range(6, 11)]),
        ('Vögel', [('5', i) for i in range(11, 16)]),
        ('Fische, Amphibien und Reptilien', [('5', i) for i in range(16, 21)]),
        ('Blütenpflanzen', [('5', i) for i in range(21, 26)]),
        ('Pflanzen und Tiere in ihrer Umgebung', [N(2), N(3), N(4), N(5)]),
    ],
    '6': [
        ('Ökosysteme und ihre Struktur', [('7', i) for i in range(1, 6)]),
        ('Gewässer als Lebensräume', [('7', i) for i in range(6, 11)]),
        ('Wirbellose Tiere', [('7', i) for i in range(11, 16)]),
        ('Pflanzen: Bau und Leistungen', [('7', i) for i in range(16, 21)]),
        ('Pflanzenvielfalt', [N(1), N(2), N(3), N(8), N(9)]),
        ('Boden, Wiese und Gewässer in Österreich', [N(4), N(5), N(6), N(7), N(10)]),
    ],
    '7': [
        ('Ernährung und Verdauung', [('6', i) for i in range(1, 6)]),
        ('Bewegung und Stützapparat', [('6', i) for i in range(6, 11)]),
        ('Atmung und Kreislauf', [('6', i) for i in range(11, 16)]),
        ('Blut und Immunabwehr', [N(1), N(2), ('6', 22), ('6', 23)]),
        ('Sexualität, Entwicklung und Schutz', [('6', i) for i in range(16, 21)]),
        ('Gesundheit und Verantwortung', [('6', 21), ('6', 24), ('6', 25), N(3), N(4), N(5)]),
    ],
    '8': [
        ('Zelle und Zellteilung', [('10', 16), ('10', 17), N(1), N(2)]),
        ('Vererbung', [('10', 18), ('10', 19), ('10', 20), N(3), N(4)]),
        ('Evolution', [('10', i) for i in range(21, 26)]),
        ('Immunsystem und Gesundheit', [N(8), N(9), N(10)]),
        ('Ökologie und Nachhaltigkeit',
         [('13', 12), ('13', 13), ('13', 14), ('13', 15), ('7', 21), ('7', 22), ('7', 23)]),
        ('Verhalten und Zusammenleben', [N(5), N(6), N(7), N(11), N(12), N(13)]),
    ],
    '9': [
        ('Die Zelle', [('11', i) for i in range(1, 6)]),
        ('Biomoleküle und Biomembranen', [('11', i) for i in range(6, 11)]),
        ('Enzyme und Stoffwechselregulation', [('11', i) for i in range(11, 16)]),
        ('Energiestoffwechsel', [('11', i) for i in range(16, 21)]),
        ('Fotosynthese', [('11', i) for i in range(21, 26)]),
        ('Arbeitsmethoden der Zellbiologie', [N(1), N(2), N(3), N(4), N(5)]),
    ],
    '10': [
        ('DNA und Proteinbiosynthese', [('12', i) for i in range(1, 6)]),
        ('Genregulation, Krebs und Stammzellen', [('12', i) for i in range(6, 11)]),
        ('Chromosomen, Zellteilung und Karyotyp', [N(1), N(2)]),
        ('Vererbung beim Menschen', [N(3), N(4), N(5), N(6), N(7)]),
        ('Gentechnik', [('12', i) for i in range(11, 16)]),
        ('Molekulare Methoden und Wissenschaftsgeschichte', [N(8), N(9), N(10), N(15)]),
        ('Anwendungen und Ethik', [N(11), N(12), N(13), N(14)]),
    ],
    '11': [
        ('Sinne und Wahrnehmung', [('10', i) for i in range(1, 6)]),
        ('Bau und Funktion des Nervensystems', [('10', i) for i in range(6, 11)]),
        ('Hormone und Regulation', [('10', i) for i in range(11, 16)]),
        ('Erregungsleitung und Synapsen', [('12', i) for i in range(16, 20)]),
        ('Gehirn, Plastizität und Methoden', [('12', i) for i in range(20, 26)]),
        ('Nerven, Gesundheit und Gesellschaft', [N(1), N(2), N(3), N(4), N(5)]),
    ],
    '12': [
        ('Ökologie der Organismen', [('13', i) for i in range(1, 6)]),
        ('Populationen', [('13', i) for i in range(6, 11)]),
        ('Stoffkreisläufe', [('13', 11), N(1)]),
        ('Evolutionstheorie', [('13', i) for i in range(16, 21)]),
        ('Verwandtschaft und Humanevolution', [('13', i) for i in range(21, 26)]),
        ('Verhalten', [N(2), N(3), N(4)]),
        ('Lebensräume und Naturschutz in Österreich', [N(5), N(6), N(7), N(9)]),
        ('Umweltpolitik', [N(8)]),
    ],
}

# Approved Austrian teaching materials (publisher statements and the official
# Schulbuchliste, retrieved 11 December 2026).
UNTERSTUFE = {
    '5': ('einfach bio 1 (öbv), Schulbuch mit E-Book, Buch-Nr. 170.190',
          'https://www.oebv.at/produkte/einfach-bio-1-schulbuch-mit-e-book-2',
          'Lehrplan 2023; Schulbuchnummer 170.190 in der Schulbuchliste Mittelschulen 2025/26, '
          'Anmerkung „Lehrplan 2023“'),
    '6': ('einfach bio 2 (öbv), Schulbuch mit E-Book',
          'https://www.oebv.at/produkte/einfach-bio-2-schulbuch-mit-e-book-2',
          'laut Verlag approbiert für Mittelschule und AHS-Unterstufe, Biologie und Umweltbildung, '
          '2. Klasse (Lehrplan 2023); Arbeitsheft aktiv ebenfalls für die 2. Klasse approbiert'),
    '7': ('einfach bio 3 (öbv), Schulbuch mit E-Book, SBN 220398, ISBN 978-3-209-11559-1',
          'https://www.oebv.at/produkte/einfach-bio-3-schulbuch-mit-e-book-2',
          'Approbation 11. Oktober 2024, GZ 2023-0.754.259, für die 3. Klasse an Mittelschulen und '
          'AHS-Unterstufe, Biologie und Umweltbildung (Lehrplan 2023); E-Book Solo SBN 220400'),
    '8': ('einfach bio 4 (öbv), Schulbuch mit E-Book',
          'https://www.oebv.at/produkte/einfach-bio-4-schulbuch-mit-e-book-2',
          'laut Verlag approbiert für Mittelschule und AHS-Unterstufe, Biologie und Umweltbildung, '
          '4. Klasse (Lehrplan 2023); ältere Ausgabe für Biologie und Umweltkunde (Lehrplan 2012) '
          'SBN 190.027'),
}
OBERSTUFE = {
    '9': ('bio@school 5 (Veritas), SBN 207.279, ISBN 978-3-7101-5409-6',
          'https://www.veritas.at/bioatschool-5-neu-lehrplan-2018',
          'laut Verlag approbiert für AHS-Oberstufe, Biologie und Umweltkunde, 9. Schulstufe, '
          'letztmalig im Schuljahr 2026/2027; eine Ausgabe für den neuen Lehrplan (SBN 230.553, '
          'ISBN 978-3-7101-7480-3) ist ab dem Schuljahr 2027/2028 vorgesehen'),
    '10': ('bio@school 6 (Veritas), SBN 232.727, ISBN 978-3-7101-7810-8',
           'https://www.veritas.at/bioatschool-6-lehrplan-2018-buch-e-book',
           'laut Verlag approbiert für AHS-Oberstufe, Biologie und Umweltkunde, 10. Schulstufe'),
    '11': ('bio@school 7 (Veritas), SBN 210.039, ISBN 978-3-7101-4266-6',
           'https://www.veritas.at/bioatschool-7-neu-lehrplan-2018-978-3-7101-4266-6',
           'laut Verlag approbiert für AHS-Oberstufe, Biologie und Umweltkunde, 11. Schulstufe; '
           'Lehrwerk für den Lehrplan 2018'),
    '12': ('bio@school 8 (Veritas), SBN 207.365, ISBN 978-3-7101-5411-9',
           'https://www.veritas.at/bioatschool-8-neu-lehrplan-2018-e-book-solo-978-3-7101-5411-9',
           'laut Verlag approbiert für AHS-Oberstufe, Biologie und Umweltkunde, 12. Schulstufe; '
           'aktualisierte Ausgabe zum Lehrplan 2018'),
}

UNI_PLAN = {
    'uni-ba-1': [
        ('Zellbiologie und Pflanzenbau', [('uni-ba-1', 1), ('uni-ba-1', 3)]),
        ('Allgemeine Chemie für Biolog*innen', [('uni-ba-1', 11), ('uni-ba-1', 12)]),
        ('Physik, Mathematik und Statistik', [('uni-ba-1', 16), ('uni-ba-1', 18), ('uni-ba-1', 19)]),
        ('Wissenschaftliche Praxis und Sicherheit', [('uni-ba-1', 21), ('uni-ba-1', 25)]),
    ],
    'uni-ba-2': [
        ('Organismen und ihre Baupläne', [('uni-ba-1', 6), ('uni-ba-1', 7), ('uni-ba-1', 8), ('uni-ba-1', 5)]),
        ('Evolution', [('uni-ba-1', 9)]),
        ('Molekulare Biologie und Genetik', [('uni-ba-2', 6), ('uni-ba-2', 8)]),
        ('Physiologie und Ökologie', [('uni-ba-2', 18), ('uni-ba-2', 23)]),
    ],
    'uni-ba-3': [
        ('Mikrobiologie und Immunbiologie', [('uni-ba-2', 11), ('uni-ba-2', 20)]),
        ('Ökologie und Naturschutz', [('uni-ba-2', 21), ('uni-ba-2', 25)]),
        ('Evolution und Entwicklung', [('uni-ba-3', 5)]),
        ('Verhalten und Biodiversität', [('uni-ba-3', 9), ('uni-ba-3', 17)]),
        ('Bachelorarbeit', [('uni-ba-3', 23)]),
    ],
}

UNI_MODULES = {
    'uni-ba-1': 'CH-frei: BIO 1 und BIO 2 (Einführung in die Biologie, StEOP), BIO 3 Chemie 1, '
                'BIO 4 Physik und Statistik, BIO 5 Bioethik und Gender',
    'uni-ba-2': 'BIO 6 Evolution, BIO 7 Organismen, Strukturen und Funktionen, BIO 8 Physiologie und '
                'Ökologie, BIO 9 Molekulare Biologie und Genetik, BIO 10 Chemie 2',
    'uni-ba-3': 'eine der sieben alternativen Pflichtmodulgruppen (Anthropologie, Botanik, Mikrobiologie '
                'und Genetik, Molekulare Biologie, Ökologie, Paläobiologie, Zoologie), biologische '
                'Wahlfächer, wissenschaftliche Zusatzqualifikationen und Bachelorarbeit',
}


def extra_record(grade, index):
    title, theory, sample, worked, exercises, test, steps, answers = EXTRA[grade][index - 1]
    return {'title': title, 'theory': theory, 'sample': sample, 'worked': worked,
            'exercises': list(exercises), 'test': list(test), 'steps': list(steps),
            'answers': list(answers)}


def make(grade):
    uni = grade.startswith('uni-')
    stage = 'advanced' if uni else ('lower' if int(grade) <= 8 else 'medium')
    plan = UNI_PLAN[grade] if uni else PLAN[grade]
    chapters, units, n = {}, [], 0
    for title, keys in plan:
        ids = []
        for origin in keys:
            n += 1
            key = f'eu-year-at-{stage}-{grade}-l{n:02d}'
            ids.append(key)
            if isinstance(origin, str):
                row = extra_record(grade, int(origin.split(':')[1]))
            else:
                row = copy.deepcopy(BANK[f'{origin[0]}:{origin[1]}'])
                row['sample'] = row['sample'].removesuffix(' (eigenes Beispiel).').rstrip('.') + ' (eigenes Beispiel).'
            chapters[key] = {'de': row}
        units.append({'title': title, 'keys': ids})
    if uni:
        pack = uni_bio_meta(int(grade[-1]), 'Module: ' + UNI_MODULES[grade])
        pack.update({'schema': 'mypocket-literature-authored/v2', 'version': '', 'sourceLanguage': 'de',
                     'status': 'partial-original-material-independent-review-pending'})
    else:
        if stage == 'lower':
            book, source, approval = UNTERSTUFE[grade]
            title = (f'{book}; Mittelschule und AHS-Unterstufe, {int(grade) - 4}. Klasse = {grade}. '
                     f'Schulstufe, Lehrplan 2023. Approbation: {approval}. Eigene ergänzende Erklärungen '
                     'aus dem eigenen Bestand, nach österreichischer Themenfolge ausgewählt und gruppiert; '
                     'keine Texte oder Aufgaben aus dem Schulbuch, keine vollständige Buchabdeckung, keine '
                     'unabhängige Fachbegutachtung. Andere Schulformen, neuere Ausgaben und '
                     'schulautonome Stundentafeln können abweichen.')
        else:
            book, source, approval = OBERSTUFE[grade]
            title = (f'{book}; AHS-Oberstufe {int(grade) - 4}. Klasse = {grade}. Schulstufe, '
                     f'Lehrplan 2018. Approbation: {approval}. Eigene ergänzende Erklärungen aus dem '
                     'eigenen Bestand, nach österreichischer Themenfolge ausgewählt und gruppiert; keine '
                     'Texte oder Aufgaben aus dem Schulbuch, keine vollständige Buchabdeckung, keine '
                     'unabhängige Fachbegutachtung. Stundentafel: Biologie ist im Gymnasium in der '
                     '5., 6. und 8. Klasse mit je zwei Wochenstunden verpflichtend, in der 7. Klasse '
                     'dagegen nicht; im Realgymnasium wird sie in allen vier Oberstufenklassen '
                     'unterrichtet. Schulautonome Stundentafeln und andere Schulformen können '
                     'abweichen; ein Anspruch auf Biologieunterricht in jeder Oberstufenklasse wird '
                     'nicht behauptet.')
        pack = {
            'schema': 'mypocket-literature-authored/v2', 'country': 'AT', 'stage': stage, 'grade': grade,
            'version': '', 'source': source, 'sourceTitle': title,
            'status': 'partial-original-material-independent-review-pending', 'sourceLanguage': 'de',
            'labels': [f'Eigene Übungsaktivität · Österreich · Biologie · {grade}. Schulstufe',
                       'Wir lernen', 'Eigenes Beispiel', 'Was das Beispiel zeigt', 'Übungen', 'Teste dich',
                       'Originale ergänzende Übungen zu Lehrbuchthemen; keine offiziellen Prüfungsaufgaben '
                       'und kein Ersatz für das Schulbuch oder die Experimente unter Aufsicht.',
                       'Wenn du es nicht verstanden hast: Schritt für Schritt' if stage == 'lower' else
                       'Wenn Sie es nicht verstanden haben: Schritt für Schritt',
                       'Lösungen (erst nachschauen, wenn du fertig bist)' if stage == 'lower' else
                       'Lösungen (erst nachschauen, wenn Sie fertig sind)'],
        }
    pack.update({'units': units, 'chapters': chapters})
    return pack


if __name__ == '__main__':
    grades = list(PLAN) + list(UNI_PLAN)
    for grade in grades:
        pack = make(grade)
        out = ROOT / f'public/education/biology/authored/AT/de-{grade}.json'
        if '--check' in sys.argv:
            existing = json.loads(out.read_text())
            existing['version'] = ''
            assert existing == pack, 'AT biology out of date: ' + grade
        else:
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(json.dumps(pack, ensure_ascii=False, indent=1) + '\n')
        print(('PASS ' if '--check' in sys.argv else 'WROTE ') + str(out.relative_to(ROOT))
              + ' ' + str(len(pack['chapters'])) + ' lessons')
