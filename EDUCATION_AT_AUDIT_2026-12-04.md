# Educație — Austria (AT): audit pe programă + manual (4 dec. 2026)

Cerința utilizatorului: Austria, la nivel de manual, toți anii (primar → universitate) acolo unde materia există anual, toate materiile pe rând.
Regula aplicației: un an apare doar dacă materia se predă oficial în anul respectiv **și** există lecții scrise după programă + manual aprobat (`education_teaching_years.mjs`).

## Sistemul școlar AT (id = Schulstufe)

| Treaptă | Schulstufe (id) | Denumire afișată |
|---|---|---|
| Volksschule | 1–4 | `Volksschule · N. Schulstufe` |
| Mittelschule / AHS-Unterstufe | 5–8 | `Mittelschule/AHS · 1.–4. Klasse (5.–8. Schulstufe)` |
| AHS-Oberstufe | 9–12 | `AHS-Oberstufe · 5.–8. Klasse (9.–12. Schulstufe)` |
| BHS (HTL, HAK, HLW …) | 13 | `BHS · 5. Jahrgang (13. Schulstufe)` |

Sursa: SchOG (RIS, Gesetzesnummer 10009265). Înainte, schema arăta „Klasse 1–13” în stil german, ceea ce era greșit pentru MS/AHS (1. Klasse = 5. Schulstufe).

## Ani oficiali pe materie (Stundentafeln) — `EDUCATION_OFFICIAL_YEARS.AT`

| Materie (app) | Materie AT | Ani oficiali | Sursa |
|---|---|---|---|
| Matematică | Mathematik | 1–12 | Lehrplan VS 2023, MS/AHS 2023, AHS-Oberstufe |
| Limbă și literatură | Deutsch | 1–12 | idem |
| Istorie | Geschichte und Politische Bildung | 6–12 | MS-Stundentafel BGBl. II 185/2012 i.d.F. 1/2023: –/2/2/2; AHS-Oberstufe 1/2/2/2 |
| Geografie | Geografie und wirtschaftliche Bildung | 5–12 | 2/1/2/1; Oberstufe 2/1/2/2 |
| Informatică | Digitale Grundbildung / Informatik | 5–9 | DGB 1 oră în fiecare clasă 5–8; Informatik AHS 5. Klasse |
| Fizică | Physik | 6–12 | MS –/1/2/2; Oberstufe RG 5.–8., Gymnasium 6.–8. Klasse |
| Chimie | Chemie | 8, 11, 12 | MS –/–/–/2; Oberstufe 7.–8. Klasse |
| Biologie | Biologie und Umweltbildung | 5–12 | 2/2/2/2; Oberstufe (RG 5.–8.). Sachunterricht VS integrat, fără manual de biologie |
| Astronomie | — | niciunul | nu există materie obligatorie; parte din Physik |

Noile Lehrpläne VS/MS/AHS-Unterstufe se aplică din 2023/24 ascendent și **în toate Schulstufen din 2026/27** (pädagogikpaket.at).

Vizibil = oficial ∩ scris. Matematica AT rămâne pe pachetele existente pe țară până la primul an național scris (regula: „Matematica nu e încă filtrată pentru alte țări”).

## Stare lecții (după această etapă)

| Materie | Ani scriși (manual) | Lipsă |
|---|---|---|
| Deutsch | **1, 2, 3, 4** (Volksschule completă: 33 + 36 + 34 + 34 lecții), **5, 6, 7, 8** (MS/AHS 1.–4. Klasse: 37 + 36 + 36 + 39 lecții), **9, 10** (5.–6. Klasse AHS-Oberstufe: 36 + 37 lecții) | 11–12, universitate |
| GPB, GWB, DGB/Informatik, Physik, Chemie, Biologie | — | toți anii oficiali |
| Mathematik | pachete generice existente (status `general-learning`, manual-placeholder) | rescriere pe manual 1–12 |

### Manualele aprobate folosite (doar date bibliografice; niciun text copiat)

