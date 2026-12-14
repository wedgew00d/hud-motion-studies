const fs=require('fs'),path=require('path'),{once}=require('node:events');
const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const {Film:F,Lens}=require('./core.cjs').load(['src/lens']);
for(let [key,name] of [['barlow-condensed','Barlow'],['dm-mono','DM Mono']])GlobalFonts.registerFromPath(path.resolve('fonts/'+key+'.ttf'),name);
const dest=process.argv[2],preview=process.argv.includes('--proof'),thumb=process.argv.includes('--thumb');
const doc=F.clean(),surf=createCanvas(1280,720),mini=createCanvas(288,162),board=createCanvas(920,1040);
(async()=>{
 const art={};
 for(let f of fs.readdirSync('art'))if(f.endsWith('.webp'))art[f.slice(0,-5)]=await loadImage('art/'+f);
 const painter=Lens(createCanvas,art);
 if(thumb)fs.mkdirSync('thumb',{recursive:true});
 const picks=[1.56,7.05,12.4,16.95,19.34,24.83,29.67,33.68];
 for(let n=0;n<864;n++){
  const t=n/24,idx=picks.findIndex(x=>Math.round(x*24)===n);
  if(preview&&idx<0)continue;
  const plate=t>=5.8&&t<17.6?await loadImage(path.join(dest,'gl',String(n-140).padStart(4,'0')+'.jpg')):null;
  if(idx>=0&&thumb){
   painter.draw(surf,t,doc,{plate,sub:false});
   const g=mini.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(surf,0,0,288,162);
   fs.writeFileSync('thumb/'+idx+'.jpg',mini.toBuffer('image/jpeg',86))
  }
  painter.draw(surf,t,doc,{plate});
  if(preview){
   fs.writeFileSync(path.join(dest,'frame'+idx+'.jpg'),surf.toBuffer('image/jpeg',93));
   board.getContext('2d').drawImage(surf,idx%2*460,Math.floor(idx/2)*260,459,259)
  }
  else if(!process.stdout.write(surf.toBuffer('image/jpeg',95)))await once(process.stdout,'drain')
 }
 if(preview)fs.writeFileSync(path.join(dest,'board.jpg'),board.toBuffer('image/jpeg',92))
})();
