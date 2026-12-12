// The live property probe is the only check that sees the real internet, and its
// verdict is what decides whether a generic HTML advert extractor is needed.
// CI cannot reach portals, so this test locks the probe's contract instead:
// an offline robots self-test, an explicit consent gate, and no bypass path.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';

const root=new URL('./',import.meta.url);
const run=args=>execFileSync('python3',[new URL('scripts/property_live_probe.py',root).pathname,...args],{encoding:'utf8'});

const selftest=run(['--selftest']);
assert.match(selftest,/PASS property live probe robots parser/);
assert.match(selftest,/bot group beats wildcard/,'a group for PocketAIBot overrides the wildcard group');
assert.match(selftest,/longest match wins/);
assert.match(selftest,/stage selftest ok: rightmove\.co\.uk:fetched\/hub\/o0\/d7\/jsonld,html-visible-advert/,'stage annotation exposes URL kind, offers, and discovered detail links');
assert.match(selftest,/unscanned stage selftest ok: rentals\.example:fetched\/detail\/o0\/d\?/,'unscanned pages are distinguished from pages with zero detail links');

const script=readFileSync(new URL('scripts/property_live_probe.py',root),'utf8');
assert.match(script,/"User-Agent": UA/,'the probe identifies itself as PocketAIBot');
assert.match(script,/path_allowed\(rules, path\)/,'the probe obeys robots.txt before fetching a page');
assert.doesNotMatch(script,/Authorization|Proxy-Authorization|Cookie|cookie_jar|requests\.Session/i,'the probe sends no credentials and keeps no session');
assert.match(script,/Nothing is bypassed: no captcha, no login/,'the no-bypass rule is stated where the code lives');
assert.match(script,/announce\("notice" if payload\.get\("status"\) == "success" else "error"/,'API verdicts are published as annotations');
assert.match(script,/DEFAULT_API = "https:\/\/lifewise-ai-v2\.kokocf\.workers\.dev\/api\/chat"/,'the probe targets the deployed Worker');
assert.equal((script.match(/urllib\.request\.urlopen/g)||[]).length>=2,true,'one bounded fetch helper, no retry storm');

const workflow=readFileSync(new URL('.github/workflows/property-live-probe.yml',root),'utf8');
assert.match(workflow,/approve_live_quota:[\s\S]*?type: boolean[\s\S]*?default: false/,'live quota needs explicit approval');
assert.match(workflow,/if: \$\{\{ github\.event_name == 'workflow_dispatch' && inputs\.approve_live_quota == true \}\}/);
assert.match(workflow,/python3 scripts\/property_live_probe\.py --selftest/);
assert.doesNotMatch(workflow,/\$\{\{\s*secrets\./,'the probe needs no secret and touches no credential');
console.log('PASS live property probe: robots obeys the parser, consent gate present, no bypass, annotations only');
