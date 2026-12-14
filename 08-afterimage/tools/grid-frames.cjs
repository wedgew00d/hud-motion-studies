const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
for(let [font,n] of [['barlow-condensed','Barlow'],['dm-mono','DM Mono'],['inter','Inter']]){
 GlobalFonts.registerFromPath(path.resolve('fonts/'+font+'.ttf'),n)
}
const {Archive:A,makePainter}=Function('RECORDS',['archive','canvas','rail','interface','index','projector'].map(k=>fs.readFileSync('src/'+k+'.js','utf8')).join('\n')+'\nreturn {Archive,makePainter}')([...require('../plates.json'),...require('../films.json')]);
const makeState=(n,blend=1)=>({...A.prefs(),x:n,goal:n,grid:blend>.5,blend,open:0,mix:0,zoom:1,ox:0,oy:0,t:3,px:0,py:0});
(async()=>{
 const art={};
 for(const folder of ['art','thumbs','cuts'])for(let f of fs.readdirSync(folder).filter(k=>/webp$/.test(k))){
  if(folder==='cuts'&&![4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,30,31,38,54,55,56,57,58,59,70,78,80,90,91,92,93,94,95,100].includes(+f.slice(3,6)))continue;
  art[f.split('.')[0]]=await loadImage(folder+'/'+f)
 }
 const [from,to]=process.argv.slice(2).map(Number);
 const dst=process.env.DST||'reel';fs.mkdirSync(dst,{recursive:true});
 const scene=(w,h)=>{
  const cv=createCanvas(w,h),paint=makePainter(cv,art,createCanvas);
  return (name,p)=>{
   const hits=paint(p,h>w?900:1600,h>w?900*h/w:900);
   fs.writeFileSync(dst+'/'+name+'.jpg',cv.toBuffer('image/jpeg',94));return hits
  }
 };
 if(!to){
  const main=scene(1440,810);
  const a=main('index',makeState(1));if(a.filter(k=>k.id.startsWith('slot')).length!==25)throw Error('hits');
  main('rail',makeState(1,0));main('index4',makeState(92));
  const mini=scene(960,540);
  mini('flying',makeState(1,.42));mini('sel',makeState(88,0));mini('index3',makeState(52));
  scene(486,1052)('tall',makeState(1));scene(450,845)('short',makeState(98));scene(450,845)('tallrail',makeState(1,0))
 }else{
  const main=scene(1600,900);
  for(let i=from;i<to;i++){
   const t=i/30,p=makeState(1);
   demo(p,t);p.t=t;p.film=true;
   main(String(i).padStart(4,'0'),p)
  }
 }
})().catch(e=>{console.error(e);process.exitCode=1})
// Same curve and durations as the manual gallery, with a fixed sequence of inputs.
function demo(p,t){
 const k=x=>Math.min(1,Math.max(0,x));
 const mode=(n,want,at)=>{
  p.x=p.goal=n;p.grid=want;p.blend=want?k((t-at)*1.38):1-k((t-at)*1.38)
 };
 function page(n,at,old){mode(n,true,-1);p.flip=k((t-at)*2.85);p.oldPage=old;p.dir=1}
 if(t<1.16){mode(1,false,-1);if(t>.64)p.hover='grid'}
 else if(t<3.92){mode(1,true,1.16);if(t>2.61)p.hover=t<2.96?'slot2':t<3.24?'slot3':'slot4'}
 else if(t<5.51)mode(4,false,3.92);
 else if(t<7.11)mode(4,true,5.51);
 else if(t<8.76)page(29,7.11,0);
 else if(t<10.3)page(54,8.76,1);
 else if(t<12.1){page(79,10.3,2);if(t>11.16)p.hover='slot92'}
 else if(t<13.85)mode(92,false,12.1);
 else if(t<15.1)mode(92,true,13.85);
 else if(t<16.36){page(17,15.1,3);if(t>15.77)p.hover='slot1'}
 else mode(1,false,16.36)
}
