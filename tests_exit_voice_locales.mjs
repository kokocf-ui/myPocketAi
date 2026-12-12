import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

const source=readFileSync('index.js','utf8');
const start=source.indexOf('const POCKET_EXIT_ANSWERS=');
const end=source.indexOf('\nfunction pocketExitSay(',start);
assert.ok(start>=0&&end>start,'Exit voice language tables and parser exist');
const context={state:{language:'fr'},pocketSpeechLocale:lang=>({fr:'fr-FR',ro:'ro-RO'}[lang]||lang)};
vm.createContext(context);
vm.runInContext(source.slice(start,end)+
 ';globalThis.exitAnswers=POCKET_EXIT_ANSWERS;globalThis.exitChoice=pocketExitChoice;globalThis.exitQuestion=pocketExitQuestion;globalThis.exitLanguage=pocketExitLanguage;',context);

const options=[...source.matchAll(/<option value="([a-z]{2})">/g)].map(match=>match[1]).sort();
assert.deepEqual(Object.keys(context.exitAnswers).sort(),options,
 'Every language offered in Settings has localized voice answers');

// The reported French flow: the French recognizer returns French words, and
// both affirmative and negative answers must drive the matching action.
assert.match(context.exitQuestion(),/Fermer/);
assert.equal(context.exitLanguage(),'fr-FR');
assert.equal(context.exitChoice('Oui, fermez l’application.'),'close');
assert.equal(context.exitChoice('Non, ne fermez pas l’application.'),'stay');

// Every supported language has a positive and negative spoken answer, with
// accents/punctuation normalized consistently with speech-recognizer output.
for(const [language,answers] of Object.entries(context.exitAnswers)){
 context.state.language=language;
 assert.equal(context.exitChoice(answers.close[0]),'close',language+' affirmative voice response');
 assert.equal(context.exitChoice(answers.stay[0]),'stay',language+' negative voice response');
 assert.ok(context.exitQuestion().trim().length>0,language+' localized spoken question');
}

// Existing Romanian/English replies remain valid independently of app locale;
// negative phrases take precedence over a quoted close command.
context.state.language='fr';
assert.equal(context.exitChoice('yes, close the app'),'close');
assert.equal(context.exitChoice('da, închide aplicația'),'close');
assert.equal(context.exitChoice('No, do not close the app'),'stay');
assert.equal(context.exitChoice('Nu, nu închide aplicația'),'stay');
assert.equal(context.exitChoice('peut-être'),null);

console.log('Exit voice locale regression tests passed for all Settings languages.');
