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

# Sekundarstufe II (AHS-Oberstufe), 5.–8. Klasse = 9.–12. Schulstufe; semestrierter Lehrplan 2018 (Deutsch, Kompetenzbereiche).
OS_LP='https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10008568'
OS_LP_TITLE=('Lehrplan der allgemeinbildenden höheren Schulen, Oberstufe (BGBl. Nr. 88/1985 i. d. F. BGBl. II Nr. 219/2016, '
 'Lehrplan 2018), Pflichtgegenstand Deutsch, ')
OS_DEUTSCH_BOOKS={
 '9':('sprachreif 1, Deutsch Oberstufe (Katrin Hörbinger, Florian Moser, Kathrin Schragl-Fouchal, Birgit Walthall; öbv, Wien 2021), Schulbuchnummer 205280, '
      'approbiert mit Bescheid des BMBWF vom 9. August 2021 (GZ 2020-0.673.655) für die 5. Klasse der AHS-Oberstufe, Lehrplan 2018'),
 '10':('sprachreif 2, Deutsch Oberstufe (Katrin Hörbinger, Florian Moser, Kathrin Schragl-Fouchal, Birgit Walthall; öbv, Wien 2022), Schulbuchnummer 210201, '
      'approbiert mit Bescheid des BMBWF vom 15. Juli 2022 (GZ 2021-0.727.589) für die 6. Klasse der AHS-Oberstufe, Lehrplan 2018'),
 '11':('sprachreif 3/4, Deutsch Oberstufe, Teil 7. Klasse (Katrin Hörbinger, Florian Moser, Kathrin Schragl-Fouchal, Birgit Walthall; öbv, Wien 2024), Schulbuchnummer 215558, '
      'approbiert mit Bescheid des BMBWF vom 6. Oktober 2023 (GZ 2022-0.744.306) für die 7.–8. Klasse der AHS-Oberstufe, Lehrplan 2018'),
 '12':('sprachreif 3/4, Deutsch Oberstufe, Teil 8. Klasse (Katrin Hörbinger, Florian Moser, Kathrin Schragl-Fouchal, Birgit Walthall; öbv, Wien 2024), Schulbuchnummer 215558, '
      'approbiert mit Bescheid des BMBWF vom 6. Oktober 2023 (GZ 2022-0.744.306) für die 7.–8. Klasse der AHS-Oberstufe, Lehrplan 2018'),
}
OS_KLASSE={'9':'5','10':'6','11':'7','12':'8'}

def os_labels(grade):
    return ['Eigene Übungsaktivität · Österreich · Deutsch · '+OS_KLASSE[grade]+'. Klasse AHS-Oberstufe ('+grade+'. Schulstufe)',
     'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene Übungen nach Lehrplan und Schulbuch-Abfolge, keine offizielle Reifeprüfungsaufgabe und kein Text aus dem Schulbuch.',
     'Wenn Sie es nicht verstanden haben: Schritt für Schritt','Lösungen (erst nachschauen, wenn Sie fertig sind)']

def os_deutsch_meta(grade,focus):
    return dict(subject='literature',country='AT',lang='de',stage='medium',grade=grade,source=OS_LP,
     sourceTitle=OS_LP_TITLE+OS_KLASSE[grade]+'. Klasse ('+grade+'. Schulstufe): Mündliche Kompetenz, Textkompetenz, Schriftliche Kompetenz, '
      'Literarische Bildung, Mediale Bildung, Sprachreflexion ('+focus+'). Kapitelabfolge nach dem approbierten Schulbuch '+OS_DEUTSCH_BOOKS[grade]+
      '; eigene Materialien, kein Text aus dem Schulbuch',
     labels=os_labels(grade))

# Universität Wien, Bachelorstudium Deutsche Philologie (UA 033 617), Curriculum Version 2011
# (MBl. 17.06.2011, 23. Stück, Nr. 151; Änderungen 30.06.2014 Nr. 240 und 26.06.2023 Nr. 132) + empfohlener Studienpfad der SPL 10.
UNI_SRC='https://senat.univie.ac.at/fileadmin/user_upload/s_senat/konsolidierte_Bachelorcurricula/BA_DeutschePhilologie_Version2011.pdf'
UNI_SRC_TITLE=('Universität Wien, Curriculum für das Bachelorstudium Deutsche Philologie (Studienkennzahl UA 033 617, Version 2011, '
 'Mitteilungsblatt vom 17.06.2011, 23. Stück, Nr. 151, i. d. F. der Änderungen vom 30.06.2014, Nr. 240, und vom 26.06.2023, Nr. 132), '
 'empfohlener Studienpfad der Studienprogrammleitung 10, ')

def uni_labels(n):
    return ['Eigene Übungsaktivität · Österreich · Deutsche Philologie · Bachelor, '+str(n)+'. Studienjahr',
     'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene Übungen nach dem Curriculum, keine offizielle Modulprüfung und kein Text aus einer Lehrveranstaltung oder einem Lehrbuch.',
     'Wenn Sie es nicht verstanden haben: Schritt für Schritt','Lösungen (erst nachschauen, wenn Sie fertig sind)']

