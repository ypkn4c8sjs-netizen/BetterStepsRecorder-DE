// Replaces only uniquely generated description placeholders in Word text runs.
// Text is always escaped; no user input is interpreted as XML.
const rich=require('../renderer/richtext');
const xml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c])).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'');
const properties={bold:'<w:b/>',italic:'<w:i/>',underline:'<w:u w:val="single"/>',strike:'<w:strike/>',highlight:'<w:highlight w:val="yellow"/>'};
const colors={red:'B91C1C',blue:'1D4ED8',green:'166534'};
function wordRun(run,base=''){
  let p=base.replace(/^<w:rPr[^>]*>|<\/w:rPr>$/g,'');
  // The shipped step template is bold by default. Formatted description runs
  // explicitly choose bold so ordinary words remain distinguishable.
  p=p.replace(/<w:b(?:\s[^>]*?)?(?:\/>|>[\s\S]*?<\/w:b>)/g,'');
  for(const [key,tag] of Object.entries(properties))if(run[key]){
    const name=tag.match(/<w:(\w+)/)[1];p=p.replace(new RegExp('<w:'+name+'(?:\\s[^>]*?)?(?:/>|>[\\s\\S]*?</w:'+name+'>)','g'),'')+tag;
  }
  if(run.size&&rich.sizes.includes(run.size))p=p.replace(/<w:sz(?:Cs)?\b[^>]*\/>/g,'')+'<w:sz w:val="'+(run.size*2)+'"/><w:szCs w:val="'+(run.size*2)+'"/>';
  if(run.link){run={...run,underline:true,color:run.color||'blue'};if(!p.includes('<w:u'))p+='<w:u w:val="single"/>';}
  if(colors[run.color])p=p.replace(/<w:color\b[^>]*\/>/g,'')+'<w:color w:val="'+colors[run.color]+'"/>';
  const order=['rStyle','rFonts','b','bCs','i','iCs','caps','smallCaps','strike','dstrike','outline','shadow','emboss','imprint','noProof','snapToGrid','vanish','webHidden','color','spacing','w','kern','position','sz','szCs','highlight','u','effect','bdr','shd','fitText','vertAlign','rtl','cs','em','lang','eastAsianLayout','specVanish','oMath','rPrChange'];
  const pieces=p.match(/<w:(\w+)\b[^>]*\/>|<w:(\w+)\b[^>]*>[\s\S]*?<\/w:\2>/g);
  if(pieces&&pieces.join('')===p)p=pieces.sort((a,b)=>{const rank=x=>{const i=order.indexOf(x.match(/<w:(\w+)/)[1]);return i<0?999:i;};return rank(a)-rank(b);}).join('');
  const content='<w:r>'+(p?'<w:rPr>'+p+'</w:rPr>':'')+'<w:t xml:space="preserve">'+xml(run.text)+'</w:t></w:r>';
  const url=rich.safeLink(run.link);return url?'<w:fldSimple w:instr="HYPERLINK &quot;'+xml(url.replace(/"/g,'%22'))+'&quot;">'+content+'</w:fldSimple>':content;
}
function wordRuns(text,base=''){
  let n=0;
  return rich.parse(text).map((l,i)=>{
    if(l.kind==='ol')n++;else n=0;
    const prefix=l.kind==='ol'?n+'. ':l.kind==='ul'?'• ':'';
    return (i?'<w:r><w:br/></w:r>':'')+(prefix?wordRun({text:prefix},base):'')+l.runs.map(r=>wordRun(r,base)).join('');
  }).join('');
}
function replaceDescriptions(document,entries){
  // Generated tokens are ASCII and are inserted by the template engine as a
  // single text value. Preserve all surrounding original XML and run styling.
  const aligned=new Map([...entries].filter(([,v])=>rich.parse(v).some(l=>l.align)));
  document=document.replace(/<w:p(?:\s[^>]*)?>[\s\S]*?<\/w:p>/g,paragraph=>{
    const token=[...aligned.keys()].find(k=>paragraph.includes(k));if(!token)return paragraph;
    const run=/<w:r(?:\s[^>]*)?>[\s\S]*?<\/w:r>/g;
    const match=[...paragraph.matchAll(run)].find(m=>m[0].includes(token));if(!match)return paragraph;
    const t=/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/.exec(match[0]);if(!t||!t[1].includes(token))return paragraph;
    const base=/<w:rPr(?:\s[^>]*)?>[\s\S]*?<\/w:rPr>/.exec(match[0])?.[0]||'';
    const ppr=/<w:pPr(?:\s[^>]*)?>[\s\S]*?<\/w:pPr>/.exec(paragraph)?.[0]||'';
    const open=paragraph.match(/^<w:p(?:\s[^>]*)?>/)[0];
    const before=paragraph.slice(open.length,match.index).replace(ppr,'');
    const after=paragraph.slice(match.index+match[0].length,-6);
    const [prefix,suffix]=t[1].split(token);
    const literal=z=>z?match[0].replace(t[0],'<w:t xml:space="preserve">'+z+'</w:t>'):'';
    const lines=rich.parse(aligned.get(token));let n=0;
    return lines.map((l,i)=>{
      const alignment=l.align==='justify'?'both':l.align;
      let props=ppr;if(alignment){props=(props||'<w:pPr></w:pPr>').replace(/<w:jc\b[^>]*\/>/g,'').replace('</w:pPr>','<w:jc w:val="'+alignment+'"/></w:pPr>');}
      if(l.kind==='ol')n++;else n=0;
      const label=l.kind==='ol'?n+'. ':l.kind==='ul'?'• ':'';
      return open+props+(i===0?before+literal(prefix):'')+(label?wordRun({text:label},base):'')+l.runs.map(r=>wordRun(r,base)).join('')+(i===lines.length-1?literal(suffix)+after:'')+'</w:p>';
    }).join('');
  });
  const result=document.replace(/<w:r(?:\s[^>]*)?>[\s\S]*?<\/w:r>/g,run=>{
    const t=/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/.exec(run);
    if(!t)return run;
    const match=[...entries.keys()].find(k=>t[1].includes(k));
    if(!match)return run;
    const base=/<w:rPr(?:\s[^>]*)?>[\s\S]*?<\/w:rPr>/.exec(run)?.[0]||'';
    const parts=t[1].split(match);
    const preserved=s=>s?run.replace(t[0],'<w:t xml:space="preserve">'+s+'</w:t>'):'';
    return preserved(parts[0])+wordRuns(entries.get(match),base)+preserved(parts.slice(1).join(match));
  });
  // Missing tokens can mean a custom template does not use description.
  // Never ship a document that still contains an unresolved generated token.
  const visible=result.replace(/<[^>]+>/g,'');
  for(const k of entries.keys())if(result.includes(k)||visible.includes(k))throw Error('Rich-Text-Platzhalter konnte nicht sicher ersetzt werden.');
  return result;
}
module.exports={wordRuns,replaceDescriptions};
