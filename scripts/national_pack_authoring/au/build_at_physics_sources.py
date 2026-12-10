#!/usr/bin/env python3
"""Austrian lower-secondary physics, approved textbook-topic mapping.

Select repository-owned original explanations, not textbook text. Every selection
is traceable below. No fallback, padding, or packs for years without a textbook.
Run --check after the normal pack builder has assigned content versions.
"""
import copy,json,pathlib,sys
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parent))
from at_physics_extensions import EXTRA
ROOT=pathlib.Path(__file__).resolve().parents[3]
def R(g,*ids):return [f'{g}:{i}' for i in ids]
def X(*ids):return ['X:'+i for i in ids]
PLAN={
'6':[
 ('Physik in unserem Leben',X('question','units','mass','model')),
 ('Vom Schall und vom Hören',R('10',11,12)+X('soundmedium','pitch','loud','ear','echo','instrument')),
 ('Vom Licht und vom Sehen',R('7',1,2,7,3)),
 ('Der Lichtweg wird verändert',R('7',4,5,6)+X('total','eye')),
 ('Die Farben und das Licht',R('7',8)+X('mix','pigment'))],
'7':[
 ('Bewegungen und Kräfte',R('8',1,2,3,4,5,7,8,9,10)),
 ('Elektrizität und Magnetismus',R('9',1,3,5)+R('7',13)+R('9',4,6)+R('7',17,15,16,9,10)+R('9',18,19)),
 ('Ohne Energie geht nichts',R('8',17,20)+R('9',15,20)+R('10',1,4,3,6))],
'8':[
 ('Elektromagnetische Strahlung',X('iruv')+R('10',23)+X('microwave')),
 ('Wärme in unserer Welt',R('7',20)+X('heat')+R('7',21,23,24)+X('convection')+R('7',22)),
 ('Über Wetter und Klima',R('8',24)+X('weather','cloud','greenhouse','climate')+R('10',8)),
 ('Radioaktivität',R('10',14,15,16,17,19,18,21,22,25))]
}
# Oberstufe: textbook editions explicitly identified below, not a transplanted
# German grade sequence. Grade 9 is RG; other AHS tracks have different timing.
PLAN.update({
'9':[
 ('Bewegung und Kraft',X('units')+R('11',1,2,3,4,7,8,9,10,11,19,20,21,22)),
 ('Druck in Flüssigkeiten und Gasen',R('8',21,22,23,24)),
 ('Energie',R('11',13,14,15)),
 ('Thermodynamik',R('7',20,21,22,23,24)+X('heat','convection','idealgas','firstlaw','engine'))],
'10':[
 ('Erhaltungssätze',R('11',16,17)+R('uni-ba-1',5,6)),
 ('Mechanische Schwingungen und Wellen',R('12',16,17,24,19,20,21,22,23,25)),
 ('Ladung, Spannung und Stromkreis',R('9',1,3,4,5,6,7,9,10,11,14,15,16)),
 ('Elektrisches Feld und Magnetfeld',R('12',1,2,3,4,8,9))],
'11':[
 ('Grundlagen der Elektrotechnik und Energieversorgung',R('10',1,2,3,4,5,6,7)),
 ('Halbleiter und elektromagnetische Wellen',R('uni-ba-3',10)+R('10',24)+R('12',18)+R('13',26)+X('microwave')),
 ('Optik',R('7',4,5,8)+R('13',27,28)+R('uni-ba-2',4)),
 ('Klima und Temperaturstrahlung',X('greenhouse','climate')+R('uni-ba-2',6)),
 ('Quanten und Atome',R('13',1,2,3,4,5,7,9,11,12))],
'12':[
 ('Relativitätstheorie',R('13',19,20,21)),
 ('Kernphysik und Strahlenschutz',R('10',15)+R('13',13,14,15,16,17,18)+R('10',21,22)),
 ('Teilchenphysik',R('uni-ba-3',14,15,16,17,18)),
 ('Astrophysik und Kosmologie',R('13',22,23,24,25)),
 ('Wissenschaft, Daten und Verantwortung',R('10',25)+R('uni-ba-3',21,22))]
})
UPPER={
 '9':('9783209133137','215580','18. September 2023, GZ 20220.744.183','Sexl Physik 5 RG; Lehrplan 2018; nur Realgymnasium'),
 '10':('9783209086419','180218','BMBF-5.018/0114-B/8/2015 (Verlagsimpressum)','Sexl Physik 6 RG; ältere approbierte Ausgabe; Themenfolge RG, nicht G'),
 '11':('9783209086433','185728','21. Februar 2018, BMB-5.018/0037-IT/3/2017','Sexl Physik 7; approbierte Ausgabe Lehrplan 2017'),
 '12':('9783209086440','190807','7. Juni 2019, BMBWF-5.018/0030-IT/3/2018','Sexl Physik 8; approbierte Ausgabe Lehrplan 2018')}