- **Deutsch Sprachbuch 2** (Freund/Müller, öbv 2024), Schulbuchnummer **215757**, Bescheid BMBWF 18.09.2023, GZ 2022-0.901.975 — 36 lecții = capitolele Teil A (Das Sprachbuch kennen lernen … Im Winter ziehen wir uns warm an) + Teil B (So viel Schnee! … Ferienzeit), cu abilitățile din Kompetenzheft (Lernwörter, ABC, Namenwörter/Begleiter, Tunwörter, Wiewörter, Einzahl/Mehrzahl, Satzarten, ie, Doppelmitlaute, au/ei/eu, ä/äu, sp/st, Auslautverhärtung, Bildergeschichte, Nachricht, Buchtipp).
- **Deutsch Sprachbuch 3** (öbv 2025), Schulbuchnummer **220422**, Bescheid 14.06.2024, GZ 2023-0.747.965 — 34 lecții = capitolele Teil A/B (Hallo, da sind wir wieder! … Ferienzeit – Urlaubszeit) + Kompetenzheft (Ableiten ä/ö/ü, -ung/-heit/-keit, Wortstamm, Mitvergangenheit, Zeitformen, äu/eu, Dehnungs-h, Wortfamilien, Wörterbuch, Umstellprobe, Wortbausteine, Doppelmitlaute/ck/tz, Beistrich, wörtliche Rede, Fürwörter).
- **Deutsch Sprachbuch 4** (öbv 2026), Schulbuchnummer **225270**, Bescheid BMB 07.08.2025, GZ 2024-0.735.336 — 34 lecții = capitolele Teil A/B (Abenteuer und Erlebnisse in den Ferien … Die Volksschulzeit geht zu Ende) + Arbeitsheft (vier Fälle, Steckbrief, Schreibkonferenz, Nominalisierung, Vergleichsformen, Pronomen, Subjekt/Prädikat, Ergänzungen, Satzglieder, Orts-/Zeitangaben, zweiteiliges Prädikat, nachgestellter Begleitsatz, ver-/zer-/ent-, tz/ck, -ieren/ai, das/dass, s/ss/ß, Bundesländer).
- **Vielfach Deutsch 1, Sprachbuch** (öbv), Schulbuchnummer **210250**, Bescheid BMBWF 3. Jänner 2023, GZ 2021-0.724.443, 1. Klasse MS/AHS-Unterstufe, Lehrplan 2023 — 37 lecții în 6 unități = capitolele cărții: A Am Anfang: Alles anders, alles neu! (sich vorstellen, Regeln); 1 Sich mit Ich-Geschichten vorstellen (Ich-Perspektive, Verschiebeprobe, Bindewörter, Schreibplan, Nomen und Artikel, Großschreibung, Wörterbuch-Alphabet); 2 Bildgeschichten erzählen (Satzarten, wörtliche Rede, Verb/Personalpronomen, Präteritum/Perfekt, Stammformen); 3 Spannend erzählen (Sinneseindrücke, Spannungssteigerung, Adjektive, Ersatzwörter, Märchen, Prädikat/Subjekt, Grundform nachschlagen, kurze/lange Vokale); 4 Miteinander kommunizieren (Jugendliteratur, E-Mail/Telefonat, Entscheidungs-/Ergänzungsfragen, du/Sie, Brief, Adverb, Objekte 3./4. Fall, s-Schreibung); 5 Informationen zusammenfassen (Sachtext, Schlüsselwörter, Diagramme, Wortfamilien, Adverbialbestimmungen, Zeitstufen/Zeitformen). Sursa planului: oebv.at/flippingbook/9783209117267.
- **Vielfach Deutsch 2, Sprachbuch** (Doubek, Schimpl, Wurzinger; öbv 2024), Schulbuchnummer **215254**, Bescheid BMBWF 11. Juli 2024, GZ 2022-0.740.361, 2. Klasse MS/AHS, Lehrplan 2023 — 36 lecții în 6 unități: A Wissen auffrischen (Wortarten, Zeitformen, Satzglieder, Textsorten); 1 Aus verschiedenen Perspektiven erzählen (Perspektive, Till Eulenspiegel, wörtliche Rede, Attribute, Ich-Erzählung, Präpositionen und Fälle, Wechselpräpositionen, Tageszeiten groß/klein); 2 Anleitungen verfassen (Rezept, Imperativ, Aktiv/Passiv, Aufzählung Beistrich/Doppelpunkt, Anleitung, typisch österreichische Wörter, Verben als Nomen); 3 Sagen nacherzählen (antike Sagen, Nacherzählung, Haupt-/Gliedsatz, das/dass, unregelmäßige Stammformen, Präpositionalobjekt); 4 Mit Berichten informieren (Schlagzeilen, umgekehrte Pyramide, Bericht, Passiv in allen Zeitformen, s/ss/ß in Wortfamilien, Beistrich im zusammengesetzten Satz); 5 Meinung äußern und begründen (Argument, Meinung begründen, Modalverben, Antwortschreiben, Adjektive/Partizipien als Nomen). Sursa planului: oebv.at/flippingbook/9783209117274.
- **Vielfach Deutsch 3, Schulbuch** (Doubek, Schimpl, Schönleitner, Wurzinger, Ziepl; öbv 2025), Schulbuchnummer **220647** (E-BOOK+ 220669), Bescheid BMB 13. Mai 2025, GZ 2024-0.000.484, 3. Klasse MS/AHS-Unterstufe, Lehrplan 2023 — 36 lecții în 6 unități: A Wissen auffrischen (Wortbildung, Wortarten/Wortformen, Formen des Verbs, Satzglieder und zusammengesetzte Sätze); 1 Anliegen äußern (Urlaubsangebote/Beschwerdegründe, mündliche Beschwerde, Nominal-/Verbalstil, Verben als Nomen mit Signalwörtern, Bedingungssätze, Beschwerdebrief, Beistrich Haupt-/Gliedsatz); 2 Den Inhalt literarischer Texte wiedergeben (Sagen und Hauptthema, Wortbedeutungen, Sage–Ballade, Balladen vortragen, Inhaltsangabe, Vorzeitigkeit, Nomen großschreiben); 3 Mit Meinungstexten appellieren (Informationen vergleichen, Stellungnahme, Gliedsatz/Infinitivgruppe, Meinungstext, freie Rede, Beistrich vor aber/sondern, Konjunktiv II); 4 Nach Vorgaben erzählen (Jugendliteratur/Stilmittel, Erzähleinstiege, wörtliche Rede, Attribut/Attributsatz, Erzählen nach Vorgaben); 5 Informationen zusammenfassen (Haupt-/Detailinformationen, soziale Medien hinterfragen, Infografiken, indirekte Rede, Zusammenfassung, Groß-/Kleinschreibung Eigennamen). Sursa planului: oebv.at/flippingbook/9783209117281.
- **Vielfach Deutsch 4, Sprachbuch** (Doubek, Oberaigner, Schimpl, Schönleitner, Wurzinger; öbv 2026), Schulbuchnummer **225347** (E-BOOK+ 225350), Bescheid BMB 17. Februar 2026, GZ 2024-0.923.490, 4. Klasse MS/AHS-Unterstufe, Lehrplan 2023 — 39 lecții în 6 unități: A Wissen auffrischen (Präpositionen/Fälle, das–dass, Attribut und zusammengesetzte Sätze, Textsorten); 1 Sich bewerben und vorstellen (Jugendliteratur Berufsorientierung, Hard/Soft Skills, Stellenangebote, Lebenslauf im Nominalstil, Bewerbungsschreiben, Vorstellungsgespräch, Wörterbuch groß/klein–getrennt/zusammen); 2 Diagramme beschreiben und erklären (Diagrammarten, Sachtext/Wissenschaftspodcast, Beeinflussen mit Zahlen, Schreibung von Zahlen, Schreibplan Diagrammbeschreibung, Umfragen, Textzusammenhang); 3 Inhaltsangabe und Interpretation (Kurzgeschichte/Trümmerliteratur – Borchert, Metaphern und Redewendungen, Figuren/Motive/Leerstellen, Erzählung hören, interpretierende Inhaltsangabe, indirekte Rede Konjunktiv I, Aussage modifizieren); 4 Argumentieren und Position beziehen (Streitthemen, Stellungnahmen hören, Behauptung–Begründung–Beispiel, Pro/Kontra ordnen, Erörterung, Fallfehler mir/mich, Beistrich Aufzählungen); 5 Informationen zusammenfassen (Unklarheiten beseitigen, Streichmethode, Mitschreiben, Satzbau und Fremdwörter, Getrennt-/Zusammenschreibung, Zusammenfassung, Beistrich Infinitivgruppen/Einschübe). Sursa planului: oebv.at/flippingbook/9783209117298.
- **sprachreif 1, Deutsch Oberstufe** (Hörbinger, Moser, Schragl-Fouchal, Walthall; öbv 2021), Schulbuchnummer **205280** (E-Book+ 205282), Bescheid BMBWF 9. August 2021, GZ 2020-0.673.655, 5. Klasse AHS-Oberstufe, Lehrplan 2018 — 36 lecții în 6 unități: In die Oberstufe starten (Kommunikationsquadrat, Lesestrategien, Maturatextsorten, modernes Märchen, Gattungen, Sprachrichtigkeit) · Verschiedenheit verstehen (Debatte, journalistische Darstellungsformen, Leserbrief, Kurzgeschichte Schnurre, Tageszeitungen, Groß-/Kleinschreibung) · Sagenhaftes erleben (symmetrische/asymmetrische Kommunikation, Inhaltsangabe, Erzählperspektive, Prometheus/Nibelungenlied, Filmrezension, Kongruenz/Zeichensetzung) · Haltung zeigen (Präsentation/Feedback, Fachartikel, Zusammenfassung, Antigone, Recherche, Tempus/Modus, Schärfung/Dehnung) · „Familie“ neu denken (Podiumsdiskussion, nichtlineare Texte, Erörterung, fiktional/nichtfiktional, Familie in Medien, Konnektoren/s-Schreibung) · Körperkult hinterfragen (Schreibstile österr. Autor*innen, kreatives Schreiben, Slam Poetry/konkrete Poesie, Werbung, Numerus/Genus/Kasus, runder Tisch). Maturatextsorten 5. Klasse: Leserbrief, Zusammenfassung, Erörterung.
- **sprachreif 2, Deutsch Oberstufe** (Hörbinger, Moser, Schragl-Fouchal, Walthall; öbv 2022), Schulbuchnummer **210201** (E-Book+ 210202), Bescheid BMBWF 15. Juli 2022, GZ 2021-0.727.589, 6. Klasse AHS-Oberstufe, Lehrplan 2018 — 37 lecții în 6 unități după cuprinsul cărții (flippingbook 9783209113931): Liebe/Mittelalter (Streitgespräch 3-B-Schema, Ackermann aus Böhmen, informative Textsorten + Text-Bild, Formen der Zusammenfassung, Minnesang, Informationsquellen kritisch, Konjunktiv indirekte Rede) · Glaube/Reformation (rhetorische Stilmittel, appellative Strategien in Flugblättern, Erörterung, Reformationstexte, Flugblätter/Faust-Volksbuch, Apostroph) · Humanismus (Feedback zur Erörterung, Literaturtheorie/-geschichte, Kommentar planen + verfassen, Humanismus, Medien damals/heute, Sprichwörter/Aphorismen) · Barock (Bilder/Fotos, Embleme, Leserbrief, barocke Lyrik/Sonett, nichtlineare Texte, Denotat/Konnotat) · Aufklärung/Theater (öffentliche Reden/sachlich äußern, Literatur- und Theaterkritik, offener Brief, Kant + Ringparabel, Emilia Galotti, Theaterentwicklung/Shakespeare) · Sturm und Drang (Spontanrede, Werbetexte AIDA/KISS, Empfehlung, Magazine, Sturm und Drang, Getrennt-/Zusammenschreibung). Titlurile exacte ale capitolelor 2–6 din ediția 2022 nu au putut fi citite integral; unitățile au titluri descriptive (temă + epocă), ordinea temelor urmează cuprinsul. Maturatextsorte 6. Klasse: Kommentar.
- Clasa 1 (`AT/de-1.json`, existent): Lehrplan VS 2023, secvența Fibel aprobate.

