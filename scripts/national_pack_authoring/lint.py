import runpy,sys
s=runpy.run_path(sys.argv[1]);n=0;seen={}
for u,ls in s['UNITS']:
  for l in ls:
    n+=1
    for x in l[6]:
      if len(x.strip())<20: print('l%02d short step:'%n,x)
    for q in l[4]+l[5]:
      if q in seen: print('l%02d dup q:'%n,q)
      if len(q.strip())<8: print('l%02d short q:'%n,q)
      seen[q]=1
    if len(l[3])<60: print('l%02d worked short'%n)
    if len(l[1])<60: print('l%02d theory short'%n)
    if len(l[2])<20: print('l%02d sample short'%n)
print('lessons',n)
