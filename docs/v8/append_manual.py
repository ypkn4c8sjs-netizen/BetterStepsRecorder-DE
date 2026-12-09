"""Adds V8 supplement and clickable entries to the existing German V7 manual."""
from pathlib import Path
import fitz, io
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor, white
from reportlab.lib.utils import simpleSplit
root=Path(__file__).resolve().parents[2]
src=root/'BetterStepsRecorder_DE_Portable_Bedienungsanleitung.pdf'
out=root/'BetterStepsRecorder_DE_V8_1_Bedienungsanleitung.pdf'
doc=fitz.open(src)
chapters=[
("V8: Text formatieren und Bilder einfügen",[
 "Markiere Text in der Schrittbeschreibung und wähle B (fett), I (kursiv), U (unterstrichen), S (durchgestrichen), Hervorhebung, Schriftfarbe oder eine Liste. Mit Tx entfernst du Formatierung. Die Vorschau unter dem mitwachsenden Eingabefeld zeigt die Formatierung. PDF, HTML, Word und LaTeX übernehmen die Formatierung. Word verwendet echte Schriftformatierungen; Listen werden als sichtbare Listenzeilen ausgegeben. LaTeX benötigt xcolor und ulem (bei vollständigen Dokumenten automatisch eingebunden).",
 "Picture-in-Picture: Wähle das Werkzeug zum Kopieren eines Bildausschnitts und ziehe einen Rahmen über den gewünschten Bereich. Öffne den Zielschritt und klicke auf +. Verschiebe oder ändere die Größe der eingefügten Bildebene mit den Griffen.",
 "Externes Bild: Klicke auf das Bildsymbol und wähle eine PNG-, JPEG- oder WebP-Datei. Transparenz bei PNG bleibt erhalten. Die Bildebene wird im Projekt gespeichert. Unterstützt werden Dateien bis 20 MB.",
 "Die eingefügte Bildebene wird über Rechtsklick gelöscht. Strg+Z macht eine Änderung rückgängig. Aktive Bildquellen dürfen nicht zugeschnitten, ersetzt oder neu aufgenommen werden, solange eine Bildebene darauf verweist."
 ]),
("V8: Detailvergrößerung und Führungslinien",[
 "Wähle die Lupe und ziehe einen Rahmen um die gewünschte Stelle. Die Vergrößerung erscheint mit standardmäßig 2-fachem Faktor neben dem Auswahlbereich.",
 "Ziehe das vergrößerte Detail an eine freie Stelle. Die Führungslinien passen sich automatisch an. Der ursprüngliche Ausschnitt bleibt an seiner Position.",
 "Rechtsklick auf das Detail: Vergrößerung auf 1,5-, 2-, 3- oder 4-fach einstellen. Führungslinien: zwei Linien, Einzellinie, Pfeil, Trichter oder keine. Über die Griffe kann die Größe angepasst werden.",
 "Native PNG-Screenshots werden ohne Aufnahmeskalierung gespeichert. Eine Vergrößerung kann keine zusätzlichen Originaldetails erzeugen. Das Ausgangsbild sollte daher möglichst scharf sein."
 ]),
("V8: Datenschutz, PDF und Projektpflege",[
 "Ziehe eine Pixelmaske oder Datenschutzmaske über sensible Daten. Die provisorische Maske ist verschiebbar, skalierbar und kann über Rechtsklick entfernt werden. Bei Pixelmasken kann die Pixelgröße geändert werden.",
 "Beim Dokumentexport werden die maskierten Bildbereiche durch undurchsichtige, künstliche Pixel ersetzt. Kopierte Ausschnitte werden aus zuvor maskierten Bildquellen erzeugt. Wenn die Bearbeitung nicht sicher möglich ist, wird der Export abgebrochen.",
 "Wichtig: Die bearbeitbare Projektdatei enthält weiterhin die unmaskierten Originalbilder. Verteile daher ausschließlich geprüfte finale Dokumente, keine Projekte mit Kundendaten. Texte und andere Schritte müssen separat kontrolliert werden.",
 "Die PDF erhält ein eigenes Deckblatt mit Titel und optionalem Logo. Automatische Metadaten entfallen. Mehrere kurze Schritte können auf eine Seite passen. Die Bildqualität wird abhängig von der Gesamtgröße beim Export angepasst.",
 "Rechtsklick auf eine Aufnahme in der Übersicht: ausblenden, Speicherort öffnen oder nach Bestätigung in den Papierkorb verschieben. Ausgeblendete Aufnahmen können angezeigt werden."
 ]),
("V8.1: Automatische Schrittbeschreibungen",[
 "Beim Start einer neuen Aufnahme kannst du den Schreibstil auswählen: Du, Sie, Neutral oder Protokoll. Die Einstellung gilt für die aufgenommenen Mausschritte.",
 "Wenn Windows den Namen eines Elements bereitstellt, wird er zusammen mit seiner Funktion und dem Fenstertitel verwendet. Beispiel: Klicke auf den Menüpunkt „Datei“ in „Adobe Photoshop Elements“.",
 "Ein Rechtsklick wird ausdrücklich benannt. Bei erkannten Ordnern oder Dateien ergibt ein Doppelklick einen Öffnen-Hinweis. Das Programm behauptet nicht, dass die Aktion tatsächlich erfolgreich war.",
 "Anwendungen mit selbst gezeichneten Oberflächen liefern nicht immer verwertbare Namen. In diesem Fall erscheint eine allgemeine Beschreibung. Die Texte sind jederzeit manuell editierbar; alte Projekte bleiben unverändert."
 ]),
("V8.1: Links, Schriftgröße und Ausrichtung",[
 "Markiere den gewünschten Text und wähle eine Schriftgröße zwischen 8 und 36 pt. Auch unterschiedliche Größen innerhalb einer Zeile sind möglich.",
 "Die vier Ausrichtungssymbole setzen den Absatz linksbündig, zentriert, rechtsbündig oder in Blocksatz. Du kannst mehrere Zeilen gleichzeitig markieren.",
 "Hyperlink: Markiere vorhandenen Text oder klicke direkt auf das Linksymbol. Gib den Anzeigetext und eine gültige HTTP- oder HTTPS-Adresse ein. Bestätige mit Einfügen.",
 "Die Formatierung wird in der Vorschau dargestellt und im Projekt gespeichert. PDF und Word erhalten anklickbare Links; in der Editorvorschau wird eine Navigation verhindert. Kontrolliere vor der Weitergabe das Ziel der Links.",
 "Die Eingabe verwendet Formatierungsmarken; die Vorschau zeigt das Ergebnis ohne diese Marken. Mit Tx kannst du die Formatierung entfernen."
 ]),
("V8.1: Bildstreifen entfernen",[
 "Wähle das horizontale Pfeilsymbol zum Entfernen eines vertikalen Streifens oder das vertikale Pfeilsymbol zum Entfernen eines horizontalen Streifens. Ziehe einen Bereich auf dem Screenshot auf. Die rote Vorschau zeigt, was entfernt wird.",
 "Wähle im Abstandsfeld 0, 8, 12, 20 oder 32 Pixel. Bestätige den Schnitt. Beide erhaltenen Bildteile behalten ihre Originalpixel; eine gestrichelte Trennlinie zeigt den Schnitt.",
 "Weitere Streifen lassen sich nacheinander entfernen. Strg+Z macht den letzten Schnitt rückgängig. Das Rücksetzsymbol stellt den Zustand vor dem ersten Schnitt wieder her, sofern keine Datenschutzmasken vorhanden sind.",
 "Markierungen werden mitverschoben. Der Schnitt durch bestehende Bildebenen oder referenzierte Quellen ist gesperrt: Entferne diese Ebenen zuerst. Das Ausgangsbild bleibt im Projekt enthalten; teile vertrauliche Projekte nicht."
 ])]
