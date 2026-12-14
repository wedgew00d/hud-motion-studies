const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
for(const [font,n] of [['barlow-condensed','Barlow'],['dm-mono','DM Mono'],['inter','Inter']]){
 GlobalFonts.registerFromPath(path.resolve('fonts/'+font+'.ttf'),n)
}
const {Player:M,Vault:V,makePainter}=Function(['episode','player','archive','scene','shelf','panel'].map(k=>fs.readFileSync('src/'+k+'.js','utf8')).join('\n')+'\nreturn {Player,Vault,makePainter}')();
(async()=>{
 const art={};
 for(let f of fs.readdirSync('art').filter(k=>/webp$/.test(k)))art[f.split('.')[0]]=await loadImage('art/'+f);
 const dest=process.env.DST||'reel';fs.mkdirSync(dest,{recursive:true});
 const scene=(w,h)=>{
  const cv=createCanvas(w,h),paint=makePainter(cv,art,createCanvas);
  return (name,p)=>{
   const hits=paint(p,h>w?900:1600,h>w?900*h/w:900,v);
   fs.writeFileSync(dest+'/'+name+'.jpg',cv.toBuffer('image/jpeg',94));return hits
  }
 };
 const [from,to]=process.argv.slice(2).map(Number);
 const s=M.create();
 const v=V.fresh();V.show(v,'load');
 const snap=()=>{V.tick(v,s,1);M.reveal(s);s.t=2;s.age=2;s.wait=1};
 const choose=(p,i)=>{V.move(v,p,i);V.ask(v,v.mode)};
 if(!Number.isFinite(from)){
  const d=scene(1600,900),m=scene(432,896),sm=scene(450,750);
  const shot=k=>{snap();d(k,s);m(k+'-m',s);sm(k+'-sm',s)};
  shot('main');choose(7,4);shot('prompt');V.apply(v,s);shot('reply');
  V.show(v,'save');shot('manual');choose(0,0);V.apply(v,s);shot('filled');
  V.ask(v,'save');shot('overwrite');V.cancel(v);V.switchMode(v,'load');shot('saved');
  V.move(v,5,1);shot('empty');return
 }
 // A 26-second capture of the actual shelf, player and restore transitions.
 const draw=scene(1280,720),stamp=new Date(2026,11,14,4,59,0).getTime();
 const events={
   39:()=>V.move(v,7,3),72:()=>V.move(v,7,5),107:()=>V.move(v,7,4),
   144:()=>V.ask(v,'load'),169:()=>V.apply(v,s),
   228:()=>V.show(v,'save'),252:()=>V.move(v,1,0),
   271:()=>V.move(v,0,0),286:()=>V.ask(v,'save'),312:()=>V.apply(v,s,stamp),
   350:()=>V.ask(v,'lock'),373:()=>V.switchMode(v,'load'),
   387:()=>V.move(v,7,0),403:()=>V.move(v,7,5),429:()=>V.ask(v,'load'),
   448:()=>V.apply(v,s),490:()=>M.select(s,0),525:()=>V.show(v,'load'),
   546:()=>V.ask(v,'load'),565:()=>V.apply(v,s)
 };
 s.fx.rate=28;s.muted=false;
 for(let frame=0;frame<624&&frame<to;frame++){
   events[frame]?.();
   if(v.open)V.tick(v,s,1/24);else M.tick(s,1/24);
   if(frame>=from-14)draw(frame>=from?'f'+String(frame).padStart(5,'0'):'lead'+from,s)
 }
})();
