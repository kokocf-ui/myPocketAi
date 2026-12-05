// England · A-level History — modelled on AQA 7042.
// Component 1 · Breadth study 1C The Tudors: England, 1485–1603 (2 hours 30 minutes, 80 marks):
//   Section A — one question on three interpretations (30); Section B — two essays from three (25 each).
// Component 2 · Depth study 2O Democracy and Nazism: Germany, 1918–1945 (2 hours 30 minutes, 80 marks):
//   Section A — one question on three primary sources (30); Section B — two essays from three (25 each).
// The NEA is not simulated. Primary sources are verbatim public-domain texts (_gb_history_sources.mjs).
// Interpretations are original practice texts, clearly labelled — never attributed to real historians.
import {bankKit,lesson} from './_kit.mjs';
import {GB_HISTORY_SOURCES as H} from './_gb_history_sources.mjs';
const {items,S,O}=bankKit('gb-alevel-history-');
const one=(o={})=>({part:null,points:1,time:60,difficulty:1,...o});
const P=(part,passage,time,o={})=>({part,passage,time,difficulty:3,...o});
const passages={
 henry7:{kind:'training',title:'Practice interpretations · Henry VII and the security of the throne (original texts, not by real historians)',text:`Extract A — a practice interpretation written for this course.
Henry VII won his crown on the battlefield at Bosworth and never felt secure. His reign was a long struggle against pretenders: Lambert Simnel was defeated only at the Battle of Stoke in 1487, and Perkin Warbeck troubled the king for most of the 1490s, with support from foreign rulers. Henry's suspicion led him to rely on bonds and recognisances, which kept many nobles in debt to the Crown. This was a reign held together by fear rather than loyalty.

Extract B — a practice interpretation written for this course.
By 1509 Henry VII had made the Tudor dynasty secure. His marriage to Elizabeth of York united the rival houses, and the birth of Prince Arthur gave the dynasty a future. The Treaty of Medina del Campo in 1489 brought Spanish recognition, while careful finance meant that Henry left a full treasury. Pretenders were dealt with firmly, and the peaceful succession of Henry VIII was the true measure of his success.

Extract C — a practice interpretation written for this course.
Henry VII's security depended on the nobility more than on any policy. He rewarded a small circle of loyal men, used the Council Learned in the Law to enforce his rights, and limited retaining. Yet the final years of the reign, after the deaths of Arthur and the queen, saw growing resentment of royal financial pressure. The dynasty was safer in 1509 than in 1485, but the cost was a narrow and unpopular regime.`},
 eliz:{kind:'training',title:'Practice interpretations · Elizabeth I and the Religious Settlement (original texts, not by real historians)',text:`Extract A — a practice interpretation written for this course.
The Religious Settlement of 1559 was a triumph of moderation. The Act of Supremacy made Elizabeth Supreme Governor rather than Supreme Head, which reassured those who believed a woman could not lead the Church. The Act of Uniformity restored the Prayer Book but kept vestments and some traditional ceremonies, so most parishes accepted the changes quietly.

Extract B — a practice interpretation written for this course.
Elizabeth's settlement was forced through a reluctant Parliament. Every Marian bishop but one refused to accept it, and the Act of Uniformity passed the Lords by only three votes. The settlement satisfied neither committed Catholics nor the returning Protestant exiles, and it stored up religious conflict for the rest of the reign.

Extract C — a practice interpretation written for this course.
The settlement was less a compromise than a holding position. Elizabeth's own preferences, including the crucifix in her chapel, limited further reform. Its survival owed much to time: the longer the queen reigned, the more a generation grew up knowing only the English Prayer Book.`},
 peace:{kind:'authentic',title:'Sources A–C · The peace settlement and Germany, 1918–1919',text:`SOURCE A — From President Woodrow Wilson's "Fourteen Points", an address to the United States Congress, 8 January 1918. Many Germans later expected a peace based on these principles.
${H.xiv}

SOURCE B — Article 231 of the Treaty of Versailles, signed on 28 June 1919 by representatives of the new German Republic.
${H.art231}

SOURCE C — From John Maynard Keynes, The Economic Consequences of the Peace (1919). Keynes was a British Treasury official at the Paris Peace Conference; he resigned in protest in June 1919.
${H.keynes}`}
};
const interp=(a,b,c)=>[['Extract A · identifies its argument and assesses it with precise contextual knowledge: '+a,8],['Extract B · identifies its argument and assesses it with precise contextual knowledge: '+b,8],['Extract C · identifies its argument and assesses it with precise contextual knowledge: '+c,8],['A supported judgement on how convincing each extract is (no comparison between extracts is required)',6]];
const sources=(a,b,c)=>[['Source A · value assessed through provenance, tone and content, with context: '+a,8],['Source B · value assessed through provenance, tone and content, with context: '+b,8],['Source C · value assessed through provenance, tone and content, with context: '+c,8],['A supported judgement on the value of each source for the stated enquiry',6]];
const essay=(a,b)=>[['Analysis focused on the question, with a sustained argument: '+a,8],['Range and depth of precise, accurate knowledge across the period: '+b,7],['Balance: considers alternative factors or counter-arguments',4],['A substantiated judgement, reached and supported throughout',6]];

