const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
for(const [font,n] of [['barlow-condensed','Barlow'],['dm-mono','DM Mono'],['inter','Inter']]){
 GlobalFonts.registerFromPath(path.resolve('fonts/'+font+'.ttf'),n)
}
const {Player:M,Vault:V,Nexus:B,Chronicle:C,makePainter}=Function(['episode','player','archive','hub','chronicle','scene','shelf','title','chart','panel'].map(k=>fs.readFileSync('src/'+k+'.js','utf8')).join('\n')+'\nreturn {Player,Vault,Nexus,Chronicle,makePainter}')();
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
 const pc=scene(1600,900),mob=scene(540,1134),short=scene(540,900);
 const snap=()=>{B.tick(hub,1,s.fx);M.reveal(s);s.t=2;s.age=2;s.wait=1};
 const choose=(j,t=1.46)=>{C.select(hub.map,j);B.tick(hub,t,s.fx);C.tick(hub.map,t,s.fx)};
 const set=(i,j)=>{s.path=C.routes[5+i*2+j].slice();for(let a of s.path)s.read.add(a);M.reveal(s);s.age=1};
 if(!Number.isFinite(from)){
   C.enter(hub,s);choose(0,2);
   pc('main',s);short('open-s',s);mob('open-m',s);
   choose(3);pc('mio',s);mob('mio-m',s);
   choose(4);pc('sera',s);short('sera-s',s);
   choose(8);pc('locked',s);mob('locked-m',s);
   C.back(hub,s);set(0,1);set(2,0);set(1,0);hub.has=true;
   C.enter(hub,s);choose(7,2.4);pc('lit',s);mob('lit-m',s);short('lit-s',s);
   choose(3);pc('ask',s);mob('ask-m',s);short('ask-s',s);
   C.act(hub,s,v,'readHere');pc('modal',s);mob('modal-m',s);
   C.act(hub,s,v,'accept');snap();pc('game',s);mob('game-m',s);
   B.transit(hub,s,'title');snap();pc('title',s);short('title-s',s);
   B.transit(hub,s,'pause');snap();pc('pause',s);short('pause-s',s);return
 }
 const draw=scene(1280,720),chart=key=>C.act(hub,s,v,key);
 C.enter(hub,s);s.fx.unread=1;
 const skipTo=()=>{M.toggle(s,'skip');for(let j=0;j<30;j++)M.tick(s,.14)};
 const events={
   58:()=>chart('node1'),100:()=>chart('node2'),149:()=>chart('node4'),201:()=>chart('node3'),
   251:()=>{chart('readHere');skipTo();s.age=1;s.t=4},
   288:()=>M.select(s,1),
   327:()=>{skipTo();s.age=1},
   379:()=>M.select(s,0),
   420:()=>{skipTo();C.enter(hub,s)},
   484:()=>chart('node8'),529:()=>chart('node3'),
   565:()=>chart('readHere'),595:()=>chart('accept')
 };
 for(let frame=0;frame<624&&frame<to;frame++){
  events[frame]?.();
  if(hub.page==='chart'){C.tick(hub.map,1/24,s.fx);B.tick(hub,1/24,s.fx)}
  else M.tick(s,1/24);
  if(frame>=from)draw('f'+String(frame).padStart(5,'0'),s);
  else if(frame>=from-13&&hub.page==='game')draw('lead'+from,s)
 }
})();
