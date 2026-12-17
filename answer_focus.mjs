// Model response length follows the *requested answer*, not earlier verbose turns.
// This is only the general-assistant text path; recipes, events and transport
// retain their specialized contracts and token budgets.
const normalized = value => String(value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim();
export function planAnswerFocus(message,options={}){
 const text=normalized(message);
 const standard={mode:"standard",max_tokens:768};
 if(!text||options.recipeInstruction||options.eventResearchIntent)return standard;
 // USER RULE 2026-12-07: intent triggers (table, "toate...", price/criteria filters,
 // comparison) detected from NATURAL phrasing force a full research-report answer.
 // The user never has to phrase things a special way — see assistant_intent_triggers.mjs.
 const directives=options.directives;
 if(directives&&(directives.forceTable||directives.exhaustive||directives.hasCriteria||directives.compare))
  return {mode:"research_report",max_tokens:directives.exhaustive?2600:2300};
 // A short legal follow-up can still require route-specific conditions and
 // sources. Do not truncate it to the tiny generic follow-up budget.
 if(options.legalResearch&&options.contextApplied&&text.length<=140)
  return {mode:"detailed",max_tokens:1150};
 // Product/comparison/research-report questions need room for a complete,
 // structured, evidence-backed answer (tables, sections), not a teaser.
 const productResearch=/\b(?:ma[sș]in\w*|autoturism\w*|car\b|cars\b|vehicle|vehicul\w*|telefon\w*|smartphone|laptop\w*|tablet\w*|electroni\w*|electrocasnic\w*|aparat\w*|biciclet\w*|produs\w*|product\w*|model\b)\b/.test(text);
 const comparisonIntent=/\b(?:compar\w*|compar[ăa]\w*|vs\.?\b|versus|cel mai bun\w*|cea mai bun\w*|best\b|top\s*\d|diferen[tț]\w*|merit[ăa]\s+s[ăa]|should i (?:buy|choose)|s[ăa] (?:aleg|cump[ăa]r)|recomand\w*|recommend)\b/.test(text);
 if(options.priceResearch||options.individualCommerceSearch||options.individualVehicleSearch||options.propertySearch||
    (productResearch&&(comparisonIntent||options.contextApplied===false&&text.length>60))||
    (comparisonIntent&&text.length>80))return {mode:"research_report",max_tokens:2300};
 const detailed=/\b(?:detaliaz\w*|detaliat\w*|pe larg|pas cu pas|in profunzime|explic\w*|analiz\w*|exhaustiv\w*|elaboreaz\w*|write (?:a |an )?(?:detailed|long)|in depth|step by step|comprehensive|compare\w*|compar\w*|argumenteaza|argument\w*|fa (?:o |un )?(?:lista|tabel)|list\w*|enumera\w*|intreg\w*|complet\w*|multiple examples)\b/.test(text);
 const complex=/\b(?:medical|medic\w*|simptom\w*|tratament\w*|health|medication|diagnos\w*|surgery|juridic\w*|legal|drept\w*|statut\w*|reglement\w*|lege\w*|law|conflict\w*|razboi|war|politic\w*|geopolitic\w*|international\w*|eveniment\w*|stiri\w*|news|calculeaza\w*|calcule\w*|calcul\w*|program\w*|cod\b|code\b|retet\w*|recipe\w*)\b/.test(text);
 // An explicit request for details/more information deserves a full, structured answer,
 // even for a short follow-up ("vreau detalii", "tell me more").
 if(/\b(?:detali\w*|amanunt\w*|mai multe (?:informatii|date|detalii)|tot ce (?:stii|se stie)|more details?|in detail|tell me more|elaborate|pe larg|in profunzime|in depth)\b/.test(text))return {mode:"detailed",max_tokens:1600};
 if(detailed||complex||text.length>150)return standard;
 if(options.dialogueOnly)return {mode:"light_conversation",max_tokens:200};
 // A follow-up inherits subject from history, but should not repeat old paragraphs.
 if(options.contextApplied && text.length<=100 && !/\b(?:mai multe|more (?:details|information)|examples|exemple)\b/.test(text))
  return /\b(?:cum|how|pasii|steps|procedur\w*|obtin\w*|apply|aplic\w*|viza|visa|permis\w*|permit|cerint\w*|requirements)\b/.test(text)
   ? {mode:"standard",max_tokens:768} : {mode:"focused_followup",max_tokens:320};
 // General one-fact questions deserve one concise answer, not an encyclopedia page.
 const simple=/^(?:care (?:este|e|a fost)|cat (?:este|e|ar|costa)|cati|cate|cine (?:este|e|a fost)|unde (?:este|e)|cand (?:este|a fost)|what (?:is|was)|who (?:is|was)|where (?:is|was)|when (?:is|was)|how much|how many)\b/.test(text);
 if(simple&&text.length<=100)return {mode:"focused_fact",max_tokens:340};
 return standard;
}
