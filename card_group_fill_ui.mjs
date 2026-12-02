// Card-group screens fill the whole work area (2026-12-02, "toate ecranele să arate unitar").
// Like Home (6 cards spread over the work area), screens made only of a few choice cards
// spread them over the full space between the header and the dock instead of leaving the
// lower half empty: Mai multe instrumente, Documente și fișiere, Creare pagini și imagini,
// Idei și proiecte, Divertisment, Organizare → Sarcini și obiective.
//  - 1–3 cards: one column, equal heights;  4 cards: 2×2;  5–6 cards: 2×3 (equal rows).
//  - Învățare și educație (8 subject cards, 2×4) also reaches the dock.
//  - Longer groups keep their scrolling list (Hotels, Maps, language lists).
// Organizare work pages (Agenda, Mementouri, Notițe, Planificare, Buget, Cumpărături, Documente)
// get the same single frame from the header to the dock as Instrumente / Educație.
// Only geometry changes; cards, handlers and texts stay the same.

const F = ':not(#pocket-frame-a):not(#pocket-frame-b):not(#pocket-frame-c)';
const TOOLS = `html body #view-module.pocket-tools-nav.active${F} #moduleContent>.extra-tools-v2-choices>.extra-tools-v2-grid:has(>.extra-tools-v2-card):not(:has(>.extra-tools-v2-card:nth-child(7)))`;
const TASKS = `html body #view-module.pocket-org-nav.active${F} #moduleContent>.tasks-panel>.tasks-tiles:not(:has(>.tasks-tile:nth-child(7)))`;

const EDU = `html body #view-module.pocket-edu-nav.learning-choose.active${F}>#moduleContent`;
const EDU_GRID = `${EDU}>.education-grid:only-child:not(:has(>:nth-child(9)))`;

const ORG = `html body #view-module.pocket-org-nav.active${F} #moduleContent>.organize-panel:not(.tasks-panel)`;

export const CARD_GROUP_FILL_STYLE = `
${ORG}{box-sizing:border-box!important;padding:10px 12px!important;border:1px solid rgba(110,186,212,.55)!important;border-radius:18px!important;background:linear-gradient(180deg,rgba(19,50,72,.94),rgba(11,33,50,.94))!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 6px 16px rgba(0,0,0,.28)!important;overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain!important}
${EDU}:has(>.education-grid:only-child:not(:has(>:nth-child(9)))){display:flex!important;flex-direction:column!important;overflow:hidden!important}
${EDU_GRID}{flex:1 1 auto!important;height:auto!important;min-height:0!important;margin:0!important;grid-template-rows:none!important;grid-auto-rows:minmax(0,1fr)!important;align-content:stretch!important;align-items:stretch!important}
${EDU_GRID}>*{height:auto!important;min-height:0!important;max-height:none!important}
html body #view-module.pocket-tools-nav.active${F} #moduleContent>.extra-tools-v2-choices:has(>.extra-tools-v2-grid>.extra-tools-v2-card){display:flex!important;flex-direction:column!important;flex:1 1 auto!important;height:100%!important;min-height:0!important;padding:2px 0 4px!important;box-sizing:border-box!important}
${TOOLS},${TASKS}{flex:1 1 auto!important;height:auto!important;min-height:0!important;grid-template-rows:none!important;grid-auto-rows:minmax(0,1fr)!important;align-content:stretch!important;align-items:stretch!important}
${TOOLS}{grid-template-columns:repeat(2,minmax(0,1fr))!important}
${TOOLS}:not(:has(>.extra-tools-v2-card:nth-child(4))){grid-template-columns:minmax(0,1fr)!important}
${TOOLS}>.extra-tools-v2-card,${TASKS}>.tasks-tile{height:auto!important;min-height:0!important;max-height:none!important}
${TOOLS}:not(:has(>.extra-tools-v2-card:nth-child(4)))>.extra-tools-v2-card{grid-column:auto!important}
html body #view-module.pocket-org-nav.active${F} #moduleContent>.tasks-panel:has(>.tasks-tiles){display:flex!important;flex-direction:column!important;flex:1 1 auto!important;height:100%!important;min-height:0!important}
${TASKS}>.tasks-tile{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important}
`;
