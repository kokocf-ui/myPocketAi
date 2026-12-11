// Run one acceptance test and surface its failure as a GitHub annotation.
//
// GitHub's job logs are not always reachable (large runner logs are served from
// a separate blob host), but check-run annotations always are. Wrapping each
// test in its own annotated step means a red workflow names the exact test and
// the exact assertion instead of only "Process completed with exit code 1".
import {spawn} from 'node:child_process';

const test = process.argv[2];
if (!test) {
  console.error('usage: node scripts/ci_run_annotated.mjs <test.mjs> [child args...]');
  process.exit(2);
}
const extra = process.argv.slice(3);
// Debug helper for the education mobile reader suite: a manual run may filter
// down to one test file so a single gate can be diagnosed without running the
// whole batch.
const only = process.env.POCKET_ONLY_TEST || '';
if (only && only !== test.split('/').pop()) {
  console.log(`skip ${test}: POCKET_ONLY_TEST=${only}`);
  process.exit(0);
}
const child = spawn(process.execPath, [test, ...extra], {
  stdio: ['ignore', 'pipe', 'pipe'],
  env: process.env
});
let buffer = '';
const relay = chunk => {
  const text = chunk.toString();
  process.stdout.write(text);
  buffer += text;
  // Keep the tail bounded: a chatty browser test can print megabytes.
  if (buffer.length > 4_000_000) buffer = buffer.slice(-2_000_000);
};
child.stdout.on('data', relay);
child.stderr.on('data', relay);
child.on('error', error => {
  annotate(`${test}: could not start (${error.message})`);
  process.exit(1);
});
child.on('close', code => {
  if (!code) process.exit(0);
  const lines = buffer.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const informative = lines.filter(line =>
    /(?:AssertionError|Error:|::error::|FAIL|Timeout|timed out|expected)/i.test(line));
  // Node prints "AssertionError [...]:" and then the human message on the
  // following lines ("The expression evaluated to a falsy value:" plus the
  // expression), so keep that short block instead of only the class name.
  let detail = '';
  const at = lines.findIndex(line => /AssertionError|Error:/.test(line));
  if (at >= 0) {
    detail = lines.slice(at, at + 4).join(' | ');
    const frame = lines.slice(at + 1).find(line => /^at .*\.mjs:/.test(line));
    if (frame) detail += ` | ${frame}`;
  }
  if (!detail) detail = informative.slice(-3).join(' | ') || lines.slice(-2).join(' | ') ||
    `exit code ${code}`;  annotate(`${test}: ${detail}`);
  process.exit(code || 1);
});
function annotate(message) {
  const clean = String(message)
    .replace(/%/g, '%25')
    .replace(/\r?\n/g, ' ')
    .slice(0, 900);
  process.stdout.write(`::error file=${test}::${clean}\n`);
}