Terminologie austriacă respectată: Jänner, Mitvergangenheit (Präteritum) / Vergangenheit (Perfekt), Rufzeichen, Beistrich, Topfen, Paradeiser, Marille, Erdäpfel, Sackerl, heuer.

## Fișiere

- `education_worldwide_paths.mjs` — schema AT cu denumirile reale.
- `education_teaching_years.mjs` — `EDUCATION_OFFICIAL_YEARS.AT`; `EDUCATION_TEACHING_YEARS.AT` = oficial ∩ scris.
- `scripts/build_literature_national_packs.mjs` — `LITERATURE_KNOWN.AT`.
- `scripts/national_pack_authoring/au/at_meta.py`, `at_literature_2.py` … `at_literature_10.py` — surse (rulare: `python3 scripts/national_pack_authoring/mk.py <fișier>`).
- `public/education/literature/authored/AT/de-2.json`, `de-3.json`, `de-4.json` + `catalog.json`.
- `tests_austria_education.mjs` (în `deploy-cloudflare.yml` și `build-android-apk.yml`).

## Ordinea următoare

Deutsch 11–12 (AHS-Oberstufe: sprachreif 3/4) → universitate → Germanistik Bachelor (Universität Wien) → GPB 6–12 → GWB 5–12 → DGB 5–8 + Informatik 9 → Mathematik 1–12 (rescriere pe manual) → Physik → Chemie → Biologie. Statut pachete: `partial-original-material-independent-review-pending`.
