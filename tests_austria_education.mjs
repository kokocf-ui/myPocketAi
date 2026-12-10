// Austria (AT): Education years follow the Austrian school system and only
// show years that are officially taught AND have authored lessons after the
// Lehrplan + approved textbook (Schulbuchliste).
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {worldwideSchoolYears} from './education_worldwide_paths.mjs';
import {EDUCATION_OFFICIAL_YEARS,EDUCATION_TEACHING_YEARS,educationSubjectYearVisible,EDUCATION_TEACHING_YEARS_SCRIPT,EDUCATION_AUTHORED_UNI_YEARS} from './education_teaching_years.mjs';

// 1) Austrian year names: Volksschule Schulstufe, MS/AHS Klasse, AHS-Oberstufe, BHS 13.
const at=st=>worldwideSchoolYears('AT',st,'literature');
assert.deepEqual(at('beginner').map(x=>x.id),['1','2','3','4']);
assert.equal(at('beginner')[1].ro,'Volksschule · 2. Schulstufe');
assert.equal(at('lower')[0].ro,'Mittelschule/AHS · 1. Klasse (5. Schulstufe)');
assert.equal(at('medium')[0].ro,'AHS-Oberstufe · 5. Klasse (9. Schulstufe)');
assert.match(at('medium').at(-1).ro,/^BHS/);
// University ladder: Universität Wien Bachelor years 1–3 (UNIVERSITY_HG_YEARS.AT).
assert.deepEqual(at('advanced').map(x=>x.id),['higher-education-year-1','higher-education-year-2','higher-education-year-3']);
assert.equal(at('advanced')[0].ro,'Universität · Bachelor Jahr 1');
assert.equal(at('advanced')[2].en,'University · Bachelor year 3');
assert.ok(!at('lower').some(x=>/Klasse 5$/.test(x.ro)),'no German-style "Klasse 5" for the 1st MS class');

// 2) Official plan from the Stundentafeln.
const off=EDUCATION_OFFICIAL_YEARS.AT;
assert.deepEqual(off.history.school,['6','7','8','9','10','11','12'],'GPB starts in the 2nd MS/AHS class');
assert.deepEqual([...off.geography.school],['5','6','7','8','9','10','11','12'],'Geographie und wirtschaftliche Bildung 5–8 + Geographie und Wirtschaftskunde 9–12');
assert.deepEqual(off.chemistry.school,['8','11','12']);
assert.deepEqual(off.computing.school,['5','6','7','8','9']);
assert.deepEqual([...off.astronomy.school],[]);
assert.ok(off.literature.school.length===12&&!off.literature.school.includes('13'));

// 3) Visible years = official ∩ authored. Deutsch Volksschule 1–4 is authored.
const catalog=JSON.parse(readFileSync('public/education/literature/authored/catalog.json','utf8'));
const atLit=catalog.years.filter(y=>y.country==='AT'&&y.stage!=='advanced').map(y=>y.grade);
for(const g of ['1','2','3','4','5','6','7','8','9','10','11','12'])assert.ok(atLit.includes(g),'AT Deutsch '+g+' authored');
assert.deepEqual([...EDUCATION_TEACHING_YEARS.AT.literature.school],atLit.filter(g=>off.literature.school.includes(g)));
for(const g of ['1','2','3','4','5','6','7','8','9','10','11','12'])assert.equal(educationSubjectYearVisible('AT','literature',g),true);
assert.equal(educationSubjectYearVisible('AT','literature','13'),false,'BHS 13 not authored');
// Subjects without authored AT years show no school years (no invented lessons).
for(const s of ['history','geography','computing','physics','chemistry','biology','astronomy'])
 for(const g of ['1','5','9'])if(!(EDUCATION_TEACHING_YEARS.AT[s].school.includes(g)))assert.equal(educationSubjectYearVisible('AT',s,g),false,s+' '+g);
