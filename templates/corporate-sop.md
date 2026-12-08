# Standardarbeitsanweisung (SOP)

## DOKUMENTMETADATEN *(Compliance)*

* **SOP-Name:** <!-- PARSER_HOOK: INJECT_TITLE -->
* **Dokument-ID:** <!-- PARSER_HOOK: INJECT_DOC_ID -->
* **Version:** 1.0 (erstellt)
* **Gültig ab:** <!-- PARSER_HOOK: INJECT_TIMESTAMP -->
* **System/Anwendung:** <!-- PARSER_HOOK: INJECT_TARGET_APP -->

---

## 1. KONTEXT *(Zweck und Beteiligte)*

### 1.1 Zweck

Diese Arbeitsanweisung beschreibt die aufgezeichnete Abfolge von Aktionen zur Sicherstellung einheitlicher und regelkonformer Abläufe.

### 1.2 Geltungsbereich

* **Enthalten:** Aktionen innerhalb der aufgezeichneten Sitzung.
* **Nicht enthalten:** Nicht aufgezeichnete Hardwareaktionen und manuelle Systemeingriffe.

### 1.3 Rollen und Verantwortlichkeiten

* **Ausführende Person:** <!-- PARSER_HOOK: INJECT_USER_ID -->
* **Systemumgebung:** <!-- PARSER_HOOK: INJECT_OS_ENVIRONMENT -->

---

## 2. INHALT *(Arbeitsschritte)*

### 2.1 Voraussetzungen

Stelle vor Beginn sicher, dass die erforderlichen Zugangsdaten und Einstellungen vorliegen.

### 2.2 Schritt-für-Schritt-Anleitung

<!-- PARSER_HOOK: START_DYNAMIC_STEPS_LOOP -->
{{text_block}}

{{image_block}}

<!-- PARSER_HOOK: END_DYNAMIC_STEPS_LOOP -->

### 2.3 Systemausnahmen

| Erkanntes Ereignis | Standardverhalten |
| :--- | :--- |
| `UI_ELEMENT_NOT_FOUND` | Anhalten und Fehler protokollieren; Vorgang nicht fortsetzen |
| `UNEXPECTED_NAV` | Zum vorherigen Bildschirm zurückkehren und Schritt wiederholen |

---

## 3. KONSISTENZ *(Standards und Darstellung)*

### 3.1 Begriffe zu Aktionen

* **LEFT_CLICK / RIGHT_CLICK / DOUBLECLICK:** Maustaste gedrückt und losgelassen.
* **DRAG:** Maustaste beim Verschieben gedrückt gehalten.
* **KEYTEXT:** Eingabe im aktiven Feld, pro Feld aufgezeichnet.
* **KEYPRESS:** Benannte Taste oder Tastenkombination.
* **PASSWORD:** Eingabe in einem maskierten Feld; Inhalt nicht aufgezeichnet.

### 3.2 Bildschirmkontext

<!-- PARSER_HOOK: START_IMAGE_GALLERY -->
**Schritt {{number}} - {{window}}**

{{image_block}}

<!-- PARSER_HOOK: END_IMAGE_GALLERY -->

---

## 4. COMPLIANCE *(Qualität und Kontrolle)*

### 4.1 Sicherheit und Datenschutz

Für diese Aufnahme angewendet: <!-- PARSER_HOOK: INJECT_REDACTION_SUMMARY -->

Passwortinhalte werden nicht gespeichert. Werte im Format von Karten- oder Sozialversicherungsnummern werden auch in normalen Feldern automatisch maskiert. Weitere Schwärzungen verantwortet der Autor.

### 4.2 Versionshistorie

| Version | Datum | Beschreibung der Änderungen | Autor |
| :--- | :--- | :--- | :--- |
| 1.0 | <!-- PARSER_HOOK: INJECT_DATE --> | Aufgezeichnete Arbeitsanweisung, <!-- PARSER_HOOK: INJECT_STEP_COUNT --> Schritte | <!-- PARSER_HOOK: INJECT_USER_ID --> |

### 4.3 Freigaben und Unterschriften

* **Unterschrift der freigabeberechtigten Person:** ___________________________
* **Datum:** ___________________________
