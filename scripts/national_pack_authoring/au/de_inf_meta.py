SRC_KCGO='https://kultus.hessen.de/sites/kultus.hessen.de/files/2025-10/kernkurriculum_gymnasiale_oberstufe-informatik.pdf'
SRC_UNI='https://www.uni-frankfurt.de/143118225/Informatik__BSc__nichtamtliche_Lesefassung.pdf'
def meta(grade,stage,label,src,title):
    return dict(subject='computing',country='DE',lang='de',stage=stage,grade=grade,source=src,sourceTitle=title,
     labels=['Eigene Übungsaktivität · Deutschland · Informatik · '+label,'Wir lernen','Beispiel','Was das Beispiel zeigt','Übungen','Teste dich',
      'Eigene Übungen nach dem Kerncurriculum; sie ersetzen nicht das Schulbuch oder den Unterricht.',
      'Wenn du es nicht verstanden hast: Schritt für Schritt','Lösungen (erst nachschauen, wenn du fertig bist)'])
def meta_uni(n,title):
    m=meta('uni-ba-'+str(n),'advanced','Bachelor Informatik, '+str(n)+'. Studienjahr',SRC_UNI,title)
    m['labels'][6]='Eigene Übungen nach der Studienordnung und den Modulbeschreibungen; sie ersetzen nicht Vorlesung, Übung oder Prüfung.'
    return m
def L(t,th,s,w,ex,te,st,an):return [t,th,s,w,ex,te,st,an]
