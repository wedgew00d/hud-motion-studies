const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
for(const [font,n] of [['barlow-condensed','Barlow'],['dm-mono','DM Mono'],['inter','Inter']]){
 GlobalFonts.registerFromPath(path.resolve('fonts/'+font+'.ttf'),n)
}
const {Player:M,Vault:V,Nexus:B,Chronicle:C,Keeps:K,makePainter}=Function(['episode','player','archive','hub','chronicle','keeps','scene','shelf','title','chart','album','panel'].map(k=>fs.readFileSync('src/'+k+'.js','utf8')).join('\n')+'\nreturn {Player,Vault,Nexus,Chronicle,Keeps,makePainter}')();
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
 const v=V.fresh(),hub=B.make();v.story=true;
 const pc=scene(1600,900),mob=scene(540,1134),short=scene(540,900);
 const snap=()=>{B.tick(hub,1,s.fx);M.reveal(s);s.t=2;s.age=2;s.wait=1};
 const choose=(j,t=1.46)=>{C.select(hub.map,j);B.tick(hub,t,s.fx);C.tick(hub.map,t,s.fx)};
 const set=(i,j)=>{s.path=C.routes[5+i*2+j].slice();for(let a of s.path)s.read.add(a);M.reveal(s);s.age=1};
 const open=k=>{K.open(hub,s,k);B.tick(hub,.62,s.fx);K.tick(hub,.78,s.fx)};
 const op=k=>{K.act(hub,k);if(hub.album)K.tick(hub,.7,s.fx)};
 if(!Number.isFinite(from)){
   B.tick(hub,1.86,s.fx);
   const all=name=>{pc(name,s);short(name+'-s',s);mob(name+'-m',s)};
   all('main');
   B.slide(hub,1);B.tick(hub,1,s.fx);all('reika');B.slide(hub,0);
   open('cg');all('wait');op('layout');all('empty');op('return');
   C.enter(hub,s);choose(0,2);all('chart');C.back(hub,s);
   set(1,0);hub.has=true;
   open('memory');all('mio');op('play');op('next');op('next');all('replay');op('return');
   op('layout');all('grid');op('return');open('cg');all('coffee');op('play');all('photo');op('return');op('return');
   B.transit(hub,s,'game');M.forward(s);snap();all('ending');
   set(0,1);set(2,0);set(1,0);
   C.enter(hub,s);choose(7,2.4);pc('lit',s);mob('lit-m',s);short('lit-s',s);
   C.back(hub,s);set(0,0);set(1,1);set(2,1);open('memory');all('extra');op('layout');all('done');
   return
 }
 const draw=scene(1280,720),chart=key=>C.act(hub,s,v,key);
 const library=k=>K.open(hub,s,k),select=k=>K.act(hub,k);
 const go=id=>{s.path=V.pathTo(id);s.visited.add(id);M.back(s,s.path.length-1,false)};
 const events={
  69:()=>B.navigate(hub,s,'new',M),
  124:()=>go('silence'),
  171:()=>{go('call');M.reveal(s)},
  221:()=>M.select(s,1),
  247:()=>{go('r1.1');M.notify(s,'CG ギャラリーに追加しました')},
  299:()=>{go('r1.ask');M.reveal(s)},
  337:()=>M.select(s,0),
  379:()=>{set(1,0);C.enter(hub,s)},
  443:()=>{C.back(hub,s);B.transit(hub,s,'title');library('cg');select('item1')},
  496:()=>select('layout'),
  535:()=>{select('return');library('memory')},
  585:()=>select('play')
 };
 for(let frame=0;frame<624&&frame<to;frame++){
  events[frame]?.();
  if(hub.page==='chart')C.tick(hub.map,1/24,s.fx);
  if(hub.page==='album')K.tick(hub,1/24,s.fx);
  if(hub.page==='game')M.tick(s,1/24);else B.tick(hub,1/24,s.fx);
  if(frame>=from)draw('f'+String(frame).padStart(5,'0'),s);
  else if(frame>=from-13&&hub.page==='game')draw('lead'+from,s)
 }
})();
