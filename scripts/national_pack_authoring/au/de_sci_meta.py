KS='https://kultus.hessen.de/sites/kultus.hessen.de/files/'
SRC={'physics':(KS+'2024-02/kc_physik_uesekii_201102-uea.pdf',KS+'2024-11/kerncurriculum_gymnasiale_oberstufe-physik.pdf','https://www.uni-frankfurt.de/de/fachbereich-13/studium-lehre/studium/bachelor-physik/studienordnung'),
     'chemistry':(KS+'2021-06/kerncurriculum_chemie_gymnasium-1.pdf',KS+'2024-11/kerncurriculum_gymnasiale_oberstufe-chemie.pdf','https://www.fb14.uni-frankfurt.de/76851730/Studienaufbau'),
     'biology':(KS+'2021-06/kerncurriculum_biologie_gymnasium.pdf',KS+'2024-11/kerncurriculum_gymnasiale_oberstufe-biologie.pdf','https://www.uni-frankfurt.de/142540073/BSC_Biowissenschaften_2023_09_13.pdf')}
NAME={'physics':'Physik','chemistry':'Chemie','biology':'Biologie'}
UNI={'physics':'Bachelor Physik','chemistry':'Bachelor Chemie','biology':'Bachelor Biowissenschaften'}
def meta(subject,grade,title):
    g=str(grade)
    if g.startswith('uni-ba-'):
        n=g[-1];stage='advanced';label=UNI[subject]+', '+n+'. Studienjahr';src=SRC[subject][2]
    elif int(g)>=11:
        stage='medium';label={'11':'Einführungsphase (Klasse 11)','12':'Qualifikationsphase Q1/Q2 (Klasse 12)','13':'Qualifikationsphase Q3/Q4 (Klasse 13)'}[g];src=SRC[subject][1]
    else:
        stage='lower';label='Klasse '+g;src=SRC[subject][0]
    m=dict(subject=subject,country='DE',lang='de',stage=stage,grade=g,source=src,sourceTitle=title,
     labels=['Eigene Übungsaktivität · Deutschland · '+NAME[subject]+' · '+label,'Wir lernen','Beispiel','Was das Beispiel zeigt','Übungen','Teste dich',
      'Eigene Übungen nach dem Kerncurriculum; sie ersetzen nicht das Schulbuch, den Unterricht oder die Experimente unter Aufsicht.',
      'Wenn du es nicht verstanden hast: Schritt für Schritt','Lösungen (erst nachschauen, wenn du fertig bist)'])
    if stage=='advanced':
        m['labels'][6]='Eigene Übungen nach der Studienordnung und den Modulbeschreibungen; sie ersetzen nicht Vorlesung, Übung, Praktikum oder Prüfung.'
    return m
def L(t,th,s,w,ex,te,st,an):return [t,th,s,w,ex,te,st,an]
