const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const errors = {
  unavailable: 'Die lokale deutsche Windows-Spracherkennung (de-DE) ist nicht verfügbar. Bitte prüfe die installierten Sprachkomponenten.',
  microphone: 'Das Standardmikrofon konnte nicht geöffnet werden. Prüfe Mikrofon und Windows-Datenschutzfreigabe.',
  recognition: 'Die lokale Spracherkennung konnte nicht ausgeführt werden.',
};

class Dictation {
  constructor({ platform = process.platform, launch = spawn } = {}) {
    this.platform = platform;
    this.launch = launch;
    this.active = null;
  }

  start(onReady = () => {}) {
    if (this.active) return Promise.resolve({ ok: false, error: 'Eine Spracheingabe läuft bereits.' });
    if (this.platform !== 'win32') return Promise.resolve({ ok: false, error: 'Diese lokale Spracheingabe benötigt Windows.' });
    return new Promise((resolve) => {
      let child;
      try {
        const script = fs.readFileSync(path.join(__dirname, 'dictation.ps1'), 'utf8');
        const encoded = Buffer.from(script, 'utf16le').toString('base64');
        const exe = path.win32.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
        child = this.launch(exe, ['-NoLogo', '-NoProfile', '-NonInteractive', '-EncodedCommand', encoded],
          { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] });
      } catch {
        resolve({ ok: false, error: errors.unavailable });
        return;
      }
      const run = { child, parts: [], buffer: '', done: false, error: null, stopped: false, cancelled: false };
      this.active = run;
      let timer;
      const finish = (result) => {
        if (this.active !== run) return;
        this.active = null;
        clearTimeout(timer);
        resolve(result);
      };
      timer = setTimeout(() => {
        child.kill();
        finish({ ok: false, error: 'Zeitlimit der Spracheingabe erreicht.' });
      }, 140000);
      child.stdin.on('error', () => {});
      child.stdout.setEncoding('utf8');
      child.stdout.on('data', (chunk) => {
        if (this.active !== run || run.cancelled) return;
        run.buffer += chunk;
        if (run.buffer.length > 65536) { run.error = errors.recognition; child.kill(); return; }
        let end;
        while ((end = run.buffer.indexOf('\n')) >= 0) {
          const line = run.buffer.slice(0, end);
          run.buffer = run.buffer.slice(end + 1);
          try {
            const m = JSON.parse(line);
            if (m.kind === 'ready') onReady();
            if (m.kind === 'text' && typeof m.value === 'string') run.parts.push(m.value);
            if (m.kind === 'error') run.error = errors[m.value] || errors.recognition;
            if (m.kind === 'done') run.done = true;
          } catch { /* ignore non-protocol output */ }
        }
      });
      child.once('error', () => finish({ ok: false, error: errors.unavailable }));
      child.once('close', (code) => finish(run.cancelled ? { ok: false, cancelled: true }
        : run.done && !run.error && code === 0 ? { ok: true, text: run.parts.join(' ') }
        : { ok: false, error: run.error || errors.recognition }));
    });
  }

  stop() {
    const run = this.active;
    if (run && !run.stopped) {
      run.stopped = true;
      run.child.stdin.end('stop\n');
    }
  }

  cancel() {
    const run = this.active;
    if (run) { run.cancelled = true; run.child.kill(); }
  }
}

module.exports = { Dictation };
