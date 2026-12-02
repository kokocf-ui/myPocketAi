SRC='https://www.uni-frankfurt.de/169960708/05_BA_HF_Germanistik_mit_Unterschrift.pdf'
def gmeta(n,title):
    return dict(subject='literature',country='DE',lang='de',stage='advanced',grade='uni-ba-'+str(n),source=SRC,
     sourceTitle='Goethe-Universität Frankfurt, Bachelor of Arts Germanistik (Hauptfach), Studiengangspezifischer Anhang vom 12. Februar 2025, '+str(n)+'. Studienjahr: '+title+'; jede Universität hat einen eigenen Studienplan, Reihenfolge und Bezeichnungen können abweichen; eigene Materialien, kein Text aus einem Lehrbuch oder einer Vorlesung',
     labels=['Eigene Übungsaktivität · Deutschland · Germanistik · Bachelor, '+str(n)+'. Studienjahr','Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
      'Eigene Übungen nach dem Studienplan, keine offizielle Prüfung und kein Text aus einem Lehrbuch.',
      'Wenn du es nicht verstanden hast: Schritt für Schritt','Lösungen (erst nachschauen, wenn du fertig bist)'])
def L(t,th,s,w,ex,te,st,an):return [t,th,s,w,ex,te,st,an]
