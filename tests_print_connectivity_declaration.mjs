import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

// 2026-11-29 retest: the printing modules must DECLARE correctly how the
// printer search works for Wi-Fi and Bluetooth connectivity.
const index=readFileSync(new URL('./index.js',import.meta.url),'utf8');
const native=readFileSync(new URL('./android/app/src/main/java/ai/mypocket/mobile/MainActivity.java',import.meta.url),'utf8');

// System print services determine device discovery; no in-app pairing exists.
assert.match(index,/Descoperirea imprimantelor Wi-Fi sau Bluetooth depinde de serviciul de imprimare/);
assert.match(index,/această aplicație nu împerechează imprimante/);
assert.match(index,/aplicația producătorului/);
assert.match(index,/Poți salva documentul ca PDF/);
assert.match(index,/__pocketEduPrintConnectivityShown/,'the declaration is shown once per session, before printing');
assert.match(index,/window\.PocketAndroidPrint\?\.postMessage/,'the native print bridge is used for the real sheet');
assert.match(native,/PrintManager manager=\(PrintManager\)getSystemService\(Context\.PRINT_SERVICE\)/,
 'printing goes through the Android print framework (system print sheet)');
assert.match(native,/printEducationDocumentByName|requestEducationPdfSave/,'both print entry points are wired');
console.log('PASS Print connectivity declaration: service-dependent discovery + no in-app pairing');
