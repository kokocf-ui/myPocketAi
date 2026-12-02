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
export function detectAssistantLanguage(message){
 let text=String(message||'').trim().slice(0,4000);
 // For a translation task classify the instruction before the payload, not the text to be translated.
 if(/^(?:translate|tradu(?:ce|ci|cció|ction|ire|za)?|übersetz|traduce|traducir|tradurre|traduir)\b/i.test(text)){
  const split=text.search(/[:\n“"«]/u);if(split>=0)text=text.slice(0,split);
 }
 text=text.replace(/https?:\/\/\S+/gi,' ').replace(/```[\s\S]*?```/g,' ').trim();
 const hits=Object.entries(markers).filter(([,re])=>re.test(text)).map(([code])=>code);
 if(hits.length===1)return hits[0];
 if(hits.length>1)return null;
 // Trigram guesses on short phrases, names and closely related languages are unreliable.
 if(text.replace(/[^\p{L}]/gu,'').length<55 || text.split(/\s+/).length<9)return null;
 const scores=francAll(text,{only:Object.keys(codes),minLength:30});
 if(scores.length<2||scores[0][1]-scores[1][1]<0.08)return null;
 return codes[scores[0][0]]||null;
}
const templates={
 ca:'El teu missatge és en {name}. Ves a Configuració i selecciona {name} com a idioma de conversa.',
 ro:'Mesajul tău este în {name}. Mergi la Setări și selectează {name} ca limbă de conversație.',
 en:'Your message is in {name}. Go to Settings and select {name} as the conversation language.',
 fr:'Votre message est en {name}. Dans Paramètres, sélectionnez {name} comme langue de conversation.',
 de:'Deine Nachricht ist auf {name}. Wähle in den Einstellungen {name} als Gesprächssprache.',
 es:'Tu mensaje está en {name}. Ve a Ajustes y selecciona {name} como idioma de conversación.',
 it:'Il tuo messaggio è in {name}. Vai in Impostazioni e seleziona {name} come lingua della conversazione.',
 pt:'A tua mensagem está em {name}. Vai a Definições e seleciona {name} como idioma da conversa.',
 nl:'Je bericht is in het {name}. Ga naar Instellingen en selecteer {name} als gesprekstaal.',
 pl:'Twoja wiadomość jest w języku {name}. W Ustawieniach wybierz {name} jako język rozmowy.',
 ru:'Ваше сообщение на языке {name}. Откройте Настройки и выберите {name} как язык общения.',
 uk:'Ваше повідомлення написано мовою {name}. У Налаштуваннях виберіть {name} як мову спілкування.',
 hu:'Az üzeneted nyelve: {name}. A Beállításokban válaszd a {name} nyelvet a beszélgetéshez.',
 tr:'Mesajınızın dili {name}. Ayarlar bölümünden konuşma dili olarak {name} seçin.',
 el:'Το μήνυμά σας είναι στα {name}. Στις Ρυθμίσεις επιλέξτε {name} ως γλώσσα συνομιλίας.',
 cs:'Vaše zpráva je v jazyce {name}. V Nastavení vyberte {name} jako jazyk konverzace.',
 sk:'Vaša správa je v jazyku {name}. V Nastaveniach vyberte {name} ako jazyk konverzácie.',
 bg:'Съобщението ви е на {name}. В Настройки изберете {name} като език за разговор.',
 sv:'Ditt meddelande är på {name}. Gå till Inställningar och välj {name} som samtalsspråk.',
 no:'Meldingen din er på {name}. Gå til Innstillinger og velg {name} som samtalespråk.',
 da:'Din besked er på {name}. Gå til Indstillinger, og vælg {name} som samtalesprog.',
 fi:'Viestisi on kielellä {name}. Valitse asetuksista keskustelukieleksi {name}.'
};
export function languageGateReply(selected,detected){
 const template=templates[selected];if(!template)return null;
 let name=detected;try{name=new Intl.DisplayNames([selected],{type:'language'}).of(detected)||detected}catch{}
 return template.replaceAll('{name}',name);
}
