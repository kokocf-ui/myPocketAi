# Austria (AT) — national packs: official Lehrplan + approved textbook (Schulbuchliste) as sequence.
# Own material only: chapter themes and order follow the approved textbook, no text is copied.
import os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))

VS_LP='https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10009275'
VS_LP_TITLE='Lehrplan der Volksschule (BGBl. Nr. 134/1963 i. d. F. BGBl. II Nr. 1/2023), Deutsch, '

# Approved textbooks (Schulbuchliste, schulbuchaktion.at). Bibliographic data only.
VS_DEUTSCH_BOOKS={
 '2':('Deutsch Sprachbuch 2 (Josef Freund, Martina Müller; öbv, Wien 2024), Schulbuchnummer 215757, '
      'approbiert mit Bescheid des BMBWF vom 18. September 2023 (GZ 2022-0.901.975) für die 2. Schulstufe, Lehrplan 2023'),
 '3':('Deutsch Sprachbuch 3 (Josef Freund, Martina Müller; öbv, Wien 2025), Schulbuchnummer 220422, '
      'approbiert mit Bescheid des BMBWF vom 14. Juni 2024 (GZ 2023-0.747.965) für die 3. Schulstufe, Lehrplan 2023'),
 '4':('Deutsch Sprachbuch 4 (Josef Freund, Martina Müller; öbv, Wien 2026), Schulbuchnummer 225270, '
      'approbiert mit Bescheid des BMB vom 7. August 2025 (GZ 2024-0.735.336) für die 4. Schulstufe, Lehrplan 2023'),
}

def vs_labels(grade):
    return ['Eigene Übungsaktivität · Österreich · Deutsch · '+grade+'. Schulstufe (Volksschule)','Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene Übungen nach Lehrplan und Schulbuch-Abfolge, kein offizieller Test und kein Text aus dem Schulbuch.',
     'Wenn du es nicht verstanden hast: Schritt für Schritt','Lösungen (erst nachschauen, wenn du fertig bist)']

def vs_deutsch_meta(grade,focus):
    return dict(subject='literature',country='AT',lang='de',stage='beginner',grade=grade,source=VS_LP,
     sourceTitle=VS_LP_TITLE+grade+'. Schulstufe: (Zu-)Hören und Sprechen, Lesen, Verfassen von Texten, (Recht-)Schreiben und Sprachbetrachtung ('+focus+'). '
      'Kapitelabfolge nach dem approbierten Schulbuch '+VS_DEUTSCH_BOOKS[grade]+'; eigene Materialien, kein Text aus dem Schulbuch',
     labels=vs_labels(grade))

def L(t,th,s,w,ex,te,st,an):return [t,th,s,w,ex,te,st,an]

# Sekundarstufe I (Mittelschule / AHS-Unterstufe), 1.–4. Klasse = 5.–8. Schulstufe.
SEK_LP='https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20007850'
SEK_LP_TITLE=('Lehrplan der Mittelschulen und der AHS-Unterstufe (BGBl. II Nr. 185/2012 bzw. Nr. 88/1985, '
 'i. d. F. BGBl. II Nr. 1/2023), Pflichtgegenstand Deutsch, ')
SEK_DEUTSCH_BOOKS={
 '5':('Vielfach Deutsch 1, Sprachbuch (öbv, Wien), Schulbuchnummer 210250, approbiert mit Bescheid des BMBWF '
      'vom 3. Jänner 2023 (GZ 2021-0.724.443) für die 1. Klasse an Mittelschulen und AHS (Unterstufe), Lehrplan 2023'),
 '6':('Vielfach Deutsch 2, Sprachbuch (Margit Doubek, Karl Schimpl, Wolfgang Wurzinger; öbv, Wien 2024), Schulbuchnummer 215254, '
      'approbiert mit Bescheid des BMBWF vom 11. Juli 2024 (GZ 2022-0.740.361) für die 2. Klasse an Mittelschulen und AHS (Unterstufe), Lehrplan 2023'),
 '7':('Vielfach Deutsch 3, Sprachbuch (Margit Doubek, Karl Schimpl, Regina Schönleitner, Wolfgang Wurzinger, Stefan Ziepl; öbv, Wien 2025), Schulbuchnummer 220647, '
      'approbiert mit Bescheid des BMB vom 13. Mai 2025 (GZ 2024-0.000.484) für die 3. Klasse an Mittelschulen und AHS (Unterstufe), Lehrplan 2023'),
 '8':('Vielfach Deutsch 4, Sprachbuch (Margit Doubek, Noah Oberaigner, Karl Schimpl, Regina Schönleitner, Wolfgang Wurzinger; öbv, Wien 2026), Schulbuchnummer 225347, '
      'approbiert mit Bescheid des BMB vom 17. Februar 2026 (GZ 2024-0.923.490) für die 4. Klasse an Mittelschulen und AHS (Unterstufe), Lehrplan 2023'),
}
SEK_KLASSE={'5':'1','6':'2','7':'3','8':'4'}

def sek_labels(grade):
    return ['Eigene Übungsaktivität · Österreich · Deutsch · '+SEK_KLASSE[grade]+'. Klasse Mittelschule/AHS ('+grade+'. Schulstufe)',
     'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene Übungen nach Lehrplan und Schulbuch-Abfolge, kein offizieller Test und kein Text aus dem Schulbuch.',
     'Wenn du es nicht verstanden hast: Schritt für Schritt','Lösungen (erst nachschauen, wenn du fertig bist)']

def sek_deutsch_meta(grade,focus):
    return dict(subject='literature',country='AT',lang='de',stage='lower',grade=grade,source=SEK_LP,
     sourceTitle=SEK_LP_TITLE+SEK_KLASSE[grade]+'. Klasse ('+grade+'. Schulstufe): Zuhören und Sprechen, Lesen, Schreiben, '
      'Sprachbetrachtung und Rechtschreibung ('+focus+'). Kapitelabfolge nach dem approbierten Schulbuch '+SEK_DEUTSCH_BOOKS[grade]+
      '; eigene Materialien, kein Text aus dem Schulbuch',
     labels=sek_labels(grade))