def uni_germ_meta(n,semesters,modules):
    return dict(subject='literature',country='AT',lang='de',stage='advanced',grade='uni-ba-'+str(n),source=UNI_SRC,
     sourceTitle=UNI_SRC_TITLE+str(n)+'. Studienjahr ('+semesters+'): '+modules+
      '; andere österreichische Universitäten (Graz, Innsbruck, Salzburg, Klagenfurt) haben eigene Curricula; eigene Materialien, kein Text aus einer Lehrveranstaltung',
     labels=uni_labels(n))

# Geschichte und Politische Bildung (GPB): MS/AHS-Unterstufe 2.–4. Klasse (6.–8. Schulstufe), Lehrplan 2023
# (BGBl. II Nr. 185/2012 i. d. F. BGBl. II Nr. 1/2023 und Nr. 239/2023), Anwendungsbereiche 1–9 je Klasse.
GPB_SEK_LP_TITLE=('Lehrplan der Mittelschulen und der AHS-Unterstufe (BGBl. II Nr. 185/2012 bzw. Nr. 88/1985, '
 'i. d. F. BGBl. II Nr. 1/2023 und Nr. 239/2023), Pflichtgegenstand Geschichte und Politische Bildung, ')
GPB_SEK_BOOKS={
 '6':('Zeitbilder 2, Geschichte und Politische Bildung (öbv, Wien), Schulbuchnummer 215667, approbiert mit Bescheid des BMBWF '
      'vom 27. März 2023 (GZ 2022-0.744.137) für die 2. Klasse an Mittelschulen und AHS (Unterstufe), Lehrplan 2023'),
 '7':('Bausteine Geschichte 3, Geschichte · Politische Bildung (öbv, Wien 2025), Schulbuchnummer 220358, approbiert mit Bescheid des BMBWF '
      'vom 30. September 2024 (GZ 2023-0.756.961) für die 3. Klasse an Mittelschulen und AHS (Unterstufe), Lehrplan 2023'),
 '8':('erleben und gestalten 4, Geschichte und Politische Bildung (öbv, Wien 2026), Schulbuchnummer 225239, approbiert mit Bescheid des BMBWF '
      'vom 2. Oktober 2025 (GZ 2024-0.744.984) für die 4. Klasse an Mittelschulen und AHS (Unterstufe), Lehrplan 2023'),
}

def gpb_sek_labels(grade):
    return ['Eigene Übungsaktivität · Österreich · Geschichte und Politische Bildung · '+SEK_KLASSE[grade]+'. Klasse Mittelschule/AHS ('+grade+'. Schulstufe)',
     'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene Übungen nach Lehrplan und Schulbuch-Abfolge, kein offizieller Test und kein Text aus dem Schulbuch.',
     'Wenn du es nicht verstanden hast: Schritt für Schritt','Lösungen (erst nachschauen, wenn du fertig bist)']

def gpb_sek_meta(grade,focus):
    return dict(subject='history',country='AT',lang='de',stage='lower',grade=grade,source=SEK_LP,
     sourceTitle=GPB_SEK_LP_TITLE+SEK_KLASSE[grade]+'. Klasse ('+grade+'. Schulstufe): '+focus+
      '. Kapitelabfolge nach dem approbierten Schulbuch '+GPB_SEK_BOOKS[grade]+'; eigene Materialien, kein Text aus dem Schulbuch',
     labels=gpb_sek_labels(grade))

# AHS-Oberstufe Geschichte und Sozialkunde/Politische Bildung, Lehrplan 2016 (BGBl. II Nr. 219/2016, semestriert ab 6. Klasse, aufsteigend ab 2017/18).
# Der neue AHS-Oberstufenlehrplan (BGBl. II Nr. 323/2026) tritt erst ab 1. 9. 2027 aufsteigend in Kraft.
GPB_OS_LP_TITLE=('Lehrplan der allgemeinbildenden höheren Schulen, Oberstufe (BGBl. Nr. 88/1985 i. d. F. BGBl. II Nr. 219/2016 und Nr. 264/2020), '
 'Pflichtgegenstand Geschichte und Sozialkunde/Politische Bildung, ')
GPB_OS_BOOKS={
 '9':('Zeitbilder 5, Geschichte und Sozialkunde/Politische Bildung (Josef Scheipl, Alois Scheucher, Ulrike Ebenhoch; öbv, Wien 2024), Schulbuchnummer 160217, '
      'approbiert mit Bescheid vom 19. September 2012 (GZ BMUKK-5.018/0096-B/8/2011), aktualisierte Fassung nach Lehrplan 2017 mit Bescheid des BMBWF '
      'vom 6. Oktober 2023 (GZ 2023-0.450.770) für die 5. Klasse der AHS-Oberstufe'),
 '10':('Zeitbilder 6, Geschichte und Sozialkunde/Politische Bildung (Alois Scheucher, Ulrike Ebenhoch, Eduard Staudinger, Josef Scheipl; öbv, Wien), Schulbuchnummer 185182, '
      'approbiert mit Bescheid des BMB vom 16. Oktober 2017 (GZ BMB-5.018/0127-IT/3/2016) gemäß Lehrplan 2017 für die 6. Klasse der AHS-Oberstufe'),
 '11':('Zeitbilder 7, Geschichte und Sozialkunde/Politische Bildung (Eduard Staudinger, Ulrike Ebenhoch, Alois Scheucher, Josef Scheipl; öbv, Wien 2024), Schulbuchnummer 190257, '
      'approbiert mit Bescheid des BMBWF vom 16. Oktober 2018 (GZ BMB-5.018/0092-IT/3/2017) gemäß Lehrplan 2017 und erneut mit Bescheid vom 20. April 2021 (GZ 2020-0.673.836) für die 7. Klasse der AHS-Oberstufe'),
 '12':('Zeitbilder 8, Geschichte und Sozialkunde/Politische Bildung (Alois Scheucher, Eduard Staudinger, Josef Scheipl, Ulrike Ebenhoch; öbv, Wien 2020), Schulbuchnummer 195149, '
      'approbiert mit Bescheid des BMBWF vom 24. Juni 2019 (GZ BMBWF-5.018/0086-Präs/14/2018) gemäß Lehrplan 2017 für die 8. Klasse der AHS-Oberstufe'),
}