assert.equal(educationSubjectYearVisible('AT','history','4'),false,'no GPB in Volksschule');
// GPB (Lehrplan 2023, Anwendungsbereiche) in the sequence of the approved textbook Zeitbilder (öbv).
assert.equal(educationSubjectYearVisible('AT','history','6'),true,'GPB 2. Klasse authored');
const g6=JSON.parse(readFileSync('public/education/history/authored/AT/de-6.json','utf8'));
assert.equal(g6.stage,'lower');assert.match(g6.sourceTitle,/Zeitbilder 2.*215667/);assert.match(g6.labels[0],/Geschichte und Politische Bildung · 2\. Klasse/);
assert.deepEqual(g6.units.map(u=>u.title).slice(0,3),['Die Anfänge der Menschheit','Alte Kulturen weltweit','Mittelalterliche Lebensformen']);
for(const t of ['Ostarrîchi','Carnuntum','Kinderrechtskonvention','Habsburg','Robot'])assert.match(JSON.stringify(g6.chapters),new RegExp(t),'GPB 2. Klasse '+t);
for(const r of Object.values(g6.chapters))assert.match(r.de.steps.at(-1),/^Achtung:/);
const g7=JSON.parse(readFileSync('public/education/history/authored/AT/de-7.json','utf8'));
assert.equal(educationSubjectYearVisible('AT','history','7'),true);assert.match(g7.sourceTitle,/Bausteine Geschichte 3.*220358/);
assert.equal(g7.units[0].title,'Aufbruch in die Neuzeit');assert.equal(g7.units.at(-1).title,'Politische Bildung: Identitäten, Parteien und Wahlen');
for(const t of ['Toleranzpatent','Staatsgrundgesetz','Semmeringbahn','Sarajevo','Saint-Germain','Genfer Flüchtlingskonvention','Wahlrechtsgrundsätze'])assert.match(JSON.stringify(g7.chapters),new RegExp(t),'GPB 3. Klasse '+t);
// Lehrplan 2023 moved the voyages of discovery to the 2. Klasse.
assert.match(JSON.stringify(g6.chapters),/Kolumbus/);assert.doesNotMatch(JSON.stringify(g7.chapters),/Kolumbus/);
const g8=JSON.parse(readFileSync('public/education/history/authored/AT/de-8.json','utf8'));
assert.equal(educationSubjectYearVisible('AT','history','8'),true);assert.match(g8.sourceTitle,/erleben und gestalten 4.*225239/);
assert.equal(g8.units.length,11);assert.equal(g8.units[0].title,'Demokratie in der Zwischenkriegszeit');assert.equal(g8.units.at(-1).title,'Medien und politische Kommunikation');
for(const t of ['Saint-Germain','Justizpalast','Lackenbach','Wannseekonferenz','Jägerstätter','Staatsvertrag','Zwentendorf','Vranitzky','Paneuropäische','Volksbegehren','Filterblase'])assert.match(JSON.stringify(g8.chapters),new RegExp(t),'GPB 4. Klasse '+t);
for(const r of Object.values(g8.chapters))assert.match(r.de.steps.at(-1),/^Achtung:/);
// AHS-Oberstufe GSPB still follows Lehrplan 2016 until the 2026 Lehrplan starts in 2027/28; Oberstufe packs address students with "Sie".
const g9=JSON.parse(readFileSync('public/education/history/authored/AT/de-9.json','utf8'));
assert.equal(educationSubjectYearVisible('AT','history','9'),true);assert.equal(g9.stage,'medium');
assert.match(g9.sourceTitle,/BGBl\. II Nr\. 219\/2016.*Zeitbilder 5.*160217/);assert.match(g9.labels[0],/5\. Klasse AHS-Oberstufe/);assert.match(g9.labels[7],/Sie/);
assert.deepEqual(g9.units.map(u=>u.title),['Kompetenztraining: Wie wir Geschichte verstehen können','Die antike Welt – Griechenland und Rom','Das Mittelalter – eine 1000-jährige Epoche','Längsschnitte: Stadt und Recht']);
for(const t of ['Kleisthenes','Ostrakismos','Noricum','Tetrarchie','Canossa','Goldene Bulle','Wiener Gesera','Rudolf IV','Hammurapi'])assert.match(JSON.stringify(g9.chapters),new RegExp(t),'GSPB 5. Klasse '+t);
for(const r of Object.values(g9.chapters)){assert.match(r.de.steps.at(-1),/^Achtung:/);assert.doesNotMatch(r.de.exercises.join(' '),/\b(Nenne|Erkläre|Beschreibe) /);}
const g10=JSON.parse(readFileSync('public/education/history/authored/AT/de-10.json','utf8'));
assert.equal(educationSubjectYearVisible('AT','history','10'),true);assert.equal(g10.stage,'medium');
assert.match(g10.sourceTitle,/BGBl\. II Nr\. 219\/2016.*Zeitbilder 6.*185182/);assert.match(g10.labels[0],/6\. Klasse AHS-Oberstufe/);assert.match(g10.labels[7],/Sie/);
assert.deepEqual(g10.units.map(u=>u.title),['Die frühe Neuzeit – Europa im Wandel','Expansion – vom Kolonialismus zum Imperialismus','Von der Aufklärung bis zum Ersten Weltkrieg','Österreich vom Aufgeklärten Absolutismus bis zum Ende der Monarchie']);
for(const t of ['Tordesillas','Kongokonferenz','Herero','Pragmatische Sanktion','Glorious','Gouges','Kudlich','Toleranzpatent','Badeni','Suttner','Villa Giusti','Mercator'])assert.match(JSON.stringify(g10.chapters),new RegExp(t),'GSPB 6. Klasse '+t);
for(const r of Object.values(g10.chapters)){assert.match(r.de.steps.at(-1),/^Achtung:/);assert.doesNotMatch(r.de.exercises.join(' '),/\b(Nenne|Erkläre|Beschreibe) /);}
const g11=JSON.parse(readFileSync('public/education/history/authored/AT/de-11.json','utf8'));
assert.equal(educationSubjectYearVisible('AT','history','11'),true);assert.equal(g11.stage,'medium');
assert.match(g11.sourceTitle,/BGBl\. II Nr\. 219\/2016.*Zeitbilder 7.*190257/);assert.match(g11.labels[0],/7\. Klasse AHS-Oberstufe/);assert.match(g11.labels[7],/Sie/);
assert.deepEqual(g11.units.map(u=>u.title),['Die Zwischenkriegszeit – Umbrüche und Krisen','Österreich I – die Erste Republik','Nationalsozialismus und Zweiter Weltkrieg','Das bipolare Weltsystem und sein Zusammenbruch','Entkolonialisierung und Nord-Süd-Konflikt','Politische und soziale Welten nach 1945']);
for(const t of ['Marienthal','Brest-Litowsk','Kelsen','Schattendorf','Justizpalast','Sportpalast','Jägerstätter','Srebrenica','Dien Bien Phu','Terms of Trade','Lichtermeer','Dohnal'])assert.match(JSON.stringify(g11.chapters),new RegExp(t),'GSPB 7. Klasse '+t);
for(const r of Object.values(g11.chapters)){assert.match(r.de.steps.at(-1),/^Achtung:/);assert.doesNotMatch(r.de.exercises.join(' '),/\b(Nenne|Erkläre|Beschreibe) /);}
const g12=JSON.parse(readFileSync('public/education/history/authored/AT/de-12.json','utf8'));
assert.equal(educationSubjectYearVisible('AT','history','12'),true);assert.equal(g12.stage,'medium');
assert.match(g12.sourceTitle,/BGBl\. II Nr\. 219\/2016.*Zeitbilder 8.*195149/);assert.match(g12.labels[0],/8\. Klasse AHS-Oberstufe/);assert.match(g12.labels[7],/Sie/);
assert.deepEqual(g12.units.map(u=>u.title),['Österreich II – die Zweite Republik','Politische und rechtliche Systeme','Medien und Mediendemokratie','Internationale Politik der Gegenwart','Emanzipatorische Bewegungen und Gegenströmungen nach 1945']);
for(const t of ['Belvedere','Kreisky','Bierlein','Baugesetze','Sozialpartnerschaft','Rundfunkvolksbegehren','Schwankungsbreite','Römische Statut','Tian’anmen','Nakba','Istanbul-Konvention','Heldenplatz'])assert.match(JSON.stringify(g12.chapters),new RegExp(t),'GSPB 8. Klasse '+t);
for(const r of Object.values(g12.chapters)){assert.match(r.de.steps.at(-1),/^Achtung:/);assert.doesNotMatch(r.de.exercises.join(' '),/\b(Nenne|Erkläre|Beschreibe) /);}
// Austrian national mathematics now covers VS, MS/AHS and the three bachelor study years.
assert.deepEqual([...EDUCATION_TEACHING_YEARS.AT.math.school],Array.from({length:12},(_,i)=>String(i+1)));
for(const g of EDUCATION_TEACHING_YEARS.AT.math.school)assert.equal(educationSubjectYearVisible('AT','math',g),true);
assert.equal(educationSubjectYearVisible('AT','math','13'),false,'BHS 13 has a different curriculum');
assert.deepEqual(EDUCATION_AUTHORED_UNI_YEARS.math.AT,['uni-ba-1','uni-ba-2','uni-ba-3']);
// Browser registry carries AT too.
// Robust to key order (math may be authored later): the AT literature entry lists the authored years.
const scriptAt=EDUCATION_TEACHING_YEARS_SCRIPT.match(/"AT":\{[^}]*?"literature":(\[[^\]]*\])/);
assert.ok(scriptAt,'browser registry carries AT literature');
const scriptAtGeo=EDUCATION_TEACHING_YEARS_SCRIPT.match(/"AT":\{[^}]*?"geography":(\[[^\]]*\])/);
assert.ok(scriptAtGeo,'browser registry carries AT geography');
assert.deepEqual(JSON.parse(scriptAtGeo[1]),[...EDUCATION_TEACHING_YEARS.AT.geography.school]);
assert.deepEqual(JSON.parse(scriptAt[1]),[...EDUCATION_TEACHING_YEARS.AT.literature.school]);

