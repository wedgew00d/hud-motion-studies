const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
for(const [font,n] of [['barlow-condensed','Barlow'],['dm-mono','DM Mono'],['inter','Inter']]){
 GlobalFonts.registerFromPath(path.resolve('fonts/'+font+'.ttf'),n)
}
const {V,makePainter}=Function(["legacy","stories","graph","books","session","paint","atlas","reader"].map(k=>fs.readFileSync("src/"+k+".js","utf8")).join("\n")+"\nreturn {V:Voyage,makePainter}")();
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
 let s=V.boot();
 const pc=scene(1600,900),mob=scene(540,1134),short=scene(540,900),op=(...ids)=>ids.forEach(k=>V.act(s,k));
 const all=name=>{V.tick(s,4);pc(name,s);short(name+'-s',s);mob(name+'-m',s)};
 if(!Number.isFinite(from)){
  all('main');op('person:3');all('ayano');op('in');all('chapter');op('chapter:3','in');all('event');
  op('start');all('story');op('go');all('pick');
  op('answer:keep');s.instant=true;
  op('go','go','go','go','go','answer:close','go','go','go','answer:yes','go','go');all('last');
  op('answer:secret');all('end');op('map','events');all('event2');op('carry','row:0','yes');all('old');
  s=V.boot();op('start');all('mio');op('go');all('mio2');return
 }
 const events={
  48:['person:0'],86:['person:5'],123:['person:4'],158:['person:3'],
  192:['in'],217:['chapter:3'],239:['in'],269:['start'],318:['go'],
  353:['answer:keep'],394:['go'],435:['go'],463:['answer:close'],
  511:['map'],536:['events'],579:['world']
 };
 for(let i=0;i<to;i++){
  if(events[i])op(...events[i]);
  V.tick(s,1/24);s.dx=.26*Math.sin(i*.009);
  if(i>=from)pc('f'+String(i).padStart(5,'0'),s)
 }
})();
