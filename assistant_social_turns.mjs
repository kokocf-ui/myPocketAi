// Short social turns: thanks and plain acknowledgements (2026-12-02).
// "Ok, nultumesc" (typo for "mulțumesc") was a 2-word message, so it went to web research
// and the model wrote an encyclopedic text about the word "mulțumesc". A message made ONLY
// of courtesy words (in any of the 44 interface languages, small typos tolerated) is a
// social turn: it gets one short, varied reply in the conversation language and never
// triggers research. Anything with real content ("mulțumesc, dar explică…", a question
// mark, a name or a request) is not a social turn.

const fold = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[ıİ]/g, 'i').replace(/ß/g, 'ss').replace(/[ł]/g, 'l').replace(/[đ]/g, 'd')
  .replace(/[ø]/g, 'o').replace(/[æ]/g, 'ae').replace(/[ð]/g, 'd').replace(/[þ]/g, 'th').replace(/[ħ]/g, 'h');

// Single-word thanks (folded). Multi-word formulas are listed in THANKS_PHRASES.
const THANKS_WORDS = [
  'multumesc', 'multumim', 'mersi', 'mersic', 'multam', 'mss', 'mltm', 'merci', 'mercii',
  'thanks', 'thank', 'thx', 'thanx', 'ty', 'cheers', 'danke', 'dankeschon', 'dankschon', 'grazie', 'gracias',
  'obrigado', 'obrigada', 'brigado', 'bedankt', 'dank', 'спасибо', 'спс', 'dziekuje', 'dzieki', 'dziekujemy',
  'дякую', 'благодаря', 'мерси', 'hvala', 'хвала', 'благодарам', 'dekuji', 'diky', 'dakujem', 'dakujeme', 'vdaka',
  'koszonom', 'koszi', 'kosz', 'koszonjuk', 'ευχαριστω', 'ευχαριστουμε', 'tesekkurler', 'tesekkur', 'sagol', 'sagolun',
  'tack', 'tak', 'takk', 'kiitos', 'aitah', 'tanan', 'paldies', 'aciu', 'dekoju', 'grazzi', 'faleminderit',
  'gracies', 'eskerrik', 'grazas', 'diolch', 'շնորհակալություն', 'մերսի', 'მადლობა', 'дзякуй', 'merci', 'villmools',
  'grazia', 'спасиба'
];
const THANKS_PHRASES = [
  'thank you', 'many thanks', 'vielen dank', 'danke sehr', 'danke schon', 'merci beaucoup', 'muchas gracias',
  'grazie mille', 'muito obrigado', 'muito obrigada', 'dank je', 'dank u', 'dank je wel', 'tak skal du have',
  'tusen takk', 'tack sa mycket', 'go raibh maith agat', 'go raibh maith agaibh', 'eskerrik asko', 'tesekkur ederim',
  'cok tesekkurler', 'sag ol', 'tesekkur edirem', 'хвала вам', 'большое спасибо', 'бардзо дзякуй', 'velika hvala',
  'puno hvala', 'najlepsza dzieki', 'bardzo dziekuje', 'nagyon koszonom', 'mnohokrat dekuji', 'liels paldies',
  'labai aciu', 'suur aitah', 'kiitos paljon', 'moltes gracies', 'moitas grazas', 'diolch yn fawr', 'grazzi hafna',
  'shume faleminderit', 'villmools merci', 'grazia fitg'
];
// Words that only acknowledge ("ok", "am înțeles", "got it") — no request in them.
const ACK_WORDS = [
  'ok', 'okay', 'okey', 'oki', 'okk', 'k', 'bine', 'perfect', 'super', 'gata', 'bun', 'excelent', 'minunat', 'grozav',
  'great', 'fine', 'alright', 'cool', 'nice', 'understood', 'perfecto', 'perfetto', 'parfait', 'genial', 'prima', 'gut',
  'vale', 'entendido', 'certo', 'oke', 'oké', 'хорошо', 'понятно', 'ладно', 'добре', 'зрозумiло', 'dobrze', 'jasne',
  'rozumiem', 'rendben', 'tamam', 'anladim', 'εντάξει', 'ενταξει', 'rozumim', 'dobre', 'jasno', 'razumem', 'u redu',
  'uredu', 'klar', 'bra', 'fint', 'selva', 'hyva', 'selge', 'labi', 'gerai', 'd\'accord', 'daccord', 'entes', 'ados',
  'iawn', 'tajjeb', 'mire', 'ongi', 'vale', 'okei', 'okej', 'oukej'
];
const ACK_PHRASES = [
  'am inteles', 'inteleg', 'in regula', 'e bine', 'foarte bine', 'got it', 'all right', 'sounds good', 'alles klar',
  'va bene', 'de acuerdo', 'tudo bem', 'est bon', 'ca marche', 'in orde', 'prima zo', 'все понятно', 'все ясно'
];
// Words allowed around thanks without making it a request ("mulțumesc mult pentru ajutor").
const FILLER = new Set([
  'mult', 'frumos', 'tare', 'foarte', 'tot', 'de', 'iti', 'va', 'ti', 'pentru', 'ajutor', 'raspuns', 'eva', 'draga',
  'very', 'much', 'so', 'a', 'lot', 'you', 'for', 'the', 'help', 'answer', 'again', 'really', 'many', 'dear', 'buddy',
  'beaucoup', 'bien', 'sehr', 'vielmals', 'mille', 'muchas', 'muito', 'muita', 'wel', 'большое', 'bardzo', 'serdecznie',
  'nagyon', 'szepen', 'koszi', 'moc', 'velmi', 'pekne', 'hezky', 'lepa', 'lijepa', 'lepo', 'veel', 'hartelijk', 'molto', 'tante', 'tanto', 'tantas', 'obrigadao', 'grande', 'stor', 'mange', 'cok', 'πολυ', 'mycket', 'paljon', 'labai', 'hafna', 'shume', 'fitg', 'si', 'iar', 'din', 'nou',
  'atunci', 'deci', 'acum', 'asa', 'yes', 'da', 'ja', 'oui', 'sim'
]);

