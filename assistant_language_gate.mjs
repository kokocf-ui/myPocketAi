// Identification is intentionally conservative: a wrong confident label can
// block a valid conversation. Quoted translation material isn't the instruction.
import {francAll} from 'franc';
const codes={ron:'ro',eng:'en',fra:'fr',deu:'de',ita:'it',spa:'es',por:'pt',nld:'nl',rus:'ru',pol:'pl',hrv:'hr',srp:'sr',hun:'hu',tur:'tr',ces:'cs',slk:'sk',slv:'sl',bul:'bg',ell:'el',fin:'fi',swe:'sv',nob:'no',dan:'da',isl:'is',est:'et',lav:'lv',lit:'lt',ukr:'uk',bos:'bs',mkd:'mk',sqi:'sq',bel:'be',cat:'ca',gle:'ga',cym:'cy',mlt:'mt',eus:'eu',glg:'gl',ltz:'lb',fao:'fo',hye:'hy',kat:'ka',aze:'az',roh:'rm'};
const markers={
 en:/\b(?:translate (?:to|into|this|the|from)|how are you|how are things|how do you|what are you|what is|who are you|good morning|thank you|please (?:find|search|help|explain)|can you|i would like)\b/i,
 ro:/\b(?:tradu (?:în|in|acest|aceasta)|ce (?:mai )?faci|cum (?:mai )?esti|cum te simti|multumesc|buna dimineata|te rog sa|poti sa|as vrea sa|care este|ce sunt|dormitoare|vânzare|prezintă-le)\b|(?:^|[^\p{L}])închiri(?:at|ere)(?=$|[^\p{L}])/iu,
 ca:/\b(?:com estàs|com estas|bon dia|moltes gràcies|moltes gracies|si us plau|què és|que es|cotxes en venda)\b/i,
 fr:/\b(?:comment allez.vous|comment vas.tu|bonjour|merci beaucoup|s'il vous plaît)\b/i,
 de:/\b(?:wie geht es dir|guten morgen|vielen dank|bitte suchen)\b/i,
 es:/\b(?:cómo estás|como estas|buenos días|buenos dias|muchas gracias|por favor busca)\b/i,
 it:/\b(?:come stai|buongiorno|grazie mille|per favore cerca)\b/i,
 pt:/\b(?:como estás|como estas|bom dia|muito obrigado|por favor procura)\b/i
};
function detectByMarkersAndTrigrams(message,shortGuess){
 let text=String(message||'').trim().slice(0,4000);
 // For a translation task classify the instruction before the payload, not the text to be translated.
 if(/^(?:translate|tradu(?:ce|ci|cció|ction|ire|za)?|übersetz|traduce|traducir|tradurre|traduir)\b/i.test(text)){
  const split=text.search(/[:\n“"«]/u);if(split>=0)text=text.slice(0,split);
 }
 text=text.replace(/https?:\/\/\S+/gi,' ').replace(/```[\s\S]*?```/g,' ').trim();
 const hits=Object.entries(markers).filter(([,re])=>re.test(text)).map(([code])=>code);
 if(hits.length===1)return hits[0];
 if(hits.length>1)return null;
 if(shortGuess){const guess=shortGuess(text);if(guess)return guess}
 // Trigram guesses on short phrases, names and closely related languages are unreliable.
 if(text.replace(/[^\p{L}]/gu,'').length<55 || text.split(/\s+/).length<9)return null;
 const scores=francAll(text,{only:Object.keys(codes),minLength:30});
 if(scores.length<2||scores[0][1]-scores[1][1]<0.08)return null;
 return codes[scores[0][0]]||null;
}
// Short messages: a language is recognised only from strong, combined evidence —
// its own script, or letters used by that language alone together with at least one
// of its very common words, or two of its common words. Place names alone
// ("Hotels in Łódź") are not enough.
const fold=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const COMMON_WORDS={
 ro:'sa si vreau poti esti sunt pentru multumesc buna unde limba romana romaneste vorbesti vorbim vorbeste schimba aceasta acest foarte cand deoarece despre care sau ma imi iti ceva nimic acum'.split(' '),
 pl:'jest sie czy jak mozesz prosze dziekuje dzien dobry chce jezyk polsku rozmawiac zmien jestem jaki gdzie bardzo mow mowic mnie teraz dlaczego'.split(' '),
 de:'ich nicht bitte danke ist und kannst konnen mochte sprache deutsch sprechen heute warum guten mir mich wie'.split(' '),
 fr:'je vous est pas bonjour merci pourquoi parler francais langue peux voudrais avec suis moi'.split(' '),
 es:'hola gracias quiero puedes hablar espanol estoy donde porque usted tengo'.split(' '),
 it:'ciao grazie voglio puoi parlare italiano sono perche dove vorrei questo della buongiorno'.split(' '),
 pt:'ola obrigado obrigada quero podes falar portugues estou onde voce tenho nao'.split(' '),
 en:'the please can you what how want speak english language is are my hello thanks change'.split(' '),
 nl:'ik het niet alsjeblieft dank spreken nederlands taal wil kun jij goedemorgen waarom een'.split(' '),
 cs:'jsem prosim dekuji mluvit cesky chci muzes proc'.split(' '),
 sk:'som dakujem hovorit slovensky chcem mozes preco'.split(' '),
 hu:'vagyok kerem koszonom beszelni magyarul nyelv szeretnem nem igen hogy van mit tudsz'.split(' '),
 tr:'merhaba tesekkurler lutfen konusmak turkce dil istiyorum nasil nerede ben bir musun'.split(' '),
 sv:'jag inte snalla prata svenska varfor'.split(' '),
 fi:'kiitos haluan puhua suomeksi suomi kieli voitko olen mita'.split(' '),
 et:'tere aitah tahan raakida eesti keel palun miks'.split(' '),
 lt:'labas aciu noriu kalbeti lietuviskai kalba prasau kodel esu'.split(' '),
 lv:'labdien paldies gribu runat latviski valoda ludzu kapec esmu'.split(' ')
};
const OWN_LETTERS={ro:/[ăţțşș]/u,pl:/[łśźżń]/u,cs:/[ěřů]/u,sk:/[ľĺŕ]/u,hu:/[őű]/u,tr:/[ğı]/u,
 lt:/[ėįų]/u,lv:/[ķļņģ]/u,de:/ß/u,pt:/ã/u,es:/[¿¡ñ]/u,et:/õ/u,az:/ə/u,is:/þ/u,mt:/ħ/u,cy:/[ŵŷ]/u,ca:/l·l|ŀ/u};
function scriptGuess(text){
 const letters=text.replace(/[^\p{L}]/gu,'');if(letters.length<4)return null;
 const share=re=>(letters.match(re)||[]).length/letters.length;
 if(share(/[\u0370-\u03ff]/gu)>0.6)return 'el';
 if(share(/[\u0530-\u058f]/gu)>0.6)return 'hy';
 if(share(/[\u10a0-\u10ff]/gu)>0.6)return 'ka';
 if(share(/[\u0400-\u04ff]/gu)>0.6){
  if(/[ў]/u.test(text))return 'be';
  if(/[їєґ]/u.test(text))return 'uk';
  if(/[ѓќѕ]/u.test(text))return 'mk';
  if(/[ђћ]/u.test(text))return 'sr';
  if(/[ыэё]/u.test(text))return /і/u.test(text)?'be':'ru';
  if(/і/u.test(text))return 'uk';
  if(/ъ/u.test(text)&&/щ/u.test(text))return 'bg';
  const words=text.toLowerCase().split(/[^\p{L}]+/u).filter(Boolean);
  const ru=['что','привет','спасибо','пожалуйста','где','ты','вы','это','дела','можешь','говорить','хочу','русском','русский','язык','почему'];
  const bg=['какво','благодаря','здравей','искам','можеш','говориш','български','защо'];
  const r=words.filter(w=>ru.includes(w)).length,b=words.filter(w=>bg.includes(w)).length;
  if(r&&!b)return 'ru';if(b&&!r)return 'bg';
  return null;
 }
 return null;
}
function shortLanguageGuess(text){
 const script=scriptGuess(text);if(script)return script;
 const raw=text.toLowerCase(),tokens=fold(text).split(/[^a-z0-9·'-]+/).filter(Boolean);
 const candidates=[];
 for(const [code,words] of Object.entries(COMMON_WORDS)){
  const hits=tokens.filter(t=>words.includes(t)).length;
  const own=OWN_LETTERS[code]?.test(raw)?1:0;
  if(hits>=2||(own&&hits>=1))candidates.push([code,hits+own]);
 }
 if(OWN_LETTERS.ro.test(raw)&&OWN_LETTERS.tr.test(raw))return null;
 candidates.sort((a,b)=>b[1]-a[1]);
 if(!candidates.length||(candidates[1]&&candidates[1][1]===candidates[0][1]))return null;
 return candidates[0][0];
}
export function detectAssistantLanguage(message){
 return detectByMarkersAndTrigrams(message,shortLanguageGuess);
}
// The notice is written in the language the user actually wrote in (they understand it),
// and names the Settings screen with the labels currently shown by the app, so the
// user can find it in the interface language: a = mismatch, b = what to do.
const NOTICE={
 en:['Your message is in {name}, but the conversation language is {current}.','Open {path} and select {target}.'],
 ro:['Mesajul tău este în {name}, dar limba conversației este {current}.','Deschide {path} și alege {target}.'],
 fr:['Votre message est en {name}, mais la langue de conversation est le {current}.','Ouvrez {path} et choisissez le {target}.'],
 de:['Deine Nachricht ist auf {name}, aber die Gesprächssprache ist {current}.','Öffne {path} und wähle {target}.'],
 it:['Il tuo messaggio è in {name}, ma la lingua della conversazione è impostata su {current}.','Apri {path} e scegli {target}.'],
 es:['Tu mensaje está en {name}, pero el idioma de la conversación es {current}.','Abre {path} y elige {target}.'],
 pt:['A tua mensagem está em {name}, mas o idioma da conversa é {current}.','Abre {path} e escolhe {target}.'],
 nl:['Je bericht is in het {name}, maar de gesprekstaal is {current}.','Open {path} en kies {target}.'],
 ru:['Ваше сообщение на языке: {name}, а язык общения: {current}.','Откройте {path} и выберите: {target}.'],
 pl:['Twoja wiadomość jest w języku: {name}, a język rozmowy to: {current}.','Otwórz {path} i wybierz: {target}.'],
 uk:['Ваше повідомлення написано мовою: {name}, а мова спілкування: {current}.','Відкрийте {path} і виберіть: {target}.'],
 hu:['Az üzeneted nyelve: {name}, a beszélgetés nyelve viszont: {current}.','Nyisd meg: {path}, és válaszd ezt: {target}.'],
 tr:['Mesajınızın dili: {name}, ancak sohbet dili: {current}.','{path} bölümünü açın ve şunu seçin: {target}.'],
 el:['Το μήνυμά σας είναι σε γλώσσα: {name}, αλλά η γλώσσα συνομιλίας είναι: {current}.','Ανοίξτε {path} και επιλέξτε: {target}.'],
 cs:['Vaše zpráva je v jazyce: {name}, ale jazyk konverzace je: {current}.','Otevřete {path} a vyberte: {target}.'],
 sk:['Vaša správa je v jazyku: {name}, ale jazyk konverzácie je: {current}.','Otvorte {path} a vyberte: {target}.'],
 bg:['Съобщението ви е на език: {name}, но езикът на разговора е: {current}.','Отворете {path} и изберете: {target}.'],
 sv:['Ditt meddelande är på {name}, men samtalsspråket är {current}.','Öppna {path} och välj {target}.'],
 no:['Meldingen din er på {name}, men samtalespråket er {current}.','Åpne {path} og velg {target}.'],
 da:['Din besked er på {name}, men samtalesproget er {current}.','Åbn {path}, og vælg {target}.'],
 fi:['Viestisi kieli on {name}, mutta keskustelun kieli on {current}.','Avaa {path} ja valitse {target}.'],
 hr:['Vaša poruka je na jeziku: {name}, a jezik razgovora je: {current}.','Otvorite {path} i odaberite: {target}.'],
 bs:['Vaša poruka je na jeziku: {name}, a jezik razgovora je: {current}.','Otvorite {path} i izaberite: {target}.'],
 sr:['Ваша порука је на језику: {name}, а језик разговора је: {current}.','Отворите {path} и изаберите: {target}.'],
 sl:['Vaše sporočilo je v jeziku: {name}, jezik pogovora pa je: {current}.','Odprite {path} in izberite: {target}.'],
 mk:['Вашата порака е на јазик: {name}, а јазикот на разговорот е: {current}.','Отворете {path} и изберете: {target}.'],
 sq:['Mesazhi juaj është në gjuhën: {name}, por gjuha e bisedës është: {current}.','Hapni {path} dhe zgjidhni: {target}.'],
 be:['Ваша паведамленне напісана на мове: {name}, а мова размовы: {current}.','Адкрыйце {path} і выберыце: {target}.'],
 is:['Skilaboðin þín eru á tungumálinu: {name}, en samtalsmálið er: {current}.','Opnaðu {path} og veldu: {target}.'],
 fo:['Boð títt er á málinum: {name}, men samrøðumálið er: {current}.','Lat {path} upp og vel: {target}.'],
 et:['Sinu sõnum on keeles: {name}, kuid vestluse keel on: {current}.','Ava {path} ja vali: {target}.'],
 lv:['Tava ziņa ir valodā: {name}, bet sarunas valoda ir: {current}.','Atver {path} un izvēlies: {target}.'],
 lt:['Jūsų žinutė parašyta kalba: {name}, o pokalbio kalba yra: {current}.','Atidarykite {path} ir pasirinkite: {target}.'],
 ca:['El teu missatge és en {name}, però l’idioma de la conversa és el {current}.','Obre {path} i selecciona el {target}.'],
 ga:['Teanga do theachtaireachta: {name}. Teanga an chomhrá: {current}.','Oscail {path} agus roghnaigh {target}.'],
 cy:['Iaith eich neges: {name}. Iaith y sgwrs: {current}.','Agorwch {path} a dewiswch {target}.'],
 mt:['Il-messaġġ tiegħek huwa bil-lingwa: {name}, iżda l-lingwa tal-konversazzjoni hija: {current}.','Iftaħ {path} u agħżel: {target}.'],
 eu:['Zure mezuaren hizkuntza: {name}. Elkarrizketaren hizkuntza: {current}.','Ireki {path} eta aukeratu {target}.'],
 gl:['A túa mensaxe está en {name}, pero o idioma da conversa é o {current}.','Abre {path} e escolle o {target}.'],
 lb:['Däi Message ass op {name}, mee d’Gespréichssprooch ass {current}.','Maach {path} op a wiel {target}.'],
 hy:['Ձեր հաղորդագրության լեզուն՝ {name}, զրույցի լեզուն՝ {current}։','Բացեք {path} և ընտրեք {target}։'],
 ka:['თქვენი შეტყობინების ენა: {name}, საუბრის ენა: {current}.','გახსენით {path} და აირჩიეთ {target}.'],
 az:['Mesajınızın dili: {name}, söhbət dili isə: {current}.','{path} bölməsini açın və bunu seçin: {target}.'],
 rm:['Tes messadi è en {name}, ma la lingua da la conversaziun è {current}.','Avra {path} e tscherna {target}.']
};
// Labels exactly as shown by the app (bottom bar "Settings" and the language setting).
const SETTINGS_PATH={
 ro:['Setări','Limba conversației'],en:['Settings','Conversation language'],fr:['Paramètres','Langue de conversation'],
 de:['Einstellungen','Gesprächssprache'],it:['Impostazioni','Lingua della conversazione'],es:['Ajustes','Idioma de conversación'],
 pt:['Definições','Idioma da conversa'],nl:['Instellingen','Gesprekstaal'],ru:['Настройки','Язык общения'],pl:['Ustawienia','Język rozmowy'],
 hr:['Postavke','Jezik aplikacije i razgovora'],sr:['Подешавања','Језик апликације и разговора'],hu:['Beállítások','Alkalmazás és beszélgetés nyelve'],
 tr:['Ayarlar','Uygulama ve sohbet dili'],cs:['Nastavení','Jazyk aplikace a konverzace'],sk:['Nastavenia','Jazyk aplikácie a konverzácie'],
 sl:['Nastavitve','Jezik aplikacije in pogovora'],bg:['Настройки','Език на приложението и разговора'],el:['Ρυθμίσεις','Γλώσσα εφαρμογής και συνομιλίας'],
 fi:['Asetukset','Sovelluksen ja keskustelun kieli'],sv:['Inställningar','App- och samtalsspråk'],no:['Innstillinger','App- og samtalespråk'],
 da:['Indstillinger','App- og samtalesprog'],is:['Stillingar','Tungumál apps og samtals'],et:['Seaded','Rakenduse ja vestluse keel'],
 lv:['Iestatījumi','Lietotnes un sarunas valoda'],lt:['Nustatymai','Programėlės ir pokalbio kalba'],uk:['Налаштування','Мова інтерфейсу та спілкування'],
 bs:['Postavke','Jezik aplikacije i razgovora'],mk:['Поставки','Јазик на апликацијата и разговорот'],sq:['Cilësimet','Gjuha e aplikacionit dhe bisedës'],
 be:['Налады','Мова праграмы і размовы'],ca:['Configuració','Idioma de la interfície i de la conversa'],ga:['Socruithe','Teanga an aip agus an chomhrá'],
 cy:['Gosodiadau','Iaith yr ap a’r sgwrs'],mt:['Settings','Lingwa tal-app u tal-konversazzjoni'],eu:['Ezarpenak','Aplikazioaren eta elkarrizketaren hizkuntza'],
 gl:['Configuración','Idioma da aplicación e da conversa'],lb:['Astellungen','Sprooch vun der App a vum Gespréich'],fo:['Stillingar','Mál í appini og samrøðuni'],
 hy:['Կարգավորումներ','Հավելվածի և զրույցի լեզուն'],ka:['პარამეტრები','აპლიკაციისა და საუბრის ენა'],az:['Parametrlər','Tətbiq və söhbət dili'],
 rm:['Configuraziuns','Lingua da l’applicaziun e conversaziun']
};
export const LANGUAGE_GATE_LANGUAGES=Object.freeze(Object.keys(NOTICE));
const ENGLISH_NAMES={ro:'Romanian',en:'English',fr:'French',de:'German',it:'Italian',es:'Spanish',pt:'Portuguese',nl:'Dutch',ru:'Russian',pl:'Polish',hr:'Croatian',sr:'Serbian',hu:'Hungarian',tr:'Turkish',cs:'Czech',sk:'Slovak',sl:'Slovenian',bg:'Bulgarian',el:'Greek',fi:'Finnish',sv:'Swedish',no:'Norwegian',da:'Danish',is:'Icelandic',et:'Estonian',lv:'Latvian',lt:'Lithuanian',uk:'Ukrainian',bs:'Bosnian',mk:'Macedonian',sq:'Albanian',be:'Belarusian',ca:'Catalan',ga:'Irish',cy:'Welsh',mt:'Maltese',eu:'Basque',gl:'Galician',lb:'Luxembourgish',fo:'Faroese',hy:'Armenian',ka:'Georgian',az:'Azerbaijani',rm:'Romansh'};
function languageName(code,inLanguage){
 try{const n=new Intl.DisplayNames([inLanguage==='no'?'nb':inLanguage],{type:'language'}).of(code==='no'?'nb':code);if(n&&n!==code&&n!=='nb')return n}catch{}
 return ENGLISH_NAMES[code]||code;
}
// selected = interface/conversation language, detected = language of the message,
// target = language the user asked for (defaults to the detected language).
export function languageGateReply(selected,detected,target){
 const write=NOTICE[detected]?detected:NOTICE[target]?target:NOTICE[selected]?selected:null;
 if(!write)return null;
 const want=target||detected;
 const [settings,setting]=SETTINGS_PATH[selected]||SETTINGS_PATH[write];
 const path='„'+settings+' → '+setting+'”';
 const fill=t=>t.replaceAll('{name}',languageName(detected,write)).replaceAll('{current}',languageName(selected,write))
  .replaceAll('{target}',languageName(want,write)).replaceAll('{path}',path);
 const [a,b]=NOTICE[write];
 return (detected&&detected!==selected?fill(a)+' ':'')+fill(b);
}
// "Speak Romanian", "Poți vorbi în engleză?", "Mów po polsku": an explicit request to
// change the conversation language. Translation and "how do you say" questions are not.
const CHANGE_VERBS=/(?:^|[^\p{L}])(?:speak|talk|answer|reply|respond|switch|change|set|write to me|vorbe\p{L}*|vorbim|vorbi|raspun\p{L}*|schimb\p{L}*|setea\p{L}*|comunic\p{L}*|scrie-mi|treci|mow\p{L}*|rozmawia\p{L}*|odpowiad\p{L}*|zmien\p{L}*|przelacz\p{L}*|pisz\p{L}*|sprich|sprechen|antworte\p{L}*|wechsel\p{L}*|stell\p{L}*|schreib\p{L}*|parle\p{L}*|parla\p{L}*|repond\p{L}*|rispond\p{L}*|cambia\p{L}*|habla\p{L}*|respond\p{L}*|fala\p{L}*|muda\p{L}*|spreek|praat|antwoord|verander|wissel|говори\p{L}*|ответ\p{L}*|смени\p{L}*|переключи\p{L}*|пиши|розмовля\p{L}*|відповіда\p{L}*|beszel\p{L}*|valaszolj|mluv\p{L}*|hovor\p{L}*|konus\p{L}*|μίλα\p{L}*|μιλ\p{L}*)(?=$|[^\p{L}])/u;
const NOT_A_CHANGE=/(?:(?:^|[^\p{L}])(?:about|despre|uber|sobre|sur|riguardo|over|gramatic\p{L}*|grammar|istoria|history|lectie|lesson|curs|course)(?=$|[^\p{L}])|translat|tradu|übersetz|ubersetz|traduz|traduc|vertaal|tłumacz|tlumacz|перевед|how (?:do|would) you say|what does|cum se spune|ce inseamna|jak (?:sie )?mowi|wie sagt man|comment dit-on|come si dice|como se dice)/u;
let NAME_INDEX=null;
function nameIndex(){
 if(NAME_INDEX)return NAME_INDEX;
 NAME_INDEX=[];
 for(const code of LANGUAGE_GATE_LANGUAGES)for(const loc of LANGUAGE_GATE_LANGUAGES){
  const n=fold(languageName(code,loc));if(n.length>=4&&!/\s/.test(n))NAME_INDEX.push([n.length>=6?n.slice(0,-2):n,code]);
 }
 for(const [stem,code] of [['romaneste','ro'],['englezeste','en'],['frantuzeste','fr'],['nemteste','de'],['ruseste','ru'],['ungureste','hu'],
  ['polsku','pl'],['angielsku','en'],['rumunsku','ro'],['niemiecku','de'],['francusku','fr'],['rosyjsku','ru'],['hiszpansku','es'],['wlosku','it'],['ukrainsku','uk'],
  ['по-русски','ru'],['по-английски','en'],['по-румынски','ro'],['по-польски','pl'],['по-немецки','de'],['по-французски','fr']])NAME_INDEX.push([stem,code]);
 NAME_INDEX.sort((a,b)=>b[0].length-a[0].length);
 return NAME_INDEX;
}
export function detectLanguageChangeRequest(message){
 const text=String(message||'').trim();if(!text||text.length>200)return null;
 const folded=fold(text);
 if(NOT_A_CHANGE.test(folded)||!CHANGE_VERBS.test(folded))return null;
 const tokens=folded.split(/[^\p{L}-]+/u).filter(Boolean);
 // The language must be named as the language of the conversation ("in English",
 // "speak English", "limba română", "po polsku"), not as a topic ("Spanish food").
 const languageWord=/(?:^|[^\p{L}])(?:language|limba|jezyk|jazyk|jezik|sprache|langue|lingua|idioma|taal|язык\p{L}*|мов\p{L}*|nyelv\p{L}*|dil\p{L}*|γλωσσ\p{L}*|kiel\p{L}*|sprak|sprog|keel|valod\p{L}*|kalb\p{L}*)(?=$|[^\p{L}])/u.test(folded);
 const preps=new Set(['in','into','to','po','auf','en','em','na','w','по','на','σε','sa','pe']);
 const found=new Set();
 tokens.forEach((token,k)=>{
  for(const [stem,code] of nameIndex())if(token.startsWith(stem)){
   const before=tokens[k-1]||'';
   if(languageWord||preps.has(before)||CHANGE_VERBS.test(' '+before+' ')||CHANGE_VERBS.test(' '+(tokens[k+1]||'')+' ')||/^(?:po-|по-)/.test(token)||/(?:este|sku)$/.test(stem))found.add(code);
   break;
  }
 });
 return found.size===1?[...found][0]:null;
}
