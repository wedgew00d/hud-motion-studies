const {Archive:A,createCanvas,load,Painter,Studio:S}=require('./render.cjs'),fs=require('node:fs');
(async()=>{
 const W=2784,w=528,h=w*9/16,H=140+(h+75)*Math.ceil((A.items.length+4)/5);
 const sheet=createCanvas(W,H),c=sheet.getContext('2d'),art=await load();
 const orange='#ff9757',white='#f5f7ff',muted='#9cabbf',jp='"Noto Sans CJK JP",sans-serif';
 const text=(t,x,y,font,color=white,align='left')=>{c.textAlign=align;c.fillStyle=color;c.font=font;c.fillText(t,x,y)};
 c.fillStyle='#0c0f16';c.fillRect(0,0,W,H);
 for(let i=0;i<3;i++){c.fillStyle=orange;const x=40+i*21;c.beginPath();for(let p of [[0,77],[18,40],[32,40],[14,77]])c.lineTo(x+p[0],p[1]);c.fill()}
 text('MOTION ARCHIVE',137,80,'700 60px Barlow');
 text('HUD MOTION STUDIES   /   16.8',578,74,'25px "DM Mono"',orange);
 text(A.sources.length+' STUDIES    /    '+A.items.length+' CLIPS    /    6–36 SEC @ 24 FPS',W-40,74,'22px "DM Mono"',muted,'right');
 const tile=createCanvas(1056,594),render=Painter(tile,art,createCanvas);
 const scenes=[[64,'全球','ORBIT'],[150,'降下','DESCENT'],[274,'磁気嵐','ION STORM'],[399,'地表','SURFACE'],[530,'港湾','HARBOR']];
 const strip=scenes.map(([pos,name,en])=>({...A.byId.theater,pos,name,en}));
 const all=[...strip,...A.items.filter(f=>f.id!=='theater')];
 for(let [index,f] of all.entries()){
   const x=40+(index%5)*(w+16),y=118+Math.floor(index/5)*(h+75);
   const at=f.pos??f.still??({theater:274,type:29,select:74,wipe:36,cut:34,call:60,beat:74,bell:66,head:37})[f.id]??53;
   const opt=S.preset(f.id);
   if(f.id==='theater'&&process.env.PLATES){
    const frame=await require('@napi-rs/canvas').loadImage(process.env.PLATES+'/'+String(at).padStart(4,'0')+'.jpg');
    opt.run={url:'cache',film:()=>frame}
   }
   render(f,at,opt);
   c.drawImage(tile,x,y,w,h);c.strokeStyle='#3d4452';c.lineWidth=1;c.strokeRect(x+.5,y+.5,w-1,h-1);
   text(f.study,x+2,y+h+38,'22px "DM Mono"',orange);
   text(f.name,x+72,y+h+38,'700 21px '+jp);
   text(f.en,x+w-4,y+h+38,'19px "DM Mono"',muted,'right');
   await new Promise(r=>setImmediate(r))
 }
 fs.writeFileSync(process.argv[2]||'Motion-Archive-v020.jpg',sheet.toBuffer('image/jpeg',93))
})();
