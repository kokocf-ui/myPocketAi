// Guard: every workflow that executes product JavaScript must install the
// dependencies declared in package.json first.
//
// The long-red CI was not a product regression. `backend.js` imports
// assistant_language_gate.mjs, which imports `franc`; several workflows ran
// `node tests_*.mjs` (or a `wrangler --dry-run` bundle of index.js) on a bare
// checkout, so Node aborted with ERR_MODULE_NOT_FOUND before any assertion ran.
// Installing the dependencies once is not enough — a new workflow can
// reintroduce the same trap silently — so this test keeps the rule enforced.
import assert from 'node:assert/strict';
import {readdirSync, readFileSync} from 'node:fs';

const dir = '.github/workflows';
const files = readdirSync(dir).filter(name => name.endsWith('.yml') || name.endsWith('.yaml'));

// Executing any of these needs node_modules: product tests import product
// modules (and therefore their packages), `npm run *` scripts are test chains,
// and `wrangler` bundles the real worker with its imports resolved.
const needsDependencies = source =>
  /(?:^|\s)node (?:tests_(?!ci_workflow)|tests\.mjs|scripts\/build_|scripts\/check_|scripts\/ci_run_annotated\.mjs)/m.test(source) ||
  /(?:^|\s)npm run /m.test(source) ||
  /(?:^|\s)npx wrangler /m.test(source);

const installsDependencies = source =>
  /npm install\b/.test(source) || /npm ci\b/.test(source);

const offenders = [];
let consumingWorkflows = 0;
let declaredRuns = 0;
for (const file of files) {
  const source = readFileSync(`${dir}/${file}`, 'utf8');
  if (!needsDependencies(source)) continue;
  consumingWorkflows++;
  declaredRuns += [...source.matchAll(/(?:^|\s)node (?:tests_(?!ci_workflow)|tests\.mjs|scripts\/ci_run_annotated\.mjs)/gm)].length;
  if (!installsDependencies(source)) offenders.push(file);
}

assert.ok(consumingWorkflows >= 40,
  `Expected at least 40 dependency-consuming workflows, saw ${consumingWorkflows}`);
assert.ok(declaredRuns >= 300,
  `Expected the workflows to declare hundreds of test runs, saw ${declaredRuns}`);
assert.deepEqual(offenders, [],
  'These workflows run product JavaScript without installing package.json dependencies:\n  ' +
  offenders.join('\n  '));

// The UI label catalogue is generated from the rendered document; the generator
// must keep a pinned clock, otherwise `--check` is red for most of the day and
// the translation engine workflow can never pass.
const generator = readFileSync('scripts/build_ui_literal_catalog.mjs', 'utf8');
assert.match(generator, /REFERENCE_NOW=Date\.UTC\(/,
  'The UI label catalogue must harvest a fixed reference instant, not the wall clock');
assert.match(generator, /globalThis\.Date=FixedDate/,
  'The catalogue generator must freeze Date while it renders the app document');
// Two per-process values in the rendered boot document also changed the
// catalogue on every run: the random data-pocket-ui-version token and the
// interface version inside the settings line.
assert.match(generator, /data-pocket-ui-version="\[\^"\]\*"/,
  'The catalogue generator must neutralise the random UI boot token');
assert.match(generator, /interfaceVersion=.*match\(\/version/,
  'The catalogue generator must neutralise the interface version string');

console.log(`PASS CI workflow dependencies: ${consumingWorkflows} workflows (${declaredRuns} declared test runs) install package.json packages, and the label catalogue generator is clock-stable`);
