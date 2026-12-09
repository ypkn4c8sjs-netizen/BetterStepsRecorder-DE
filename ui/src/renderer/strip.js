(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.BsrStrip=api;})(typeof globalThis==='object'?globalThis:this,function(){
  function plan(image,axis,start,end,gap=12){
    const w=Math.round(image.width),h=Math.round(image.height),length=axis==='x'?w:h;
    if(!['x','y'].includes(axis)||![w,h,start,end,gap].every(Number.isFinite)||w<1||h<1)return null;
    start=Math.max(0,Math.min(length,Math.round(start)));end=Math.max(0,Math.min(length,Math.round(end)));if(end<start)[start,end]=[end,start];
    gap=Math.max(0,Math.min(64,Math.round(gap)));
    if(start<8||end>length-8||end-start<=gap+5)return null;
    return {axis,start,end,gap,width:w,height:h,outW:axis==='x'?w-(end-start)+gap:w,outH:axis==='y'?h-(end-start)+gap:h};
  }
  function map(p,x,clamp=false){
    if(!Number.isFinite(x))return null;
    const length=p.axis==='x'?p.width:p.height,out=p.axis==='x'?p.outW:p.outH,px=x*length/100;
    if(px>p.start&&px<p.end&&!clamp)return null;
    const v=px<=p.start?px:px>=p.end?px-(p.end-p.start)+p.gap:p.start+(px-p.start)/(p.end-p.start)*p.gap;
    return v*100/out;
  }
  function point(p,point,clamp=false){if(!point)return null;const v=map(p,point[p.axis],clamp);return v===null?null:{...point,[p.axis]:v};}
  function marks(p,items){
    const out=[];
    for(const m of items||[]){
      if(m.tool==='arrow'){const a=point(p,m.from),b=point(p,m.to);if(!a&&!b)continue;out.push({...m,from:a||point(p,m.from,true),to:b||point(p,m.to,true)});continue;}
      if(m.at&&!m.rect){const a=point(p,m.at);if(a)out.push({...m,at:a});continue;}
      if(!m.rect)continue;
      const r=m.rect,dim=p.axis==='x'?'w':'h',a=map(p,r[p.axis]),b=map(p,r[p.axis]+r[dim]);
      if(a===null&&b===null)continue;
      const first=a??map(p,r[p.axis],true),last=b??map(p,r[p.axis]+r[dim],true);
      const rect={...r,[p.axis]:first,[dim]:last-first};
      if(rect[dim]<=0)continue;
      // Preserve coverage of privacy masks across the seam. Image overlays that
      // overlap the cut would distort their source, so the caller blocks those.
      out.push({...m,rect,...(p.axis==='y'&&Number.isFinite(m.fontPct)?{fontPct:m.fontPct*p.height/p.outH}:{})});
    }
    return out;
  }
  function draw(canvas,img,p){
    canvas.width=p.outW;canvas.height=p.outH;const ctx=canvas.getContext('2d');ctx.fillStyle='#f0f3f6';ctx.fillRect(0,0,p.outW,p.outH);
    if(p.axis==='x'){ctx.drawImage(img,0,0,p.start,p.height,0,0,p.start,p.height);ctx.drawImage(img,p.end,0,p.width-p.end,p.height,p.start+p.gap,0,p.width-p.end,p.height);}
    else{ctx.drawImage(img,0,0,p.width,p.start,0,0,p.width,p.start);ctx.drawImage(img,0,p.end,p.width,p.height-p.end,0,p.start+p.gap,p.width,p.height-p.end);}
    if(p.gap){ctx.strokeStyle='#8794a2';ctx.lineWidth=1;ctx.setLineDash([5,4]);ctx.beginPath();if(p.axis==='x'){ctx.moveTo(p.start+p.gap/2,0);ctx.lineTo(p.start+p.gap/2,p.outH);}else{ctx.moveTo(0,p.start+p.gap/2);ctx.lineTo(p.outW,p.start+p.gap/2);}ctx.stroke();}
  }
  return {plan,point,marks,draw};
});
