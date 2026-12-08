/**
 * Authors templates/corporate-sop.docx.
 *
 * A .docx is a zip of XML parts, so this writes the minimum Word will open: a
 * content-type map, a package relationship, and the document body. It exists so
 * the repository carries a working Word template that can be opened, edited and
 * re-saved in Word like any other document - the placeholders are ordinary text.
 *
 * Run: node scripts/make-docx-template.js
 */
const fs = require('node:fs');
const path = require('node:path');
const JSZip = require(path.join(__dirname, '..', 'ui', 'node_modules', 'jszip'));

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** A paragraph. `style` maps to one of the styles defined below. */
function p(text, { style = null, bold = false, italic = false, spacing = 120 } = {}) {
  const pr = [
    style ? `<w:pStyle w:val="${style}"/>` : '',
    `<w:spacing w:after="${spacing}"/>`,
  ].join('');
  const rpr = (bold || italic)
    ? `<w:rPr>${bold ? '<w:b/>' : ''}${italic ? '<w:i/>' : ''}</w:rPr>`
    : '';
  return `<w:p><w:pPr>${pr}</w:pPr><w:r>${rpr}`
       + `<w:t xml:space="preserve">${esc(text)}</w:t></w:r></w:p>`;
}

function table(rows) {
  const cell = (t, bold) =>
    `<w:tc><w:tcPr><w:tcW w:w="2400" w:type="dxa"/></w:tcPr>`
    + `<w:p><w:r>${bold ? '<w:rPr><w:b/></w:rPr>' : ''}`
    + `<w:t xml:space="preserve">${esc(t)}</w:t></w:r></w:p></w:tc>`;
  const body = rows.map((r, i) =>
    `<w:tr>${r.map((c) => cell(c, i === 0)).join('')}</w:tr>`).join('');
  return `<w:tbl><w:tblPr><w:tblStyle w:val="TableGrid"/>`
       + `<w:tblW w:w="0" w:type="auto"/><w:tblBorders>`
       + ['top', 'left', 'bottom', 'right', 'insideH', 'insideV']
           .map((s) => `<w:${s} w:val="single" w:sz="4" w:color="BFBFBF"/>`).join('')
       + `</w:tblBorders></w:tblPr>${body}</w:tbl>`;
}

