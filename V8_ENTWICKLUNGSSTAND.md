# BetterStepsRecorder DE V8 – Windows-Abnahmekandidat

Basis: V7 Portable; Original-Lizenz MIT unverändert. Umsetzung Doncalzone und Rüdiger (KI-Unterstützung). Keine Veröffentlichung.

## Neu im Quellcode
- Aufnahmeübersicht: Ausblenden, wieder anzeigen, Speicherort öffnen, Papierkorb nach Bestätigung.
- Individuelle Linienstärke und gespeicherte Werkzeugvoreinstellung.
- Verlustfreie PNG-Aufnahme mit nativer Auflösung; alte JPG-Bilder bleiben unverändert. PDF/HTML optimieren erst bei großen Dokumenten, bis 2560px und JPEG-Qualität 92; andere Ausgabeformate behalten ihre bisherige Optimierung.
- Bildebenen: externe PNG/JPEG/WebP (max. 20 MB), kopierte Ausschnitte zwischen Schritten, verschiebbare/skalierbare Detailvergrößerung mit 1,5–4× und fünf Führungsvarianten. Ausschnitte sind lebende Verweise auf den Quellschritt; Quellschritte mit Referenzen können nicht ersetzt/zugeschnitten werden.
- Datenschutzmasken als bearbeitbare Markierungen, mit Rückgängig/Wiederholen, Löschen, Verschieben, Größe und Pixelgröße. Maskierte Rasterpixel werden beim Export durch künstliche undurchsichtige Pixel ersetzt, nicht nur überdeckt. Alle regulären Exportwege arbeiten bei Masken oder Bildebenen mit vorbereiteten Rasterkopien. Masken der Quellschritte werden vor dem Ausschneiden eingebrannt. Originale bleiben im Projekt vertraulich; keine unmaskierten Projekte verteilen.
- Mehrzeilige mitwachsende Beschreibung mit Formatleiste und formatierter Vorschau; HTML/PDF/Word/LaTeX übernehmen die Formatierungen. Word-Listen sind sichtbare Listenzeilen statt nativer Word-Nummerierungsdefinitionen. Markdown verwendet HTML für Rich-Text; Darstellung hängt vom Markdown-Viewer ab. Individuelle Textvorlagen können {{description_html}} verwenden; {{description}} bleibt Klartext.
- Separates PDF-Deckblatt, weniger automatische Metadaten, kompaktere Druckabstände.
- Projektformat weiterhin Version 1; neue Bildquellen-IDs werden beim Zusammenführen umgeschlüsselt. V8-Projekte nicht mit V7 exportieren.
- Bedienungsanleitung V7 mit 3 neuen V8-Kapiteln, klickbarem Inhaltsverzeichnis und Rücksprung. Die Illustration neuer Werkzeuge ist ein Schema, kein live getesteter Screenshot.
- Batch baut weiterhin eine einzelne portable Windows-x64-EXE.

## Abnahme
Die vollständige Windows-/Electron-Funktionsprüfung und PDF-Druckprüfung stehen aus. Chromium ist hier nur als Startskript ohne Browser-Binärdatei vorhanden; Electron-Abhängigkeiten fehlen ebenfalls. Keine EXE erstellt. Tests: siehe V8_TESTPROTOKOLL.txt. 35/38 Node-Suites erfolgreich (1380 gezählte Prüfungen); docx-templates fehlt, LaTeX-Umgebung unvollständig, Windows-Pfadtests auf Linux. V8-spezifische Tests 51/51, davon 36 Rich-Text-Prüfungen. ZIP/OOXML-Testdokument mit formatierten Textläufen erfolgreich strukturell validiert. Keine vollständige Freigabe für Kundendaten, bis der Export in Windows mit fiktiven Daten geprüft wurde.

## Bauen
ZIP in einen neuen Ordner entpacken; Portable_erstellen.bat ausführen. Node.js, npm und .NET 10 SDK müssen installiert sein. Ergebnis: dist\BetterStepsRecorder_DE_Portable.exe. Die V7 nicht überschreiben.

Rich-Text-Nachprüfung: gemeinsamer Parser, OOXML-Schriftformatierung, LaTeX-Befehle, sichere Zeichenbehandlung und Vorschau. Die echte Word-Template-Integration und LaTeX-Kompilierung sind in dieser Umgebung nicht ausführbar (docx-templates bzw. TeX-Pakete fehlen). Der Windows-Abnahmetest enthält die neue Word-Integration.

## V8.1 – zweite Erweiterungsrunde
- Automatische deutsche Mausschritttexte: UIA-Namen, benannte Bedienelemente, vier Stile; rechts/doppelt erkennbar. Ordner/Dateien soweit UIA den Typ bereitstellt. Keine OCR, keine Erfolgserkennung.
- Rich-Text: HTTP(S)-Links, 8–36 pt, vier Absatzausrichtungen. PDF/HTML per HTML, Word per OOXML, LaTeX per hyperref/ragged2e. Editorvorschau öffnet Links nicht.
- Streifenschnitt horizontal/vertikal, 0–32 px sichtbarer Abstand, mehrere Schnitte, Undo/Redo. Native Pixel bleiben erhalten. Ausgangsbild vor dem ersten Streifenschnitt bleibt im Projekt; Wiederherstellung mit Datenschutzmasken und Schnitte an referenzierten Bildquellen bzw. bei bestehenden Bildebenen sind gesperrt. Geteilte Screenshots mit Masken in anderen Schritten sind geschützt. Projektdateien bleiben vertraulich.
- Keine Änderung am Windows-Buildverfahren und keine neue kostenpflichtige Abhängigkeit.
- Lokale Tests: 30 neue, 36 Rich-Text, 80 Verlauf, 5 Renderer-Verdrahtung bestanden. Windows-E2E, echte UIA-Provider, PDF-Link-Klick und Word-Öffnung auf Windows noch zu prüfen.

## Finaler V8.1-Feinschliff
- Anzeigename: Better Steps Recorder DE; bisherige Benutzerdaten bleiben bei vorhandenem alten Profil erhalten.
- Freigestelltes Doncalzone-Maskottchen im Einstellungsreiter Aufnahme. Keine Überlagerung, kein Hintergrund, kein Schatten.
- Windows-Neubuild und Sichtprüfung noch offen.
