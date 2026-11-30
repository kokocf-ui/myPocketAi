// The launch entrance must read as real mist/fog (ceață/fum), not bright
// bubbles. avatar-enter.js now ports the public/avatar-v4.html vapor stamps:
// pre-rendered soft sprites, low alpha, no radial-gradient bright cores.
import { readFileSync } from 'node:fs';
import assert from 'node:assert';

const enter = readFileSync('android/app/src/main/assets/avatar-enter.js', 'utf8');
const v4 = readFileSync('public/avatar-v4.html', 'utf8');

// 1. Vapor stamps exist and match the v4 recipe (irregular soft blob, grain, no core).
assert.match(enter, /function makeVaporStamp\(/, 'entrance mist must pre-render vapor stamps');
for (const marker of ['const n=56,', 'Math.pow(cutoff,1.35)', '234*Math.max(0,grain)*falloff']) {
  assert.ok(enter.includes(marker) && v4.includes(marker), `vapor stamp recipe shared with avatar-v4.html: ${marker}`);
}
for (const marker of ['38:29', '179:153', '244:224']) {
  assert.ok(enter.includes(marker) && v4.includes(marker), `vapor tint shared with avatar-v4.html: ${marker}`);
}

// 2. No bright bubble rendering left: the old cyan cores and per-particle
// radial gradients are gone; sprites are drawn with drawImage instead.
assert.doesNotMatch(enter, /136,240,255/, 'no bright cyan bubble core may remain');
assert.doesNotMatch(enter, /createRadialGradient/, 'no per-particle radial gradients (bubbles) may remain');
assert.match(enter, /ctx\.drawImage\(vaporStamps\[p\.stamp\]/, 'particles render as soft vapor stamp sprites');

// 3. Alpha stays in mist territory (never a glowing dot).
const clamp = enter.match(/Math\.min\((\.[\d]+),p\.a\*density\*fadeLife\*cloud\)/);
assert.ok(clamp && parseFloat(clamp[1]) <= 0.75, `sprite alpha clamped low (got ${clamp && clamp[1]})`);
assert.match(enter, /a:\(\.22\+\.26\*rand\(\)\)\*dispersion/, 'base sprite alpha stays dense enough to actually cover the avatar (.22-.48; 2026-11-29 second retest: still too transparent)');

// 4. Mist scale: large soft sprites (up to ~28px base), not 1.4-6.1px bubbles.
assert.doesNotMatch(enter, /size:1\.4\+rand\(\)\*4\.7/, 'old tiny bubble sizing removed');
assert.match(enter, /\(4\+rand\(\)\*9\):\(13\+rand\(\)\*15\)/, 'v4 mist radius bands preserved');

// 4b. Sequenced entrance: mist alone first, avatar emerges from inside the
// mist after ~0.9s while the vapor dissipates.
assert.match(enter,/setTimeout\(\(\)=>\{[^]*?surface\.style\.setProperty\('opacity','1','important'\)/s,'renderer reveal is delayed until the mist has played');
assert.match(enter,/},900\);/,'mist plays ~0.9s alone before the avatar fades in');
assert.match(enter,/const cloud=ready\?\(t<1\.1\?1:Math\.max\(0,1-\(t-1\.1\)\/2\.4\)\):\.9/,'mist stays full, then dissipates after the avatar appears');

// 4c. Head-sized halo (2026-11-29 device retest): the vapor field wraps the
// avatar's head, not a tiny spot; clusters spread wide and the ring starts at
// avatar width, dissolving while the head reaches its final size.
assert.match(enter,/mistNormal\(\)\*\.30/,'clusters spread across the avatar head width');
assert.match(enter,/sx:\.09\+\.06\*rand\(\)/,'cluster spread is wide enough for a head-sized halo');
assert.match(enter,/for\(let i=0;i<240;i\+\+\)/,'the wider halo keeps enough particles');
assert.match(enter,/const ringScale=1\.0\+\.55\*spread/,'the mist ring starts at avatar width, not 72%');
// 2026-11-29 second retest: the fog must COVER the avatar, not a narrow
// streak at the neck — vertical band symmetric around the face center,
// side bursts on both edges, side visibility falloff widened to .62.
assert.match(enter,/y:-\.04\+mistNormal\(\)\*\.14\+\.05\*Math\.abs\(x\)/,
 'the vertical band is centered on the face (top of head to chin), no longer all-below');
assert.match(enter,/oy=\(rand\(\)-\.5\)\*\.30/,
 'side bursts fill both edges of the avatar, not only below');
assert.match(enter,/Math\.abs\(ox\)\/\.62/,'side vapor stays visible far enough to cover the avatar width');
assert.match(enter,/cy=height\*\.44/,'the ring sits on the measured face center (44%), not the neck');

// 5. Lifecycle and centering kept: face-centered ring, reveal + visibility + finish.
assert.match(enter, /const cx=width\*\.5,cy=height\*\.44/, 'Mist is centered on the measured face center (44%), not the chest');
assert.match(enter, /PocketAvatarAPI\.setVisible\(true\)/, 'renderer visibility kept');
assert.match(enter, /message\('ready'\)/, 'ready message kept');
assert.match(enter, /window\.pocketLaunchFinish=/, 'finish hook kept');
assert.match(enter, /mist\.style\.opacity='0'/, 'mist fades out at finish');

// 6. Bounded particle budget (one canvas, cheap per frame).
const count = enter.match(/for\(let i=0;i<(\d+);i\+\+\)\{\s*const cluster=/);
assert.ok(count && parseInt(count[1], 10) <= 260, `particle count bounded (got ${count && count[1]})`);

console.log('PASS Avatar entrance mist: v4 vapor stamps, no bright bubbles, lifecycle intact');
