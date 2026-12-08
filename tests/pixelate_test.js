const assert = require('node:assert/strict');
const {bounds,mosaic} = require('../ui/src/renderer/pixelate');
assert.deepEqual(bounds({left:1.2,top:2.2,width:10,height:20},100,100,200,300),{x:2,y:6,w:21,h:61});
assert.deepEqual(bounds({left:-3,top:95,width:10,height:10},100,100,200,200),{x:0,y:190,w:14,h:10});
assert.equal(bounds({left:0,top:0,width:0,height:1},100,100,200,200),null);
const pixels = new Uint8ClampedArray(65*33*4);
for(let i=0;i<pixels.length;i+=4){pixels[i]=(i/4)%256; pixels[i+3]=255;}
mosaic(pixels,65,33);
for(let y=0;y<33;y++) for(let x=0;x<65;x++){
 const k=(y*65+x)*4, ref=x<32?0:32*4;
 assert.deepEqual(pixels.slice(k,k+4),pixels.slice(ref,ref+4));
}
assert.deepEqual(mosaic(new Uint8ClampedArray([10,20,30,0]),1,1),new Uint8ClampedArray([255,255,255,255]));
console.log('Pixelmasken-Geometrie und Pixelersetzung bestanden.');
