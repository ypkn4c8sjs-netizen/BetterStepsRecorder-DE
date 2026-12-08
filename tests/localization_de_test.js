const assert = require('node:assert/strict');
const { toImperative } = require('../ui/src/main/export');
assert.equal(toImperative({text:'Angeklickt: Schaltfläche "Speichern"'}), 'Klicke auf Schaltfläche "Speichern"');
assert.equal(toImperative({text:'Gedrückt: Enter'}), 'Drücke Enter');
assert.equal(toImperative({text:'Passwort eingegeben'}), 'Gib dein Passwort ein');
assert.equal(toImperative({text:'Angeklickt: Speichern'}, 'past'), 'Angeklickt: Speichern');
assert.equal(toImperative({text:'Angeklickt: Speichern',textEdited:true}), 'Angeklickt: Speichern');
console.log('5 passed, 0 failed');
