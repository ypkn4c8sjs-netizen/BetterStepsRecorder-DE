from pathlib import Path
import fitz, io, re
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit,ImageReader
from PIL import Image
root=Path('.'); out=Path('tmp/manualshots'); src=root/'BetterStepsRecorder_DE_V8_1_Bedienungsanleitung.pdf'
orig=fitz.open(src); old=fitz.open(src); W,H=orig[0].rect.width,orig[0].rect.height
fontdir=Path('/usr/share/fonts/truetype/dejavu');pdfmetrics.registerFont(TTFont('D',str(fontdir/'DejaVuSans.ttf')));pdfmetrics.registerFont(TTFont('DB',str(fontdir/'DejaVuSans-Bold.ttf')))
teal=HexColor('#087d80');ink=HexColor('#142b3b');muted=HexColor('#526675')
titles=[old[i].get_text().splitlines()[2] for i in range(19,25)]
groups=[['rich','pip'],['zoom'],['privacy'],['style'],['link'],['strip-before','strip-after']]
sections=[
[('Textformatierung','Markiere Text und wähle Fett, Kursiv, Unterstreichen, Durchstreichen, Hervorhebung, Farbe oder Listen. Tx entfernt Formatierung. Die Vorschau zeigt das Ergebnis; PDF, Word, HTML und LaTeX übernehmen die Formatierung.'),('Bildausschnitte und externe Bilder','Kopiere mit ▣ einen Ausschnitt per Ziehen, wähle den Zielschritt und klicke auf +. Verschiebe oder skaliere die Bildebene. Externe PNG-, JPEG- und WebP-Bilder (bis 20 MB) über das Bildsymbol einfügen. Rechtsklick löscht die Ebene; Strg+Z macht Änderungen rückgängig. Referenzierte Quellen nicht zuschneiden oder ersetzen.')],
[('Detail auswählen','Wähle die Lupe und ziehe einen Rahmen über das gewünschte Detail. Die Vergrößerung erscheint mit Faktor 2 neben dem Quellbereich.'),('Position und Führungslinien','Ziehe das Detail an eine freie Stelle. Die Führungslinien passen sich an. Per Rechtsklick kannst du Faktor 1,5, 2, 3 oder 4 sowie zwei Linien, Einzellinie, Pfeil, Trichter oder keine Führungslinien wählen. Griffe ändern die Größe.'),('Bildqualität','Native PNG-Aufnahmen behalten ihre Auflösung. Der Zoom kann keine zusätzlichen Originaldetails erzeugen.')],
[('Datenschutzmasken','Ziehe eine Pixelmaske oder Datenschutzmaske über vertrauliche Daten. Die provisorische Maske ist verschiebbar, skalierbar und per Rechtsklick entfernbar. Die Pixelgröße lässt sich ändern. Beim Dokumentexport werden die Bereiche durch undurchsichtige künstliche Pixel ersetzt; kopierte Ausschnitte stammen aus zuvor maskierten Bildquellen. Bei Fehlern wird der Export abgebrochen.'),('PDF und Projektpflege','Die PDF erhält ein eigenes Deckblatt mit Titel und optionalem Logo; automatische Metadaten entfallen. Kurze Schritte können gemeinsam auf eine Seite passen. Die Bildqualität wird abhängig von der Gesamtgröße angepasst. Rechtsklick in der Aufnahmeübersicht: ausblenden, Speicherort öffnen oder nach Bestätigung in den Papierkorb verschieben.'),('Wichtig','Projektdateien enthalten weiterhin unmaskierte Originaldaten. Verteile ausschließlich geprüfte finale Dokumente; prüfe auch Texte und andere Schritte.')],
[('Schreibstil wählen','Bei einer neuen Aufnahme kannst du Du, Sie, Neutral oder Protokoll wählen. Die Einstellung gilt für automatisch erfasste Mausschritte.'),('Erkannte Bedienelemente','Windows liefert nach Möglichkeit Name, Funktion und Fenstertitel. Beispiel: Klicke auf den Menüpunkt „Datei“ in „Adobe Photoshop Elements“. Rechtsklick wird ausdrücklich benannt; erkannte Ordner und Dateien erhalten bei Doppelklick einen Öffnen-Hinweis.'),('Grenzen','Selbst gezeichnete Oberflächen liefern nicht immer verwertbare Namen. Dann erscheint eine allgemeine Beschreibung. Die Texte sind editierbar; alte Projekte bleiben unverändert. Ein erfolgreicher Abschluss der Aktion wird nicht behauptet.')],
[('Schriftgröße und Ausrichtung','Markiere Text und wähle 8 bis 36 pt. Die vier Ausrichtungssymbole setzen Absätze linksbündig, zentriert, rechtsbündig oder in Blocksatz. Auch mehrere Zeilen lassen sich markieren.'),('Hyperlink einfügen','Markiere Text oder klicke direkt auf Link. Gib den Anzeigetext und eine gültige HTTP-/HTTPS-Adresse ein; bestätige mit Einfügen. Die Vorschau navigiert nicht. PDF und Word erhalten anklickbare Links.'),('Formatierung prüfen','Die Eingabe verwendet Formatierungsmarken, die Vorschau zeigt das Ergebnis. Tx entfernt die Formatierung. Prüfe Linkziele vor der Weitergabe.')],
[('Streifen auswählen','Wähle ↔ zum Entfernen eines vertikalen oder ↕ zum Entfernen eines horizontalen Streifens. Ziehe einen Bereich auf; die rote Vorschau zeigt den entfernten Teil. Wähle 0, 8, 12, 20 oder 32 px Abstand und bestätige.'),('Schnitt und Rückgängig','Die erhaltenen Bildteile behalten ihre Originalpixel; eine gestrichelte Trennlinie zeigt den Schnitt. Weitere Schnitte sind möglich. Strg+Z macht den letzten Schnitt rückgängig, das Rücksetzsymbol stellt das Ausgangsbild wieder her, sofern keine Datenschutzmasken vorhanden sind.'),('Einschränkungen','Markierungen werden mitverschoben. Schnitte durch Bildebenen oder referenzierte Quellen sind gesperrt. Originalbild bleibt im Projekt; vertrauliche Projekte nicht weitergeben.')]]
# Preserve original page objects and links; replace only supplement pages.
orig.delete_pages(19,24)
buf=io.BytesIO(); c=canvas.Canvas(buf,pagesize=(W,H))
def text(x,y,t,size=10.3,b=False,col=ink):
 c.setFont('DB' if b else 'D',size);c.setFillColor(col);c.drawString(x,H-y,t)