def gpb_os_labels(grade):
    return ['Eigene Übungsaktivität · Österreich · Geschichte und Sozialkunde/Politische Bildung · '+OS_KLASSE[grade]+'. Klasse AHS-Oberstufe ('+grade+'. Schulstufe)',
     'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene Übungen nach Lehrplan und Schulbuch-Abfolge, keine offizielle Reifeprüfungsaufgabe und kein Text aus dem Schulbuch.',
     'Wenn Sie es nicht verstanden haben: Schritt für Schritt','Lösungen (erst nachschauen, wenn Sie fertig sind)']

def gpb_os_meta(grade,focus):
    return dict(subject='history',country='AT',lang='de',stage='medium',grade=grade,source=OS_LP,
     sourceTitle=GPB_OS_LP_TITLE+OS_KLASSE[grade]+'. Klasse ('+grade+'. Schulstufe): '+focus+
      '. Kapitelabfolge nach dem approbierten Schulbuch '+GPB_OS_BOOKS[grade]+'; eigene Materialien, kein Text aus dem Schulbuch',
     labels=gpb_os_labels(grade))

# Universität Wien, Bachelorstudium Geschichte (UA 033 603), Curriculum Version 2019
# (MBl. 14.06.2019, 26. Stück, Nr. 188, in Kraft 1.10.2019) + empfohlener Pfad (Anhang).
UNI_HIST_SRC='https://senat.univie.ac.at/fileadmin/user_upload/s_senat/konsolidierte_Bachelorcurricula/BA_Geschichte_Vers2019.pdf'
UNI_HIST_SRC_TITLE=('Universität Wien, Curriculum für das Bachelorstudium Geschichte (Studienkennzahl UA 033 603, Version 2019, '
 'Mitteilungsblatt vom 14.06.2019, 26. Stück, Nr. 188, in Kraft seit 1. Oktober 2019), empfohlener Pfad durch das Studium (Anhang), ')

def uni_hist_labels(n):
    return ['Eigene Übungsaktivität · Österreich · Geschichte · Bachelor, '+str(n)+'. Studienjahr',
     'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene Übungen nach dem Curriculum, keine offizielle Modulprüfung und kein Text aus einer Lehrveranstaltung oder einem Lehrbuch.',
     'Wenn Sie es nicht verstanden haben: Schritt für Schritt','Lösungen (erst nachschauen, wenn Sie fertig sind)']

def uni_hist_meta(n,semesters,modules):
    return dict(subject='history',country='AT',lang='de',stage='advanced',grade='uni-ba-'+str(n),source=UNI_HIST_SRC,
     sourceTitle=UNI_HIST_SRC_TITLE+str(n)+'. Studienjahr ('+semesters+'): '+modules+
      '; andere österreichische Universitäten (Graz, Innsbruck, Salzburg, Klagenfurt, Linz) haben eigene Curricula; eigene Materialien, kein Text aus einer Lehrveranstaltung',
     labels=uni_hist_labels(n))

# Geographie und wirtschaftliche Bildung (GWB): MS/AHS-Unterstufe 1.–4. Klasse (5.–8. Schulstufe), Lehrplan 2023
# (BGBl. II Nr. 185/2012 bzw. Nr. 88/1985 i. d. F. BGBl. II Nr. 1/2023).
GWB_SEK_LP_TITLE=('Lehrplan der Mittelschulen und der AHS-Unterstufe (BGBl. II Nr. 185/2012 bzw. Nr. 88/1985, '
 'i. d. F. BGBl. II Nr. 1/2023), Pflichtgegenstand Geographie und wirtschaftliche Bildung, ')
