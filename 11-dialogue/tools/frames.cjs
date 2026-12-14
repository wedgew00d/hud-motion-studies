const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
for(const [font,n] of [['barlow-condensed','Barlow'],['dm-mono','DM Mono'],['inter','Inter']]){
 GlobalFonts.registerFromPath(path.resolve('fonts/'+font+'.ttf'),n)
}
const {Player:M,makePainter}=Function(['episode','player','scene','panel'].map(k=>fs.readFileSync('src/'+k+'.js','utf8')).join('\n')+'\nreturn {Player,makePainter}')();
(async()=>{
 const art={};
 for(let f of fs.readdirSync('art').filter(k=>/webp$/.test(k)))art[f.split('.')[0]]=await loadImage('art/'+f);
 const dest=process.env.DST||'reel';fs.mkdirSync(dest,{recursive:true});
 const scene=(w,h)=>{
  const cv=createCanvas(w,h),paint=makePainter(cv,art,createCanvas);
  return (name,p)=>{
   const hits=paint(p,h>w?900:1600,h>w?900*h/w:900);
   fs.writeFileSync(dest+'/'+name+'.jpg',cv.toBuffer('image/jpeg',94));return hits
  }
 };
 const [from,to]=process.argv.slice(2).map(Number);
 const s=M.create();
 const go=()=>{M.reveal(s);M.forward(s)};
 if(!Number.isFinite(from)){
  const d=scene(1600,900),m=scene(432,896),sm=scene(450,750);
  const shot=k=>{s.t=2;s.age=2;M.reveal(s);s.wait=1;d(k,s);m(k+'-m',s);sm(k+'-sm',s)};
  shot('first');go();shot('pair');
  for(let j=0;j<6;j++)go();shot('tape');
  for(let j=0;j<5;j++)go();shot('choice');
  M.select(s,1);go();shot('cg');go();go();go();shot('reply');
  M.select(s,1);for(let j=0;j<5;j++)go();shot('last');go();shot('end');
  if(process.env.TRAYS){M.menu(s,'log');shot('log');M.menu(s,'cfg');shot('cfg')}
  return
 }
 // Trailer, at 24 fps. Each worker renders the lead-in to its first camera cut.
 const draw=scene(1280,720);
 const sequence=[[0,'cup'],[85,'tease'],[154,'laugh'],[213,'show'],[291,'ring'],[350,'silence'],[408,'call'],[481,'r1.0'],[532,'r1.1']];
 s.fx.rate=28;s.muted=false;
 for(let frame=0;frame<624&&frame<to;frame++){
   const edit=sequence.find(c=>c[0]===frame);
   if(edit){
     while(M.node(s).id!==edit[1]){
      M.reveal(s);if(M.ready(s))M.select(s,1);else M.forward(s)
     }
   }
   if(frame===454)s.cursor=1;
   M.tick(s,1/24);
   if(frame>=from-14)draw(frame>=from?'f'+String(frame).padStart(5,'0'):'lead'+from,s)
 }
})();