def paragraph(y,heading,body):
 text(45,y,heading,11,True,teal);y+=17
 for line in simpleSplit(body,'D',10.3,W-90):text(45,y,line);y+=15
 return y+9
for i,title in enumerate(titles):
 c.setFillColor(teal);c.rect(0,H-8,W,8,fill=1,stroke=0)
 text(45,35,'BETTERSTEPSRECORDER  /  DE V8.1',9,True,teal)
 c.setFillColor(HexColor('#e5f0f2'));c.roundRect(445,H-43,105,21,5,fill=1,stroke=0)
 c.setStrokeColor(teal);c.setLineWidth(1.5)
 for y in (31,35):c.line(453,H-y,458,H-y+5);c.line(458,H-y+5,463,H-y)
 text(468,37,'Inhaltsverzeichnis',8,True,teal)
 text(45,86,title,21,True)
 y=112
 for heading,body in sections[i]:y=paragraph(y,heading,body)
 # screenshot(s), fit remaining vertical space, preserve aspect ratio, add captions
 imgs=groups[i]; avail=780-y; per=(avail-24*len(imgs))/len(imgs)
 for n in imgs:
  path=out/(n+'.png'); im=Image.open(path); iw,ih=im.size
  w=min(W-110,per*iw/ih); h=w*ih/iw
  c.drawImage(ImageReader(im),(W-w)/2,H-y-h,width=w,height=h)
  y+=h+13;text(45,y,{'rich':'Textformatierung und Vorschau','pip':'Eingefügter Bildausschnitt','zoom':'Detailvergrößerung mit Führungslinien','privacy':'Editierbare Datenschutzmaske','style':'Auswahl des Schreibstils','link':'Hyperlink-Dialog','strip-before':'Streifen vor dem Schnitt','strip-after':'Bild nach dem Schnitt'}[n]+' – V8.1-Renderer, Testdaten.',8.2,False,muted);y+=11
 assert y<=795,(i,y)
 c.setStrokeColor(HexColor('#b6c8ce'));c.setLineWidth(.5);c.line(45,H-800,W-45,H-800)
 text(45,814,'Bedienungsanleitung  |  Quellcode V8.1  |  10.12.2026',8,False,muted);c.setFont('D',8);c.drawRightString(W-45,H-814,str(20+i));c.showPage()
c.save(); add=fitz.open(stream=buf.getvalue(),filetype='pdf');orig.insert_pdf(add)
# Restore original TOC links on page 2 and replace supplement entries with matching teal.
p=orig[1]
for link in p.get_links():
 if link.get('page',-1)>=19 or link['from'].y0>=567:p.delete_link(link)
p.add_redact_annot(fitz.Rect(42,568,553,720),fill=(1,1,1));p.apply_redactions()
p.insert_font(fontname='D',fontfile=str(fontdir/'DejaVuSans.ttf'));p.insert_font(fontname='DB',fontfile=str(fontdir/'DejaVuSans-Bold.ttf'))
color=(8/255,125/255,128/255)
for i,t in enumerate(titles):
 y=583+22*i
 p.insert_text((45,y),str(i+20),fontname='DB',fontsize=10,color=color);p.insert_text((69,y),t,fontname='D',fontsize=10,color=color)
 p.insert_link({'kind':fitz.LINK_GOTO,'from':fitz.Rect(45,y-12,550,y+5),'page':19+i})
 orig[19+i].insert_link({'kind':fitz.LINK_GOTO,'from':fitz.Rect(445,20,550,44),'page':1})
orig.set_toc(old.get_toc())
dest=out/'BetterStepsRecorder_DE_V8_1_Bedienungsanleitung.pdf';orig.save(dest,garbage=4,deflate=True)
check=fitz.open(dest);assert len(check)==25 and len(check[1].get_links())==23
for i in range(25):
 page=check[i];page.get_pixmap(matrix=fitz.Matrix(1,1)).save(out/f'page-{i+1:02}.png')
 if i>=19:assert len(page.get_links())==1 and not page.get_text().strip()=='' and len(page.get_images())>=1
print('PDF generated:',dest)
