# BetterStepsRecorder – German Community Edition (V7)

Eigenständige, inoffizielle Weiterentwicklung des MIT-lizenzierten Originalprojekts [Bunbob41/BetterStepsRecorder](https://github.com/Bunbob41/BetterStepsRecorder). Adaption: Doncalzone mit KI-Unterstützung; keine offizielle Freigabe durch den Originalentwickler. Original-Copyright (c) 2026 Bunbob41 und LICENSE bleiben unverändert. V1–V7 sind interne Fassungsnummern, keine Upstream-Releases.

Der V6-Ordnerbuild wurde auf dem privaten Windows-PC erfolgreich erstellt; V7-Portabelbuild und Windows-Praxistests sind noch offen. Die folgenden Abschnitte dokumentieren die Entwicklung chronologisch. Frühere Hinweise zur fehlenden Kompilierung beziehen sich auf den jeweiligen damaligen Stand.

Basis: mitgeliefertes Originalarchiv, Version 0.2.4, Commit 95d07b25aff0302afdb4618a574ac990cace619b. Lizenz MIT unverändert. Keine Veröffentlichung und kein kostenpflichtiger Dienst. Keine Windows-Kompilierung.

## Bearbeitet
- Statische HTML-Bedienelemente, Einstellungen, Dialoge, Tooltips, Accessibility-Texte.
- Zahlreiche dynamische Texte, Kontextmenüs, Aufnahmezustände und Fehlermeldungen.
- Deutsche C#-Schrittbeschreibungen; HTML/Markdown-Export wandelt deutsche Beschreibungen in Anweisungen um. Nachweisprotokolle und individuell bearbeitete Texte werden nicht umformuliert.
- Farben und Aktionsbezeichnungen, grundlegende Exporttexte sowie die mitgelieferten Markdown- und Word-Vorlagen.
- de-DE.json ist ein separates Übersetzungsverzeichnis als Wartungsreferenz, keine zur Laufzeit umschaltbare Sprachdatei. Die Übersetzungen sind in die bestehenden Quellen eingesetzt. Eine vollständige Runtime-i18n-Umstellung würde zusätzliche Änderungen erfordern.
- Bildaufnahme, Bildkodierung, CSS, Abhängigkeiten, Paketkonfiguration und MIT-Lizenz nicht verändert.

## Prüfung und Grenzen
- JavaScript-Syntaxprüfung aller JS-Dateien unter ui/src bestanden.
- Lokalisierungstest für deutsche Anweisungen, Nachweismodus und manuell bearbeitete Texte bestanden.
- Nach der zweiten Übersetzungsrunde bestanden alle neun gezielt wiederholten Node-Testsuiten (636 Prüfungen insgesamt). Die vollständige Ausführung ist hier durch fehlende Electron-/JSZip-Abhängigkeiten und Windows-Pfadsemantik eingeschränkt. LaTeX-Kompilierung wurde nicht ausgeführt.
- Ergänzt: Such-/Ersetzmeldungen, Versions- und Beschädigungswarnungen, Rückgängig/Wiederholen, Fotoimport, Überprüfung von Schritten, Exporthinweise, Datenschutz-Zusammenfassung sowie Markdown- und Word-Vorlagentexte.
- Fassung 3: verbleibende aufgefundene Export-/Screenshotwarnungen übersetzt; bekannte externe Fehlercodes und englische Standardfehler erhalten deutsche Meldungen, unbekannte technische Ursachen eine deutsche allgemeine Meldung. Rohdaten der Fehler bleiben in technischen Protokollen. Tastennamen werden bei der Anzeige übersetzt; interne Tastencodes bleiben unverändert. Der Word-Vorlagengenerator ist ebenfalls übersetzt.
- Grenzen: Windows- oder Drittanbieter-Eigennamen, fremde Anwendungsinhalte, vorhandene englische Aufnahmen und technische Protokolle werden nicht umgeschrieben. Die separate JSON-Datei bleibt Wartungsreferenz. Keine vollständige visuelle oder C#-Laufzeitprüfung ohne Windows-Build. 
- Die deutsche Oberfläche ist noch nicht visuell unter Windows geprüft; längere Texte können Anpassungen benötigen.
- Windows-Finalisierung auf deinem PC: erst vorhandene Abhängigkeiten prüfen, dann entsprechend README aus ui/ bauen. Der original vorhandene Befehl npm run dist:dir erzeugt eine entpackte Windows-Anwendung; echte Portabilität (insbesondere Speicherorte) muss geprüft werden. Keine EXE enthalten.

## Qualitätsziel
Nach dem Build gezielt testen: Aufnahme mehrerer Anwendungen, globale Tastenkürzel, PNG bei 100 %, Bildschirmauflösung, Pausieren/Fortsetzen, Kommentieren, Export, keine unbeabsichtigte Erfassung vertraulicher Daten. Auf dem Firmen-PC nur nach IT-Freigabe einsetzen.

## Fassung 3 – weitere Prüfungen
- JavaScript-Syntaxprüfung inklusive Vorlagengenerator; sieben neue Tests für die Systemfehlerübersetzung bestanden. Screenshot- und Invariantentests nach Textänderungen wiederholt. Keine Kompilierung.

## V4 – Pixelmaske
- Neues Werkzeug neben dem Weichzeichner in der Formenleiste. Rechteck aufziehen; die ausgewählten Pixel werden durch ein grobes Mosaik ersetzt (mindestens 32×32 physische Pixel pro Block, bei kleinen Bereichen ein Block). Bildabmessungen bleiben erhalten.
- Verwendet dieselbe Screenshot-Speicherfunktion und Rückgängig-/Wiederholen-Historie wie der bisherige Weichzeichner. Datenschutzkennzeichen und Export verwenden das bearbeitete Bild.
- Datenschutzgrenzen: Pixelmosaike sind keine garantierte Anonymisierung. Für hochsensible Daten vollständig deckend schwärzen bzw. aus dem Dokument entfernen. Andere Schritte, Beschreibungstexte, Fotooriginale und frühere Exporte separat prüfen. Unbearbeitete Bilder bleiben während der Undo-Historie im Aufnahmeordner; den Ordner nicht ungeprüft weitergeben.
- Geometrie, Randbehandlung, Blockersetzung und transparente Pixel mit Node geprüft. Invarianten (169) und Renderer-Verbindungen (5) bestanden. Keine Kompilierung, Windows-Funktionstest ausstehend.

## V5 – Projektdateien und Zusammenführung
- Menü Aufnahmen: Projekt speichern, speichern unter, öffnen; Teilprojekt nach dem gewählten Schritt einfügen oder zusammenhängende markierte Schritte ersetzen. Ohne Auswahl wird angehängt. Quelle bleibt unverändert. Importierte IDs und Bilddateinamen werden neu vergeben.
- .bsrproj ist eine einzelne JSON-Datei mit Base64-Screenshots, Metadaten, Kommentaren, Markierungen und Bearbeitungszuständen. Keine Undo-Trash-/Fotooriginale oder unreferenzierten Bilder. Nicht verschlüsselt; Texte und alle enthaltenen Schritte vor Weitergabe prüfen. Maximal 384 MiB Dateigröße; externe eigene Vorlagen werden nicht eingebettet und müssen auf dem anderen PC verfügbar sein.
- Öffnen erzeugt eine Arbeitskopie im Aufnahmeordner; Änderungen werden dort automatisch gespeichert. Die Projektdatei wird nur über Projekt speichern aktualisiert. Speichern unter legt eine neue Datei an.
- Zusammenführung/Ersetzen ist rückgängig und wiederholbar; vorhandene Aufnahmen bleiben weiter nutzbar. Tests für Rundreise, Metadaten, Bildbytes, Ausschluss von Undo-Dateien, Einfügen/Ersetzen und Undo/Redo bestanden. Keine Kompilierung; Windows-Bedienungstest ausstehend.

## V6 – Lokale Spracheingabe
- Mikrofon neben der Schrittbeschreibung, auch für Textschritte und Abschnittsüberschriften. Deutscher Dialog mit Start, Stopp, Abbrechen und bearbeitbarer Textvorschau. Übernahme ergänzt den vorhandenen Text über die normale Speicher- und Undo-Logik. Mehrere Diktate können in der Vorschau gesammelt werden.
- Ausschließlich lokale Desktop-Spracherkennung über Windows PowerShell 5.1 und .NET Framework System.Speech; explizite Auswahl eines installierten de-DE-Erkenners. Keine Cloud-API, keine zusätzlichen npm-Pakete, keine Audiodateien, keine Übermittlung der Diktate an externe Dienste durch BetterStepsRecorder. Kein administrativer Installationsschritt im Tool. Mikrofon- und IT-Freigaben sowie vorhandene deutsche Desktop-Sprachkomponenten sind Voraussetzung. Moderne Windows-Sprachpakete allein garantieren keinen kompatiblen Desktop-Erkenner.
- Nur im Editor, nicht parallel zur Bildschirmaufnahme. Mikrofon wird explizit aktiviert, nach 120 Sekunden automatisch beendet; bei Abbruch, Schließen und Beginn einer Bildschirmaufnahme wird die Sprachaufnahme beendet. Abgebrochene Vorschau wird nicht gespeichert. Diktierter und übernommener Text wird wie jede andere Schrittbeschreibung in der Aufnahme gespeichert und kann sensible Daten enthalten.
- Automatische Zeichensetzung ist abhängig vom installierten Erkenner; Erkennungsqualität, technische Begriffe und Mikrofonzugriff unter Windows müssen noch praktisch geprüft werden. Keine automatische Cloud-Ausweichlösung. Bei fehlendem Erkenner bleibt manuelle Texteingabe möglich.
- Node-Mocktests für Start, Stopp, Umlaute, segmentierte Nachrichten, Abbruch, fehlende Komponenten, Fehler und Nicht-Windows; Renderer-/IPC-Verbindungen, Invarianten, Projektrundreise und Undo/Redo geprüft. JavaScript-Syntax bestanden. PowerShell/System.Speech und echte Mikrofonaufnahme hier nicht ausführbar. Keine Kompilierung.
- Windows-Praxistest: deutschen Desktop-Spracherkenner prüfen, Schritt auswählen, Mikrofon öffnen, Aufnahme starten, sprechen, stoppen, Vorschau korrigieren, ergänzen, Undo/Redo, Projekt speichern/öffnen, exportieren; zusätzlich Mikrofon verweigern und Abbruch testen.

## V7 – einzelne portable Windows-EXE (Build-Konfiguration)
- `Portable_erstellen.bat` im Hauptordner starten oder im Ordner `ui` nacheinander `npm ci` und `npm run dist:portable` ausführen. Voraussetzungen: Node.js/npm und .NET 10 SDK auf dem Build-PC.
- Ergebnis: `dist/BetterStepsRecorder_DE_Portable.exe`. Nur diese EXE und das PDF-Handbuch sind zur Programmweitergabe nötig. Die EXE entpackt intern Electron, die selbstenthaltende Aufnahme-Komponente und Vorlagen in einen temporären Ordner. Kein Installer und kein Node/.NET-SDK auf Ziel-PC nötig.
- Einstellungen, Aufnahmen, Projekte und Exporte bleiben absichtlich außerhalb der temporären Entpackung (wie V6); sie sind separate Nutzerdaten. Lokale Spracheingabe benötigt weiterhin verfügbare deutsche Windows-Desktop-Spracherkennung und Mikrofonberechtigung. Firmenrichtlinien beachten.
- Standard-Installer und `dist:dir` bleiben als alternative Build-Ziele erhalten. Die portable Ausgabe ist nicht signiert; Windows-Start, Entpackung, Aufnahme, Diktat, Projekt und Export sind nach dem Build praktisch zu testen. Keine Windows-Kompilierung in dieser Umgebung.

### Deutschsprachige Dokumentationsbilder
Nach `npm ci` im Ordner ui: `npm run shots:de`. Der Generator benutzt den echten deutschen Renderer, Stylesheet und fiktive Beispieldaten, keine reale Bildschirmaufnahme und keinen Mikrofonstart. Ausgabe: docs/images-de. Dieser zusätzliche Befehl ist optional, nicht für den Betrieb der portablen EXE nötig. Syntax geprüft; Ausführung im Windows-Electron noch ausstehend.

## Optionale spätere Veröffentlichung
- GitHub-Fork des Originalprojekts bevorzugen, damit Herkunft und Upstream-Historie nachvollziehbar bleiben. README und CHANGELOG unterscheiden Original und Erweiterungen.
- LICENSE einschließlich ursprünglichem Copyright unverändert beibehalten; Drittanbieter-Lizenzen und Hinweise für mitgelieferte Abhängigkeiten ebenfalls berücksichtigen.
- Vor Veröffentlichung Build, Windows-Praxistests, Abhängigkeitsprüfung und Prüfung auf vertrauliche Dateien durchführen. Keine Kundenaufnahmen, .bsrproj-Dateien, privaten Vorlagen, Zugangsdaten, node_modules oder Build-Ordner ins Repository übernehmen.
- Unabhängige Verbesserungen können einzeln per Pull Request an das Originalprojekt vorgeschlagen werden. Eine Veröffentlichung oder ein Pull Request wurde noch nicht vorgenommen.