// ════ Component 1 · The Tudors, 1485–1603 ════
const t1='tudors1',t2='tudors2';
S("a1",t1,"Which battle brought Henry Tudor to the throne in 1485?",["Bosworth","Stoke","Tewkesbury","Flodden"],0,"Richard III was killed at Bosworth on 22 August 1485.",one());
S("a2",t1,"Which pretender claimed to be Richard, Duke of York, one of the 'Princes in the Tower'?",["Perkin Warbeck","Lambert Simnel","Edmund de la Pole","the Earl of Warwick"],0,"Warbeck was captured in 1497 and executed in 1499.",one());
S("a3",t1,"What were bonds and recognisances?",["written agreements by which nobles promised large sums of money as a guarantee of good behaviour","new taxes on wool","royal pardons","marriage alliances"],0,"They gave Henry VII financial control over the nobility.",one());
S("a4",t1,"Which treaty of 1489 agreed a marriage between Prince Arthur and Catherine of Aragon?",["the Treaty of Medina del Campo","the Treaty of Étaples","the Treaty of Ayton","the Treaty of London"],0,"It also brought trading benefits and Spanish recognition of the Tudors.",one({difficulty:2}));
S("a5",t1,"Which Act of 1534 made Henry VIII Supreme Head of the Church in England?",["the Act of Supremacy","the Act in Restraint of Appeals","the Act of Six Articles","the Act of Succession"],0,"The break with Rome followed the King's 'Great Matter' — his annulment.",one());
S("a6",t1,"What was the Pilgrimage of Grace (1536)?",["a northern rising against religious and government changes, including the dissolution of the monasteries","a royal tour of shrines","a rebellion in Cornwall over taxation in 1497","a pilgrimage organised by Cardinal Wolsey"],0,"Its leader, Robert Aske, was executed in 1537.",one());
S("a7",t1,"Who was the chief minister behind the dissolution of the monasteries?",["Thomas Cromwell","Thomas Wolsey","William Cecil","Thomas More"],0,"Cromwell was executed in 1540 after the failure of the Cleves marriage.",one());
S("a8",t1,"What was the Field of the Cloth of Gold (1520)?",["a lavish meeting between Henry VIII and Francis I of France","a battle against Scotland","a trade agreement with the Netherlands","a royal wedding"],0,"Organised by Wolsey; it produced little lasting peace.",one());
S("b1",t2,"Which rising of 1554 opposed Mary I's marriage to Philip of Spain?",["Wyatt's rebellion","Kett's rebellion","the Western Rebellion","the Northern Rebellion"],0,"Princess Elizabeth was briefly imprisoned in the Tower afterwards.",one());
S("b2",t2,"In 1549, which rising in Norfolk focused on enclosure and local government?",["Kett's rebellion","the Prayer Book rebellion","Wyatt's rebellion","the Pilgrimage of Grace"],0,"It contributed to the fall of Protector Somerset.",one());
S("b3",t2,"What title did Elizabeth take in the Act of Supremacy of 1559?",["Supreme Governor of the Church of England","Supreme Head of the Church","Defender of the Faith only","Archbishop of Canterbury"],0,"The change reassured those uneasy about a woman as head of the Church.",one());
S("b4",t2,"Which conspiracy led directly to the execution of Mary, Queen of Scots, in 1587?",["the Babington Plot","the Ridolfi Plot","the Throckmorton Plot","the Gunpowder Plot"],0,"Walsingham's agents intercepted coded letters.",one());
S("b5",t2,"In which year was the Spanish Armada defeated?",["1588","1558","1569","1601"],0,"Fireships at Gravelines and storms scattered the fleet.",one());
S("b6",t2,"Who was Elizabeth I's Principal Secretary from 1558 and later Lord Treasurer?",["William Cecil, Lord Burghley","Robert Dudley","Francis Drake","the Earl of Essex"],0,"His son Robert Cecil succeeded him as chief adviser.",one());
S("b7",t2,"Which rising of 1569 aimed to restore Catholicism and free Mary, Queen of Scots?",["the Rising of the Northern Earls","Essex's rebellion","the Western Rebellion","Kett's rebellion"],0,"It was followed by the papal bull excommunicating Elizabeth in 1570.",one());
S("b8",t2,"What did the Poor Law of 1601 do?",["required each parish to look after its poor through a compulsory poor rate","banned all begging","created workhouses nationwide","abolished vagrancy punishments"],0,"It built on earlier acts of 1563, 1572 and 1597.",one({difficulty:2}));
O("a91",t1,"Using your understanding of the historical context, assess how convincing the arguments in these three extracts are in relation to Henry VII's success in securing the Tudor dynasty.",interp('a reign of fear — weigh Simnel and Warbeck against the security achieved by 1509','dynasty secured — marriage, Medina del Campo, finance; but the deaths of Arthur and Elizabeth','reliance on a narrow circle — Council Learned, Empson and Dudley, unpopularity after 1503'),"Section A: assess each extract separately against your own knowledge.",P("TA","henry7",2400));
O("a92",t2,"Using your understanding of the historical context, assess how convincing the arguments in these three extracts are in relation to the Elizabethan Religious Settlement of 1559.",interp('moderation — Supreme Governor, vestments, the 1559 Prayer Book','reluctant Parliament — Marian bishops, the Lords vote, Puritan and Catholic opposition','a holding position — Elizabeth\'s preferences, the crucifix controversy, generational change'),"Section A: assess each extract separately.",P("TA","eliz",2400));
O("a81",t1,"'Henry VII's foreign policy was driven by the need to secure his dynasty.' Assess the validity of this view.",essay('security vs trade and prestige','Étaples 1492, Medina del Campo, Magnus Intercursus 1496, Ayton 1502, the Burgundian support for pretenders'),"Section B: 25-mark essay.",P("TB",undefined,1800));
O("a82",t1,"'The break with Rome was caused by Henry VIII's desire for an annulment.' Assess the validity of this view.",essay('the Great Matter vs finance, royal power and reformist ideas','Anne Boleyn, Cromwell, the Act in Restraint of Appeals 1533, the dissolution'),"Section B: 25-mark essay.",P("TB",undefined,1800));
O("a83",t2,"To what extent was there a mid-Tudor crisis in the years 1547 to 1558?",essay('crisis vs continuity of government','the rebellions of 1549 and 1554, the coinage, Northumberland, Mary\'s restoration of Catholicism, the loss of Calais'),"Section B: 25-mark essay.",P("TB",undefined,1800));
O("a84",t2,"'Elizabeth I faced greater threats from Catholics than from Puritans.' Assess the validity of this view.",essay('Catholic plots vs Puritan challenges in Parliament and the Church','the Northern Rising, Babington, Jesuits, the Armada; Grindal, prophesyings, the classical movement'),"Section B: 25-mark essay.",P("TB",undefined,1800));

