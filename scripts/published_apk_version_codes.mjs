// Release bodies can mention more than one APK on the same line. Extract
// every advertised code; greedy line-based sed discarded the newest code
// when a later phrase referenced an older APK in that same release note.
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
export function publishedApkVersionCodes(text){
 return [...String(text||'').matchAll(/\b(?:versionCode|APK)\s+(\d{5,10})\b/gi)]
  .map(m=>Number(m[1])).filter(n=>Number.isSafeInteger(n)&&n>0&&n<2100000000);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 for(const code of publishedApkVersionCodes(readFileSync(0,'utf8')))console.log(code);
}