ISBN={'6':'9783209123190','7':'9783209123206','8':'9783209123213'}
WORKBOOK={'6':'9783209123237','7':'9783209123244','8':'9783209123251'}
SBN={'6':'215261','7':'220382','8':'225329'}
APPROVAL={'6':'10. Oktober 2023 (Begleitarbeitsheft, SBN 215262)',
 '7':'23. August 2024','8':'17. Februar 2026, GZ 2024-0.741.940'}
BANK={}
for path in sorted((ROOT/'public/education/physics/authored/DE').glob('de-*.json')):
 for i,record in enumerate(json.loads(path.read_text())['chapters'].values(),1):
  BANK[f'{path.stem[3:]}:{i}']=record['de']
def make(grade):
 chapters={};units=[];n=0
 for title,keys in PLAN[grade]:
  ids=[]
  for origin in keys:
   n+=1;stage='lower' if int(grade)<=8 else 'medium';key=f'eu-year-at-{stage}-{grade}-l{n:02d}';ids.append(key)
   row=copy.deepcopy(EXTRA[origin[2:]] if origin.startswith('X:') else BANK[origin])
   # Safe Austrian terminology normalization; no foreign syllabus labels reused.
   row['sample']=row['sample'].removesuffix(' (eigenes Beispiel).').rstrip('.')+' (eigenes Beispiel).'
   chapters[key]={'de':row}
  units.append({'title':title,'keys':ids})
 volume=int(grade)-4
 stage='lower' if int(grade)<=8 else 'medium'
 if stage=='medium':
  isbn,sbn,approval,book=UPPER[grade]
  title=f'{book}, ISBN {isbn}, SBN {sbn}; {volume}. Klasse AHS-Oberstufe = {grade}. Schulstufe. Approbation: {approval}. Themenabgleich mit dem Verlagsinhaltsverzeichnis https://www.oebv.at/flippingbook/{isbn}/3/ . Eigene ergänzende Materialien aus dem eigenen DE-Bestand und neue Originallektionen, keine Buchtexte. Didaktische Themenauswahl, keine vollständige Buchabdeckung, keine unabhängige Fachbegutachtung. Andere Schulformen und neuere Ausgaben können abweichen.'
  source='https://www.oebv.at/flippingbook/'+isbn+'/'
 else:
  title=None;source=None
 return {'schema':'mypocket-literature-authored/v2','country':'AT','stage':stage,'grade':grade,'version':'',
  'source':source or 'https://www.oebv.at/flippingbook/'+ISBN[grade]+'/',
  'sourceTitle':title or f'Physik verstehen {volume} (öbv), Schulbuch mit E-Book, ISBN {ISBN[grade]}, SBN {SBN[grade]}; MS/AHS-Unterstufe {volume}. Klasse = {grade}. Schulstufe, Lehrplan 2023. Approbation: {APPROVAL[grade]}. Themenabgleich mit dem Inhaltsverzeichnis des zugehörigen Arbeitshefts ISBN {WORKBOOK[grade]}: https://www.oebv.at/flippingbook/{WORKBOOK[grade]}/ . Originale ergänzende Lernmaterialien, keine Texte oder Aufgaben aus dem Schulbuch. Erklärungen aus dem eigenen DE-Bestand nach österreichischer Themenfolge ausgewählt und durch eigene neue Lektionen ergänzt. Keine vollständige Abdeckung jeder Buchseite, keine unabhängige Fachbegutachtung.',
  'status':'partial-original-material-independent-review-pending','sourceLanguage':'de',
  'labels':[f'Eigene Übungsaktivität · Österreich · Physik · {grade}. Schulstufe','Wir lernen','Eigenes Beispiel','Erklärung','Übungen','Teste dich','Originale ergänzende Übungen zu Lehrbuchthemen; keine offiziellen Prüfungsaufgaben und kein Ersatz für das Schulbuch.',('Wenn Sie es nicht verstanden haben: Schritt für Schritt' if stage=='medium' else 'Wenn du es nicht verstanden hast: Schritt für Schritt'),'Lösungen (erst nachschauen, wenn du fertig bist)'],
  'units':units,'chapters':chapters}
for grade in PLAN:
 pack=make(grade);out=ROOT/f'public/education/physics/authored/AT/de-{grade}.json'
 if '--check' in sys.argv:
  existing=json.loads(out.read_text());existing['version']='';assert existing==pack,'AT physics out of date: '+grade
 else:
  out.parent.mkdir(parents=True,exist_ok=True);out.write_text(json.dumps(pack,ensure_ascii=False,indent=1)+'\n')
 print(('PASS ' if '--check' in sys.argv else 'WROTE ')+str(out.relative_to(ROOT))+' '+str(len(pack['chapters']))+' lessons')
