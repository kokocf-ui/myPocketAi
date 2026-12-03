# Polska — metadati i źródła oficialne (weryfikacja 2026-12-03)
# MEN podstawa programowa kształcenia ogólnego z 11 marca 2026 (Dz.U. 2026 poz. 378).
PL_PRIM='https://www.gov.pl/web/men/podstawa-programowa'
PL_UNI='https://www.gov.pl/web/men/szkolnictwo-wyzsze'
STAGE={}
for g in ['I','II','III','IV']: STAGE[g]='beginner'
for g in ['V','VI','VII','VIII']: STAGE[g]='lower'
for g in ['L1','L2','L3','L4']: STAGE[g]='medium'
for i in range(1,4): STAGE['uni-ba-%d'%i]='advanced'
ORD_P=['I','II','III','IV']
ORD_G=['V','VI','VII','VIII']
ORD_L=['L1','L2','L3','L4']
def name(g):
    if g in ORD_P: return 'klasa '+g+' szkoły podstawowej'
    if g in ORD_G: return 'klasa '+g+' szkoły podstawowej'
    if g in ORD_L: return 'rok liceum '+g[-1]
    return 'rok '+g[-1]
def imeta(subject,grade,source,sourceTitle,subjName,label=None):
    stage=STAGE[grade]
    lab=label or ('Licencjat, rok '+grade[-1] if stage=='advanced' else name(grade))
    note=('Ćwiczenia oryginalne oparte na planu studiów licencjackich; nie zastępują zajęć, ćwiczeń ani egzaminów.' if stage=='advanced'
          else 'Ćwiczenie oryginalne według podstawy programowej, nie jest egzamin urzędowy ani tekst skopiowany z książki.')
    return dict(subject=subject,country='PL',lang='pl',stage=stage,grade=grade,source=source,sourceTitle=sourceTitle,
     labels=['Ćwiczenie oryginalne · Polska · '+subjName+' · '+lab,'Uczmy się','Przykład oryginalny','Wyjaśnienie','Ćwiczenia','Sprawdzenie',
      note,'Jeśli nie zrozumiałeś: krok po kroku','Rozwiązania (sprawdź tylko po zakończeniu)'])
def L(t,th,s,w,ex,te,st,an):return [t,th,s,w,ex,te,st,an]