const tokensOf = text => fold(text).replace(/[^\p{L}\p{N}' ]+/gu, ' ').replace(/\s+/g, ' ').trim();

// Damerau-Levenshtein distance capped at 2 (enough for one slip of the finger).
function near(a, b) {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 2) return 3;
  const d = Array.from({length: a.length + 1}, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    const cost = a[i - 1] === b[j - 1] ? 0 : 1;
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
const fuzzyIn = (word, list) => list.includes(word) ||
  (word.length >= 6 && list.some(entry => entry.length >= 6 && near(word, entry) <= 1));

/** Returns 'thanks', 'ack' or null for a user message. */
export function classifySocialTurn(message, lang = '') {
  // "tak" is "thanks" in Danish but "yes" in Polish, Czech, Slovak, Ukrainian, Russian, Belarusian.
  const takIsYes = ['pl', 'cs', 'sk', 'uk', 'ru', 'be'].includes(String(lang).toLowerCase());
  const raw = String(message || '').trim();
  if (!raw || raw.length > 80 || /[?？¿]/.test(raw) || /https?:|@|\d{2,}/.test(raw)) return null;
  let text = ' ' + tokensOf(raw) + ' ';
  if (!text.trim()) return null;
  if (/ (?:dar|insa|but|however|mais|aber|ma|pero|mas|maar|но|ale) /.test(text)) return null;
  let thanks = false, ack = false;
  for (const phrase of THANKS_PHRASES) if (text.includes(' ' + phrase + ' ')) { thanks = true; text = text.split(' ' + phrase + ' ').join(' '); }
  for (const phrase of ACK_PHRASES) if (text.includes(' ' + phrase + ' ')) { ack = true; text = text.split(' ' + phrase + ' ').join(' '); }
  const words = text.trim() ? text.trim().split(' ') : [];
  if (words.length > 6) return null;
  for (const word of words) {
    if (word === 'tak' && takIsYes) ack = true;
    else if (fuzzyIn(word, THANKS_WORDS)) thanks = true;
    else if (ACK_WORDS.includes(word)) ack = true;
    else if (!FILLER.has(word)) return null;
  }
  return thanks ? 'thanks' : ack ? 'ack' : null;
}

const REPLIES = {
  thanks: {
    ro: ['Cu mare drag!', 'Oricând, cu plăcere!', 'Mă bucur că te-am ajutat.', 'Pentru puțin! 😊', 'Cu tot dragul.', 'Să-ți fie de folos!'],
    en: ['My pleasure!', 'Anytime!', 'Glad I could help.', 'You’re very welcome!', 'Happy to help!'],
    fr: ['Avec plaisir !', 'Je t’en prie !', 'Ravie d’avoir pu aider !'], de: ['Sehr gern!', 'Gern geschehen!', 'Freut mich, dass ich helfen konnte!'],
    it: ['Con piacere!', 'Figurati!', 'Felice di averti aiutato!'], es: ['¡Con mucho gusto!', '¡De nada!', '¡Me alegra haberte ayudado!'],
    pt: ['Com todo o gosto!', 'De nada!', 'Fico feliz por ter ajudado!'], nl: ['Graag gedaan!', 'Met plezier!', 'Fijn dat ik kon helpen!'],
    ru: ['С удовольствием!', 'Всегда пожалуйста!', 'Рада была помочь!'], pl: ['Z przyjemnością!', 'Nie ma za co!', 'Miło mi, że mogłam pomóc!'],
    uk: ['Будь ласка!', 'Із задоволенням!', 'Рада, що змогла допомогти!'], hu: ['Szívesen!', 'Nagyon szívesen!', 'Örülök, hogy segíthettem!'],
    tr: ['Rica ederim!', 'Ne demek!', 'Yardımcı olabildiğime sevindim!'], el: ['Παρακαλώ!', 'Με χαρά!', 'Χαίρομαι που βοήθησα!'],
    cs: ['Rádo se stalo!', 'Není zač!', 'Jsem ráda, že jsem pomohla!'], sk: ['Rado sa stalo!', 'Niet za čo!', 'Som rada, že som pomohla!'],
    bg: ['Моля!', 'С удоволствие!', 'Радвам се, че помогнах!'], sv: ['Varsågod!', 'Ingen orsak!', 'Kul att jag kunde hjälpa!'],
    no: ['Bare hyggelig!', 'Ingen årsak!', 'Så fint at jeg kunne hjelpe!'], da: ['Selv tak!', 'Det var så lidt!', 'Godt, jeg kunne hjælpe!'],
    fi: ['Ole hyvä!', 'Eipä kestä!', 'Kiva, että pystyin auttamaan!'], hr: ['Nema na čemu!', 'Drago mi je!', 'Drago mi je da sam pomogla!'],
    bs: ['Nema na čemu!', 'Drago mi je!', 'Drago mi je da sam pomogla!'], sr: ['Нема на чему!', 'Драго ми је!', 'Драго ми је што сам помогла!'],
    sl: ['Ni za kaj!', 'Z veseljem!', 'Vesela sem, da sem pomagala!'], mk: ['Нема за што!', 'Со задоволство!', 'Мило ми е што помогнав!'],
    sq: ['S’ka përse!', 'Me kënaqësi!', 'Më vjen mirë që ndihmova!'], be: ['Калі ласка!', 'З задавальненнем!', 'Рада, што дапамагла!'],
    is: ['Verði þér að góðu!', 'Ekkert að þakka!', 'Gaman að geta hjálpað!'], fo: ['Einki at takka fyri!', 'Tað var so lítið!'],
    et: ['Pole tänu väärt!', 'Meeleldi!', 'Hea, et sain aidata!'], lv: ['Lūdzu!', 'Nav par ko!', 'Priecājos, ka varēju palīdzēt!'],
    lt: ['Prašom!', 'Nėra už ką!', 'Džiaugiuosi, kad galėjau padėti!'], ca: ['De res!', 'Amb molt de gust!', 'M’alegra haver-te ajudat!'],
    ga: ['Tá fáilte romhat!', 'Fáilte romhat i gcónaí!'], cy: ['Croeso!', 'Pleser!', 'Falch i helpu!'],
    mt: ['M’hemmx imnejn!', 'Bil-pjaċir!'], eu: ['Ez horregatik!', 'Gustura!'], gl: ['De nada!', 'Con moito gusto!'],
    lb: ['Gär geschitt!', 'Mat Freed!'], hy: ['Խնդրեմ։', 'Սիրով։'], ka: ['არაფრის!', 'სიამოვნებით!'],
    az: ['Dəyməz!', 'Məmnuniyyətlə!'], rm: ['Gugent!', 'Cun plaschair!']
  },
  ack: {
    ro: ['Perfect! Dacă mai ai nevoie de ceva, sunt aici.', 'Bine! Spune-mi oricând dacă mai vrei ceva.', 'Am notat. Sunt aici dacă mai ai întrebări.'],
    en: ['Great! I’m here if you need anything else.', 'All right! Just ask whenever you need me.', 'Got it. I’m here if anything else comes up.'],
    fr: ['Parfait ! Je suis là si tu as besoin d’autre chose.'], de: ['Alles klar! Sag Bescheid, wenn du noch etwas brauchst.'],
    it: ['Perfetto! Sono qui se ti serve altro.'], es: ['¡Perfecto! Aquí estoy si necesitas algo más.'], pt: ['Perfeito! Estou aqui se precisares de mais alguma coisa.'],
    nl: ['Prima! Ik ben er als je nog iets nodig hebt.'], ru: ['Отлично! Если что-то понадобится, я рядом.'], pl: ['Świetnie! Jestem tutaj, gdybyś czegoś potrzebował.'],
    uk: ['Чудово! Я поруч, якщо ще щось знадобиться.'], hu: ['Rendben! Itt vagyok, ha még valamire szükséged van.'], tr: ['Tamam! Başka bir şeye ihtiyacın olursa buradayım.'],
    el: ['Τέλεια! Είμαι εδώ αν χρειαστείς κάτι άλλο.'], cs: ['Dobře! Jsem tu, kdybys ještě něco potřeboval.'], sk: ['Dobre! Som tu, keby si ešte niečo potreboval.'],
    bg: ['Чудесно! Тук съм, ако имаш нужда от още нещо.'], sv: ['Toppen! Jag finns här om du behöver något mer.'], no: ['Flott! Jeg er her hvis du trenger noe mer.'],
    da: ['Fint! Jeg er her, hvis du har brug for mere.'], fi: ['Selvä! Olen täällä, jos tarvitset vielä jotain.'], hr: ['Može! Tu sam ako trebaš još nešto.'],
    bs: ['Važi! Tu sam ako trebaš još nešto.'], sr: ['Важи! Ту сам ако ти треба још нешто.'], sl: ['Velja! Tukaj sem, če še kaj potrebuješ.'],
    mk: ['Во ред! Тука сум ако ти треба уште нешто.'], sq: ['Në rregull! Jam këtu nëse të duhet diçka tjetër.'], be: ['Выдатна! Я побач, калі яшчэ нешта спатрэбіцца.'],
    is: ['Flott! Ég er hér ef þig vantar eitthvað meira.'], fo: ['Fínt! Eg eri her, um tú tørvar meira.'], et: ['Selge! Olen siin, kui vajad veel midagi.'],
    lv: ['Labi! Esmu šeit, ja vajag vēl kaut ko.'], lt: ['Gerai! Esu čia, jei dar ko nors reikės.'], ca: ['Perfecte! Soc aquí si necessites res més.'],
    ga: ['Go breá! Táim anseo má theastaíonn aon rud eile uait.'], cy: ['Iawn! Rydw i yma os oes angen rhywbeth arall arnat ti.'],
    mt: ['Tajjeb! Jien hawn jekk teħtieġ xi ħaġa oħra.'], eu: ['Ados! Hemen nago beste ezer behar baduzu.'], gl: ['Perfecto! Estou aquí se precisas algo máis.'],
    lb: ['Alles kloer! Ech sinn hei, wann s du nach eppes brauchs.'], hy: ['Լավ։ Այստեղ եմ, եթե էլի ինչ-որ բան պետք լինի։'],
    ka: ['კარგი! აქ ვარ, თუ კიდევ რამე დაგჭირდება.'], az: ['Yaxşı! Başqa bir şey lazım olsa, buradayam.'], rm: ['Bun! Jau sun qua sche ti dovras anc insatge.']
  }
};

/** A short reply in the conversation language that differs from the latest assistant replies. */
export function socialTurnReply(kind, lang, recentAssistantReplies = [], turnIndex = 0) {
  const pool = (REPLIES[kind] || REPLIES.thanks);
  const variants = pool[lang] || pool.en;
  const recent = new Set(recentAssistantReplies.map(value => fold(value).trim()));
  const start = Math.abs(Number(turnIndex) || 0) % variants.length;
  for (let i = 0; i < variants.length; i++) {
    const candidate = variants[(start + i) % variants.length];
    if (!recent.has(fold(candidate).trim())) return candidate;
  }
  return variants[start];
}

export const SOCIAL_TURN_LANGUAGES = Object.keys(REPLIES.thanks);