GWB_SEK_BOOKS={
 '5':('unterwegs. Geographie und wirtschaftliche Bildung 1, Schulbuch (Christian Fridrich u. a.; öbv, Wien), Schulbuchnummer 210247, '
      'approbiert mit Bescheid des BMBWF vom 12. Mai 2023 (GZ 2021-0.727.775) für die 1. Klasse an Mittelschulen und AHS (Unterstufe), Lehrplan 2023'),
 '6':('unterwegs. Geographie und wirtschaftliche Bildung 2, Schulbuch (Christian Fridrich u. a.; öbv, Wien), Schulbuchnummer 215248, '
      'approbiert mit Bescheid des BMBWF vom 23. Jänner 2024 (GZ 2022-0.733.585) für die 2. Klasse an Mittelschulen und AHS (Unterstufe), Lehrplan 2023'),
 '7':('unterwegs. Geographie und wirtschaftliche Bildung 3, Schulbuch (Christian Fridrich u. a.; öbv, Wien), Schulbuchnummer 220386, '
      'approbiert mit Bescheid des BMB vom 3. April 2025 (GZ 2023-0.753.899) für die 3. Klasse an Mittelschulen und AHS (Unterstufe), Lehrplan 2023'),
 '8':('unterwegs. Geographie und wirtschaftliche Bildung 4, Schulbuch (Christian Fridrich u. a.; öbv, Wien 2026), Schulbuchnummer 225341 '
      '(Lehrplan 2023; Vorgängerausgabe SBNr 180092, Bescheid vom 21. September 2016, GZ BMBF-5.018/0116-B/8/2015, aktualisiert GZ 2021-0.378.942) '
      'für die 4. Klasse an Mittelschulen und AHS (Unterstufe)'),
}

def gwb_sek_labels(grade):
    return ['Eigene Übungsaktivität · Österreich · Geographie und wirtschaftliche Bildung · '+SEK_KLASSE[grade]+'. Klasse Mittelschule/AHS ('+grade+'. Schulstufe)',
     'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene Übungen nach Lehrplan und Schulbuch-Abfolge, kein offizieller Test und kein Text aus dem Schulbuch.',
     'Wenn du es nicht verstanden hast: Schritt für Schritt','Lösungen (erst nachschauen, wenn du fertig bist)']

def gwb_sek_meta(grade,focus):
    return dict(subject='geography',country='AT',lang='de',stage='lower',grade=grade,source=SEK_LP,
     sourceTitle=GWB_SEK_LP_TITLE+SEK_KLASSE[grade]+'. Klasse ('+grade+'. Schulstufe): '+focus+
      '. Kapitelabfolge nach dem approbierten Schulbuch '+GWB_SEK_BOOKS[grade]+'; eigene Materialien, kein Text aus dem Schulbuch',
     labels=gwb_sek_labels(grade))

# AHS-Oberstufe Geographie und Wirtschaftskunde (GW), Lehrplan 2016 (BGBl. II Nr. 219/2016, semestriert ab 6. Klasse).
# Der neue AHS-Oberstufenlehrplan (BGBl. II Nr. 323/2026) tritt erst ab 1. 9. 2027 aufsteigend in Kraft.
GWB_OS_LP_TITLE=('Lehrplan der allgemeinbildenden höheren Schulen, Oberstufe (BGBl. Nr. 88/1985 i. d. F. BGBl. II Nr. 219/2016), '
 'Pflichtgegenstand Geographie und Wirtschaftskunde, ')
GWB_OS_BOOKS={
 '9':('global 5, Geographie und Wirtschaftskunde (Elisabeth Dittrich, Johannes Dorfinger, Christian Fridrich, Bettina Fuhrmann u. a.; öbv, Wien), '
      'Schulbuchnummer 180202, approbiert mit Bescheid des BMB vom Juli 2017 (GZ BMBF-5.018/0050-IT/3/2016; aktualisiert GZ 2020-0.379.730) gemäß Lehrplan 2017 für die 5. Klasse der AHS-Oberstufe'),
 '10':('global 6, Geographie und Wirtschaftskunde (Elisabeth Dittrich, Johannes Dorfinger, Christian Fridrich, Bettina Fuhrmann u. a.; öbv, Wien), '
      'Schulbuchnummer 180816, approbiert mit Bescheid des BMB vom 13. Juni 2017 (GZ BMBF-5.018/0050-IT/3/2016) gemäß Lehrplan 2017 für die 6. Klasse der AHS-Oberstufe'),
 '11':('global 7, Geographie und Wirtschaftskunde (Elisabeth Dittrich, Johannes Dorfinger, Christian Fridrich, Bettina Fuhrmann u. a.; öbv, Wien), '
      'Schulbuchnummer 185719, approbiert mit Bescheid des BMBWF vom 27. August 2021 (GZ 2021-0.428.12) gemäß Lehrplan 2017 für die 7. Klasse der AHS-Oberstufe'),
 '12':('global 8, Geographie und Wirtschaftskunde (Elisabeth Dittrich, Johannes Dorfinger, Christian Fridrich, Bettina Fuhrmann u. a.; öbv, Wien), '
      'Schulbuchnummer 190804, approbiert mit Bescheid des BMBWF vom 19. Juli 2022 (GZ 2022-0.405.986) gemäß Lehrplan 2018 für die 8. Klasse der AHS-Oberstufe'),
}

def gwb_os_labels(grade):
    return ['Eigene Übungsaktivität · Österreich · Geographie und Wirtschaftskunde · '+OS_KLASSE[grade]+'. Klasse AHS-Oberstufe ('+grade+'. Schulstufe)',
     'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene Übungen nach Lehrplan und Schulbuch-Abfolge, keine offizielle Reifeprüfungsaufgabe und kein Text aus dem Schulbuch.',
     'Wenn Sie es nicht verstanden haben: Schritt für Schritt','Lösungen (erst nachschauen, wenn Sie fertig sind)']

