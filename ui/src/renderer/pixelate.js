// Display geometry and destructive mosaic; independent of Electron and Canvas.
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.BsrPixelate = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function bounds(sel, dw, dh, iw, ih) {
    if (![dw, dh, iw, ih, sel.left, sel.top, sel.width, sel.height].every(Number.isFinite)
        || Math.min(dw, dh, iw, ih, sel.width, sel.height) <= 0) return null;
    const clamp = (n, max) => Math.max(0, Math.min(max, n));
    const x = clamp(Math.floor(sel.left * iw / dw), iw);
    const y = clamp(Math.floor(sel.top * ih / dh), ih);
    const a = clamp(Math.ceil((sel.left + sel.width) * iw / dw), iw);
    const b = clamp(Math.ceil((sel.top + sel.height) * ih / dh), ih);
    return a > x && b > y ? {x, y, w: a-x, h: b-y} : null;
  }

  // Average blocks, then overwrite every original pixel. Use a minimum
  // block size of 32 physical pixels, with balanced edge tiles (no thin strips).
  function mosaic(data, w, h) {
    const cols = Math.max(1, Math.floor(w / 32));
    const rows = Math.max(1, Math.floor(h / 32));
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x0 = Math.floor(i*w/cols), x1 = Math.floor((i+1)*w/cols);
      const y0 = Math.floor(j*h/rows), y1 = Math.floor((j+1)*h/rows);
      let r=0, g=0, b=0;
      const n=(x1-x0)*(y1-y0);
      for (let y=y0; y<y1; y++) for (let x=x0; x<x1; x++) {
        const k=(y*w+x)*4;
        // Composite transparent pixels over white; no hidden RGB in output.
        const a=data[k+3]/255;
        r+=data[k]*a+255*(1-a); g+=data[k+1]*a+255*(1-a); b+=data[k+2]*a+255*(1-a);
      }
      r=Math.round(r/n); g=Math.round(g/n); b=Math.round(b/n);
      for (let y=y0; y<y1; y++) for (let x=x0; x<x1; x++) {
        const k=(y*w+x)*4;
        data[k]=r; data[k+1]=g; data[k+2]=b; data[k+3]=255;
      }
    }
    return data;
  }
  return {bounds, mosaic};
});
