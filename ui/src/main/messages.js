/**
 * What to tell a person when something they asked for could not be done.
 *
 * The window used to show an operating system error as it came - "EBUSY:
 * resource busy or locked, open 'C:\...\guide.docx'" - in a box that had to be
 * clicked away. Every word of that is true and none of it says what to do. The
 * raw error still goes to the log, where somebody diagnosing a problem wants
 * it; the person in front of the window gets the cause in plain words and the
 * one thing that fixes it.
 *
 * Pure of Electron, so each wording can be checked without a window.
 */

/**
 * A file or folder problem, described for the person who hit it.
 *
 * `action` is the thing they were doing, phrased to follow "Could not" -
 * "export the guide", "save the photo".
 */
function fileProblem(err, { action = 'save the file' } = {}) {
  const code = err && err.code;
  const deAction = {
    'save the file': 'Datei speichern',
    'export the guide': 'Anleitung exportieren',
    'save the photo': 'Foto speichern',
    'move the empty recording to the Recycle Bin': 'Leere Aufnahme in den Papierkorb verschieben'
  }[action] || action;
  switch (code) {
    // Windows reports a file held open by another program as either of these,
    // and Word holding the .docx being exported over is the usual one.
    case 'EBUSY':
      return `Fehler beim Vorgang „${deAction}“: Die Datei ist in einem anderen Programm geöffnet. Schließe sie dort und versuche es erneut.`;
    case 'EPERM':
      return `Fehler beim Vorgang „${deAction}“: Die Datei ist möglicherweise in einem anderen Programm geöffnet oder der Ordner ist `
           + 'geschützt. Schließe die Datei oder wähle einen anderen Ordner.';
    case 'EACCES':
      return `Fehler beim Vorgang „${deAction}“: Windows verweigert den Schreibzugriff. Wähle einen anderen Ordner.`;
    case 'ENOSPC':
      return `Fehler beim Vorgang „${deAction}“: Der Datenträger ist voll. Gib Speicherplatz frei und versuche es erneut.`;
    case 'ENOENT':
      return `Fehler beim Vorgang „${deAction}“: Der Ordner existiert nicht mehr. Wähle einen anderen.`;
    default:
      // Unknown causes are not guessed at. The log has the real one.
      return `Vorgang „${deAction}“ fehlgeschlagen. Details stehen im Protokoll.`;
  }
}

function systemProblem(err) {
  const code = err && err.code;
  const raw = String(err && err.message || '');
  const known = {
    EACCES: 'Zugriff verweigert.', EPERM: 'Keine ausreichende Berechtigung.',
    ENOENT: 'Datei oder Ordner nicht gefunden.', ENOSPC: 'Datenträger voll.',
    EBUSY: 'Datei oder Ressource wird bereits verwendet.',
    EEXIST: 'Datei oder Ordner existiert bereits.', ETIMEDOUT: 'Zeitüberschreitung.',
    EINVAL: 'Ungültiger Parameter.', EIO: 'Ein-/Ausgabefehler.',
    ENOMEM: 'Nicht genügend Arbeitsspeicher.', EROFS: 'Dateisystem ist schreibgeschützt.',
    ECONNREFUSED: 'Verbindung abgelehnt.', ECONNRESET: 'Verbindung unterbrochen.',
  };
  if (Object.prototype.hasOwnProperty.call(known, code)) return known[code];
  if (/access (is )?denied|permission denied/i.test(raw)) return known.EACCES;
  if (/file not found|no such file/i.test(raw)) return known.ENOENT;
  if (/disk (is )?full|not enough space/i.test(raw)) return known.ENOSPC;
  if (/timed? ?out|timeout/i.test(raw)) return known.ETIMEDOUT;
  return 'Technischer Fehler. Details siehe Protokoll.';
}

module.exports = { fileProblem, systemProblem };
