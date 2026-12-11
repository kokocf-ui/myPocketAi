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
  const detail = (informative.slice(-3).join(' | ') || lines.slice(-2).join(' | ') ||
    `exit code ${code}`);
  annotate(`${test}: ${detail}`);
  process.exit(code || 1);
});
function annotate(message) {
  const clean = String(message)
    .replace(/%/g, '%25')
    .replace(/\r?\n/g, ' ')
    .slice(0, 900);
  process.stdout.write(`::error file=${test}::${clean}\n`);
}