def gwb_os_meta(grade,focus):
    return dict(subject='geography',country='AT',lang='de',stage='medium',grade=grade,source=OS_LP,
     sourceTitle=GWB_OS_LP_TITLE+OS_KLASSE[grade]+'. Klasse ('+grade+'. Schulstufe): '+focus+
      '. Kapitelabfolge nach dem approbierten Schulbuch '+GWB_OS_BOOKS[grade]+'; eigene Materialien, kein Text aus dem Schulbuch',
     labels=gwb_os_labels(grade))

# Universität Wien, Bachelorstudium Geographie (UA 033 655), Curriculum Version 2016
# (MBl. 30.06.2016, 44. Stück, Nr. 305, i. d. F. 26.06.2020, 25. Stück, Nr. 129).
UNI_GEO_SRC='https://senat.univie.ac.at/fileadmin/user_upload/s_senat/konsolidierte_Bachelorcurricula/BA_Geographie_Version2016.pdf'
UNI_GEO_SRC_TITLE=('Universität Wien, Curriculum für das Bachelorstudium Geographie (Studienkennzahl UA 033 655, Version 2016, '
 'Mitteilungsblatt vom 30.06.2016, 44. Stück, Nr. 305, i. d. F. vom 26.06.2020, 25. Stück, Nr. 129), ')

def uni_geo_labels(n):
    return ['Eigene Übungsaktivität · Österreich · Geographie · Bachelor, '+str(n)+'. Studienjahr',
     'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene Übungen nach dem Curriculum, keine offizielle Modulprüfung und kein Text aus einer Lehrveranstaltung oder einem Lehrbuch.',
     'Wenn Sie es nicht verstanden haben: Schritt für Schritt','Lösungen (erst nachschauen, wenn Sie fertig sind)']

def uni_geo_meta(n,semesters,modules):
    return dict(subject='geography',country='AT',lang='de',stage='advanced',grade='uni-ba-'+str(n),source=UNI_GEO_SRC,
     sourceTitle=UNI_GEO_SRC_TITLE+str(n)+'. Studienjahr ('+semesters+'): '+modules+
      '; andere österreichische Universitäten (Graz, Innsbruck, Salzburg, Klagenfurt) haben eigene Curricula; eigene Materialien, kein Text aus einer Lehrveranstaltung',
     labels=uni_geo_labels(n))

# Digitale Grundbildung (Pflichtgegenstand 5. bis 8. Schulstufe, Lehrplan 2023) und
# Informatik (Pflichtgegenstand der 5. Klasse AHS-Oberstufe, 9. Schulstufe).
DGB_SEK_LP_TITLE=('Lehrplan der Mittelschulen und der AHS-Unterstufe (BGBl. II Nr. 185/2012 bzw. Nr. 88/1985, '
 'i. d. F. BGBl. II Nr. 1/2023), Pflichtgegenstand Digitale Grundbildung, ')
DGB_BOOK=('vernetzt – Digitale Grundbildung, Schulbuch mit E-Book (Walter Fikisz, Katharina Bucher, Heinz Joachim Ciprina, '
 'Marianne Meyer, Uschi Rottinger, Jochen Schmid; öbv, Wien 2023), Schulbuchnummer 211005, '
 'approbiert mit Bescheid des BMBWF vom 10. Juli 2023 (GZ 2022-0.325.894) für die 1. Klasse, empfohlen für die 1. bis 4. Klasse, Lehrplan 2023')

def dgb_sek_labels(grade):
    return ['Eigene Übungsaktivität · Österreich · Digitale Grundbildung · '+SEK_KLASSE[grade]+'. Klasse Mittelschule/AHS ('+grade+'. Schulstufe)',
     'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene Übungen nach Lehrplan und Schulbuch-Abfolge, kein offizieller Test und kein Text aus dem Schulbuch.',
     'Wenn du es nicht verstanden hast: Schritt für Schritt','Lösungen (erst nachschauen, wenn du fertig bist)']

def dgb_meta(grade,focus):
    return dict(subject='computing',country='AT',lang='de',stage='lower',grade=grade,source=SEK_LP,
     sourceTitle=DGB_SEK_LP_TITLE+SEK_KLASSE[grade]+'. Klasse ('+grade+'. Schulstufe): '+focus+
      '. Kapitelabfolge nach dem approbierten Schulbuch '+DGB_BOOK+'; eigene Materialien, kein Text aus dem Schulbuch',
     labels=dgb_sek_labels(grade))

INF_OS_LP_TITLE=('Lehrplan der allgemeinbildenden höheren Schulen, Oberstufe (BGBl. Nr. 88/1985 i. d. F. BGBl. II Nr. 219/2016), '
 'Pflichtgegenstand Informatik, ')

def inf9_labels():
    return ['Eigene Übungsaktivität · Österreich · Informatik · 5. Klasse AHS-Oberstufe (9. Schulstufe)',
     'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene Übungen nach dem Lehrplan, keine offizielle Reifeprüfungsaufgabe und kein Text aus einem Schulbuch.',
     'Wenn Sie es nicht verstanden haben: Schritt für Schritt','Lösungen (erst nachschauen, wenn Sie fertig sind)']

