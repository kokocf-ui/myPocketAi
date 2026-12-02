// 2026-12-02: one navigation look in every window and every interface language.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {WINDOW_NAV_STYLE,WINDOW_NAV_SCRIPT} from './window_nav_ui.mjs';
import {NAV_RETURN_ACCENT_SCRIPT} from './navigation_return_accent.mjs';

const index=fs.readFileSync(new URL('./index.js',import.meta.url),'utf8');
assert.ok(index.includes("import {WINDOW_NAV_STYLE,WINDOW_NAV_SCRIPT} from './window_nav_ui.mjs';"));
assert.ok(/\$\{WINDOW_NAV_STYLE\}\n(?:\$\{CARD_GROUP_FILL_STYLE\}\n)?<\/style>/.test(index),'window style loaded after the other navigation layers');
assert.ok(index.includes('<script>${WINDOW_NAV_SCRIPT}</script>'),'window script loaded');

// Burgundy compact glyph buttons, original height kept, ‹ left / ✕ right.
assert.match(WINDOW_NAV_STYLE,/pocket-win-back[^{]*\{[^}]*height:var\(--pocket-orig-h,50px\)!important/);
assert.match(WINDOW_NAV_STYLE,/#913653,#63213c/);
assert.match(WINDOW_NAV_STYLE,/pocket-win-back[^{]*\{order:-1!important/);
assert.match(WINDOW_NAV_STYLE,/pocket-win-x[^{]*\{order:99!important/);
assert.ok(!/#ef5a47/.test(WINDOW_NAV_STYLE),'no red navigation buttons');
// Never touches Education, Tools, Maps/Hotels or the app-exit confirmation.
for(const owned of ['#view-module','#moduleQuickLayer','.extra-fun-modal','.pocket-edu-dialog','.exit-buttons'])assert.ok(WINDOW_NAV_SCRIPT.includes(owned),owned);

// Accessible names stay as written by the app (tests and screen readers use "← Revenire").
assert.ok(!/setAttribute\('aria-label'/.test(WINDOW_NAV_SCRIPT),'aria-label untouched');

// The words are recognised in the interface languages (Polish "Powrót" stayed red).
const pick=(src,name)=>{const i=src.indexOf('const '+name+'=');const end=src.indexOf(';\n',i);return src.slice(i+name.length+7,end)};
const CLOSE=eval(pick(WINDOW_NAV_SCRIPT,'CLOSE')),BACK=eval(pick(WINDOW_NAV_SCRIPT,'BACK'));
const fold=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\s]/gu,' ').replace(/\s+/g,' ').trim();
for(const t of ['Revenire','Powrót','Zurück','Voltar','Terug','Вернуться','Πίσω','Takaisin','Tillbaka'])assert.ok(BACK.test(fold(t)),t);
for(const t of ['Închide','Zamknij','Schließen','Fermer','Закрыть','Închide harta','Zamknij mapę','Sulje'])assert.ok(CLOSE.test(fold(t)),t);
for(const t of ['Pauza','Od początku','Da, caută cazare','Rămân'])assert.ok(!BACK.test(fold(t))&&!CLOSE.test(fold(t)),t);

const accent=NAV_RETURN_ACCENT_SCRIPT;const i=accent.indexOf('const BACK_WORDS=');const j=accent.indexOf("','u');",i);
const BACK_WORDS=eval(accent.slice(i+17,j+6));
const navFold=v=>String(v||'').replace(/^[\s←⟵‹«❮↩]+/u,'').trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ');
for(const t of ['Powrót','Powrót do opisu','Wróć do prezentacji','Voltar','Terug naar overzicht','Вернуться','Πίσω','Strona główna','Geri dön'])assert.ok(BACK_WORDS.test(navFold(t)),t);
for(const t of ['Pauza','Home office tips','Zamknij'])assert.ok(!BACK_WORDS.test(navFold(t)),t);
console.log('window navigation 2026-12-02 OK');
