"""Source-level checks for Austrian mathematics drafts, before catalog publication.

Run: python3 -m unittest discover -s scripts/national_pack_authoring/tests -p 'test_at_math.py'
These checks are structural, not a substitute for independent mathematical review.
"""
import pathlib
import runpy
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]


class AustrianMathSources(unittest.TestCase):
    def test_authored_years(self):
        paths = sorted(p for p in (ROOT / 'au').glob('at_math_*.py') if p.stem.rsplit('_', 1)[-1].isdigit())
        self.assertEqual(len(paths), 15)
        for path in paths:
            with self.subTest(source=path.name):
                data = runpy.run_path(str(path))
                meta, units = data['META'], data['UNITS']
                year = int(path.stem.rsplit('_', 1)[1])
                university = '_uni_' in path.stem
                grade = 99 if university else year
                self.assertEqual((meta['subject'], meta['country'], meta['lang']), ('math', 'AT', 'de'))
                self.assertEqual(meta['grade'], 'uni-ba-'+str(year) if university else str(grade))
                self.assertEqual(meta['stage'], 'advanced' if university else 'beginner' if grade <= 4 else 'lower' if grade <= 8 else 'medium')
                self.assertTrue(meta['source'].startswith('https://senat.univie.ac.at/' if university else 'https://www.ris.bka.gv.at/'))
                self.assertEqual(len(meta['labels']), 9)
                self.assertIn('du' if grade <= 8 else 'Sie', meta['labels'][7])
                if grade <= 3:
                    self.assertIn('keine behauptete Kapitelentsprechung', meta['sourceTitle'])
                self.assertGreaterEqual(len(units), 2)
                lessons = [lesson for _, group in units for lesson in group]
                self.assertTrue(24 <= len(lessons) <= 40)
                titles, samples, questions = set(), set(), set()
                for title, theory, sample, worked, exercises, test, steps, answers in lessons:
                    self.assertNotIn(title, titles)
                    self.assertNotIn(sample, samples)
                    titles.add(title)
                    samples.add(sample)
                    self.assertGreaterEqual(len(theory.strip()), 60)
                    self.assertGreaterEqual(len(worked.strip()), 60)
                    self.assertTrue(sample.endswith('(eigenes Beispiel).'))
                    self.assertEqual([len(exercises), len(test), len(answers)], [5, 5, 5])
                    for question in exercises + test:
                        self.assertGreaterEqual(len(question.strip()), 8)
                        self.assertNotIn(question, questions)
                        questions.add(question)
                    self.assertTrue(all(len(answer.strip()) >= 8 for answer in answers))
                    self.assertTrue(3 <= len(steps) <= 7)
                    self.assertTrue(all(len(step.strip()) >= 20 for step in steps))
                    self.assertTrue(steps[-1].startswith('Achtung:'))

    def test_metadata_all_school_years(self):
        helper = runpy.run_path(str(ROOT / 'au' / 'at_meta.py'))
        for grade in range(1, 13):
            meta = helper['math_meta'](str(grade), 'Metadatenprüfung')
            self.assertEqual(meta['grade'], str(grade))
            self.assertIn('Mathematik', meta['labels'][0])
            self.assertIn('unabhängige fachliche Prüfung ausständig', meta['sourceTitle'])
            self.assertNotIn('Bescheid', meta['sourceTitle'])  # No uncaptured approval identifiers.


if __name__ == '__main__':
    unittest.main()
