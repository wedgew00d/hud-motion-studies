 // NEXUS shares the camera, fonts and interaction plane with the novel player.
 // Single-person plates are portraits until that route's event has actually appeared.
 const covers=['aster',...cast.slice(0,3).map(p=>p.id)];
 function portrait(i,x,y,w,h,scale=1){
  const pic=art[cast[i].id+'-portrait'],f=faces[i],k=scale*w/pic.width;
  c.drawImage(pic,x+w*.5-f.x*k,y+h*.41-(f.eye[1]+f.eye[3]/2)*k,pic.width*k,pic.height*k)
 }
 const palette=['','#76eeff','#ff94b2','#ffc27a','#c0acff'];
 function dial(cx,cy,r,col){
  at(cx,cy,()=>{
   for(const radius of [r,r+9,r-35,r-48])dot(0,0,radius,col+'35',1.05);
   for(let j=0;j<120;j++){
    const ang=j*TAU/120;
    const len=j%10===0?22:j%5===0?12:4,cs=cos(ang),sn=sin(ang);
    line(cs*(r-4),sn*(r-4),cs*(r-4-len),sn*(r-4-len),j%10===0?col+'b9':col+'55',j%10===0?2:1);
    if(!(j%10))diamond(cs*(r+9),sn*(r+9),3,col+'a1')
   }
   at(0,0,()=>{
    dot(0,0,r-35,col+'98',1.8,-1,.8);dot(0,0,r-35,col+'9b',2.4,1.7,2.1);
    star(r-35,0,7,col);flare(r-35,0,50,col,.55)
   },1,1,t*.083-1.12);
   at(0,0,()=>{dot(0,0,r+34,col+'67',1.8,0,TAU);star(r+34,0,8,gold)},1.52,.29,-.41)
  })
 }
 function keyArt(h,j){
   const asset=art[covers[j]],motion=fx.motion?fx.parallax/35:0;
   if(!j){
    const iw=(m?1170:1640)*(1+motion*.008*sin(t*.29)),ih=asset.height*iw/asset.width;
    const x=(m?W-iw+30:(W-iw)/2)+motion*(4*cos(t*.2)-h.px*9);
    c.drawImage(asset,x,m?H*.055:-4,iw,ih);
    if(m)rect(0,H*.055-1,W,120,grad(0,H*.055,0,H*.055+120,[0,'#03112c'],[1,'#03112c00']));
    return
   }
   if(!Keeps.library(s).cg[j-1]){
     cover(routes[j-1].bg,X,Y,.5,.5,1.06,.77);
     const col=cast[j-1].color;
     light(m?X:1060,348,654,612,col,.38);
     actor(j-1,(m?X:1060)-h.px*13*motion,m?H*.19:288,m?.93:1.1,1,0);
     return
   }
   const w=m?W:1254,hh=m?H*.498:888,centre=m?W*.50:W-532;
   const scale=max(w/asset.width,hh/asset.height)*(1+motion*(.024+.009*sin(t*.32)));
   const sw=asset.width*scale,sh=asset.height*scale;
   const eye=j?cast[j-1].eye:[.502,.258];
   const x=m?K(centre-eye[0]*sw,W-sw,0):j?min(W-sw,1100-sw*eye[0]):centre-sw*.5;
   const y=m?min(0,H*.18-sh*eye[1]):min(0,290-eye[1]*sh);
   c.drawImage(asset,x+motion*(4*cos(t*.29)-h.px*20),y-6+motion*(5*sin(t*.38)-h.py*10),sw,sh)
 }
 function plates(h,col){
  const lib=Keeps.library(s);
  const w=m?151:119,height=m?78:58,gap=m?16:13;
  const x=m?(W-4*w-3*gap)/2:W-60-4*w-3*gap,by=m?H*.484:H-109;
  for(let i=0;i<4;i++){
   const k=i===h.plate,id='plate'+i,b=x+(w+gap)*i,p=bevel(b,by,w,height,8);
   const u=art[covers[i]],v=i?cast[i-1].eye:[.50,.258],scale=w/u.width;
   clip(p,()=>{
    rect(b,by,w,height,'#081b38');
    if(i&&!lib.cg[i-1])portrait(i-1,b,by,w,height,1.24);
    else if(!i)c.drawImage(u,b-.275*w,by,w*1.275,u.height*scale*1.275);
    else c.drawImage(u,b,by+height*.39-u.height*scale*v[1],w,u.height*scale);
    if(!k&&hot!==id)rect(b,by,w,height,'#05142d70')
   });
   path(p,k?col:hot===id?white:'#a1c0de91',k?2:1.3,true);
   if(k){line(b,by+height+6,b+w-12,by+height+6,col,2);flare(b+w*.39,by+height+6,63,col,.88)}
   hit(id,'タイトルの絵　'+(i?cast[i-1].name:'夜明けの三人'),b-5,by-8,w+10,height+18)
  }
  if(!m){
   txt('KEY VISUAL',x-27,by+14,13.5,white,mono,2,'right');
   txt(num(h.plate+1)+'  /  04',x-26,by+43,19,col,mono,1.2,'right')
  }
 }
 function home(h){
  const pause=h.page==='pause',tone=palette[fx.theme]||[gold,'#ffafbd',ice,'#ffd091'][h.plate];
  t=h.time;const x=m?48:76,y=m?79:59,dy=m?H*.414:212;
  if(pause){
   shot();
   rect(0,0,W,H,'#01081952')
  }else{
   rect(0,0,W,H,'#03112c');
   if(h.previous!==null&&h.blend<1)keyArt(h,h.previous);
   a(h.previous===null?1:S(h.blend),()=>keyArt(h,h.plate));
   if(h.blend<1)flare(W*(1-h.blend),H*.39,470,tone,.44*sin(h.blend*PI))
  }
  if(m){
   rect(0,0,W,H,grad(0,0,0,H,[0,'#020819da'],[.12,'#010a1800'],[.263,'#010b1900'],[.412,'#020c23d7'],[.492,'#040b1a'],[1,'#020717']));
   light(358,H*.66,835,650,'#3175db',.16)
  }else{
   rect(0,0,W,H,grad(0,0,W,0,[0,'#040b1b'],[.147,'#060e20e3'],[.269,'#040e20a9'],[.344,'#0711274e'],[.405,'#0912230a'],[.66,'#030a1500'],[1,'#030a150c']));
   rect(0,0,W,H,grad(0,0,0,H,[0,'#0107169f'],[.16,'#01061100'],[.64,'#02091800'],[.89,'#04112cb0'],[1,'#010618fc']));
   light(283,285,550,650,'#1e6fc3',.26);
   a(.51,()=>dial(239,299,332,tone));
   line(43,96,43,H-86,ice+'49');diamond(43,101,4,gold);cross(43,H-86,5,ice)
  }
  if(m)a(.45,()=>dial(X-183,dy,253,tone));
  for(let [u,v,r,b] of dust){
   if(b>fx.particles/65)continue;
   const yy=((v+1-(t*.013*b)%1)%1)*H;
   if((m&&yy<H*.34)||(!m&&u>.41&&yy<H*.57))continue;
   const op=.54+.33*sin(u*65+t*1.7);
   star(u*W,yy,1.5+r*2,opacity(tone,op));if(r>.7)light(u*W,yy,14,14,tone,op*.56)
  }
  emblem(x+25,y,m?1.2:.91);
  txt('FIRST DAWN',x+(m?85:72),y,m?29:23,white,bar,4);
  if(!m){line(348,y-17,336,y+17,tone+'83',1.2);txt('ASTER    /    15',362,y,15,tone,mono,2.8)}
  for(const [j,id] of ['mute','fs'].entries()){
    const cx=W-(m?199:163)+(m?111:84)*j;
    dot(cx,y,m?42:30,'#051124aa');dot(cx,y,m?42:30,hot===id?tone:white+'61',1.35);
    icon(id,cx,y,m?1.76:1.25,hot===id?tone:white);
    hit(id,j?'全画面切替':s.muted?'音をオンにする':'消音する',cx-(m?53:39),y-(m?52:39),m?106:78,m?104:78)
  }
  const record=Keeps.library(s);
  const labels=Nexus.rows(h),left=m?75:x,bw=m?750:493;
  if(!pause){
   const xx=m?X-255:x+3;
   title('ASTER',xx,dy-(m?46:18),m?118:116,white,'Georgia,"Times New Roman",serif',m?24:23,400,h.age+.04);
   const sy=dy+(m?44:70);
   const extra=m?9:10;
   title(E.title,xx+(m?33:4),sy,m?47:43,white,serif,extra,600,h.age+.035);
   line(xx,sy-44,xx+455,sy-44,grad(xx,0,xx+455,0,[0,tone+'00'],[.48,tone],[1,tone+'00']),1.2);
   flare(xx+190+56*sin(.61*t),sy-44,182,tone,.96);star(xx+190+56*sin(.61*t),sy-44,10,white);
   if(!m)txt(E.phases[0][1].split('').join('  '),xx+8,sy+55,14,tone,mono,2.72);
   plates(h,tone)
  }else{
   title('PAUSE',left,dy-31,85,white,bar,8,700,h.age+.1);
   txt('SCENE  '+num(n.phase+1)+'   /   '+phases[n.phase][3],left+3,dy+43,m?24:17,gold,mono,2);
   txt(n.phase===2?routes[n.route].chapter:phases[n.phase][0],left+3,dy+91,m?37:29,white,serif,3);
  }
  const top=m?pause?dy+147:H*.484+118:pause?333:377;
  const gap=m?(H-top-123)/labels.length:pause?58:62;
  const height=min(m?108:60,gap-(m?10:8));
  for(let [j,id] of labels.entries()){
    const [jpLabel,en]=Nexus.options[id],sel=h.cursor===j,deny=Nexus.disabled(h,id);
    const cy=top+j*gap+height/2,ly=cy-height/2;
    const enter=fx.motion&&fx.kinetic?S(h.age+.145,j*.036,.29+j*.036):1;
    const xx=left-21*(1-enter),ink2=sel?'#09142a':white;
    a((deny?.43:1)*(.36+.64*enter),()=>{
     if(sel){
       const u=fx.motion?S(h.stamp,0,.27):1;
       path([[xx,ly],[xx+bw,ly],[xx+bw-25,ly+height],[xx,ly+height]],grad(xx,0,xx+bw,0,[0,tone],[.59,'#fff8e8'],[1,tone]));
       rect(xx-8,ly,3,height,white);flare(xx+bw*(.22+.58*u),ly,119,tone,.72);
       for(let i=0;i<3;i++)line(xx+bw-1+i*7,ly+height,xx+bw+23+i*7,ly,tone,1.65)
     }else{
       rect(xx,ly,bw,height,grad(xx,0,xx+bw,0,[0,'#23436371'],[.91,'#070c20b7'],[1,'#070c2000']));
       line(xx,ly+height,xx+bw-19,ly+height,white+'3a',1)
     }
     const l=xx+(m?46:35);
     txt(num(j+1),l,cy,m?23:16,sel?ink2:tone,mono,1,'center');
     line(l+(m?43:29),cy-11,l+(m?36:23),cy+11,sel?'#07122173':white+'68',1.3);
     txt(jpLabel,xx+(m?115:89),cy,m?33:24,ink2,jp,m?4:2.9);
     const counter=id==='cg'?record.cg.filter(Boolean).length+' / 4':id==='memory'?(record.complete?'EX':record.memory.filter(Boolean).length+' / 6'):'';
     if(counter)txt(counter,xx+bw-(m?235:179),cy,m?22:16,sel?ink2:tone,mono,.7,'right');
     txt(en,xx+bw-(m?86:68),cy,m?21:15,sel?ink2:fog,mono,1.6,'right');
     if(sel)diamond(xx+bw-39,cy,6,ink2,1.7)
    });
    if(!deny)hit(id,jpLabel,left,ly,bw,height+3)
  }
  const fy=H-(m?54:44);
  const count=Player.endings(s).length;
  txt('ENDINGS',left,fy,m?20:15.5,fog,mono,2);
  txt(num(count)+' / 06',left+(m?129:104),fy,m?22:16.5,tone,mono,1);
  for(let i=0;i<6;i++){
   const xx=left+(m?297:215)+i*(m?34:25),col=cast[floor(i/2)].color;
   if(record.memory[i]){star(xx,fy,m?11:7,col);light(xx,fy,30,30,col,.52)}
   else diamond(xx,fy,m?8:5.8,col+'91',1.35)
  }
  txt('v0.1.0',left+bw-17,fy,m?20:14.5,fog,mono,1.2,'right');
  if(h.modal){
   hits=[];const fresh=h.modal==='new',w=750,l=X-w/2,q=Y-180;
   rect(0,0,W,H,'#020611c9');const pts=bevel(l,q,w,360,21);path(pts,'#0a182d');path(pts,gold,1.7,true);
   flare(X,q,220,tone,.7);
   txt(fresh?'NEW GAME':'RETURN TO TITLE',X,q+62,31,gold,bar,4,'center');
   txt(fresh?'最初から読みますか？':'タイトルに戻りますか？',X,q+133,m?38:32,white,jp,1.8,'center');
   txt(fresh?'「つづきから」の位置が変わります。セーブは残ります。':'今の台詞から「つづきから」で再開できます。',X,q+200,m?23:20,fog,jp,.5,'center');
   button('no','キャンセル',l+42,q+252,313,71);
   button('yes',fresh?'はじめる':'タイトルに戻る',l+395,q+252,313,71,true,gold)
  }
 }
