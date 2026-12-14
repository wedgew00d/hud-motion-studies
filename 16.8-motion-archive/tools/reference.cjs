// Optional regression check against the source Study 05, using the same rasterizer.
const {Archive,Studio,createCanvas,Painter,load}=require('./render.cjs');
const {Path2D}=require('@napi-rs/canvas'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const dir=process.argv[2]||'../05-first-contact';
// Bound native canvas allocations per worker when drawing many source images.
if(!process.argv[3]){
 for(let i=0;i<216;i+=12)require('node:child_process').execFileSync(process.execPath,[__filename,dir,String(i)],{stdio:'inherit'});
 console.log('216/216 frames match Study 05 / TYPE at 480 x 270.');process.exit(0)
}
const start=Number(process.argv[3]);
const source=['director','scene','type','finale'].map(name=>fs.readFileSync(path.join(dir,'src',name+'.js'),'utf8')).join('\n');
const original=Function('Path2D','createCanvas',source.replace("document.createElement('canvas')","createCanvas(1600,900)")+'\nreturn makeScene')(Path2D,createCanvas);
(async()=>{
 const w=480,h=270,ref=createCanvas(w,h),sample=createCanvas(w,h),art=await load(new Set(['first']));
 for(const [a,b] of [['art/first.png','art/sera.png'],['audio/type.mp3','audio/type.mp3'],['fonts/bebas.ttf','fonts/bebas.ttf']]){
   assert.ok(fs.readFileSync(a).equals(fs.readFileSync(path.join(dir,b))),a)
 }
 const raw=original(ref,{sera:art.first}),draw=Painter(sample,art,createCanvas),f=Archive.byId.type;
 const pixels=im=>Buffer.from(im.getContext('2d').getImageData(0,0,w,h).data.buffer);
 let mismatches=[];
 for(let i=start;i<start+12;i++){
   raw(2,i/24);draw(f,i,Studio.preset('type'));
   if(!pixels(ref).equals(pixels(sample)))mismatches.push(i);
   if(i%6===5)await new Promise(r=>setImmediate(r))
 }
 assert.deepEqual(mismatches,[])
})();
