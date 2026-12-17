import assert from 'node:assert/strict';
import {contextualResearchQuery,isConversationOnlyTurn,isExplicitResidenceStatement} from './conversation_context.mjs';
import {countryCodeFromResearchText,resolveResearchCountry} from './research_jurisdiction.mjs';
import {planAnswerFocus} from './answer_focus.mjs';

const countries=[['romania','RO'],['ro','RO'],['united kingdom','GB'],['uk','GB'],['gb','GB'],['england','GB'],['ai','AI']];
const history=[
 {role:'user',content:'Cum pot obține informațiile?'},
 {role:'assistant',content:'În România poți verifica instituțiile și ROEPAS.'},
 {role:'user',content:'Locuiesc în UK, nu în România.'},
 {role:'assistant',content:'Înțeleg.'},
 {role:'user',content:'Cum pot obține ședere legală în UK după un an acolo și cu ETA?'},
 {role:'assistant',content:'Răspuns generic despre rezidență și alte țări.'}
];

assert.equal(isExplicitResidenceStatement('Locuiesc în UK, nu în România.'),true,
 'A direct Romanian residence correction is recognized as user context');
assert.equal(isExplicitResidenceStatement('I live in the UK, not Romania.'),true,
 'An English residence correction is recognized too');
assert.equal(isExplicitResidenceStatement('Where do I live in the UK?'),false,
 'A question is not stored as a residence declaration');
assert.equal(isExplicitResidenceStatement('Nu mai locuiesc în UK.'),true,
 'A direct retraction is recognized so it can replace earlier residence context');
assert.equal(isConversationOnlyTurn('Nu mai locuiesc în UK.'),true,
 'A residence retraction is a correction, not a web-research request');
assert.equal(isConversationOnlyTurn('Locuiesc în UK, nu în România.'),true,
 'A standalone location correction is acknowledged conversationally instead of launching a search');
assert.equal(isConversationOnlyTurn('Locuiesc în UK, caută condițiile ETA.'),false,
 'A location statement with an actual search request still proceeds to research');

const directQuestion=contextualResearchQuery('Cum pot obține ședere legală în UK după un an acolo și cu ETA?',history.slice(0,4));
assert.equal(directQuestion.context_applied,false,
 'A complete immigration question is not polluted with an earlier general-information topic just because it says “there”');

const followup=contextualResearchQuery('Care sunt condițiile?',history);
assert.equal(followup.context_applied,true,'The shown requirements question inherits the immigration topic');
assert.equal(followup.reason,'requirements_followup');
assert.match(followup.query,/ședere legală în UK/iu,'The resolved query retains the UK immigration subject');
assert.match(followup.query,/Care sunt condițiile\?/iu);
assert.equal(followup.query.includes('ROEPAS'),false,'Assistant-generated Romanian material is not promoted into the search query');

const contextCountry=resolveResearchCountry('Care sunt condițiile?',{
 contextualQuery:followup.query,contextApplied:followup.context_applied,history,countryEntries:countries,legalResearch:true
});
assert.equal(contextCountry,'GB','The follow-up inherits the explicit UK jurisdiction despite an earlier assistant answer about Romania');
assert.equal(countryCodeFromResearchText('Locuiesc în UK, nu în România.',countries),'GB',
 'A denied country does not override the positive UK correction');
assert.equal(countryCodeFromResearchText('Nu locuiesc în UK; acum locuiesc în România.',countries),'RO',
 'A later positive residence country outranks a denied one');
assert.equal(countryCodeFromResearchText('Nu locuiesc în UK.',countries),'',
 'A solely denied country is not used as a jurisdiction');
assert.equal(countryCodeFromResearchText('Not Romania, UK',countries),'GB',
 'English contrast wording preserves the positive country');
assert.equal(countryCodeFromResearchText('Can AI answer this question?',countries),'',
 'An uppercase acronym is not mistaken for a country code');

assert.equal(resolveResearchCountry('Care sunt condițiile?',{
 history:[{role:'assistant',content:'The user lives in the UK.'}],countryEntries:countries,legalResearch:true
}),'', 'Assistant text never establishes a user jurisdiction');
assert.equal(resolveResearchCountry('Care sunt condițiile?',{
 history:[{role:'user',content:'Locuiesc în UK, nu în România.'}],countryEntries:countries,legalResearch:true
}),'GB','A direct user residence statement can ground a location-dependent legal question');
assert.equal(resolveResearchCountry('Care sunt condițiile?',{
 history:[{role:'user',content:'Locuiesc în UK.'},{role:'user',content:'Nu mai locuiesc în UK.'}],countryEntries:countries,legalResearch:true
}),'','A newer residence retraction prevents a stale country from returning as jurisdiction');
assert.equal(resolveResearchCountry('Care sunt condițiile?',{
 history:[{role:'user',content:'Locuiesc în UK, nu în România.'}],countryEntries:countries,legalResearch:false
}),'','Residence history is not silently applied to unrelated, non-legal searches');
assert.equal(resolveResearchCountry('Care sunt condițiile?',{
 history:[],countryEntries:countries,legalResearch:true
}),'','Romanian UI wording alone does not establish Romania or any jurisdiction');
assert.equal(resolveResearchCountry('Care sunt condițiile?',{
 contextualQuery:'What are the conditions for legal residence in the UK with an ETA?',contextApplied:true,
 history:[],countryEntries:countries,legalResearch:true
}),'GB','A resolved user-topic mention supplies the follow-up jurisdiction');
assert.equal(resolveResearchCountry('Can I settle legally after a year on my ETA?',{
 history:[],countryEntries:countries,legalResearch:true,memoryCountryCode:'GB'
}),'GB','An explicitly saved, user-enabled residence country grounds a new legal question');
assert.equal(resolveResearchCountry('Can I settle legally after a year on my ETA?',{
 history:[],countryEntries:countries,legalResearch:false,memoryCountryCode:'GB'
}),'','Saved residence does not silently scope unrelated non-legal requests');
assert.equal(resolveResearchCountry('Can I settle legally after a year on my ETA?',{
 history:[],countryEntries:countries,legalResearch:true,memoryCountryCode:'ZZ'
}),'','Unknown memory country codes are rejected');
assert.equal(resolveResearchCountry('Is Romania the right country for this?',{
 history:[],countryEntries:countries,legalResearch:true,memoryCountryCode:'GB'
}),'RO','An explicitly named country in the current request overrides residence memory');
assert.equal(resolveResearchCountry('Is it legal if not in UK?',{
 history:[],countryEntries:countries,legalResearch:true,memoryCountryCode:'GB'
}),'','A direct denial in the current request prevents old memory from restoring the rejected country');

const unrelated=contextualResearchQuery('Care sunt condițiile?',[
 {role:'user',content:'Care este capitala României?'}
]);
assert.equal(unrelated.context_applied,false,'A generic conditions question does not attach to an unrelated topic');
assert.equal(unrelated.reason,'requirements_topic_missing');
assert.equal(contextualResearchQuery('What are the requirements?',[
 {role:'user',content:'How can I get legal residence in the UK after a year there with an ETA?'}
]).context_applied,true,'English immigration follow-ups retain their subject too');

const focus=planAnswerFocus('Care sunt condițiile?',{contextApplied:true,legalResearch:true});
assert.equal(focus.mode,'detailed','A short legal follow-up does not get the tiny generic follow-up budget');
assert.ok(focus.max_tokens>=1000,'The answer has enough room for route-specific conditions and uncertainty');

console.log('PASS research context: requirements follow-ups, explicit UK jurisdiction, country corrections, and Romanian-language independence');
