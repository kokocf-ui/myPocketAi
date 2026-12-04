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
