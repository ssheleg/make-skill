'use strict';
// The installer's routing step never starts npm (Fabric CEO order 698, 2026-12-02).
// It used to spawn `npx --no-install sshlg-skills routers`, a cold npm asking the registry on
// every run in a fresh HOME; in task-pipeline parallel suites made that a storm on the Mac
// Studio (load 231). Each case calls offerRouters() in a child node with a scratch HOME and
// an `npx` on PATH that records any call, so a regression shows as a recorded call.
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const BIN = path.resolve(__dirname, '..', 'bin/make-skill.js');
const MEMBER = 'make-skill';
const trees = [];
process.on('exit', () => { for (const t of trees) fs.rmSync(t, { recursive: true, force: true }); });
const tmp = (p) => { const d = fs.mkdtempSync(path.join(os.tmpdir(), p)); trees.push(d); return d; };

function run({ launcher = false, partial = false, env = {} } = {}) {
  const home = tmp('or-home-');
  const shim = tmp('or-npx-');
  const log = path.join(shim, 'npx.log');
  fs.writeFileSync(path.join(shim, 'npx'), `#!/bin/sh\necho "$*" >> "${log}"\nexit 1\n`, { mode: 0o755 });
  const marker = path.join(home, 'launcher-ran');
  if (launcher || partial) {
    const dir = path.join(home, '.sshlg-skills', 'launcher', partial ? '1.0.0-partial' : '9.9.9-abc');
    fs.mkdirSync(path.join(dir, 'bin'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'bin', 'sshlg-skills.js'),
      `require('fs').writeFileSync(${JSON.stringify(marker)}, process.argv.slice(2).join(' '));\n`);
    if (!partial) fs.writeFileSync(path.join(dir, '.complete'), 'abc\n');
  }
  const e = Object.assign({}, process.env, { HOME: home, PATH: shim + path.delimiter + process.env.PATH,
    SSHLG_SKILLS_ROUTERS_MAX_LOAD: '1000' }, env);
  delete e.SSHLG_SKILLS_LAUNCHER;
  if (!('SSHLG_SKILLS_NO_ROUTERS' in env)) delete e.SSHLG_SKILLS_NO_ROUTERS;
  const t0 = process.hrtime.bigint();
  const r = spawnSync(process.execPath, ['-e', `require(${JSON.stringify(BIN)}).offerRouters()`],
    { env: e, encoding: 'utf8' });
  const ms = Number(process.hrtime.bigint() - t0) / 1e6;
  return { r, ms, called: fs.existsSync(log) ? fs.readFileSync(log, 'utf8') : '',
    ran: fs.existsSync(marker) ? fs.readFileSync(marker, 'utf8') : null };
}

let failed = 0;
function check(name, fn) {
  try { fn(); console.log(`ok   ${name}`); } catch (err) { failed++; console.log(`FAIL ${name}: ${err.message}`); }
}

check('no launcher: npx is never called and the command is printed', () => {
  const x = run();
  assert.strictEqual(x.r.status, 0, x.r.stderr);
  assert.strictEqual(x.called, '', `npx was called: ${x.called}`);
  assert.ok(x.r.stdout.includes(`sshlg-skills routers --member ${MEMBER}`), x.r.stdout);
  console.log(`     timing: offerRouters without a launcher ${x.ms.toFixed(0)} ms`);
});
check('installed launcher: run with node, not npx', () => {
  const x = run({ launcher: true });
  assert.strictEqual(x.called, '');
  assert.strictEqual(x.ran, `routers --member ${MEMBER}`);
});
check('load above the line: launcher not run, command printed', () => {
  const x = run({ launcher: true, env: { SSHLG_SKILLS_ROUTERS_MAX_LOAD: '0' } });
  assert.strictEqual(x.ran, null);
  assert.strictEqual(x.called, '');
  assert.ok(x.r.stdout.includes('machine load'), x.r.stdout);
});
check('opt-out: launcher not run', () => {
  const x = run({ launcher: true, env: { SSHLG_SKILLS_NO_ROUTERS: '1' } });
  assert.strictEqual(x.ran, null);
  assert.strictEqual(x.called, '');
});
check('a copy without .complete is never run', () => {
  const x = run({ partial: true });
  assert.strictEqual(x.called, '');
  assert.ok(x.r.stdout.includes('no installed sshlg-skills launcher'), x.r.stdout);
});
process.exit(failed ? 1 : 0);
