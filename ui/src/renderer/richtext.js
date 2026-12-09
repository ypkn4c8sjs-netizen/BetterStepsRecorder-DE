(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.BsrRichText=api;})(typeof globalThis==='object'?globalThis:this,function(){
  const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tokens=[['***','***','boldItalic'],['**','**','bold'],['*','*','italic'],['__','__','underline'],['~~','~~','strike'],['==','==','highlight'],...['red','blue','green'].map(c=>['[color:'+c+']','[/color]','color',c])];
  const sizes=[8,9,10,11,12,14,16,18,20,24,28,32,36];
  function safeLink(raw){try{const u=new URL(raw);return ['http:','https:'].includes(u.protocol)&&!u.username&&!u.password?u.href:null;}catch{return null;}}
  function runs(text,style={},depth=0){
    text=String(text??'');const out=[];let plain='';
    const flush=()=>{if(plain){out.push({text:plain,...style});plain='';}};
    for(let i=0;i<text.length;){
      const dynamic=depth<12&&/^\[(size|link):([^\]\r\n]+)\]/.exec(text.slice(i));
      if(dynamic){
        const end='[/'+dynamic[1]+']',j=text.indexOf(end,i+dynamic[0].length);
        let value=null;
        if(dynamic[1]==='size'&&sizes.includes(Number(dynamic[2])))value=Number(dynamic[2]);
        if(dynamic[1]==='link'){try{value=safeLink(decodeURIComponent(dynamic[2]));}catch{}}
        if(value&&j>i+dynamic[0].length){flush();out.push(...runs(text.slice(i+dynamic[0].length,j),{...style,[dynamic[1]]:value},depth+1));i=j+end.length;continue;}
      }
      const token=depth<12&&tokens.find(t=>text.startsWith(t[0],i));
      if(token){
        const [start,end,key,value]=token;let j=text.indexOf(end,i+start.length);
        if(start==='*')while(j>=0&&(text[j-1]==='*'||text[j+1]==='*'))j=text.indexOf(end,j+1);
        if(j>i+start.length){flush();out.push(...runs(text.slice(i+start.length,j),{...style,...(key==='boldItalic'?{bold:true,italic:true}:{[key]:value||true})},depth+1));i=j+end.length;continue;}
      }
      plain+=text[i++];
    }
    flush();return out;
  }
  function parse(text){
    return String(text??'').split('\n').map(line=>{
      const alignment=/^\[align:(left|center|right|justify)\]/.exec(line);
      if(alignment)line=line.slice(alignment[0].length);
      const m=/^(?:([-•]) |(\d+)\. )(.*)$/.exec(line);
      return {align:alignment?.[1]||null,kind:m?(m[1]?'ul':'ol'):null,number:m&&m[2]?Number(m[2]):null,runs:runs(m?m[3]:line)};
    });
  }
  function formatted(text){return parse(text).some(l=>l.align||l.kind||l.runs.some(r=>Object.keys(r).some(k=>k!=='text')));}
  function inlineHtml(rs){return rs.map(r=>{
    let s=escape(r.text);
    for(const [key,tag] of [['bold','strong'],['italic','em'],['underline','u'],['strike','s'],['highlight','mark']])if(r[key])s='<'+tag+'>'+s+'</'+tag+'>';
    if(r.color)s='<span class="rt-'+r.color+'">'+s+'</span>';if(r.size)s='<span class="rt-size-'+r.size+'">'+s+'</span>';if(r.link)s='<a href="'+escape(r.link)+'" rel="noopener noreferrer">'+s+'</a>';return s;
  }).join('');}
  function html(text){
    if(!formatted(text))return escape(text);
    let out='',list=null;
    for(const l of parse(text)){
      if(l.kind!==list){if(list)out+='</'+list+'>';if(l.kind)out+='<'+l.kind+'>';list=l.kind;}
      const attr=l.align?' class="rt-align-'+l.align+'"':'';
      out+=l.kind?'<li'+attr+'>'+inlineHtml(l.runs)+'</li>':'<div'+attr+'>'+ (inlineHtml(l.runs)||'&nbsp;')+'</div>';
    }
    return out+(list?'</'+list+'>':'');
  }
  function plain(text){return parse(text).map(l=>(l.kind==='ul'?'• ':l.kind==='ol'?l.number+'. ':'')+l.runs.map(r=>r.text).join('')).join('\n');}
  return {html,parse,formatted,plain,inlineHtml,safeLink,sizes};
});