// ════ Component 2 · Democracy and Nazism, 1918–1945 ════
const wr='weimar',nz='nazi';
S("c1",wr,"Which article of the Weimar Constitution allowed the President to rule by decree in an emergency?",["Article 48","Article 231","Article 1","Article 25"],0,"It was used heavily by Brüning from 1930.",one());
S("c2",wr,"Which left-wing rising in Berlin was crushed in January 1919?",["the Spartacist uprising","the Kapp Putsch","the Munich Putsch","the Ruhr uprising"],0,"Rosa Luxemburg and Karl Liebknecht were murdered by the Freikorps.",one());
S("c3",wr,"Which right-wing attempt to seize power in 1920 was defeated by a general strike?",["the Kapp Putsch","the Beer Hall Putsch","the Spartacist uprising","the Night of the Long Knives"],0,"The army refused to fire on the putschists.",one());
S("c4",wr,"Why did French and Belgian troops occupy the Ruhr in January 1923?",["Germany had fallen behind with reparation payments","to support the Kapp Putsch","to enforce the Locarno Treaties","to remove the Nazis"],0,"Passive resistance worsened hyperinflation.",one());
S("c5",wr,"What was the Dawes Plan (1924)?",["a reorganisation of reparations with American loans","a German rearmament programme","a treaty fixing Germany's western borders","a plan to abolish reparations"],0,"It helped bring the 'Golden Years' of 1924–29.",one());
S("c6",wr,"What did the Locarno Treaties (1925) do?",["Germany accepted its western borders with France and Belgium","ended reparations","allowed German rearmament","created the League of Nations"],0,"Stresemann's diplomacy led to League membership in 1926.",one());
S("c7",wr,"What share of the vote did the Nazis win in July 1932?",["about 37%","about 18%","about 44%","about 2.6%"],0,"They became the largest party but not a majority; 2.6% was their 1928 result.",one({difficulty:2}));
S("c8",wr,"Who persuaded President Hindenburg to appoint Hitler as Chancellor in January 1933?",["Franz von Papen","Gustav Stresemann","Heinrich Brüning","Ernst Röhm"],0,"Conservatives believed they could control Hitler.",one());
S("d1",nz,"What did the Enabling Act of March 1933 allow?",["the government to pass laws without the Reichstag for four years","the President to dismiss the Chancellor","free elections","trade unions to strike"],0,"It passed with Centre Party support after Communists were excluded.",one());
S("d2",nz,"What was the Night of the Long Knives (June 1934)?",["the purge of SA leaders, including Röhm, and other opponents","the burning of the Reichstag","an attack on Jewish property","the invasion of Poland"],0,"It secured army support; Hitler became Führer after Hindenburg's death in August 1934.",one());
S("d3",nz,"What did the Nuremberg Laws of 1935 do?",["deprived Jews of citizenship and banned marriages between Jews and non-Jewish Germans","created the Hitler Youth","banned trade unions","introduced conscription"],0,"They defined who counted as Jewish.",one());
S("d4",nz,"What was Kristallnacht (November 1938)?",["a nationwide pogrom in which synagogues and Jewish businesses were attacked","the Nazi seizure of power","an army coup attempt","the start of the war"],0,"About 30,000 Jewish men were sent to concentration camps afterwards.",one());
S("d5",nz,"What was the purpose of the Wannsee Conference (January 1942)?",["to coordinate the implementation of the 'Final Solution'","to plan the invasion of the USSR","to negotiate with the Allies","to reorganise the economy"],0,"It was chaired by Reinhard Heydrich.",one());
S("d6",nz,"What was 'Strength through Joy' (KdF)?",["a Nazi organisation providing leisure activities and holidays for workers","a youth movement for girls","a propaganda film","an economic plan"],0,"Part of the German Labour Front (DAF).",one());
S("d7",nz,"What does Volksgemeinschaft mean?",["a 'people's community' united by race and loyalty to the state","the Nazi economic plan","the secret police","the army oath"],0,"Those excluded included Jews, Roma and 'asocials'.",one());
S("d8",nz,"Who led the Four-Year Plan from 1936?",["Hermann Göring","Hjalmar Schacht","Albert Speer","Joseph Goebbels"],0,"Its aim was autarky and preparation for war.",one());
O("c91",wr,"With reference to these sources and your understanding of the historical context, assess the value of these three sources to an historian studying German reactions to the peace settlement of 1919.",sources('Wilson\'s ideals, 1918 — explains German expectations of a just peace; but a statement of intent, not the treaty','the War Guilt clause — the legal basis of reparations; signed under protest; the source of the "Diktat" grievance','a British insider critic — powerful evidence of contemporary doubts; not a German view; polemical tone'),"Section A: assess value through provenance, tone, content and context.",P("GA","peace",2400));
O("c92",wr,"With reference to these sources and your understanding of the historical context, assess the value of these three sources to an historian studying the reasons why the Weimar Republic faced opposition in the years 1919 to 1923.",sources('raised hopes of self-determination and fairness, later disappointed','War Guilt linked to reparations, the Ruhr occupation and hyperinflation; the "November Criminals" myth','economic warning of hardship that fed extremism; published 1919, before the crises of 1923'),"Section A: link each source to opposition from left and right.",P("GA","peace",2400));
O("c81",wr,"'The Weimar Republic survived the crises of 1919–1923 because of the support of the army.' Assess the validity of this view.",essay('army support vs other factors','the Ebert–Groener pact, the Spartacists, Kapp Putsch, Munich Putsch, Stresemann and the Rentenmark'),"Section B: 25-mark essay.",P("GB",undefined,1800));
O("c82",wr,"'The Nazis came to power in 1933 because of the Great Depression.' Assess the validity of this view.",essay('the Depression vs propaganda, Hitler\'s appeal and political intrigue','unemployment of 6 million, Brüning\'s decrees, elections of 1930–32, von Papen and Schleicher'),"Section B: 25-mark essay.",P("GB",undefined,1800));
O("d81",nz,"To what extent did the Nazi regime achieve a Volksgemeinschaft in the years 1933 to 1939?",essay('genuine support vs coercion and limited change','the DAF and KdF, Hitler Youth, women\'s policies, the churches, the persecution of outsiders'),"Section B: 25-mark essay.",P("GB",undefined,1800));
O("d82",nz,"'Terror was the main reason for the lack of opposition to the Nazi regime in the years 1933 to 1939.' Assess the validity of this view.",essay('terror vs propaganda, economic recovery and consent','the SS and Gestapo, concentration camps, Goebbels, rearmament and falling unemployment'),"Section B: 25-mark essay.",P("GB",undefined,1800));

