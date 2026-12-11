"""Exact-rational checks of directly stated numeric quiz questions (not a full content review)."""
import ast,re,runpy,pathlib,unittest
from fractions import Fraction

def calc(s):
 s=re.sub(r'(\d+) (\d+)/(\d+)',r'(\1+\2/\3)',s)
 s=re.sub(r'(?<![\d/])(\d+)/(\d+)(?![\d/])',r'(\1/\2)',s)
 s=s.strip().replace('−','-').replace('·','*').replace(':','/').replace(',','.')
 s=re.sub(r'(?<=[0-9]) (?=[0-9])','',s)
 sup=str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹','0123456789')
 s=re.sub('[⁰¹²³⁴⁵⁶⁷⁸⁹]+',lambda m:'**'+m[0].translate(sup),s)
 if not re.fullmatch(r'[\d\s.+*/()\-]+',s):raise ValueError(s)
 def visit(n):
  if isinstance(n,ast.Expression):return visit(n.body)
  if isinstance(n,ast.Constant):return Fraction(str(n.value))
  if isinstance(n,ast.UnaryOp) and isinstance(n.op,ast.USub):return -visit(n.operand)
  if isinstance(n,ast.UnaryOp) and isinstance(n.op,ast.UAdd):return visit(n.operand)
  if isinstance(n,ast.BinOp):
   a,b=visit(n.left),visit(n.right)
   if isinstance(n.op,ast.Add):return a+b
   if isinstance(n.op,ast.Sub):return a-b
   if isinstance(n.op,ast.Mult):return a*b
   if isinstance(n.op,ast.Div):return a/b
   if isinstance(n.op,ast.Pow) and b.denominator==1 and abs(b)<30:return a**int(b)
  raise ValueError(s)
 return visit(ast.parse(s,mode='eval'))

class ArithmeticPairs(unittest.TestCase):
    def test_direct_numeric_pairs(self):
        count=0;errors=[]
        for p in (pathlib.Path(__file__).resolve().parents[1] / 'au').glob('at_math_*.py'):
         if not p.stem.rsplit('_',1)[-1].isdigit():continue
         for _,ls in runpy.run_path(str(p))['UNITS']:
          for l in ls:
           for q,a in zip(l[5],l[7]):
            m=re.fullmatch(r'(?:Was ist|Wie viel ist) (.+)\?',q)
            if not m:continue
            answer=a.removeprefix('Antwort: ').removeprefix('Das Ergebnis ist ').removeprefix('Das Ergebnis bleibt ').rstrip('.')
            try:x,y=calc(m[1]),calc(answer)
            except (ValueError,SyntaxError,ZeroDivisionError):continue
            count+=1
            if x!=y:errors.append((p.name,l[0],q,a,str(x)))
        self.assertGreaterEqual(count, 200)
        self.assertEqual(errors, [])

if __name__ == "__main__":
    unittest.main()
