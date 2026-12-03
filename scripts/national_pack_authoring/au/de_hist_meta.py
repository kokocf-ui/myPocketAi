SRC_SEK1='https://kultus.hessen.de/sites/kultus.hessen.de/files/2021-07/kerncurriculum_geschichte_gymnasium.pdf'
SRC_KCGO='https://kultus.hessen.de/sites/kultus.hessen.de/files/2024-11/kerncurriculum_gymnasiale_oberstufe-geschichte.pdf'
def meta(grade,stage,label,src,title):
    return dict(subject='history',country='DE',lang='de',stage=stage,grade=grade,source=src,sourceTitle=title,
     labels=['Eigene Übungsaktivität · Deutschland · Geschichte · '+label,'Wir lernen','Beispiel','Was das Beispiel zeigt','Übungen','Teste dich',
      'Eigene Übungen nach dem Kerncurriculum; sie ersetzen nicht das Schulbuch oder den Unterricht.',
      'Wenn du es nicht verstanden hast: Schritt für Schritt','Lösungen (erst nachschauen, wenn du fertig bist)'])
def L(t,th,s,w,ex,te,st,an):return [t,th,s,w,ex,te,st,an]
SRC_UNI='https://www.uni-frankfurt.de/74407607/BA_Geschichte_HF_2018_08_23.pdf'
def meta_uni(n,title):
    m=meta('uni-ba-'+str(n),'advanced','Bachelor Geschichte, '+str(n)+'. Studienjahr',SRC_UNI,title)
    m['labels'][6]='Eigene Übungen nach der Studienordnung und den Modulbeschreibungen; sie ersetzen nicht Vorlesung, Proseminar oder Prüfung.'
    return m
