/* Shared raster compositor. All dimensions are screenshot percentages. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.BsrLayers=api;})(typeof globalThis==='object'?globalThis:this,function(){
  function isLayer(m){return ['zoom','pip','image'].includes(m.tool);}
  function isMask(m){return ['blur','pixelate'].includes(m.tool);}
  async function renderCrop(source, rect, masks) {
    const img = new Image();
    await new Promise((ok,fail)=>{img.onload=ok;img.onerror=fail;img.src=source;});
    const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
    const ctx=c.getContext('2d');ctx.drawImage(img,0,0);
    for(const m of masks||[]){
      const r=m.rect;
      if(!r||![r.x,r.y,r.w,r.h].every(Number.isFinite)||r.w<=0||r.h<=0)throw Error('Ungültige Datenschutzmaske');
      const x=Math.floor(r.x*c.width/100),y=Math.floor(r.y*c.height/100);
      const w=Math.ceil((r.x+r.w)*c.width/100)-x,h=Math.ceil((r.y+r.h)*c.height/100)-y;
      ctx.fillStyle='#414750';ctx.fillRect(x,y,w,h);
    }
    const r=rect||{x:0,y:0,w:100,h:100};
    if(![r.x,r.y,r.w,r.h].every(Number.isFinite)||r.w<=0||r.h<=0||r.x<0||r.y<0||r.x+r.w>100.01||r.y+r.h>100.01)throw Error('Ungültiger Bildausschnitt');
    const x=Math.floor(r.x*c.width/100),y=Math.floor(r.y*c.height/100);
    const w=Math.min(c.width-x,Math.ceil(r.w*c.width/100)),h=Math.min(c.height-y,Math.ceil(r.h*c.height/100));
    const out=document.createElement('canvas');out.width=w;out.height=h;
    out.getContext('2d').drawImage(c,x,y,w,h,0,0,w,h);
    return out.toDataURL('image/png');
  }
  function destination(r,factor=2){const w=Math.min(95,r.w*factor),h=Math.min(95,r.h*factor);return {x:Math.min(100-w,r.x+r.w+3),y:Math.min(100-h,r.y),w,h};}
  return {isLayer,isMask,renderCrop,destination};
});