def inf9_meta(focus):
    return dict(subject='computing',country='AT',lang='de',stage='medium',grade='9',source=OS_LP,
     sourceTitle=INF_OS_LP_TITLE+'5. Klasse (9. Schulstufe): '+focus+
      '. Kapitelabfolge nach den drei Bereichen des Lehrplans (Informatik, Mensch und Gesellschaft; Informatiksysteme; Praktische Informatik); eigene Materialien, kein Text aus einem Schulbuch',
     labels=inf9_labels())

# Universität Wien, Bachelorstudium Informatik (UA 033 521), Curriculum Version 2022
# (Mitteilungsblatt vom 24.06.2022, 44. Stück, Nr. 230, i. d. F. 27.06.2025, 27. Stück, Nr. 178).
UNI_INF_SRC='https://senat.univie.ac.at/fileadmin/user_upload/s_senat/konsolidierte_Bachelorcurricula/BA_Informatik_Version2022.pdf'
UNI_INF_SRC_TITLE=('Universität Wien, Curriculum für das Bachelorstudium Informatik (Studienkennzahl UA 033 521, Version 2022, '
 'Mitteilungsblatt vom 24.06.2022, 44. Stück, Nr. 230, i. d. F. vom 27.06.2025, 27. Stück, Nr. 178), ')

def uni_inf_labels(n):
    return ['Eigene Übungsaktivität · Österreich · Informatik · Bachelor, '+str(n)+'. Studienjahr',
     'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene Übungen nach dem Curriculum, keine offizielle Modulprüfung und kein Text aus einer Lehrveranstaltung oder einem Lehrbuch.',
     'Wenn Sie es nicht verstanden haben: Schritt für Schritt','Lösungen (erst nachschauen, wenn Sie fertig sind)']

def uni_inf_meta(n,semesters,modules):
    return dict(subject='computing',country='AT',lang='de',stage='advanced',grade='uni-ba-'+str(n),source=UNI_INF_SRC,
     sourceTitle=UNI_INF_SRC_TITLE+str(n)+'. Studienjahr ('+semesters+'): '+modules+
      '; andere österreichische Hochschulen (TU Wien, Graz, Innsbruck, Salzburg) haben eigene Curricula; eigene Materialien, kein Text aus einer Lehrveranstaltung',
     labels=uni_inf_labels(n))

# Mathematics: Schulstufen, not the volume number printed on secondary books.
VS_MATH_BOOKS={
 '1':'Alles klar! 1, Lehrplan 2023 (VERITAS), ISBN 978-3-7101-5260-3, Schulbuchnummer 210769',
 '2':'Alles klar! 2, Lehrplan 2023 (VERITAS), ISBN 978-3-7101-6073-8, Schulbuchnummer 215400',
 '3':'Alles klar! 3, Lehrplan 2023 (VERITAS), ISBN 978-3-7101-6803-1, Schulbuchnummer 220210',
 '4':'Alles klar! 4, Lehrplan 2023 (VERITAS), ISBN 978-3-7101-6816-1'}
SEK_MATH_BOOKS={
 '5':'Mathe 1 (hpt), ISBN 978-3-230-05474-6, Schulbuchnummer 210823',
 '6':'Mathe 2 (hpt), ISBN 978-3-230-05479-1, Schulbuchnummer 215987',
 '7':'Mathe 3 (hpt), ISBN 978-3-230-05536-1, Schulbuchnummer 220940',
 '8':'Mathe 4 (hpt), ISBN 978-3-230-05541-5, Schulbuchnummer 226024'}
OS_MATH_BOOKS={
 '9':'Mathematik verstehen 5 (öbv), ISBN 978-3-209-12361-9',
 '10':'Mathematik verstehen 6 (öbv), ISBN 978-3-209-12362-6',
 '11':'Mathematik verstehen 7 (öbv), ISBN 978-3-209-12363-3',
 '12':'Mathematik verstehen 8 (öbv), ISBN 978-3-209-09572-5'}

def math_meta(grade,focus):
    n=int(grade)
    stage='beginner' if n<=4 else 'lower' if n<=8 else 'medium'
    source=VS_LP if n<=4 else SEK_LP if n<=8 else OS_LP
    book=(VS_MATH_BOOKS if n<=4 else SEK_MATH_BOOKS if n<=8 else OS_MATH_BOOKS)[grade]
    basis=('Lehrplan der Volksschule, Mathematik (BGBl. II Nr. 1/2023)' if n<=4 else
           'Lehrplan der Mittelschule, Mathematik (BGBl. II Nr. 1/2023)' if n<=8 else
           'Lehrplan der AHS-Oberstufe, Mathematik (BGBl. II Nr. 219/2016, Lehrplan 2018)')
    sequence=('Curriculare Reihenfolge; Orientierung an der Teil-A/Teil-B-Struktur der Reihe '+book+
              '; vollständiges Inhaltsverzeichnis nicht verifiziert, keine behauptete Kapitelentsprechung' if n<=4 else
              'Thematische Auswahl in der Kapitelreihenfolge nach '+book)
    register='du' if n<=8 else 'Sie'
    return dict(subject='math',country='AT',lang='de',stage=stage,grade=grade,source=source,
      sourceTitle=basis+', '+grade+'. Schulstufe: '+focus+'. '+sequence+
       '; eigene ergänzende Materialien, kein Schulbuchtext; unabhängige fachliche Prüfung ausständig',
      labels=['Eigene Übungsaktivität · Österreich · Mathematik · '+grade+'. Schulstufe',
       'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
       'Eigene ergänzende Übungen, kein offizieller Test und kein Text aus dem Schulbuch.',
       'Wenn '+register+' es nicht verstanden haben: Schritt für Schritt' if n>=9 else 'Wenn du es nicht verstanden hast: Schritt für Schritt',
       'Lösungen (erst nachschauen, wenn Sie fertig sind)' if n>=9 else 'Lösungen (erst nachschauen, wenn du fertig bist)'])

