const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const { PassThrough } = require('node:stream');
const { Dictation } = require('../ui/src/main/dictation');

function fake() {
  const child = new EventEmitter();
  child.stdout = new PassThrough();
  child.stdin = new PassThrough();
  child.kill = () => { child.emit('close', 1); };
  return child;
}
function message(child, kind, value) {
  child.stdout.write(JSON.stringify({ kind, value }) + '\n');
}
(async () => {
  let child;
  const service = new Dictation({ platform: 'win32', launch: (exe, args, opts) => {
    assert.match(exe, /WindowsPowerShell.*powershell.exe$/i);
    assert.ok(args.includes('-EncodedCommand'));
    assert.equal(opts.windowsHide, true);
    child = fake();
    return child;
  }});
  let ready = 0;
  let p = service.start(() => ++ready);
  assert.equal((await service.start()).ok, false);
  message(child, 'ready', '');
  child.stdout.write('{"kind":"text","value":"Öff');
  child.stdout.write('ne das Ticket."}\n');
  message(child, 'text', 'Wähle den Bearbeiter.');
  let command = '';
  child.stdin.on('data', x => command += x);
  service.stop();
  service.stop();
  assert.equal(command, 'stop\n');
  message(child, 'done', '');
  child.emit('close', 0);
  assert.deepEqual(await p, { ok: true, text: 'Öffne das Ticket. Wähle den Bearbeiter.' });
  assert.equal(ready, 1);
  assert.equal(service.active, null);
  p = service.start();
  message(child, 'text', 'Vertraulicher Text');
  service.cancel();
  assert.deepEqual(await p, { ok: false, cancelled: true });
  p = service.start();
  message(child, 'error', 'unavailable');
  child.emit('close', 0);
  assert.match((await p).error, /de-DE/);
  p = service.start();
  message(child, 'error', 'microphone');
  child.emit('close', 0);
  assert.match((await p).error, /Mikrofon/);
  p = service.start();
  child.emit('error', new Error('not available'));
  assert.equal((await p).ok, false);
  p = service.start();
  message(child, 'text', 'Unvollständig');
  child.emit('close', 1);
  assert.equal((await p).ok, false);
  assert.equal((await new Dictation({ platform: 'linux' }).start()).ok, false);
  console.log('15 passed, 0 failed');
})().catch(err => { console.error(err); process.exitCode = 1; });