const body = [
  p("Standardarbeitsanweisung (SOP)", { style: 'Title' }),

  p("DOKUMENTMETADATEN", { style: 'Heading1' }),
  p("SOP-Name: {{title}}"),
  p("Dokument-ID: {{doc_id}}"),
  p("Version: 1.0 (erstellt)"),
  p("Gültig ab: {{timestamp}}"),
  p("System / Anwendung: {{target_app}}"),
  p("Organisation: {{organisation}}"),

  p("1. KONTEXT", { style: 'Heading1' }),
  p("1.1 Zweck", { style: 'Heading2' }),
  p("Diese Arbeitsanweisung beschreibt die aufgezeichnete Abfolge von Handlungen, um einheitliche und regelkonforme Abläufe in der Organisation sicherzustellen."),
  p("1.2 Rollen und Verantwortlichkeiten", { style: 'Heading2' }),
  p("Ausführende Person: {{user_id}}"),
  p("Systemumgebung: {{os_environment}}"),

  p("2. INHALT", { style: 'Heading1' }),
  p("2.1 Voraussetzungen", { style: 'Heading2' }),
  p("Stelle vor Beginn sicher, dass die erforderlichen Zugangsdaten und Einstellungen der Zielanwendung vorliegen."),
  p("2.2 Schritt-für-Schritt-Anleitung", { style: 'Heading2' }),

  // The repeated block. Everything between FOR and END-FOR is emitted per step.
  //
  // Two branches, because a heading is not a step: it takes the document's own
  // Heading3 style so an author's phases sit inside this template's numbering
  // rather than being printed as another bold line of body text.
  p("{{FOR s IN steps}}"),
  p("{{IF $s.isSection}}"),
  p("{{$s.description}}", { style: 'Heading3' }),
  p("{{END-IF}}"),
  p("{{IF !$s.isSection}}"),
  p("{{$s.label}}{{$s.description}}", { bold: true, spacing: 60 }),
  p("{{IMAGE shot($s)}}", { spacing: 240 }),
  p("{{END-IF}}"),
  p("{{END-FOR s}}"),

  p("3. KONSISTENZ", { style: 'Heading1' }),
  p("3.1 Begriffe zu Aktionen", { style: 'Heading2' }),
  p("LEFT_CLICK / RIGHT_CLICK / DOUBLECLICK: Maustaste gedrückt und losgelassen."),
  p("DRAG: Maustaste beim Verschieben des Mauszeigers gedrückt gehalten."),
  p("KEYTEXT: Eingabewert im aktiven Feld, pro Feld statt pro Tastendruck aufgezeichnet."),
  p("KEYPRESS: Benannte Taste oder Tastenkombination."),
  p("PASSWORD: Eingabe in einem maskierten Feld; der Inhalt wurde nicht aufgezeichnet."),

  p("4. COMPLIANCE", { style: 'Heading1' }),
  p("4.1 Sicherheit und Datenschutz", { style: 'Heading2' }),
  p("Für diese Aufnahme angewendet: {{redaction_summary}}"),
  p("Passwortfelder werden bei der Aufnahme unterdrückt; ihre Inhalte werden nicht gespeichert. Werte im Format von Karten- oder Sozialversicherungsnummern werden auch in normalen Feldern automatisch maskiert. Weitere Schwärzungen liegen in der Verantwortung des Autors und sind oben aufgeführt."),

  p("4.2 Versionshistorie", { style: 'Heading2' }),
  table([
    ['Version', 'Datum', 'Beschreibung der Änderungen', 'Autor'],
    ['1.0', '{{date}}', 'Aufgezeichnete Arbeitsanweisung, {{step_count}} Schritte', '{{user_id}}'],
  ]),
  p(''),
  p('4.3 Freigaben und Unterschriften', { style: 'Heading2' }),
  p('Unterschrift der freigabeberechtigten Person: ___________________________'),
  p('Datum: ___________________________'),
  p('{{footer}}', { italic: true }),
].join('');

const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
            xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
            xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
            xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
            xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"
            xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"
            xmlns:wp14="http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing"
            xmlns:w14="http://schemas.microsoft.com/office/word/2010/wordml"
            xmlns:a14="http://schemas.microsoft.com/office/drawing/2010/main"
            mc:Ignorable="w14 wp14 a14">
  <w:body>${body}
    <w:sectPr><w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/>
    </w:sectPr>
  </w:body>
</w:document>`;

const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults><w:rPrDefault><w:rPr>
    <w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:sz w:val="22"/>
  </w:rPr></w:rPrDefault></w:docDefaults>
  <w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/>
    <w:rPr><w:b/><w:sz w:val="44"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/>
    <w:rPr><w:b/><w:sz w:val="30"/><w:color w:val="1F3864"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading3"><w:name w:val="heading 3"/>
    <w:pPr><w:spacing w:before="240" w:after="100"/><w:outlineLvl w:val="2"/></w:pPr>
    <w:rPr><w:b/><w:sz w:val="24"/><w:color w:val="1F4E79"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/>
    <w:rPr><w:b/><w:sz w:val="26"/><w:color w:val="2E5496"/></w:rPr></w:style>
  <w:style w:type="table" w:styleId="TableGrid"><w:name w:val="Table Grid"/></w:style>
</w:styles>`;

const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Default Extension="jpg" ContentType="image/jpeg"/>
  <Default Extension="jpeg" ContentType="image/jpeg"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`;

const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

(async () => {
  const zip = new JSZip();
  zip.file('[Content_Types].xml', contentTypes);
  zip.folder('_rels').file('.rels', rootRels);
  const word = zip.folder('word');
  word.file('document.xml', documentXml);
  word.file('styles.xml', stylesXml);
  word.folder('_rels').file('document.xml.rels', docRels);

  const out = path.join(__dirname, '..', 'templates', 'corporate-sop.docx');
  const buf = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
  fs.writeFileSync(out, buf);
  console.log(`wrote ${out} (${buf.length} bytes)`);
})();