// ════ Historical skills ════
const sk='skills';
S("k1",sk,"In Component 1 Section A, what are you assessing?",["how convincing historians' interpretations are, using contextual knowledge","the provenance of primary sources","the reliability of photographs","the accuracy of statistics"],0,"Interpretations are judged on their arguments, not their authors.",one());
S("k2",sk,"In Component 2 Section A, which aspect of a primary source should be analysed besides content?",["provenance and tone (who, when, why, audience)","only its length","the historian who quotes it","its modern spelling"],0,"Value depends on the enquiry stated in the question.",one());
S("k3",sk,"In Component 1 Section A, are you required to compare the three extracts with one another?",["No — each extract is assessed separately for how convincing it is","Yes — a full comparison is required","Only extracts A and B","Only if they agree"],0,"The mark scheme rewards assessing each extract against context.",one({difficulty:2}));
S("k4",sk,"What does 'assess the validity of this view' require?",["a balanced argument reaching a supported judgement about the statement","a narrative of events","a description of the topic","a list of causes"],0,"Weigh the stated factor against others.",one());
S("k5",sk,"Which phrase best describes a 'substantiated judgement'?",["a conclusion backed by precise evidence and reasoning","a personal opinion","a summary of the introduction","a quotation from a historian"],0,"Judgements should run through the essay, not appear only at the end.",one());
S("k6",sk,"A source written by a government to the public is likely to be:",["persuasive, so its tone and purpose must be considered","completely unreliable","valueless to historians","neutral"],0,"Propaganda is valuable evidence of what a regime wanted people to believe.",one());
S("k7",sk,"What is the main purpose of the NEA in A-level History?",["a 3,000–3,500 word independent investigation covering about 100 years","a timed source paper","an oral examination","a multiple-choice test"],0,"It is worth 20% of the A-level.",one({difficulty:2}));
S("k8",sk,"Why is Keynes's book valuable to an historian of the peace settlement despite being a polemic?",["he was an expert insider at the conference, and his book shaped opinion on reparations","he was German","he wrote it in 1945","it is an official document"],0,"Its influence on public opinion is itself significant.",one({passage:'peace'}));

