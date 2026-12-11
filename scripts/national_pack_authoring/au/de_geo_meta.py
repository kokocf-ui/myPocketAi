SRC_SEK1='https://kultus.hessen.de/sites/kultus.hessen.de/files/2021-06/kerncurriculum_erdkunde_gymnasium.pdf'
SRC_KCGO='https://kultus.hessen.de/sites/kultus.hessen.de/files/2025-10/kernkurriculum_gymnasiale_oberstufe-geographie.pdf'
SRC_UNI='https://www.uni-frankfurt.de/geographie'
def meta(grade,stage,label,src,title):
    return dict(subject='geography',country='DE',lang='de',stage=stage,grade=grade,source=src,sourceTitle=title,
     labels=['Eigene Übungsaktivität · Deutschland · Erdkunde · '+label,'Wir lernen','Beispiel','Was das Beispiel zeigt','Übungen','Teste dich',
      'Eigene Übungen nach dem Kerncurriculum; sie ersetzen nicht das Schulbuch oder den Unterricht.',
      'Wenn du es nicht verstanden hast: Schritt für Schritt','Lösungen (erst nachschauen, wenn du fertig bist)'])
def L(t,th,s,w,ex,te,st,an):return [t,th,s,w,ex,te,st,an]
SRC_UNI='https://www.uni-frankfurt.de/81622621/BA_Geographie_HF_2019_09_02.pdf'
def meta_uni(n,title):
    m=meta('uni-ba-'+str(n),'advanced','Bachelor Geographie, '+str(n)+'. Studienjahr',SRC_UNI,title)
    m['labels'][6]='Eigene Übungen nach der Studienordnung und den Modulbeschreibungen; sie ersetzen nicht Vorlesung, Seminar, Geländeübung oder Prüfung.'
    return m
