const {createCanvas,loadImage}=require('@napi-rs/canvas');
const fs=require('fs');
module.exports=async function mode(kind,w=1280,h=720){
 const root='modules/'+kind+'/',art={};
 const [names,exports]=({
   cg:['archive canvas rail interface index projector','[Archive,makePainter]'],
   config:['model scene panel','[Tune,makeScene]'],
   memory:['memory canvas shots theater gallery player','[Memory,makePainter]']
 })[kind];
 const src=names.split(' ').map(f=>fs.readFileSync(root+'src/'+f+'.js','utf8')).join('\n');
 const [M,build]=Function('RECORDS',src+'\nreturn '+exports)(kind==='cg'?['plates','films'].flatMap(name=>JSON.parse(fs.readFileSync(root+name+'.json'))):[]);
 for(const folder of kind==='cg'?['art','thumbs']:['art']){
  for(let f of fs.readdirSync(root+folder).filter(k=>/webp$/.test(k)))art[f.split('.')[0]]=await loadImage(root+folder+'/'+f)
 }
 const cv=createCanvas(w,h),draw=build(cv,art,createCanvas);
 const p=kind==='cg'?{...M.prefs(),film:true,x:1,goal:1,grid:false,blend:0,open:0,mix:0,zoom:1,ox:0,oy:0,t:3,px:0,py:0}:M.create();
 const write=(name,sec)=>{
   if(kind==='cg'){
    p.t=3+sec;p.grid=sec>.65;p.blend=M.S(sec,.65,1.22)
   }else if(kind==='config'){
    if(sec>=.81&&!p.draft.unread)M.edit(p,'unread',1);
    if(sec>1.6&&p.draft.size<120)M.edit(p,'size',p.draft.size+5);
    M.tick(p,1/24)
   }else{
    if(sec>.66&&p.screen==='menu')M.browse(p,true);
    M.tick(p,1/24)
   }
   if(!name)return [];
   const hits=draw(p,h>w?900:1600,h>w?h/w*900:900);
   if(name)fs.writeFileSync(name+'.jpg',cv.toBuffer('image/jpeg',94));
   return hits
 };
 return {write,draw,M,p}
};
