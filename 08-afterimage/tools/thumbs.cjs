// Pre-bake one small sheet per 25 thumbnails. Full resolution files stay separate.
const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
const catalog=[...'reika mio sera'.split(' ').map(id=>({id})),...require('../plates.json'),...require('../films.json')];
(async()=>{
 for(let k=0;k<Math.ceil(catalog.length/25);k++){
  const w=256,h=144,cv=createCanvas(w*5,h*5),c=cv.getContext('2d');
  for(let n=0;n<25&&k*25+n<catalog.length;n++){
   const i=k*25+n,id=catalog[i].id,im=await loadImage((i<3?'art/':'cuts/')+id+'.webp');
   c.drawImage(im,(n%5)*w,Math.floor(n/5)*h,w,h)
  }
  fs.writeFileSync('thumbs/sheet'+k+'.webp',cv.toBuffer('image/webp',87));
 }
})().catch(e=>{console.error(e);process.exitCode=1})
