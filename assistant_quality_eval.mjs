// Compact, deterministic behavior-evaluation set for conversational routing.
// These fixtures test the real worker with model/provider mocks; they do not
// claim to score the quality of a live generative model.
export const ASSISTANT_QUALITY_EVAL_CASES=Object.freeze([
  Object.freeze({id:'romanian-plain-greeting',message:'Salut!',language:'ro',socialKind:'greeting',intent:'eva_greeting',expectedReply:'Salut! Cu ce te pot ajuta azi?',maxChars:90}),
  Object.freeze({id:'romanian-explicit-wellbeing',message:'Salut, Costi! Cum te simți?',language:'ro',socialKind:'wellbeing',intent:'eva_wellbeing',expectedReply:'Sunt aici și gata să vorbim, mulțumesc că ai întrebat.',preferredName:'Costi',maxChars:180}),
  Object.freeze({id:'romanian-long-time-no-see-wellbeing',message:'Nu ne-am văzut de mult, cum mai ești?',language:'ro',socialKind:'wellbeing',intent:'eva_wellbeing',expectedReply:'Sunt aici și gata să vorbim, mulțumesc că ai întrebat.',preferredName:'Costi',maxChars:190}),
  Object.freeze({id:'english-plain-greeting',message:'Hello there!',language:'en',socialKind:'greeting',intent:'eva_greeting',expectedReply:'Hi! What can I help you with today?',maxChars:90}),
  Object.freeze({id:'french-punctuated-greeting',message:'Bonjour !',language:'fr',socialKind:'greeting',intent:'eva_greeting',expectedReply:'Salut ! Comment puis-je t’aider aujourd’hui ?',maxChars:100}),
  Object.freeze({id:'greeting-followed-by-factual-question',message:'Salut! Ce este RAM?',language:'ro',socialKind:null,taskNotIntercepted:true}),
  Object.freeze({id:'greeting-followed-by-weather-request',message:"Hi, what's the weather in London?",language:'en',socialKind:null,taskNotIntercepted:true}),
  Object.freeze({id:'thanks-followed-by-request',message:'Mulțumesc, dar explică-mi mai mult.',language:'ro',socialKind:null,thanksKind:null,taskNotIntercepted:true}),
  Object.freeze({id:'brand-name-is-not-a-greeting',message:'EVA Air',language:'en',socialKind:null,taskNotIntercepted:true})
]);