const chapters=[
 {id:'tudors1',title:'Component 1C · Henry VII and Henry VIII, 1485–1547',lesson:lesson('Consolidation of the Tudor dynasty under Henry VII; Henry VIII, Wolsey and Cromwell; the break with Rome and its consequences.',['Pretenders, finance, nobility and foreign policy under Henry VII.','Wolsey\'s domestic and foreign policies.','The break with Rome, the dissolution and the Pilgrimage of Grace.'],[],'Section A asks how convincing three interpretations are.')},
 {id:'tudors2',title:'Component 1C · Mid-Tudor crisis and Elizabeth I, 1547–1603',lesson:lesson('Edward VI and Mary I; Elizabeth\'s Religious Settlement, government, threats and the problems of her later years.',['1549 rebellions; Wyatt\'s rebellion; religious change and reversal.','The Religious Settlement; Catholic and Puritan challenges.','Mary, Queen of Scots; the Armada; Essex; the Poor Laws.'],[],'Section B: two essays from three.')},
 {id:'weimar',title:'Component 2O · The Weimar Republic, 1918–1933',lesson:lesson('The establishment of the Republic, crises of 1919–23, the Stresemann years and the collapse of democracy.',['The constitution and Article 48; the Treaty of Versailles.','Uprisings and hyperinflation; recovery under Stresemann.','The Depression and the political intrigue that brought Hitler to power.'],[],'Section A: assess the value of three primary sources.')},
 {id:'nazi',title:'Component 2O · Nazi Germany, 1933–1945',lesson:lesson('The consolidation of Nazi power, the economy, society, terror and propaganda, and the Holocaust.',['Enabling Act, Night of the Long Knives, Führer state.','Economic policy: Schacht, the Four-Year Plan, total war.','Volksgemeinschaft, persecution, the “Final Solution”.'],[],'Use precise dates and statistics.')},
 {id:'skills',title:'Historical skills: interpretations, sources and essays',lesson:lesson('The three question types in A-level History: interpretations (30), sources (30) and essays (25), and the NEA.',['Interpretations: identify the argument, test it against context.','Sources: provenance, tone, content and context for the enquiry.','Essays: analysis, balance and a substantiated judgement.'],[],'Plan for 5 minutes before each answer.')},
 {id:'revision',title:'Practice papers',lesson:lesson('Each component is 2 hours 30 minutes and 80 marks: one 30-mark question and two 25-mark essays.',['About 60 minutes for the 30-mark question.','About 45 minutes per essay.','Self-assess with the level-based checklists.'],[],'The grade shown is an orientative estimate — real boundaries change every year.')}
];
const scale80=[[0,'U'],[22,'E'],[30,'D'],[38,'C'],[46,'B'],[54,'A'],[62,'A*']];
export default {
 schema:'mypocket-exam-bank/v1',country:'GB-ENG',exam:'alevel',subject:'history',language:'en',
 title:'A-level History (AQA 7042 model · 1C Tudors and 2O Germany)',status:'review-pending',
 source:'https://www.aqa.org.uk/subjects/history/a-level/history-7042',
 official:[{type:'page',label:'AQA 7042 specification',url:'https://www.aqa.org.uk/subjects/history/a-level/history-7042'},{type:'page',label:'AQA past papers and mark schemes',url:'https://www.aqa.org.uk/find-past-papers-and-mark-schemes'}],
 notice:'Modelled on AQA A-level History 7042 with options 1C The Tudors and 2O Democracy and Nazism. Primary sources are verbatim public-domain texts; the interpretations are original practice texts, not by real historians. The NEA is not simulated. Grades are orientative estimates.',
 simulation:{formulaSheet:false,office:0,papers:[
  {id:'comp1',label:'Component 1 · The Tudors, 1485–1603 · 80 marks',minutes:150,marks:80,total:80,gradeScale:scale80,parts:[
   {id:'TA',label:'Section A · Interpretations · 30 marks',take:1,passage:true,passages:['henry7','eliz'],passageItems:1},
   {id:'TB',label:'Section B · Two essays · 50 marks',take:2}]},
  {id:'comp2',label:'Component 2 · Democracy and Nazism, 1918–1945 · 80 marks',minutes:150,marks:80,total:80,gradeScale:scale80,parts:[
   {id:'GA',label:'Section A · Primary sources · 30 marks',take:1,passage:true,passages:['peace'],passageItems:1},
   {id:'GB',label:'Section B · Two essays · 50 marks',take:2}]}
 ]},
 passages,chapters,items
};
