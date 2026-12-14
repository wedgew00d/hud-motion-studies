const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
for(const [font,n] of [['barlow-condensed','Barlow'],['dm-mono','DM Mono'],['inter','Inter']]){
 GlobalFonts.registerFromPath(path.resolve('fonts/'+font+'.ttf'),n)
}
const {Player:M,Vault:V,Nexus:B,makePainter}=Function(['episode','player','archive','hub','scene','shelf','title','panel'].map(k=>fs.readFileSync('src/'+k+'.js','utf8')).join('\n')+'\nreturn {Player,Vault,Nexus,makePainter}')();
(async()=>{
 const art={};
 for(let f of fs.readdirSync('art').filter(k=>/webp$/.test(k)))art[f.split('.')[0]]=await loadImage('art/'+f);
 const dest=process.env.DST||'reel';fs.mkdirSync(dest,{recursive:true});
 const scene=(w,h)=>{
  const cv=createCanvas(w,h),paint=makePainter(cv,art,createCanvas);
  return (name,p)=>{
   const hits=paint(p,h>w?900:1600,h>w?900*h/w:900,v,hub);
   fs.writeFileSync(dest+'/'+name+'.jpg',cv.toBuffer('image/jpeg',94));return hits
  }
 };
 const [from,to]=process.argv.slice(2).map(Number);
 const s=M.create();
 const v=V.fresh(),hub=B.make();
 const snap=()=>{B.tick(hub,1,s.fx);V.tick(v,s,1);M.reveal(s);s.t=2;s.age=2;s.wait=1};
 const choose=(p,i)=>{V.move(v,p,i);V.ask(v,v.mode)};
 if(!Number.isFinite(from)){
  const d=scene(1600,900),m=scene(432,896),sm=scene(450,750);
  const shot=k=>{snap();d(k,s);m(k+'-m',s);sm(k+'-sm',s)};
  shot('main');B.slide(hub,2);shot('mio');B.transit(hub,s,'game');shot('first');B.transit(hub,s,'pause');shot('pause');B.transit(hub,s,'game');V.show(v,'load');choose(7,4);shot('prompt');V.apply(v,s);shot('reply');
  V.show(v,'save');shot('manual');choose(0,0);V.apply(v,s);shot('filled');
  V.ask(v,'save');shot('overwrite');V.cancel(v);V.switchMode(v,'load');shot('saved');
  V.move(v,5,1);shot('empty');return
 }
 // Motion reel. Canvas passes are captured directly, omitting browser navigation chrome.
 const draw=scene(1280,720),pass=require('./modes.cjs'),parts={};
 const shots=[[149,216,'config'],[377,435,'cg'],[435,495,'memory']];
 for(const [a,b,k] of shots)if(to>a&&from<b)parts[k]=await pass(k);
 const go=key=>B.navigate(hub,s,key,M);
 const events={
  48:()=>B.slide(hub,2),84:()=>B.slide(hub,0),
  106:()=>go('new'),149:()=>go('config'),
  216:()=>{go('leave');M.edit(s,'size',120);M.edit(s,'unread',1)},
  232:()=>M.toggle(s,'skip'),301:()=>M.select(s,1),307:()=>M.toggle(s,'skip'),
  345:()=>go('pause'),365:()=>B.choose(hub,'cg'),377:()=>go('cg'),
  435:()=>{go('leave');go('memory')},495:()=>{go('leave');V.show(v,'save')},
  513:()=>V.ask(v,'save'),528:()=>V.apply(v,s,new Date(2026,11,14,4,59).getTime()),
  550:()=>{V.close(v);go('resumeGame')},575:()=>{go('pause');go('title')},591:()=>go('yes')
 };
 for(let frame=0;frame<624&&frame<to;frame++){
   events[frame]?.();
   const file='f'+String(frame).padStart(5,'0');
   const scene=shots.find(([a,b])=>a<=frame&&frame<b);
   if(scene){
     const [a,b,k]=scene;
     parts[k]?.write(frame>=from?dest+'/'+file:null,(frame-a)/24);
     continue
   }
   if(v.open)V.tick(v,s,1/24);else if(hub.page==='game')M.tick(s,1/24);else B.tick(hub,1/24,s.fx);
   if(frame>=from-14)draw(frame>=from?file:'lead'+from,s)
 }
})();
