// Shared teardown for the raw-DevTools browser tests.
//
// Those tests launch Chromium with a throwaway --user-data-dir and delete it in
// a `finally`. `child.kill('SIGKILL')` returns before the browser processes are
// really gone, so Chromium kept writing into the profile while `rm(dir)` walked
// it and the removal failed with
//   ENOTEMPTY: directory not empty, rmdir '/tmp/pocket-browser-XXXX/Default'
// after every assertion had already passed — the gate flapped on teardown, not
// on behaviour. Wait for the browser to exit, then retry the removal.
import {rm} from 'node:fs/promises';

export async function closeBrowserProfile(dir, child) {
  try { child?.kill('SIGKILL'); } catch {}
  await new Promise(resolve => {
    if (!child || child.exitCode !== null || child.signalCode !== null) return resolve();
    let settled = false;
    const done = () => { if (!settled) { settled = true; resolve(); } };
    child.once('exit', done);
    setTimeout(done, 4000);
  });
  for (let attempt = 0; attempt < 25; attempt++) {
    try {
      await rm(dir, {recursive: true, force: true});
      return;
    } catch (error) {
      if (!['ENOTEMPTY', 'EBUSY', 'ENOENT', 'EPERM'].includes(error?.code)) throw error;
      await new Promise(resolve => setTimeout(resolve, 120));
    }
  }
  // A profile left behind in the runner's temp directory is not a product
  // failure; report it without failing the gate.
  console.warn(`browser profile ${dir} could not be removed after 25 attempts`);
}
