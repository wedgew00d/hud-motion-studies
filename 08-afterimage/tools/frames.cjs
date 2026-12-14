// Deterministic offline render of the same Canvas 2D timeline. No browser required.
const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
for(let [font,n] of [['barlow-condensed','Barlow'],['dm-mono','DM Mono'],['inter','Inter']]){
  GlobalFonts.registerFromPath(path.resolve('fonts/'+font+'.ttf'),n)
}
const {Archive:A,makePainter}=Function('RECORDS',['archive','canvas','rail','interface','index','projector'].map(k=>fs.readFileSync('src/'+k+'.js','utf8')).join('\n')+'\nreturn {Archive,makePainter}')([...require('../plates.json'),...require('../films.json')]);
(async()=>{
 const art={};for(let f of fs.readdirSync('art').filter(k=>/webp$/.test(k)))art[f.split('.')[0]]=await loadImage('art/'+f);
 const [from,to]=process.argv.slice(2).map(Number);
 const dst=process.env.DST||'reel';fs.mkdirSync(dst,{recursive:true});
 const render=(w,h,name,p)=>{
   const cv=createCanvas(w,h),paint=makePainter(cv,art,createCanvas);
   const bounds=paint(p,h>w?900:1600,h>w?900*h/w:900);
   fs.writeFileSync(dst+'/'+name+'.jpg',cv.toBuffer('image/jpeg',95));
   return bounds
 };
 const state={...A.prefs(),...A.reel(1.3),auto:false,film:false};
 if(!to){
  console.log(render(1440,810,'main',state).map(x=>x.id));
  render(585,1266,'mobile',state);
  render(1100,619,'short',{...state,x:0});
  render(1100,619,'gold',{...state,x:2});
  for(let t of [2.56,3.6,7.41,11.18])render(1100,619,'q'+t,{...state,...A.reel(t)});
 }else{
  const cv=createCanvas(1920,1080),paint=makePainter(cv,art,createCanvas);
  for(let i=from;i<to;i++){
   let s={...state,...A.reel(i/24),film:true,sound:true};
   paint(s);fs.writeFileSync(dst+'/'+String(i).padStart(4,'0')+'.jpg',cv.toBuffer('image/jpeg',93));
   if(i%100===0)console.log('frame',i)
  }
 }
})().catch(e=>{console.error(e);process.exitCode=1});
