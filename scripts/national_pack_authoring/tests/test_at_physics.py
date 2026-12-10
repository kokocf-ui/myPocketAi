"""Independent arithmetic and provenance checks, not full academic review."""
import importlib.util
import pathlib
import unittest
from fractions import Fraction as F

ROOT=pathlib.Path(__file__).resolve().parents[3]
SOURCE=ROOT/'scripts/national_pack_authoring/au/at_physics_extensions.py'
spec=importlib.util.spec_from_file_location('at_physics_extensions',SOURCE)
module=importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
E=module.EXTRA

class AustrianPhysics(unittest.TestCase):
    def test_numeric_review_answers(self):
        # Compute independently of the authoring source; connect the result to
        # the actual answer index so a changed answer cannot silently pass.
        cases=[
            ('units',0,F('26.5')-F('2.0'),'24,5 cm.'),
            ('units',1,F('24.5')/100,'0,245 m.'),
            ('mass',0,F(237)-82,'155 g.'),
            ('mass',1,F(155)/1000,'0,155 kg.'),
            ('pitch',0,F(880)/2,'440 Hz.'),
            ('pitch',4,F(220)*3,'660 Schwingungen.'),
            ('echo',1,F(340)*F('0.40'),'136 m.'),
            ('echo',2,F(340)*F('0.40')/2,'68 m.'),
            ('heat',0,F('0.20')*4200*5,'4200 J.'),
            ('greenhouse',1,F(240)-238,'2 W/m².'),
            ('climate',0,sum(map(F,['0.1','0.2','0.0','0.3','0.4']))/5,'0,2 K.'),
            ('idealgas',0,F(100)*330/300,'110 kPa.'),
            ('firstlaw',0,F(500)-180,'320 J.'),
            ('engine',0,F(1000)-650,'350 J.'),
            ('engine',1,(F(1000)-650)/1000*100,'35 %.'),
            ('engine',2,F(300)+900,'1200 J.'),
            ('engine',3,(F(300)+900)/300,'4.')]
        expected=[F('24.5'),F('.245'),F(155),F('.155'),F(440),F(660),F(136),F(68),F(4200),F(2),F('.2'),F(110),F(320),F(350),F(35),F(1200),F(4)]
        for (key,index,result,answer),value in zip(cases,expected):
            with self.subTest(topic=key,index=index):
                self.assertEqual(result,value)
                self.assertEqual(E[key]['answers'][index],answer)

    def test_separate_application_and_review(self):
        self.assertEqual(len(E),25)
        for key,row in E.items():
            with self.subTest(topic=key):
                self.assertEqual(len(row['exercises']),5)
                self.assertEqual(len(row['test']),5)
                self.assertEqual(len(row['answers']),5)
                self.assertEqual(len(set(row['exercises']+row['test'])),10)
                self.assertGreaterEqual(len(row['theory']),250)
                self.assertTrue(all(len(step)>=20 for step in row['steps']))

    def test_model_and_safety_limits_are_explicit(self):
        for key,phrase in [('greenhouse','keine Energie'),('climate','erfundene'),
                           ('iruv','Keine Versuche mit UV'),('microwave','niemals ohne intakte Abschirmung'),
                           ('eye','Nie mit Augen'),('idealgas','Kelvin'),('firstlaw','Vorzeichenkonvention')]:
            with self.subTest(topic=key):
                self.assertIn(phrase,' '.join(E[key][field] for field in ['theory','sample','worked']))

if __name__=='__main__':
    unittest.main()
