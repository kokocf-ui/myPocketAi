#!/usr/bin/env python3
# usage: mk.py source.py  -> writes public/education/<subject>/authored/<CC>/<lang>-<slug>.json
import json,sys,re,runpy,os
src=runpy.run_path(sys.argv[1])
M=src['META'];U=src['UNITS']
subject=M['subject'];cc=M['country'];lang=M['lang'];stage=M['stage'];grade=M['grade']
slug=re.sub(r'[^a-z0-9-]','-',grade.lower())
prefix='eu-year-'+cc.lower()+'-'+stage+'-'+slug+'-'
chapters={};units=[];n=0
for title,lessons in U:
  keys=[]
  for L in lessons:
    n+=1;k=prefix+'l'+str(n).zfill(2);keys.append(k)
    t,th,s,w,ex,te,st,an=L
    assert len(ex)==5 and len(te)==5 and len(an)==5 and 3<=len(st)<=7,(k,t,len(ex),len(te),len(an),len(st))
    chapters[k]={lang:{'title':t,'theory':th,'sample':s,'worked':w,'exercises':ex,'test':te,'steps':st,'answers':an}}
  units.append({'title':title,'keys':keys})
pack={'schema':'mypocket-literature-authored/v2','country':cc,'stage':stage,'grade':grade,'version':'',
 'source':M['source'],'sourceTitle':M['sourceTitle'],'status':'partial-original-material-independent-review-pending',
 'sourceLanguage':lang,'labels':M['labels'],'units':units,'chapters':chapters}
out=os.path.join('/home/user/myPocketAi/public/education',subject,'authored',cc,lang+'-'+slug+'.json')
os.makedirs(os.path.dirname(out),exist_ok=True)
json.dump(pack,open(out,'w'),ensure_ascii=False,indent=1);open(out,'a').write('\n')
print(out,n,'lessons',os.path.getsize(out),'bytes')
