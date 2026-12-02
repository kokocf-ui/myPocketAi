// 2026-12-02: every card-group screen spreads its cards over the whole work area and the
// Organizare work pages use the same single frame as Instrumente / Educație.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {CARD_GROUP_FILL_STYLE as css} from './card_group_fill_ui.mjs';
const index=fs.readFileSync(new URL('./index.js',import.meta.url),'utf8');
assert.ok(index.includes("import {CARD_GROUP_FILL_STYLE} from './card_group_fill_ui.mjs';"));
assert.ok(/\$\{WINDOW_NAV_STYLE\}\n\$\{CARD_GROUP_FILL_STYLE\}\n<\/style>/.test(index),'loaded after the navigation layers');
// Tools groups (Mai multe instrumente, Documente, Creare pagini, Idei, Divertisment): equal rows.
assert.match(css,/extra-tools-v2-grid:has\(>\.extra-tools-v2-card\):not\(:has\(>\.extra-tools-v2-card:nth-child\(7\)\)\),html body[^{]*tasks-tiles:not\(:has\(>\.tasks-tile:nth-child\(7\)\)\)\{flex:1 1 auto!important/);
assert.match(css,/grid-auto-rows:minmax\(0,1fr\)!important/);
assert.match(css,/:not\(:has\(>\.extra-tools-v2-card:nth-child\(4\)\)\)\{grid-template-columns:minmax\(0,1fr\)!important\}/,'1–3 cards in one column');
// Sarcini și obiective tiles fill; Education landing (8 subjects) reaches the dock.
assert.match(css,/\.tasks-panel>\.tasks-tiles:not\(:has\(>\.tasks-tile:nth-child\(7\)\)\)/);
assert.match(css,/learning-choose\.active[^>]*>#moduleContent>\.education-grid:only-child:not\(:has\(>:nth-child\(9\)\)\)\{flex:1 1 auto!important/);
// Organizare work pages framed like the other screens, content scrolls inside the frame.
assert.match(css,/\.organize-panel:not\(\.tasks-panel\)\{[^}]*border:1px solid rgba\(110,186,212,\.55\)!important[^}]*overflow-y:auto!important/);
console.log('card groups fill the work area 2026-12-02 OK');
