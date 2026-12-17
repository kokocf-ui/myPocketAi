import assert from 'node:assert/strict';
import {EXTRA_FUN_UI_SCRIPT} from './extra_fun_ui.mjs';

// Regression guard (2026-12-01): with the interface in English (or any language other
// than Romanian) the "Thought of the day" banner, the Maxims page, the archive and the
// explanation window must not stay in Romanian. Quotes are curated content, not UI
// labels, so the label engine never translated them (and the banner glued label + quote
// into one text node). Now: the public-domain original when it is in the app language,
// otherwise one cached AI translation per language (batched per 12 quotes).
const s=EXTRA_FUN_UI_SCRIPT;
new Function(s);
assert.match(s,/function extraFunQuoteOriginal\(entry,lang\)\{[\s\S]*?entry\.source\.language!==lang/,'original shown only in its own language');
assert.match(s,/function extraFunQuoteSync\(entry,field\)\{[\s\S]*?if\(!ro\|\|lang==='ro'\)return ro;/,'Romanian unchanged');
assert.match(s,/eduTranslateMaterial\(payload,'fun-quotes-'\+chunk,'ro',\{targetLanguage:lang\}\)/,'batched AI translation from Romanian');
assert.match(s,/FUN_QUOTES\.slice\(chunk\*12,chunk\*12\+12\)/,'12 quotes per request');
assert.match(s,/eduSetCachedStrings\(pairs,lang\)/,'translations cached per language');
assert.match(s,/extraFunText\('Maxima zilei','Thought of the day'\)\+': '\);copy\.append\(extraFunQuoteNode\('span','',funDailyMaximEntry\(today\)\)\)/,'banner: label and quote are separate nodes, quote localized');
assert.match(s,/window\.pocketFunRefreshDailyQuote=extraFunRefreshDailyQuote/,'daily quote refresh is exposed to the language-change flow');
assert.match(s,/function extraFunRefreshDailyQuote\(\)[\s\S]*?querySelectorAll\('\.extra-fun-quote-text,\.extra-fun-quote-author'\)[\s\S]*?extraFunQuoteNode\('span','',entry\)/,'already-visible daily quote is rebuilt in the newly selected language');
assert.doesNotMatch(s,/'Thought of the day'\)\+': '\+funDailyMaxim\(today\)/,'no Romanian quote glued to the English label');
assert.match(s,/show\.append\(extraFunQuoteNode\('span','',funDailyMaximEntry\(today\)\)\)/,'today’s quote localized');
assert.match(s,/b\.append\(extraFunQuoteNode\('span','',funDailyMaximEntry\(key\)\)\)/,'archive localized');
assert.match(s,/extraFunQuoteNode\('blockquote','extra-fun-quote',entry\)/,'explanation window quote localized');
assert.match(s,/extraFunQuoteNode\('p','',entry,'meaning'\)/,'meaning localized');
for(const en of ['What does it mean?','A question for you','Collection','Source and context','View the source text','The explanation is an editorial note, not part of the quote.'])
 assert.ok(s.includes("'"+en+"'"),'English label: '+en);
assert.doesNotMatch(s,/extraFunPopupLine\(pop\.content,'Ce înseamnă\?'/,'no hard-coded Romanian headings');
console.log('fun quote translation ok');