UNI_MATH_SRC='https://senat.univie.ac.at/fileadmin/user_upload/senat/Curricularkommission/Bachelorstudien/BA_Mathematik_Vers2021.pdf'

def uni_math_meta(n,focus):
    return dict(subject='math',country='AT',lang='de',stage='advanced',grade='uni-ba-'+str(n),source=UNI_MATH_SRC,
      sourceTitle='Universität Wien, Bachelorstudium Mathematik (033 621), Curriculum Version 2021, Stand August 2022, '
       'Mitteilungsblatt 10.05.2021 Nr. 123, Änderung 24.06.2022 Nr. 238; 180 ECTS, sechs Semester. '+
       str(n)+'. Studienjahr: '+focus+'. Didaktische Auswahl nach dem empfohlenen Studienverlauf, '
       'keine vollständige Lehrveranstaltung und keine amtliche Jahresprüfung; Wahlmodule sind als Auswahl zu verstehen, '
       'andere Hochschulen haben eigene Curricula; eigene ergänzende Materialien, unabhängige fachliche Prüfung ausständig',
      labels=['Eigene Übungsaktivität · Österreich · Mathematik · Universität Wien · Bachelor, '+str(n)+'. Studienjahr',
       'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
       'Eigene ergänzende Übungen nach dem Curriculum, keine offizielle Universitätsprüfung.',
       'Wenn Sie es nicht verstanden haben: Schritt für Schritt','Lösungen (erst nachschauen, wenn Sie fertig sind)'])

# ---------------------------------------------------------------------------
# Universität Wien: Bachelor Physik (033 676, Version 2026) und Bachelor
# Astronomie (033 661, Version 2023). Nur Metadaten aus den Curricula; die
# Kapitel sind eigene ergänzende Materialien, keine Lehrveranstaltungstexte.
# ---------------------------------------------------------------------------
UNI_PHYS_SRC='https://senat.univie.ac.at/fileadmin/user_upload/senat/Curricularkommission/Bachelorstudien/BA_Physik_Version2026.pdf'

def uni_phys_labels(n):
    return ['Eigene Übungsaktivität · Österreich · Physik · Universität Wien · Bachelor, '+str(n)+'. Studienjahr',
     'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene ergänzende Übungen nach dem Curriculum (Version 2026), keine offizielle Modulprüfung, kein Skriptum- oder Vorlesungstext.',
     'Wenn Sie es nicht verstanden haben: Schritt für Schritt','Lösungen (erst nachschauen, wenn Sie fertig sind)']

def uni_phys_meta(n,semesters,modules):
    return dict(subject='physics',country='AT',lang='de',stage='advanced',grade='uni-ba-'+str(n),source=UNI_PHYS_SRC,
     sourceTitle='Universität Wien, Bachelorstudium Physik (Studienkennzahl UA 033 676), Curriculum Version 2026, '
      'Stand Juni 2026, Mitteilungsblatt vom 7. April 2026 Nr. 149, in Kraft ab 1. Oktober 2026; 180 ECTS, sechs Semester. '
      +str(n)+'. Studienjahr ('+semesters+'): '+modules+
      '. Didaktische Auswahl: die Module sind dem Curriculum entnommen, die Zuordnung zu Studienjahren ist eine eigene '
      'Gruppierung entlang der dortigen Modulreihenfolge (EP1-EP4, TP1-TP5, LA/ANA, PROG) und keine amtliche '
      'Semesterempfehlung; die Semestertabelle des Curriculums (Seiten 31-34) war nicht abrufbar; keine vollständige '
      'Lehrveranstaltung und keine amtliche Jahresprüfung; andere Hochschulen (TU Wien, Graz, Innsbruck, Linz) haben eigene '
      'Curricula; eigene ergänzende Materialien, unabhängige fachliche Prüfung ausständig',
     labels=uni_phys_labels(n))

UNI_ASTRO_SRC='https://senat.univie.ac.at/fileadmin/user_upload/senat/Curricularkommission/Bachelorstudien/BA_Astronomie_Version2023.pdf'

def uni_astro_labels(n):
    return ['Eigene Übungsaktivität · Österreich · Astronomie · Universität Wien · Bachelor, '+str(n)+'. Studienjahr',
     'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene ergänzende Übungen nach dem Curriculum (Version 2023), keine offizielle Modulprüfung, kein Skriptum- oder Vorlesungstext.',
     'Wenn Sie es nicht verstanden haben: Schritt für Schritt','Lösungen (erst nachschauen, wenn Sie fertig sind)']

