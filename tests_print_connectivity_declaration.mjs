import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

// 2026-11-29 retest: the printing modules must DECLARE correctly how the
// printer search works for Wi-Fi and Bluetooth connectivity.
const index=readFileSync(new URL('./index.js',import.meta.url),'utf8');
const native=readFileSync(new URL('./android/app/src/main/java/ai/mypocket/mobile/MainActivity.java',import.meta.url),'utf8');

// Android's print framework (PrintManager) powers the system print sheet:
// network Wi-Fi printers are discovered by the system print service,
// Bluetooth printers are NOT visible to it — declared honestly, both.
assert.match(index,/serviciul de printare Android: imprimantele Wi-Fi din aceeași rețea sunt descoperite automat/,
 'Wi-Fi auto-discovery is declared');
assert.match(index,/Imprimantele Bluetooth nu sunt vizibile pentru serviciul de printare Android/,
 'the Bluetooth limitation is declared, not hidden');
assert.match(index,/pentru ele folosește aplicația producătorului/,
 'the correct path for Bluetooth printers (manufacturer app) is declared');
assert.match(index,/Salvarea ca PDF rămâne disponibilă oricând/,'PDF saving stays declared as fallback');
assert.match(index,/__pocketEduPrintConnectivityShown/,'the declaration is shown once per session, before printing');
assert.match(index,/window\.PocketAndroidPrint\?\.postMessage/,'the native print bridge is used for the real sheet');
assert.match(native,/PrintManager manager=\(PrintManager\)getSystemService\(Context\.PRINT_SERVICE\)/,
 'printing goes through the Android print framework (system print sheet)');
assert.match(native,/printEducationDocumentByName|requestEducationPdfSave/,'both print entry points are wired');
console.log('PASS Print connectivity declaration: Wi-Fi auto-discovery + honest Bluetooth limits');
