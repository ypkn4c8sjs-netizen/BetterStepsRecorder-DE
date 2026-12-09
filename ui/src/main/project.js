// Portable, editable project snapshot. Only screenshots referenced by current
// steps are included, never undo trash, photo originals or unused captures.
const fs = require('node:fs');
const path = require('node:path');
const {randomUUID} = require('node:crypto');
const {Session} = require('./session');
const format = require('./format');
const {safeJoin, insideDir} = require('./paths');
const MAX = 384 * 1024 * 1024;
function fail(message) { throw new Error(message); }
function imageExt(b) {
  if (b.length >= 8 && b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return '.png';
  if (b.length >= 3 && b[0]===255 && b[1]===216 && b[2]===255) return '.jpg';
  fail('Ein Screenshot hat kein unterstütztes Bildformat.');
}
function snapshot(s) {
  s.flush();
  const data = JSON.parse(fs.readFileSync(s.metaPath,'utf8'));
  const images = Object.create(null);
  let total=0;
  for (const step of data.steps) {
    if (!step.screenshot || Object.hasOwn(images,step.screenshot)) continue;
    const file = safeJoin(s.dir,step.screenshot);
    if (!file || !fs.existsSync(file) || !insideDir(fs.realpathSync(s.dir),fs.realpathSync(file))) fail('Ein Screenshot fehlt oder liegt außerhalb der Aufnahme.');
    const stat=fs.statSync(file);
    if (!stat.isFile() || (total+=stat.size)>MAX*0.70) fail('Projekt zu groß oder Screenshot ungültig.');
    const bytes=fs.readFileSync(file);
    imageExt(bytes);
    images[step.screenshot]=bytes.toString('base64');
  }
  return {type:'BetterStepsRecorderProject',version:1,session:data,images};
}
function save(s,file) {
  const serialized=JSON.stringify(snapshot(s));
  if (Buffer.byteLength(serialized)>MAX) fail('Projekt ist zu groß.');
  const tmp=file+'.'+randomUUID()+'.tmp';
  try { fs.writeFileSync(tmp,serialized,{flag:'wx'}); fs.renameSync(tmp,file); }
  finally { try {fs.unlinkSync(tmp);} catch {} }
}
function read(file) {
  if (fs.statSync(file).size>MAX) fail('Projekt ist zu groß.');
  const p=JSON.parse(fs.readFileSync(file,'utf8'));
  if (!p || p.type!=='BetterStepsRecorderProject' || p.version!==1 || !p.session || !format.canRead(p.session) || !Array.isArray(p.session.steps) || !p.images || typeof p.images!=='object') fail('Ungültiges oder nicht unterstütztes Projekt.');
  const ids=new Set(), images=new Map();
  for (const step of p.session.steps) {
    if (!step || typeof step.id!=='string' || ids.has(step.id)) fail('Ungültige Schritt-ID im Projekt.');
    ids.add(step.id);
    if (!step.screenshot || images.has(step.screenshot)) continue;
    if (typeof step.screenshot!=='string' || !Object.hasOwn(p.images,step.screenshot) || typeof p.images[step.screenshot]!=='string') fail('Screenshot fehlt im Projekt.');
    const b=Buffer.from(p.images[step.screenshot],'base64');
    images.set(step.screenshot,{bytes:b,ext:imageExt(b)});
  }
  return {data:p.session,images};
}
// Never use incoming filenames as output paths. Remap IDs and screenshot paths.
function materialize(p,dir,{newIds=false}={}) {
  const files=[], refs=new Map();
  try {
    for (const [old,{bytes,ext}] of p.images) {
      const rel='steps/project-'+randomUUID()+ext;
      const dest=path.join(dir,rel);
      fs.writeFileSync(dest,bytes,{flag:'wx'});
      files.push(dest); refs.set(old,rel);
    }
    const ids=new Map(p.data.steps.map(s=>[s.id,newIds?randomUUID():s.id]));
    const steps=p.data.steps.map(step=>{
      const copy={...step};
      if(newIds) {copy.id=ids.get(step.id); delete copy.supersedes;}
      if(Array.isArray(copy.marks))copy.marks=copy.marks.map(m=>m.sourceId?{...m,sourceId:ids.get(m.sourceId)||m.sourceId}:m);
      if(copy.screenshot) copy.screenshot=refs.get(copy.screenshot);
      return copy;
    });
    return {steps,files};
  } catch(e) {for(const f of files) try{fs.unlinkSync(f);}catch{} throw e;}
}
function open(p,root) {
  fs.mkdirSync(root,{recursive:true});
  const dir=fs.mkdtempSync(path.join(root,'session-project-'));
  try {
    fs.mkdirSync(path.join(dir,'steps'));
    const {steps}=materialize(p,dir);
    fs.writeFileSync(path.join(dir,'session.json'),JSON.stringify({...p.data,steps}));
    const s=Session.load(dir);
    if(s.unreadable) fail(s.unreadable);
    return s;
  } catch(e) {fs.rmSync(dir,{recursive:true,force:true});throw e;}
}
function insert(s,p,afterId,replaceIds=[]) {
  const before=s.steps.slice();
  const indexes=replaceIds.map(id=>before.findIndex(x=>x.id===id)).sort((a,b)=>a-b);
  if(indexes.some((x,i)=>x<0 || (i>0 && x!==indexes[i-1]+1))) fail('Bitte einen zusammenhängenden Abschnitt auswählen.');
  const after=before.findIndex(x=>x.id===afterId);
  const at=indexes.length?indexes[0]:after>=0?after+1:before.length;
  const {steps,files}=materialize(p,s.dir,{newIds:true});
  if(!steps.length) return {steps,removals:[]};
  // Prepare all removals and backups before committing one metadata write.
  const next=before.slice();next.splice(at,0,...steps);
  const removals=[];
  try {
    for(const id of replaceIds) {
      const index=next.findIndex(x=>x.id===id);
      const [step]=next.splice(index,1);
      const token=step.screenshot&&!next.some(x=>x.screenshot===step.screenshot)?s.stash(step.screenshot):null;
      if(step.screenshot&&!next.some(x=>x.screenshot===step.screenshot)&&!token) fail('Ein Originalbild konnte nicht für Rückgängig gesichert werden.');
      removals.push({index,step,token});
    }
    s.steps=next;s.flush();
  } catch(e) {
    s.steps=before;
    for(const r of removals) if(r.token)s.discard(r.token);
    for(const f of files)try{fs.unlinkSync(f);}catch{}
    throw e;
  }
  for(const r of removals)if(r.token){const f=safeJoin(s.dir,r.step.screenshot);if(f)try{fs.unlinkSync(f);}catch{}}
  return {steps,removals};
}
module.exports={save,read,open,insert};