def uni_astro_meta(n,semesters,modules):
    return dict(subject='astronomy',country='AT',lang='de',stage='advanced',grade='uni-ba-'+str(n),source=UNI_ASTRO_SRC,
     sourceTitle='Universität Wien, Bachelorstudium Astronomie (Studienkennzahl UA 033 661), Curriculum Version 2023, '
      'Stand Juni 2023, Mitteilungsblatt vom 4. Mai 2023 Nr. 107; 180 ECTS, sechs Semester. '
      +str(n)+'. Studienjahr ('+semesters+'): '+modules+
      '. Didaktische Auswahl nach dem im Curriculum angegebenen empfohlenen Studienverlauf; keine vollständige '
      'Lehrveranstaltung und keine amtliche Jahresprüfung; Wahlfächer und Erweiterungscurricula sind nicht als Pflichtmodule '
      'dargestellt; eigene ergänzende Materialien, unabhängige fachliche Prüfung ausständig',
     labels=uni_astro_labels(n))

UNI_CHEM_SRC='https://senat.univie.ac.at/fileadmin/user_upload/senat/Curricularkommission/Bachelorstudien/BA_Chemie_Version2024.pdf'

def uni_chem_labels(n):
    return ['Eigene Übungsaktivität · Österreich · Chemie · Universität Wien · Bachelor, '+str(n)+'. Studienjahr',
     'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene ergänzende Übungen nach dem Curriculum (Version 2024), keine offizielle Modulprüfung, kein Skriptum- oder Vorlesungstext.',
     'Wenn Sie es nicht verstanden haben: Schritt für Schritt','Lösungen (erst nachschauen, wenn Sie fertig sind)']

def uni_chem_meta(n,semesters,modules):
    return dict(subject='chemistry',country='AT',lang='de',stage='advanced',grade='uni-ba-'+str(n),source=UNI_CHEM_SRC,
     sourceTitle='Universität Wien, Bachelorstudium Chemie (Studienkennzahl UA 033 662), Curriculum Version 2024, '
      'Stand Juli 2024, Mitteilungsblatt vom 28. März 2024, 14. Stück, Nr. 88, in Kraft ab 1. Oktober 2024; '
      '180 ECTS, sechs Semester, Aufnahmeverfahren vor der Zulassung. '
      +str(n)+'. Studienjahr ('+semesters+'): '+modules+
      '. Didaktische Auswahl nach dem im Curriculum (Anhang) angegebenen empfohlenen Pfad; keine vollständige '
      'Lehrveranstaltung und keine amtliche Jahresprüfung; Wahlbereich und Erweiterungscurricula sind nicht als '
      'Pflichtmodule dargestellt; eigene ergänzende Materialien, unabhängige fachliche Prüfung ausständig',
     labels=uni_chem_labels(n))

UNI_BIO_SRC='https://senat.univie.ac.at/fileadmin/user_upload/senat/Curricularkommission/Bachelorstudien/BA_Biologie_Version2015.pdf'

def uni_bio_labels(n):
    return ['Eigene Übungsaktivität · Österreich · Biologie · Universität Wien · Bachelor, '+str(n)+'. Studienjahr',
     'Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich',
     'Eigene ergänzende Übungen nach dem Curriculum (Version 2015, Stand Juli 2021), keine offizielle Modulprüfung, kein Skriptum- oder Vorlesungstext.',
     'Wenn Sie es nicht verstanden haben: Schritt für Schritt','Lösungen (erst nachschauen, wenn Sie fertig sind)']

def uni_bio_meta(n,modules):
    return dict(subject='biology',country='AT',lang='de',stage='advanced',grade='uni-ba-'+str(n),source=UNI_BIO_SRC,
     sourceTitle='Universität Wien, Bachelorstudium Biologie (Studienkennzahl UA 033 630), Curriculum Version 2015, '
      'Stand Juli 2021, Mitteilungsblatt vom 26. Juni 2015, 28. Stück, Nr. 198, mit Änderungen bis 25. Juni 2021; '
      '180 ECTS, sechs Semester, Aufnahmeverfahren vor der Zulassung (1.030 Studienplätze), durchschnittliche '
      'Studiendauer 8,4 Semester (Datenstand Dezember 2024). Aufbau: StEOP 16 ECTS (BIO 1, BIO 2), '
      'Pflichtmodulgruppe 44 ECTS (BIO 3–BIO 10), alternative Pflichtmodulgruppe 120 ECTS mit einem von sieben '
      'Schwerpunkten, darin biologische Wahlfächer 10, Bachelorarbeit 10 und wissenschaftliche '
      'Zusatzqualifikationen 15 ECTS. '+str(n)+'. Studienjahr: '+modules+
      '. Die Gruppierung folgt Voraussetzungen und Modulreihenfolge, ist also didaktisch und keine amtliche '
      'Semesterzuordnung; eigene ergänzende Materialien, unabhängige fachliche Prüfung ausständig',
     labels=uni_bio_labels(n))
