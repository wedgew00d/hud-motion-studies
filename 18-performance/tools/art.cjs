const {createCanvas,loadImage}=require('@napi-rs/canvas');
const A=require('../src/score.js'),T=require('../src/stage.js'),fs=require('node:fs'),path=require('node:path');
async function setup(i){
 const {id,bg}=A.cast[i];
 const arr=await Promise.all([id+'-portrait',id+'-smile',bg].map(k=>loadImage(path.join(__dirname,'../art/'+k+'.webp'))));
 return T.prep(createCanvas,...arr,i)
}
async function proof(){
 const g=createCanvas(1200,792).getContext('2d');
 for(let i=0;i<3;i++){
 const res=await setup(i);
 const {takes,length}=A.pair(i,A.defaults()[i]);
 const s=takes[1];
 for(let [j,t] of [0,1.024,s.focus+.089,s.end+.65].entries()){
  const c=createCanvas(860,900).getContext('2d');
  T.render(c,res,A.cast[i].color,A.pose(s,t,length),t,length,{split:true});
  g.drawImage(c.canvas,252,210,356,313,300*j,264*i,300,264)
 }
 if(!i){
  const c=createCanvas(912,518).getContext('2d');
  T.render(c,res,A.cast[i].color,A.pose(s,s.end,length),s.end,length);
  fs.writeFileSync(process.argv[2]+'/mio.jpg',c.canvas.toBuffer('image/jpeg',90))
 }
 }
 fs.writeFileSync(process.argv[2]+'/face.jpg',g.canvas.toBuffer('image/jpeg',95))
}
if(require.main===module)proof()
module.exports={A,T,setup,createCanvas};