buf=io.BytesIO(); c=canvas.Canvas(buf,pagesize=A4)
W,H=A4
for k,(title,paras) in enumerate(chapters):
    c.setFillColor(HexColor('#172b48'));c.rect(0,H-74,W,74,fill=1,stroke=0)
    c.setFillColor(white);c.setFont('Helvetica-Bold',13);c.drawString(42,H-31,'BETTERSTEPSRECORDER  /  DE V8.1')
    c.setFont('Helvetica',10);c.drawRightString(W-42,H-31,'Zum Inhaltsverzeichnis  ^')
    c.setFont('Helvetica-Bold',18);c.drawString(42,H-57,title)
    y=H-105
    for i,p in enumerate(paras):
        c.setFillColor(HexColor('#245b9e'));c.setFont('Helvetica-Bold',12);c.drawString(42,y,str(i+1).zfill(2))
        c.setFillColor(HexColor('#18263b'));c.setFont('Helvetica',11)
        for line in simpleSplit(p,'Helvetica',11,W-110):
            c.drawString(72,y,line);y-=15
        y-=18
    if k==1:
        # Schematic based on the V8 mark geometry, explicitly not a live screen.
        top=y-8; height=106
        c.setFillColor(HexColor('#edf2f8'));c.roundRect(43,top-height,W-86,height,7,fill=1,stroke=0)
        c.setStrokeColor(HexColor('#a32424'));c.setLineWidth(2)
        c.rect(66,top-66,90,27,stroke=1,fill=0);c.rect(315,top-90,180,54,stroke=1,fill=0)
        c.line(66,top-39,315,top-36);c.line(156,top-66,495,top-90)
        c.setFillColor(HexColor('#245b9e'));c.rect(75,top-59,72,12,fill=1,stroke=0);c.rect(333,top-76,144,24,fill=1,stroke=0)
        c.setFillColor(white);c.setFont('Helvetica',8);c.drawCentredString(111,top-55,'Speichern');c.setFont('Helvetica',15);c.drawCentredString(405,top-68,'Speichern')
        c.setFillColor(HexColor('#18263b'));c.setFont('Helvetica',9);c.drawString(43,top-height-15,'Schema: Quellrahmen, verschiebbares Detail und dynamische Führungslinien.')
    if k==5:
        top=y-8
        c.setFillColor(HexColor('#dce7f1'));c.rect(45,top-66,205,66,fill=1,stroke=0)
        c.setFillColor(HexColor('#b94b4b'));c.rect(110,top-66,75,66,fill=1,stroke=0)
        c.setFillColor(white);c.setFont('Helvetica-Bold',9);c.drawCentredString(147,top-36,'Entfernen')
        c.setFillColor(HexColor('#dce7f1'));c.rect(325,top-66,65,66,fill=1,stroke=0);c.rect(402,top-66,65,66,fill=1,stroke=0)
        c.setStrokeColor(HexColor('#64748b'));c.setDash(4,3);c.line(396,top,396,top-66);c.setDash()
        c.setFillColor(HexColor('#18263b'));c.setFont('Helvetica',10);c.drawString(45,top-82,'Vorher');c.drawString(325,top-82,'Nachher: sichtbare Schnittkante')
    c.setFillColor(HexColor('#64748b'));c.setFont('Helvetica',9);c.drawString(42,28,'V8-Ergänzung | Die vorherigen Kapitel zeigen die V7-Grundfunktionen.')
    c.drawRightString(W-42,28,str(20+k));c.showPage()
c.save(); supplement=fitz.open(stream=buf.getvalue(),filetype='pdf')
n=len(doc);doc.insert_pdf(supplement)
toc=doc.get_toc()
for i,(title,_) in enumerate(chapters):
    toc.append([1,title,n+i+1])
    p=doc[n+i];p.insert_link({'kind':fitz.LINK_GOTO,'from':fitz.Rect(380,14,560,39),'page':1})
    p=doc[1];r=fitz.Rect(45,570+i*25,550,589+i*25);p.insert_text((45,583+i*25),f'{n+i+1:02d}   {title}',fontsize=10,color=(.12,.32,.55));p.insert_link({'kind':fitz.LINK_GOTO,'from':r,'page':n+i})
doc.set_toc(toc)
doc.save(out,garbage=4,deflate=True)
check=fitz.open(out); assert len(check)==n+len(chapters) and len(check[1].get_links())>=20
check[-2].get_pixmap(matrix=fitz.Matrix(1,1)).save('/tmp/bsr-manual-check.png')
print(out, len(check))
