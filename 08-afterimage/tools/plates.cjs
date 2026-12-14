// Compose a set of reference stills using the existing ASTER scene layers.
// node tools/plates.cjs <hud-motion-studies checkout>
const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),path=require('path');
const repo=path.resolve(process.argv[2]);
process.chdir(path.join(__dirname,'..'));
const layers=[
 ['軌道上の展望室','deck'],
 ['三人の朝食','coffee'],
 ['二人の当直','deck','reika .29 .97 .07','mio .7 1.07 .01'],
 ['風を待つ','sun'],
 ['陽の昇る場所','lounge'],
 ['言葉の続き','lounge','reika-smile .65 1.51 .018'],
 ['朝一番の通信','hangar','sera .27 .96 .07','mio-smile .61 .9 .13'],
 ['第十二格納庫','hangar'],
 ['遠い灯台','bay','mio .32 1.5 .025'],
 ['両手に花','hall','sera-smile .76 1.18 .03','reika .29 1.24 .025'],
 ['灯台の明かり','bay'],
 ['夕陽のなかで','hangar','sera .33 1.62 .04'],
 ['青の向こう側','deck','mio-smile .62 1.24 .09'],
 ['重なる軌道','hall'],
 ['約束の場所','lounge','mio .49 .93 .095','reika-smile .22 .98 .05','sera-smile .81 1.04 .03'],
 ['白い肩章','deck','reika .37 1.15 .07'],
 ['日没まで','bay','sera-smile .74 1.15 .05'],
 ['休憩時間','lounge','sera .27 1.17 .03','mio-smile .72 1.21 .06'],
 ['出迎え','hall','mio .32 .82 .16'],
 ['帰還報告','hangar','reika-smile .32 .95 .08','sera .68 1.08 .04'],
 ['眠らない街','bay','reika .69 1.6 -.012'],
 ['明日もここで','deck','sera-smile .52 .94 .08','mio .23 1.03 .06','reika .82 1.12 .012']
];
(async()=>{
 const pics={},data=[];
 const get=async k=>pics[k]??=await loadImage(k==='hall'?'art/hall.webp':repo+'/'+({coffee:'07-integration/art/coffee.webp',sun:'05-first-contact/art/sera.png'}[k]||'06-orbital-system/art/'+k+'.png'));
 for(const [i,[name,bg,...actors]] of layers.entries()){
  const w=1280,h=720,cv=createCanvas(w,h),c=cv.getContext('2d');
  const scene=await get(bg);c.drawImage(scene,0,0,w,h);
  for(const actor of actors){
   const [k,x,scale,y]=actor.split(' '),im=await get(k),hh=scale*h*1.19,ww=hh*im.width/im.height;
   c.drawImage(im,w*x-ww/2,h*y,ww,hh)
  }
  const id='cut'+String(i+4).padStart(3,'0');
  fs.writeFileSync('cuts/'+id+'.webp',cv.toBuffer('image/webp',89));
  data.push({id,name,source:bg==='hall'?8:bg==='coffee'?7:bg==='sun'?5:6,bg,actors:actors.map(k=>k.split(' ')[0].split('-')[0])});
 }
 fs.writeFileSync('plates.json',JSON.stringify(data,null,1))
})().catch(e=>{console.error(e);process.exitCode=1})
