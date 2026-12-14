const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
for(const [font,n] of [['barlow-condensed','Barlow'],['dm-mono','DM Mono'],['inter','Inter']]){
 GlobalFonts.registerFromPath(path.resolve('fonts/'+font+'.ttf'),n)
}
const {Tune:M,makeScene}=Function(['model','scene','panel'].map(k=>fs.readFileSync('src/'+k+'.js','utf8')).join('\n')+'\nreturn {Tune,makeScene}')();
(async()=>{
 const art={};
 for(let f of fs.readdirSync('art').filter(k=>/webp$/.test(k)))art[f.split('.')[0]]=await loadImage('art/'+f);
 const dest=process.env.DST||'reel';fs.mkdirSync(dest,{recursive:true});
 const scene=(w,h)=>{
  const cv=createCanvas(w,h),paint=makeScene(cv,art,createCanvas);
  return (name,p)=>{
   const hits=paint(p,h>w?900:1600,h>w?900*h/w:900);
   fs.writeFileSync(dest+'/'+name+'.jpg',cv.toBuffer('image/jpeg',94));return hits
  }
 };
 const [from,to]=process.argv.slice(2).map(Number);
 const s=M.create();
 if(!Number.isFinite(from)){
  const d=scene(1600,900),m=scene(450,975),sm=scene(450,850);
  s.age=4;s.t=2;s.elapsed=2;
  d('desktop',s);m('portrait',s);sm('short',s);
  for(const [n,k] of ['sound','display','motion'].entries()){
   M.change(s,n);M.category(s,n+1);s.age=s.sceneAge=2;s.elapsed=2;
   d(k,s);sm(k+'-sm',s)
  }
  s.full=true;s.compare=true;d('full',s);m('full-sm',s);
  return
 }
 const frame=scene(1280,720);
 s.muted=false;
 for(let f=0;f<to;f++){
  M.tick(s,1/30);
  const sweep=(start,len,id,a,b)=>{
   if(f>=start&&f<=start+len)M.edit(s,id,a+(b-a)*M.ease((f-start)/len))
  };
  sweep(42,21,'size',100,120);sweep(65,18,'glass',76,48);
  if(f===90)s.compare=true;
  if(f===117)s.compare=false;
  if(f===135){M.category(s,1);M.change(s,0)}
  sweep(161,26,'bgm',45,73);
  if(f===197)M.edit(s,'tone',2);
  if(f===217)M.category(s,2);
  sweep(240,18,'bloom',54,94);
  if(f===265)M.edit(s,'theme',4);
  if(f===292){M.edit(s,'theme',0);M.category(s,3);M.change(s,2)}
  sweep(322,24,'particles',44,92);sweep(352,20,'parallax',35,92);
  if(f===394){M.save(s);s.notice='設定を保存しました';s.noticeAge=0}
  if(f===429)s.full=true;
  if(f>=from)frame('f'+String(f).padStart(5,'0'),s)
 }
})();