// 4) Packs follow the approved textbooks (bibliographic data only) in tutor format:
// VS 2–4 Deutsch Sprachbuch (öbv); 1.–4. Klasse MS/AHS Vielfach Deutsch 1–4 (öbv); AHS-Oberstufe sprachreif (öbv, Lehrplan 2018).
const books={'2':['215757','beginner'],'3':['220422','beginner'],'4':['225270','beginner'],'5':['210250','lower'],'6':['215254','lower'],'7':['220647','lower'],'8':['225347','lower'],'9':['205280','medium'],'10':['210201','medium'],'11':['215558','medium'],'12':['215558','medium']};
for(const [g,[sbnr,stage]] of Object.entries(books)){
 const pack=JSON.parse(readFileSync(`public/education/literature/authored/AT/de-${g}.json`,'utf8'));
 assert.equal(pack.stage,stage);assert.equal(pack.grade,g);assert.equal(pack.sourceLanguage,'de');
 assert.match(pack.sourceTitle,new RegExp('Schulbuchnummer '+sbnr));
 assert.match(pack.sourceTitle,stage==='medium'?/Lehrplan 2018/:/Lehrplan 2023/);
 assert.match(pack.source,/ris\.bka\.gv\.at/);
 assert.equal(pack.labels.length,9);
 const keys=Object.keys(pack.chapters);
 assert.ok(keys.length>=30&&keys.length<=40,'AT de-'+g+' has '+keys.length+' lessons');
 for(const k of keys){
  const r=pack.chapters[k].de;
  assert.equal(r.exercises.length,5);assert.equal(r.test.length,5);assert.equal(r.answers.length,5);
  assert.match(r.steps.at(-1),/^Achtung:/,'last step = common mistake ('+k+')');
 }
 // Austrian standard German, not German-German defaults.
 const text=JSON.stringify(pack.chapters);
 // Januar may appear only as a contrast (nicht Januar) or as the explained German-German equivalent: Jänner (Januar).
 assert.equal((text.match(/Januar/g)||[]).length,(text.match(/nicht Januar/g)||[]).length+(text.match(/Jänner \(Januar\)/g)||[]).length,'Jänner, not Januar');
}
// e/ä exercises must have a related a-word (no 'Gefahr' trap).
for(const g of Object.keys(books))assert.ok(!/e oder ä: Gef_hr/.test(readFileSync(`public/education/literature/authored/AT/de-${g}.json`,'utf8')));
const p5=JSON.parse(readFileSync('public/education/literature/authored/AT/de-5.json','utf8'));
assert.match(p5.labels[0],/1\. Klasse Mittelschule\/AHS \(5\. Schulstufe\)/);
assert.deepEqual(p5.units.map(u=>u.title),['Am Anfang: Alles anders, alles neu!','Sich mit Ich-Geschichten vorstellen','Bildgeschichten erzählen','Spannend erzählen','Miteinander kommunizieren','Informationen zusammenfassen'],'chapter order of Vielfach Deutsch 1');
assert.match(JSON.stringify(p5.chapters),/Mitvergangenheit/);
const p6=JSON.parse(readFileSync('public/education/literature/authored/AT/de-6.json','utf8'));
assert.match(p6.labels[0],/2\. Klasse Mittelschule\/AHS \(6\. Schulstufe\)/);
assert.deepEqual(p6.units.map(u=>u.title),['Wissen auffrischen','Aus verschiedenen Perspektiven erzählen','Anleitungen verfassen','Sagen nacherzählen','Mit Berichten informieren','Meinung äußern und begründen'],'chapter order of Vielfach Deutsch 2');
assert.match(JSON.stringify(p6.chapters),/worden/,'Passiv Perfekt with worden');
const p7=JSON.parse(readFileSync('public/education/literature/authored/AT/de-7.json','utf8'));
assert.match(p7.labels[0],/3\. Klasse Mittelschule\/AHS \(7\. Schulstufe\)/);
assert.deepEqual(p7.units.map(u=>u.title),['Wissen auffrischen','Anliegen äußern','Den Inhalt literarischer Texte wiedergeben','Mit Meinungstexten appellieren','Nach Vorgaben erzählen','Informationen zusammenfassen'],'chapter order of Vielfach Deutsch 3');
assert.match(JSON.stringify(p7.chapters),/Konjunktiv II/,'Konjunktiv II in Vielfach Deutsch 3');
const p8=JSON.parse(readFileSync('public/education/literature/authored/AT/de-8.json','utf8'));
assert.match(p8.labels[0],/4\. Klasse Mittelschule\/AHS \(8\. Schulstufe\)/);
assert.deepEqual(p8.units.map(u=>u.title),['Wissen auffrischen','Sich bewerben und vorstellen','Diagramme beschreiben und erklären','Inhaltsangabe und Interpretation','Argumentieren und Position beziehen','Informationen zusammenfassen'],'chapter order of Vielfach Deutsch 4');
assert.match(JSON.stringify(p8.chapters),/Erörterung/,'Erörterung in Vielfach Deutsch 4');
const p9=JSON.parse(readFileSync('public/education/literature/authored/AT/de-9.json','utf8'));
assert.match(p9.labels[0],/5\. Klasse AHS-Oberstufe \(9\. Schulstufe\)/);
assert.deepEqual(p9.units.map(u=>u.title),['In die Oberstufe starten','Verschiedenheit verstehen','Sagenhaftes erleben','Haltung zeigen','„Familie“ neu denken','Körperkult hinterfragen'],'chapter order of sprachreif 1');
for(const t of ['Leserbrief','Zusammenfassung','Erörterung'])assert.match(JSON.stringify(p9.chapters),new RegExp(t),'5. Klasse Maturatextsorte '+t);
const p10=JSON.parse(readFileSync('public/education/literature/authored/AT/de-10.json','utf8'));
assert.match(p10.labels[0],/6\. Klasse AHS-Oberstufe \(10\. Schulstufe\)/);
assert.equal(p10.units.length,6);
const p10s=JSON.stringify(p10.chapters);
for(const t of ['Kommentar','Minnesang','Reformation','Humanismus','Barock','Aufklärung','Sturm und Drang','Empfehlung','offene Brief|offenen Brief'])assert.match(p10s,new RegExp(t),'sprachreif 2 topic '+t);
assert.ok(p10s.indexOf('Minnesang')<p10s.indexOf('Sturm und Drang (ca.'),'epochs in chronological book order');
const p11=JSON.parse(readFileSync('public/education/literature/authored/AT/de-11.json','utf8'));
assert.match(p11.labels[0],/7\. Klasse AHS-Oberstufe \(11\. Schulstufe\)/);
assert.match(p11.sourceTitle,/Teil 7\. Klasse/);
assert.deepEqual(p11.units.map(u=>u.title).filter(t=>!/Biedermeier/.test(t)),['Lass die Gedanken frei!','Carpe noctem – Nutze die Nacht!','Ist alles echt?','Ist die Kunst frei?'],'chapter order of sprachreif 3/4 (7. Klasse half)');
for(const t of ['Meinungsrede','Textanalyse','Textinterpretation'])assert.match(JSON.stringify(p11.chapters),new RegExp(t),'7. Klasse Maturatextsorte '+t);
const p12=JSON.parse(readFileSync('public/education/literature/authored/AT/de-12.json','utf8'));
assert.match(p12.labels[0],/8\. Klasse AHS-Oberstufe \(12\. Schulstufe\)/);
assert.match(p12.sourceTitle,/Teil 8\. Klasse/);
assert.deepEqual(p12.units.slice(0,2).map(u=>u.title),['Nie wieder Krieg!','Nicht nur Geld!'],'second half of sprachreif 3/4 starts after Semestercheck 2');
for(const t of ['Kommentar','Zusammenfassung','Erörterung','Exil','Reifeprüfung'])assert.match(JSON.stringify(p12.chapters),new RegExp(t),'8. Klasse topic '+t);
// Universität Wien, BA Deutsche Philologie (UA 033 617, Curriculum 2011 i. d. F. 2023): study years 1–3 follow the module sequence.
assert.deepEqual(Array.from(EDUCATION_AUTHORED_UNI_YEARS.literature.AT),['uni-ba-1','uni-ba-2','uni-ba-3']);
const uniUnits={1:[/^M-01,1 /,/^M-01,2 /,/^M-01,2 /,/^M-02,1 /,/^M-02,2 /],2:[/^M-03,1 /,/^M-03,1 /,/^M-03,2 /,/^M-03,2 /,/^M-03,3 /,/^M-03,4 /],3:[/^M-05,5 /,/^M-05,6 /,/^M-05,7 /,/^M-04 /,/^M-04 /]};
for(const n of [1,2,3]){
 const u=JSON.parse(readFileSync(`public/education/literature/authored/AT/de-uni-ba-${n}.json`,'utf8'));
 assert.equal(u.stage,'advanced');assert.equal(u.grade,'uni-ba-'+n);
 assert.match(u.labels[0],new RegExp('Deutsche Philologie · Bachelor, '+n+'\\. Studienjahr'));
 assert.match(u.sourceTitle,/UA 033 617/);assert.match(u.source,/^https:\/\/senat\.univie\.ac\.at\//);
 assert.equal(u.units.length,uniUnits[n].length);u.units.forEach((x,i)=>assert.match(x.title,uniUnits[n][i],'uni-ba-'+n+' unit '+i));
 const keys=Object.keys(u.chapters);assert.ok(keys.length>=30&&keys.length<=40);
 for(const k of keys){const r=u.chapters[k].de;assert.equal(r.test.length,5);assert.match(r.steps.at(-1),/^Achtung:/);}
 const t=JSON.stringify(u.chapters);
 assert.equal((t.match(/Januar/g)||[]).length,(t.match(/Jänner \(Januar\)/g)||[]).length,'Jänner in uni-ba-'+n);
}
// Universität Wien, BA Geschichte (UA 033 603, Curriculum 2019): study years 1–3 follow the recommended path (Anhang).
assert.deepEqual(Array.from(EDUCATION_AUTHORED_UNI_YEARS.history.AT),['uni-ba-1','uni-ba-2','uni-ba-3']);
const histUniUnits={1:[/^STEOP 1: /,/^STEOP 2: /,/^M 2: /,/^M 1: /,/^M 2: /,/^M 3\/M 4: /],2:[/^M 3: /,/^M 3: /,/^M 4: /,/^M 4: /,/^M 5: /,/^M 6: /],3:[/^M 3: /,/^M 4: /,/^M 4: /,/^M 4: /,/^M 7: /]};
for(const n of [1,2,3]){
 const u=JSON.parse(readFileSync(`public/education/history/authored/AT/de-uni-ba-${n}.json`,'utf8'));
 assert.equal(u.stage,'advanced');assert.equal(u.grade,'uni-ba-'+n);
 assert.match(u.labels[0],new RegExp('Geschichte · Bachelor, '+n+'\\. Studienjahr'));
 assert.match(u.sourceTitle,/UA 033 603/);assert.match(u.sourceTitle,/Version 2019/);assert.match(u.source,/^https:\/\/senat\.univie\.ac\.at\//);
 assert.equal(u.units.length,histUniUnits[n].length);u.units.forEach((x,i)=>assert.match(x.title,histUniUnits[n][i],'history uni-ba-'+n+' unit '+i));
 const keys=Object.keys(u.chapters);assert.ok(keys.length>=24&&keys.length<=40);
 for(const k of keys){const r=u.chapters[k].de;assert.equal(r.test.length,5);assert.match(r.steps.at(-1),/^Achtung:/);assert.doesNotMatch(r.theory+r.worked,/\b(du|dein|deine)\b/,'Sie-Form in history uni-ba-'+n);}
 const t=JSON.stringify(u.chapters);
 assert.equal((t.match(/Januar/g)||[]).length,0,'Jänner in history uni-ba-'+n);
}
const hu=n=>JSON.stringify(JSON.parse(readFileSync(`public/education/history/authored/AT/de-uni-ba-${n}.json`,'utf8')).chapters);
for(const t of ['Droysen','Quellenkritik','Annales','Hermeneutik','Plagiat','Carnuntum','Privilegium minus'])assert.match(hu(1),new RegExp(t),'history uni-ba-1 '+t);
for(const t of ['Canossa','Konfessionalisierung','Marienthal','Joan W. Scott','Guided Reading','Proseminar','Staatsarchiv'])assert.match(hu(2),new RegExp(t),'history uni-ba-2 '+t);
for(const t of ['Rothfels','Hilberg','Vranitzky','Galizien','Pomeranz','Schorske','Bachelorarbeit','Oral History'])assert.match(hu(3),new RegExp(t),'history uni-ba-3 '+t);
// Geographie und wirtschaftliche Bildung (MS/AHS 5–8) + Geographie und Wirtschaftskunde (AHS-Oberstufe 9–12).
assert.deepEqual([...EDUCATION_TEACHING_YEARS.AT.geography.school],['5','6','7','8','9','10','11','12']);
for(const g of ['5','6','7','8','9','10','11','12'])assert.equal(educationSubjectYearVisible('AT','geography',g),true,'AT geography '+g);
assert.equal(educationSubjectYearVisible('AT','geography','1'),false,'no geography in Volksschule');
assert.equal(educationSubjectYearVisible('AT','geography','13'),false,'BHS 13 not authored');
const geoUnits={5:['Leben und Wirtschaften im eigenen Umfeld','Leben und Wirtschaften in der Welt','Leben und Wirtschaften zur nachhaltigen Ernährung','Leben und Wirtschaften mit Naturereignissen und Naturgefahren'],
 9:['Erde als System: Klima und Biome','Natur- und umweltbedingte Probleme','Nachhaltige Entwicklung','Regionale Entwicklung und Räume'],
 11:['Geld, Banken und Finanzmärkte','Staat und Abgaben','Wirtschaftsordnung, Eigentum und Wettbewerb','Arbeit, Einkommen und internationale Märkte'],
 12:['Bevölkerung und Gesellschaft','Wirtschaft und Umwelt','Weltwirtschaft und internationale Ordnung','Europa und Österreich im Wandel']};
const geoKeywords={5:['Gemeinde','Naturgefahren'],8:['Mobilität','UNO'],11:['EZB','Planwirtschaft','VKI'],12:['Korruptionsindex','Rechnungshof','Schwarzmeerregion']};
for(const g of ['5','6','7','8','9','10','11','12']){
 const p=JSON.parse(readFileSync(`public/education/geography/authored/AT/de-${g}.json`,'utf8'));
 const upper=Number(g)>=9;
 assert.equal(p.stage,upper?'medium':'lower');assert.equal(p.grade,g);assert.equal(p.sourceLanguage,'de');
 if(upper){assert.match(p.sourceTitle,/BGBl\. II Nr\. 219\/2016/);assert.match(p.sourceTitle,/Geographie und Wirtschaftskunde/);assert.match(p.labels[0],/Geographie und Wirtschaftskunde · [5-8]\. Klasse AHS-Oberstufe/);assert.match(p.labels[7],/Sie/);}
 else{assert.match(p.sourceTitle,/BGBl\. II Nr\. 185\/2012/);assert.match(p.sourceTitle,/Geographie und wirtschaftliche Bildung/);assert.match(p.labels[0],/Geographie und wirtschaftliche Bildung · [1-4]\. Klasse Mittelschule\/AHS/);assert.match(p.labels[7],/du/);}
 assert.match(p.source,/ris\.bka\.gv\.at/);
 assert.ok(p.units.length>=2,'AT geography '+g+' units');
 if(geoUnits[g])assert.deepEqual(p.units.map(u=>u.title),geoUnits[g],'AT geography '+g+' unit order');
 const keys=Object.keys(p.chapters);assert.ok(keys.length>=24&&keys.length<=40,'AT geography '+g+' has '+keys.length+' lessons');
 for(const k of keys){
  const r=p.chapters[k].de;
  assert.equal(r.exercises.length,5);assert.equal(r.test.length,5);assert.equal(r.answers.length,5);
  assert.match(r.steps.at(-1),/^Achtung:/,'last step = common mistake ('+k+')');
  if(upper){assert.doesNotMatch(r.theory+r.worked,/\b(du|dein|deine)\b/,'Sie-Form in geography '+g);assert.doesNotMatch(r.exercises.join(' '),/\b(Nenne|Erkläre|Beschreibe) /);}
 }
 const t=JSON.stringify(p.chapters);assert.equal((t.match(/Januar/g)||[]).length,0,'Jänner in geography '+g);
 for(const kw of geoKeywords[g]||[])assert.ok(t.includes(kw),'AT geography '+g+' keyword '+kw);
}
// Universität Wien, BA Geographie (UA 033 655, Curriculum Version 2016): StEOP, Kernphase, Spezialisierungsphase.
assert.deepEqual(Array.from(EDUCATION_AUTHORED_UNI_YEARS.geography.AT),['uni-ba-1','uni-ba-2','uni-ba-3']);
const geoUniUnits={1:[/^Das Fach Geographie/,/^Grundlagen der Physischen Geographie/,/^Grundlagen der Humangeographie/,/^Kartographie und Geoinformation/],
 2:[/^Physische Geographie II/,/^Vertiefung Physische Geographie/,/^Humangeographie I/,/^Stadtgeographie und Raumordnung/],
 3:[/^Spezialisierungsphase/,/^Wissenschaftliches Arbeiten/,/^Bachelorarbeit und Wissenschaftskommunikation/,/^Aktuelle Forschungsthemen/]};
for(const n of [1,2,3]){
 const u=JSON.parse(readFileSync(`public/education/geography/authored/AT/de-uni-ba-${n}.json`,'utf8'));
 assert.equal(u.stage,'advanced');assert.equal(u.grade,'uni-ba-'+n);
 assert.match(u.labels[0],new RegExp('Geographie · Bachelor, '+n+'\\. Studienjahr'));
 assert.match(u.sourceTitle,/UA 033 655/);assert.match(u.sourceTitle,/Version 2016/);assert.match(u.source,/^https:\/\/senat\.univie\.ac\.at\//);
 assert.equal(u.units.length,4);u.units.forEach((x,i)=>assert.match(x.title,geoUniUnits[n][i],'geography uni-ba-'+n+' unit '+i));
 const keys=Object.keys(u.chapters);assert.ok(keys.length>=24&&keys.length<=40);
 for(const k of keys){const r=u.chapters[k].de;assert.equal(r.test.length,5);assert.equal(r.answers.length,5);assert.match(r.steps.at(-1),/^Achtung:/);assert.doesNotMatch(r.theory+r.worked+r.exercises.join(' '),/\b(du|dein|deine)\b/,'Sie-Form in geography uni-ba-'+n);assert.doesNotMatch(r.exercises.join(' '),/\b(Nenne|Erkläre|Beschreibe) /);}
 const t=JSON.stringify(u.chapters);assert.equal((t.match(/Januar/g)||[]).length,0,'Jänner in geography uni-ba-'+n);
}
const gu=n=>JSON.stringify(JSON.parse(readFileSync(`public/education/geography/authored/AT/de-uni-ba-${n}.json`,'utf8')).chapters);
for(const t of ['StEOP','BA GG 1.3','Köppen','Crowdmapping'])assert.match(gu(1),new RegExp(t),'geography uni-ba-1 '+t);
for(const t of ['BA GG 2.2','Gentrifizierung','LEADER','Schwammstadt'])assert.match(gu(2),new RegExp(t),'geography uni-ba-2 '+t);
for(const t of ['Preregistrierung','Bachelorarbeit','Spezialisierung','Lieferketten'])assert.match(gu(3),new RegExp(t),'geography uni-ba-3 '+t);
const p3=JSON.stringify(JSON.parse(readFileSync('public/education/literature/authored/AT/de-3.json','utf8')).chapters);
assert.match(p3,/Mitvergangenheit/,'Austrian tense name for the Präteritum');
console.log('PASS tests_austria_education: AT school years, official ∩ authored registry, Deutsch VS 1–4 + MS/AHS 1.–4. Klasse + AHS-Oberstufe 5.–8. Klasse after approved textbooks + Universität Wien BA Deutsche Philologie years 1–3 + GPB 6–12 + Universität Wien BA Geschichte years 1–3 + Geographie und wirtschaftliche Bildung/Wirtschaftskunde 5–12 + Universität Wien BA Geographie years 1–3');
