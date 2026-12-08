# <!-- PARSER_HOOK: INJECT_TITLE -->

```
====================================================================
UNTERNEHMEN:        <!-- PARSER_HOOK: INJECT_ORGANISATION -->
DOKUMENT-ID:    <!-- PARSER_HOOK: INJECT_DOC_ID -->
VERSION:        1.0
GÜLTIG AB: <!-- PARSER_HOOK: INJECT_DATE -->
PRÜFDATUM:    ____________________
ERSTELLT VON:    <!-- PARSER_HOOK: INJECT_USER_ID -->
FREIGEGEBEN VON:    ____________________
====================================================================
```

> Leere Felder sind manuell auszufüllen. Das Programm ergänzt nur aufgezeichnete
> Informationen; Prüftermine und Freigaben müssen Menschen festlegen.

---

## 1. ZWECK

Beschreibe das Hauptziel dieses Verfahrens und das Problem, das es löst.

*Dieses Dokument entstand aus einer aufgezeichneten Durchführung in
<!-- PARSER_HOOK: INJECT_TARGET_APP -->, mit
<!-- PARSER_HOOK: INJECT_STEP_COUNT --> Schritten.*

## 2. GELTUNGSBEREICH

Lege fest, wo der Prozess beginnt und endet und für wen er gilt.

* **Enthalten:** Aktionen während der aufgezeichneten Sitzung.
* **Nicht enthalten:** Nicht aufgezeichnete Aktionen, Hardwarevorgänge, Arbeiten in anderen
  Systemen und manuelle Eingriffe.

## 3. ROLLEN UND VERANTWORTLICHKEITEN

| Rolle | Verantwortung |
| :--- | :--- |
| Ausführende Person | <!-- PARSER_HOOK: INJECT_USER_ID --> |
| Systemumgebung | <!-- PARSER_HOOK: INJECT_OS_ENVIRONMENT --> |
| Prozessverantwortliche Person | ____________________ |
| Freigabe | ____________________ |

## 4. BEGRIFFE UND ABKÜRZUNGEN

Begriffe zur Beschreibung der aufgezeichneten Aktionen:

| Begriff | Bedeutung |
| :--- | :--- |
| Klick / Rechtsklick / Doppelklick | Maustaste auf einem Steuerelement gedrückt und losgelassen. |
| Ziehen | Maustaste beim Verschieben gedrückt gehalten. |
| Eingabe | Wert in einem Feld, pro Feld statt pro Tastendruck aufgezeichnet. |
| Drücken | Taste oder Tastenkombination wie Strg+S. |
| Passwort | Eingabe in einem maskierten Feld; der Inhalt wurde nicht aufgezeichnet. |

Ergänze hier branchenspezifische Begriffe.

## 5. SCHRITT-FÜR-SCHRITT-ANLEITUNG

<!-- PARSER_HOOK: START_STEPS -->
{{text_block}}

{{image_block}}

<!-- PARSER_HOOK: END_STEPS -->

## 6. QUALITÄTSKONTROLLE UND PRÜFPUNKTE

Lege Prüfschritte, Kennzahlen oder regulatorische Anforderungen fest.
Diese sind von der prozessverantwortlichen Person anzugeben.

| Prüfpunkt | Anforderung | Geprüft von |
| :--- | :--- | :--- |
| | | |

### 6.1 Datenverarbeitung während der Aufnahme

Für diese Aufnahme angewendet: <!-- PARSER_HOOK: INJECT_REDACTION_SUMMARY -->

Passwortinhalte werden bei der Aufnahme unterdrückt und nicht gespeichert.
Werte im Format von Karten- oder Sozialversicherungsnummern werden auch in
normalen Feldern maskiert. Weitere Unkenntlichmachungen wurden durch die
erstellende Person vorgenommen und sind oben angegeben.

## 7. VERSIONSHISTORIE

| Version | Datum | Beschreibung der Änderung | Autor | Freigabe |
| :--- | :--- | :--- | :--- | :--- |
| 1.0 | <!-- PARSER_HOOK: INJECT_DATE --> | Erstfassung, aufgezeichnet in <!-- PARSER_HOOK: INJECT_TARGET_APP --> | <!-- PARSER_HOOK: INJECT_USER_ID --> | |

---

*Erstellt <!-- PARSER_HOOK: INJECT_TIMESTAMP --> unter
<!-- PARSER_HOOK: INJECT_OS_ENVIRONMENT -->.*
