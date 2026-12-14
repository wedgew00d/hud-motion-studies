// Optional A/B film. One 8 s scene per performer, 24 fps in both panels.
const {A,T,setup,createCanvas}=require('./art.cjs');
const {GlobalFonts}=require('@napi-rs/canvas');
const fs=require('node:fs'),path=require('node:path'),{once}=require('node:events');
for(const [key,label] of [['barlow-condensed','Barlow'],['dm-mono','DM Mono']])
 GlobalFonts.registerFromPath(path.resolve(__dirname,'../fonts/'+key+'.ttf'),label);
const dst=createCanvas(1280,720),g=dst.getContext('2d'),lane=createCanvas(638,548).getContext('2d');
const jp='"Noto Sans CJK JP",sans-serif',mono='"DM Mono",monospace',white='#f3f9ff',cyan='#86edff',gold='#ffd28c';
function txt(str,x,y,n,color=white,font=jp,align='left'){
 g.font=n+'px '+font;g.fillStyle=color;g.textAlign=align;g.fillText(str,x,y);return g.measureText(str).width
}
function box(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
function cut(i,res,show,t){
 const c=A.cast[i],accent=c.color;
 box(0,0,1280,720,'#070e1b');
 txt('A S T E R    /    S T U D Y   1 8',28,22,11,cyan,mono);
 txt('PERFORMANCE',27,54,34,white,'Barlow');
 txt('0'+(i+1)+'    /    '+c.en+'  '+c.last,234,42,17,accent,mono);
 txt(c.name+'　 /　 '+c.scene,1252,43,20,white,jp,'right');
 box(0,66,1280,1,'#36425c');
 for(let j=0;j<2;j++){
  const x=j*642,s=show.takes[j],p=A.pose(s,t,show.length),tint=j?cyan:gold;
  T.render(lane,res,accent,p,t,show.length,{split:true});
  g.drawImage(lane.canvas,x,67);
  box(x+23,90,5,17,tint);txt('TAKE '+(j?'B':'A'),x+40,105,17,tint,mono);
  txt(c.takes[j][1],x+128,104,15);
  txt(s.wait.toFixed(2)+' s',x+608,105,16,tint,mono,'right');
  txt('YOU   /   ',x+30,528,14,tint,mono);txt(c.takes[j][0],x+112,528,19,white);
  const w=A.revealed(s,t);
  txt(s.line,x+28,575,28,'#8194b1');
  txt([...s.line].slice(0,w).join(''),x+28,575,28,white);
  box(x,615,638,1,'#35425c');
  txt(p.state,x+30,651,16,tint);
  txt('LIP   '+(p.v<0?'-':'AIUEO'[p.v]),x+30,678,13,'#a3b7da',mono);
  const step=480/show.length,base=x+128;
  for(let k=0;k<show.length*10;k++){
   box(base+step*k/10,634,1,k%10?4:9,'#58708b')
  }
  box(base+step*.5,648,step*s.wait,12,'#4d5c77');
  for(let q of s.seq)if(q.v>=0){
   for(let k=0;k<4;k++){
    const a=([1,.46,.58,.8,.84][q.v])*[8,15,18,9][k];
    box(base+step*q.in+step*(q.out-q.in)*k/4,656-a*.5,1.6,a,tint)
   }
  }
  for(let [a,b] of s.smiles)box(base+a*step,676,(b-a)*step,6,'#ff9fb6');
  for(let [a,b] of s.blinks)box(base+a*step,676,Math.max(3,(b-a)*step),6,'#ab9dff');
  box(base+step*t,636,1.6,52,white);box(base+step*t-2,631,6,6,white)
 }
 if(t<.28||t>7.68){
  const p=1-A.pulse(t,.24,7.7,.24,.30);
  box(0,0,1280,720,'rgba(4,10,19,'+p+')');box(0,60+600*p,1280,1,'rgba(118,224,255,'+(p*(1-p)*2)+')')
 }
}
(async()=>{
 const proof=process.argv[2];
 for(let i=0;i<3;i++){
  const res=await setup(i),show=A.pair(i,A.defaults()[i]);
  if(proof){cut(i,res,show,i?2:5.45);fs.writeFileSync(proof+'/'+i+'.jpg',dst.toBuffer('image/jpeg',92));continue}
  for(let n=0;n<192;n++){
   cut(i,res,show,n/24);
   if(!process.stdout.write(dst.toBuffer('image/jpeg',95)))await once(process.stdout,'drain')
  }
 }
})();
