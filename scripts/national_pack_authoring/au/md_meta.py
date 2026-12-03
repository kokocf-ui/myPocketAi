# Republica Moldova — metadate și surse oficiale (verificate 2026-12-03)
# MECC — Curricula naționale: primar I-IV, gimnaziu V-IX, liceu X-XII; Licență Bologna/MECC.
MD_PRIM='https://www.edu.gov.md/ro/content/invatamint-general'
MD_UNI='https://www.edu.gov.md/ro/content/invatamint-superior'
STAGE={}
for i in range(1,5): STAGE['%d'%i]='beginner'
for i in range(5,10): STAGE['%d'%i]='lower'
for i in range(10,13): STAGE['%d'%i]='medium'
for i in range(1,4): STAGE['uni-ba-%d'%i]='advanced'
ORD_P=['I','II','III','IV']
ORD_G=['V','VI','VII','VIII','IX']
ORD_L=['X','XI','XII']
def name(g):
    if g in ['1','2','3','4']: return 'clasa '+ORD_P[int(g)-1]+' (primar)'
    if g in ['5','6','7','8','9']: return 'clasa '+ORD_G[int(g)-5]+' (gimnaziu)'
    if g in ['10','11','12']: return 'clasa '+ORD_L[int(g)-10]+' (liceu)'
    return 'anul '+g[-1]
def imeta(subject,grade,source,sourceTitle,subjName,label=None):
    stage=STAGE[grade]
    lab=label or ('Licență, anul '+grade[-1] if stage=='advanced' else name(grade))
    note=('Exerciții originale construite pe planul de studii al licenței; nu înlocuiesc cursuri, exerciții sau examene.' if stage=='advanced'
          else 'Activitate originală conform curriculei naționale, nu este examen oficial sau text copiat dintr-un manual.')
    return dict(subject=subject,country='MD',lang='ro',stage=stage,grade=grade,source=source,sourceTitle=sourceTitle,
     labels=['Activitate originală · Republica Moldova · '+subjName+' · '+lab,'Învățăm','Exemplu original','Explicație','Exerciții','Verificare',
      note,'Dacă nu ai înțeles: pas cu pas','Soluri (verifică doar după ce ai terminat)'])
def L(t,th,s,w,ex,te,st,an):return [t,th,s,w,ex,te,st,an]
