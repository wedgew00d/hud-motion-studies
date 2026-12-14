const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
for(const [font,n] of [['barlow-condensed','Barlow'],['dm-mono','DM Mono'],['inter','Inter']]){
 GlobalFonts.registerFromPath(path.resolve('fonts/'+font+'.ttf'),n)
}
const {V,makePainter,Optics}=Function(["graph","story","navigation","towns","lens","paint","scene","hud","reader","draw"].map(k=>fs.readFileSync("src/"+k+".js","utf8")).join("\n")+"\nreturn {V:Route,makePainter,Optics}")();
(async()=>{
 const art={};
 for(let f of fs.readdirSync('art').filter(k=>/webp$/.test(k)))art[f.split('.')[0]]=await loadImage('art/'+f);
 const dest=process.env.DST||'reel';fs.mkdirSync(dest,{recursive:true});
 const scene=(w,h)=>{
  const cv=createCanvas(w,h),paint=makePainter(cv,art,createCanvas);
  return (name,p,dt)=>{
   const hits=paint(p,h>w?900:1600,h>w?900*h/w:900,dt);
   fs.writeFileSync(dest+'/'+name+'.jpg',cv.toBuffer('image/jpeg',94));return hits
  }
 };
 const [from,to]=process.argv.slice(2).map(Number);
 const pc=scene(1600,900),mob=scene(540,1134),short=scene(540,900);
 let s=V.make(),op=(...keys)=>keys.forEach(k=>V.act(s,k));
 const all=name=>{V.tick(s,3.7);s.cam=null;pc(name,s);s.cam=null;short(name+'-s',s);s.cam=null;mob(name+'-m',s)};
 if(!Number.isFinite(from)){
   all('main');op('ch:3');all('four');op('ch:1','in');all('event');op('people');all('who');
   op('tour');all('tour');
   op('stop','time','ch:7','in');all('last');op('in');all('detail');s=V.make({v:1,instant:true});op('start');all('story');op('go','go','go','go','go','go');all('pick');op('answer:log');all('talk');op('menu');all('menu');op('invertX');all('axes');
   return
 }
 s.mute=false;const dt=1/24;
 for(let i=0;i<to;i++){
   if(i===62)op('tour');
   if(i===357)op('stop','ch:1','in');
   if(i===418)op('menu','instant','back','start');
   if(i===483)op('go','go','go');
   if(i===539)op('go','go','go');
   if(i===594)op('answer:log');
   if(i===648)op('map','people','who:1');
   if(i===702)op('time','trace');
   if(i===819)op('overview');
   V.tick(s,dt);
   if(i<from){Optics.view(s,1600,900,dt);continue}
   pc('f'+String(i).padStart(5,'0'),s,dt)
 }
})();
