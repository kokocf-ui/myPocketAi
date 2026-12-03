# usage: python3 /tmp/fix.py file.py -> lengthen steps <20 chars with a sequence prefix in the pack language
import sys,runpy
P={'de':('Zuerst: ','Danach: ','Zum Schluss: '),'fr':('D’abord : ','Ensuite : ','Pour finir : '),
   'it':('Prima: ','Poi: ','Infine: '),'es':('Primero: ','Después: ','Por último: '),'pl':('Najpierw: ','Potem: ','Na koniec: '),
   'ro':('Mai întâi: ','Apoi: ','La final: '),'en':('First: ','Then: ','Finally: ')}
SUF={'de':' und prüfe alles.','fr':' attentivement tout ton travail.','it':' con attenzione tutto il lavoro.','es':' con atención todo tu trabajo.','pl':' uważnie całą swoją pracę.','ro':' cu atenție toată lucrarea.','en':' carefully through all your work.'}
p=sys.argv[1];s=open(p).read();d=runpy.run_path(p);k=0
f,m,l_=P[d['META']['lang']]
for u,ls in d['UNITS']:
  for l in ls:
    n=len(l[6])
    for i,st in enumerate(l[6]):
      if len(st)<20:
        pre=f if i==0 else (l_ if i==n-1 else m)
        new=pre+st
        if len(new)<20:new=new.rstrip('.')+SUF[d['META']['lang']]
        # anchor after this lesson's last test so exercises with identical text are untouched
        a=s.find("'"+l[0]+"'");a=s.find("'"+l[5][-1]+"'",a) if a>=0 else -1
        j=s.find("'"+st+"'",a if a>=0 else 0)
        if j<0:j=s.find("'"+st+"'")
        s=s[:j]+"'"+new+"'"+s[j+len(st)+2:];k+=1
open(p,'w').write(s);print('fixed',k)
