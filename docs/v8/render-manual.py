from pathlib import Path
from playwright.sync_api import sync_playwright
import json,re,base64
from PIL import Image,ImageDraw,ImageFont
root=Path('.').resolve(); out=Path('tmp/manualshots').resolve()
# Synthetic example content, never customer data.
im=Image.new('RGB',(1100,620),'#f4f6f9'); d=ImageDraw.Draw(im); font=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',s)
d.rectangle((0,0,1100,72),fill='#234564');d.text((30,20),'Ticketverwaltung – Beispieldaten',font=font(30),fill='white')
for x,y,t in [(45,125,'Ticket #1001'),(45,200,'Kunde: Max Muster'),(45,275,'Status: Offen'),(780,125,'Bearbeitung'),(780,200,'Priorität: Normal')]:d.text((x,y),t,font=font(24),fill='#142b3b')
d.rounded_rectangle((780,450,1045,515),radius=8,fill='#2468bc');d.text((820,466),'Speichern',font=font(28),fill='white')
im.save(out/'fixture.png')
data='data:image/png;base64,'+base64.b64encode((out/'fixture.png').read_bytes()).decode()
steps=[dict(id='demo'+str(i),seq=i,ts='2026-12-09T12:00:00Z',action='leftClick',point=dict(x=900,y=480),monitor=dict(index=0,scale=1),window=dict(title='Ticketverwaltung',process='Demo.exe',product='Demo'),frame=dict(x=0,y=0,w=1100,h=620),target=dict(name='Speichern',controlType='Button'),screenshot='demo'+str(i)+'.png',text=t,marks=[]) for i,t in enumerate(['Klicke auf „Speichern“.','Kontrolliere den Ticketstatus.','Prüfe die bearbeitete Aufnahme.'],1)]
names=re.findall(r'^  (\w+):\s*\(', (root/'ui/src/main/preload.js').read_text(),re.M)
shim= '''const steps=STEPS;const data=DATA;const shots=Object.fromEntries(steps.map(s=>[s.screenshot,data]));const session={ok:true,dir:'D:/Aufnahmen/Beispiel',name:'Ticketbearbeitung – Beispiel',steps,purpose:'sop'};const settings={saveRoot:'D:/Aufnahmen',imageQuality:85,imageFrame:'window',recordKeyboard:true,stepsWidth:300,markerStyle:'circle',showClickMarker:true,highlightColour:'yellow',highlightMeanings:{}};const change=(id,patch)=>{const s=steps.find(s=>s.id===id);Object.assign(s,patch);return {ok:true,step:{...s}}};const answers={getSettings:()=>settings,setSettings:p=>Object.assign(settings,p),getScope:()=>({pids:[],label:'Alle Anwendungen'}),listLibrary:()=>[{dir:session.dir,name:session.name,steps:3,savedAt:'2026-12-09T12:00:00Z'}],libraryUsage:()=>({ok:true,root:settings.saveRoot,bytes:102400,recordings:1}),getSession:()=>session,openLibrary:()=>session,shotUrl:s=>shots[s]+'#',shotData:s=>shots[s],setMarks:(id,marks)=>change(id,{marks}),updateStep:change,cropStep:(id,url,r,img)=>{const s=steps.find(s=>s.id===id);shots[s.screenshot]=url;return change(id,{stripOriginal:true,frame:{x:0,y:0,w:img.width,h:img.height},marks:[]})},listTemplates:()=>({ok:true,templates:[]}),effectiveTemplate:()=>({path:'',chosen:false}),getBuild:()=>({version:'0.2.4-de.8.1',build:1,commit:'6b33c1e'}),listWindows:()=>({ok:true,windows:[]}),getShortcuts:()=>({pause:'Ctrl+Shift+F9',stop:'Ctrl+Shift+F10',defaults:{pause:'Ctrl+Shift+F9',stop:'Ctrl+Shift+F10'}}),undoDepth:()=>({undo:0,redo:0})};window.bsr=Object.fromEntries(NAMES.map(n=>[n,n.startsWith('on')?()=>{}:async(...a)=>answers[n]?answers[n](...a):{ok:true}]));window.fixture=session;'''.replace('STEPS',json.dumps(steps)).replace('DATA',json.dumps(data)).replace('NAMES',json.dumps(names))
with sync_playwright() as pw:
 b=pw.chromium.launch(args=['--no-sandbox','--allow-file-access-from-files'])
 p=b.new_page(viewport={'width':1500,'height':950},device_scale_factor=1.5,bypass_csp=True)
 p.on('pageerror',lambda e: print('ERROR',e))
 p.add_init_script(shim);p.goto((root/'ui/src/renderer/index.html').as_uri());p.wait_for_timeout(600)
 p.evaluate('showOpened(window.fixture)');p.wait_for_timeout(500)
 def shot(n,selector=None):
  p.wait_for_timeout(350)
  if selector:p.locator(selector).screenshot(path=str(out/(n+'.png')))
  else:p.screenshot(path=str(out/(n+'.png')))
 def drag(btn,x1,y1,x2,y2,preview=None):
  p.locator(btn).click();r=p.locator('#shot').bounding_box();print('shotbox',r)
  p.mouse.move(r['x']+r['width']*x1,r['y']+r['height']*y1);p.mouse.down();p.mouse.move(r['x']+r['width']*x2,r['y']+r['height']*y2,steps=12)
  if preview:shot(preview)
  p.mouse.up();p.wait_for_timeout(600)
 p.locator('#detail-text').fill('**Wichtig:** Ticketstatus prüfen.\n- Daten kontrollieren\n- Änderungen speichern');shot('rich')
 drag('#btn-zoom',.71,.70,.96,.85);shot('zoom')
 p.locator('#step-list li.step').nth(1).click();p.wait_for_timeout(350);drag('#btn-pip',.69,.70,.96,.85);p.locator('#step-list li.step').nth(2).click();p.locator('#btn-paste-layer').click();shot('pip')
 p.locator('#step-list li.step').nth(1).click();p.wait_for_timeout(350);drag('#btn-pixelate',.035,.30,.42,.42);shot('privacy')
 p.locator('#btn-record').click();p.wait_for_timeout(400);p.locator('#su-description-style').select_option('sie');shot('style','#setupdlg');p.keyboard.press('Escape')
 p.locator('#detail-text').fill('Weitere Informationen');p.locator('#detail-text').evaluate('(e)=>{e.focus();e.select()}');p.locator('[data-link]').click();p.locator('#rich-link-url').fill('https://example.com/anleitung');shot('link','#rich-link-dlg');p.locator('#rich-link-cancel').click()
 p.locator('#step-list li.step').nth(2).click();p.wait_for_timeout(300)
 p.on('dialog',lambda d:d.accept());drag('#btn-strip-x',.43,.2,.65,.6,'strip-before');shot('strip-after')
 b.close()
