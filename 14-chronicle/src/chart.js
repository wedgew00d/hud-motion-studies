 // CHRONICLE. A cached polar survey carries thin projected traces. Control positions stay fixed.
 let water=null;
 function survey(){
  if(water)return water;
  water=surface(1632,1020);
  const q=c;c=water.getContext('2d');c.scale(1.2,1.2);
  let r=541;const rnd=()=>((r=(r*1664525+1013904223)>>>0)/4294967296);
  const tint='#70c5ff',w=1360;
  // Perspective projection of a time grid and the curved wavefront of the recording.
  function point(x,z,amp=0){
   const p=670/(z+750);
   return [563+x*p,39+(545-amp)*p-x*.067*p]
  }
  for(let j=-33;j<=33;j++){
   const col=opacity(tint,j%5?.11:.25);
   path([point(j*57,3800),point(j*57,-370)],col,.8)
  }
  for(let j=-5;j<56;j++){
   path([point(-2270,j*69),point(2170,j*69)],opacity(tint,j%5?.105:.28),.74);
   for(let i=-25;i<26;i++){
    const [x,y]=point(i*57,j*69);
    if(x<0||x>w||y>850)continue;
    if(i%5===0&&j%5===0)cross(x,y,3.2,'#b3ddfc90',.9);else rect(x,y,1.4,1.4,'#b4e2ff59')
   }
  }
  for(let j=0;j<45;j++){
   const zs=96+j*26;
   let p=[];
   for(let i=-140;i<137;i++){
    const x=i*12,h=99*sin(.006*x+zs*.003)+45*sin(.012*x-.007*zs)+26*cos(.026*x+.013*zs)+15*sin(.058*x-.009*zs);
    const [u,v]=point(x,zs,h);
    p.push([u,v]);if(rnd()<.08)rect(u,v,1.9,1.15,'#86cfff70')
   }
   path(p,opacity(tint,j%7?.078:.24),j%7?.82:1.45)
  }
  for(let i=0;i<1250;i++){
   const x=rnd()*w,y=rnd()*850,k=rnd();
   rect(x,y,.64+1.7*k,.65+k,'#d1ebff'+(28+floor(109*rnd())).toString(16));
   if(k>.982)star(x,y,k*3,'#d7ecff94')
  }
  at(435,462,()=>{
   for(let [i,r] of [122,153,198,372,391,397,548,627,648,803,836].entries()){
    dot(0,0,r,opacity(tint,i%3?.23:.41),.95);
    if(i%2)for(let a=0;a<180;a++){
      const ang=a*PI/90,L=a%5?5:16;
      line(cos(ang)*r,sin(ang)*r,cos(ang)*(r+L),sin(ang)*(r+L),opacity(tint,a%5?.38:.66),1.05)
    }
   }
  },1,.58,-.16);
  c=q;return water
 }
 function drawChart(h){
  const g=h.map,C=Chronicle,k=C.info(g,s),ix=g.index,r=k.r;
  t=g.t;
  const colors=['#ff839f','#62eaff','#ffb35d'],aqua='#78e9ff',dawn='#ffdd9f';
  const tint=i=>i===0?dawn:i===1?aqua:colors[C.branch(i)];
  const tone=tint(ix),drift=fx.motion?fx.parallax/35:0;
  const age=fx.motion?h.age:3,enter=S(age,0,.89),move=S(g.age,0,.49);
  const mapY=m?H*.328:448,spread=m?min(258,H*.143):209;
  const pos=[[116,mapY],[343,mapY]];
  for(let j=0;j<3;j++)pos.push([648,mapY+(j-1)*spread]);
  for(let j=0;j<6;j++)pos.push([933,mapY+(floor(j/2)-1)*spread+(j%2?1:-1)*spread*.234]);
  const sx=m?.84:1,ex=m?0:2;
  function target(i,nm,x,y,w,b){hit('node'+i,nm,ex+x*sx,y,w*sx,b)}
  const region=m?mapY+spread+136:803;
  const x0=m?0:1060,photoY=m?region+8:0;
  const shade=grad(0,0,0,H,[0,'#020916'],[.36,'#0a2043'],[.72,'#020e22'],[1,'#010819']);
  rect(0,0,W,H,shade);
  const bg=art.hall,by=mapY-405;
  a(.55,()=>c.drawImage(bg,-166,by,1560,850));
  rect(0,0,W,region,grad(0,0,0,region,[0,'#030916'],[.18,'#0611266b'],[.61,'#00041528'],[.91,'#02071b94'],[1,'#030a17']));
  const dx=h.px*drift,dy=h.py*drift;
  const z=m?1.18:1.04;
  a(.79,()=>c.drawImage(survey(),-112*sx+dx*27,mapY-450*z+dy*24,1360*sx,850*z),'lighter');
  light(342*sx,mapY,600,270,'#086ff6',.50);
  light(734*sx,mapY-spread,361,170,'#ff337c',.25);
  light(688*sx,mapY+spread,411,159,'#ff7d21',.19);
  // The upper edge of the deck refracts into a thin field of moving points.
  rect(0,0,1080*sx,mapY-200,grad(0,0,0,mapY-200,[0,'#030919b9'],[.45,'#03091987'],[1,'#03091900']));
  light(400*sx,mapY-249,562,106,'#0873ff',.3);
  for(let [u,v,b,f] of dust){
   if(f>fx.particles/55)continue;
   const x=u*1140*sx+dx*b*57,y=mapY+((v+1-t*.009*b%1)%1-.5)*673+dy*b*46;
   const col=y<mapY-114?colors[0]:y>mapY+108?colors[2]:aqua;
   if(b>.6)light(x,y,11,10,col,.38);
   star(x,y,1+2.5*b,opacity(white,.65+.24*sin(t*1.9+u*12)))
  }
  function poster(i){
    const item=C.info(g,s,i),j=item.r;
    const person=j>=0?j:i===1?1:0,subject=cast[person];
    const useCG=i<2||s.read.has('r'+j+'.1')||item.seen;
    const pic=art[subject.id+(useCG?'':'-portrait')];
    const left=m?0:971,ww=W-left,hh=m?H-photoY:H;
    const pts=m?[[0,photoY+25],[W,photoY-3],[W,H],[0,H]]:[[1060,0],[1600,0],[1600,900],[976,900]];
    clip(pts,()=>{
     rect(left,photoY,ww,hh,'#040c21');
     if(!useCG){
      const img=art[['lounge','deck','hangar'][j]];
      c.drawImage(img,left-300,photoY,ww+600,hh);
      rect(left,photoY,ww,hh,'#06132964')
     }
     const destX=m?W*.692:1340,eyeY=photoY+(m?hh*.30:270);
     const [fx0,fy0]=useCG?subject.eye:[faces[person].x/pic.width,(faces[person].eye[1]+60)/pic.height];
     const iw=(useCG?(m?1440:1850):(m?784:986))*(1+drift*(.007*cos(t*.59)+.025*(1-move)));
     const ih=iw*pic.height/pic.width;
     const px=destX-iw*fx0-dx*15,py=min(photoY-4,eyeY-ih*fy0+dy*11);
     c.drawImage(pic,px,py,iw,ih);
     rect(left,photoY,ww,hh,grad(left,0,W,0,[0,'#030b1c'],[m?.32:.17,'#030b1c91'],[m?.62:.47,'#020b1a00'],[1,'#01061814']));
     rect(left,photoY,ww,hh,grad(0,photoY,0,photoY+hh,[0,'#000715bc'],[.2,'#02081705'],[.366,'#01071a00'],[.55,m?'#040c1e39':'#020b1adf'],[.77,'#030b1cf4'],[1,'#020812']));
     if(m)rect(left,photoY,ww,hh,grad(0,0,710,0,[0,'#020b20f1'],[.52,'#02091ae6'],[1,'#07132900']));
    })
  }
  if(move<1)poster(g.prev);
  a(move,()=>poster(ix));
  if(!m){
   line(1070,100,1003,812,grad(0,100,0,812,[0,tone+'00'],[.17,tone+'75'],[.79,tone+'b0'],[1,tone+'00']));
   const sy=130+607*((t*.094)%1);flare(1070-(sy-100)*.094,sy,66,tone,.65);
   if(move<1)flare(1321,151+move*457,352,tone,.82*sin(move*PI))
  }
  // Use the same routing function for the luminous stroke, dashed guide and travelling pulses.
  function trace(i){
   const parent=C.up(i),[x1,y1]=pos[parent],[x2,y2]=pos[i];
   const x=x1+(i>4?103:0),b=x2-(i>=2&&i<5?105:0),len=b-x;
   const my=i>1&&C.branch(i)===r,lead=my&&(ix===i||C.up(ix)===i)||i===1;
   const active=g.seen[i],col=tint(i),gain=lead?1:active?.87:.62;
   const end=S(age,.07+(i>=5?.38:i>=2?.18:0),i>=5?1.19:i>=2?.87:.55);
   const coord=(u,l=0)=>{
    const v=u*u*(3-2*u),en=sin(u*PI);
    return [x+len*(u+.067*sin(TAU*u)),M(y1,y2,v)+l*en]
   };
   const sample=(l,start,finish,step=28)=>{
    const pts=[];for(let j=0;j<=step;j++)pts.push(coord(M(start,finish,j/step),l));return pts
   };
   const center=sample(0,0,1);
   path(center,col+'38',1.4);
   if(!end)return;
   a(gain,()=>{
    const mid=sample(0,0,end);
    if(fx.glow){
     path(mid,col+'17',17);path(mid,col+'47',6)
    }
    for(const d of [-9,-5,6,11])path(sample(d,0,end),opacity(col,active?.46:.3),.92);
    if(!active&&!lead)save(()=>{c.setLineDash([6,5]);path(mid,col,1.8)});
    else path(mid,active?white:col,active?3.05:2);
    for(let j=0;j<5;j++){
      const u=(t*.25+j*.216+i*.074)%1;
      if(u>end)continue;
      const [px,py]=coord(u,j===0?0:sin(j*11)*9);
      if(!j||j===2){
        path(sample(0,max(0,u-.078),u,5),white,1.75);light(px,py,22,19,col,.75);
        if(!j)flare(px,py,37,col,.77)
      }
      dot(px,py,j?1.52:2.47,white)
    }
   })
  }
  const selected=ix;
  function chase(i){
   if(!fx.motion)return;
   let here=i,segments=[];
   while(here>0){segments.unshift(here);here=C.up(here)}
   const u=S(g.age,0,1.07)*segments.length;
   if(!segments.length||u>=segments.length)return;
   const d=segments[floor(u)],b=C.up(d),[x,y]=pos[b],[X1,Y1]=pos[d],f=u%1;
   const px=M(x+(d>4?103:0),X1-(d>=2&&d<5?105:0),f+.067*sin(TAU*f)),py=M(y,Y1,S(f));
   flare(px,py,140,tint(d),.95);light(px,py,66,65,tint(d),.65);
  }
  at(ex,0,()=>{
   for(let i=1;i<11;i++)trace(i);
   chase(ix);
   for(let i=0;i<2;i++){
    const [x,y]=pos[i],col=tint(i),lit=ix===i||hot==='node'+i,rad=i?48:41;
    const entered=g.seen[i];
    const nm=i?'通話選択':'プロローグ';
    if(lit)light(x,y,163,161,col,.33);
    if(i===selected){
     for(let d of [0,.5]){
      const phase=(t*.34+d)%1;
      dot(x,y,rad+18+phase*66,opacity(col,.43*(1-phase)),1.25)
     }
    }
    dot(x,y,rad+8,'#051126d9');
    for(let j=0;j<72;j++){
     const ang=j*TAU/72+sin(t*.29)*.13;
     const rr=rad+10,l=j%6?3:8;
     line(x+cos(ang)*rr,y+sin(ang)*rr,x+cos(ang)*(rr+l),y+sin(ang)*(rr+l),opacity(col,j%6?.59:.85),j%6?1:2)
    }
    dot(x,y,rad,col+'94',1.58);dot(x,y,rad-6,col+'42',1.2);
    at(x,y,()=>{
     for(let j=0;j<3;j++)dot(0,0,rad+3,col,2.5,j*TAU/3,j*TAU/3+.95);
     light(rad+3,0,28,25,col,.87);star(rad+3,0,7,white)
    },1,1,(i?-1:1)*t*.53);
    if(i){
     for(let j=0;j<13;j++){
      const l=3+abs(sin(17*j+t*1.1))*17*sin(PI*(j+1)/14);
      line(x-24+j*4,y-l,x-24+j*4,y+l,col,2.25)
     }
    }else emblem(x,y,.73);
    if(lit)four(x,y,rad*2+46,rad*2+46,14,white,2.1);
    txt(i?'04:56':'04:52',x,y-96,m?31:25,white,mono,1.3,'center');
    txt(nm,x,y+91,m?28:21,white,jp,2,'center');
    txt(i?'CHANNEL':'ORIGIN',x,y+123,m?18:14.5,col,mono,2.6,'center');
    target(i,nm,x-92,y-128,184,273)
   }
   for(let j=0;j<3;j++){
    const i=j+2,[x,y]=pos[i],col=colors[j],who=cast[j],w=m?285:266,b=m?143:125;
    const lit=ix===i||hot==='node'+i,raised=(lit?1.04:1);
    const show=S(age,j*.091+.13,j*.091+.57);
    at(x+15*(1-show),y,()=>{
     const shape=[[-w/2+20,-b/2],[w/2,-b/2],[w/2-20,b/2],[-w/2,b/2]];
     light(-20,0,254,b*1.03,col,lit?.39:.21);
     const face=art[who.id+'-portrait'],base=faces[j],off=j===1?10:0;
     clip(shape,()=>{
      rect(-w/2,-b/2,w,b,'#071021');
      const img=art[['lounge','deck','hangar'][j]];
      a(.66,()=>c.drawImage(img,-w/2,-b/2,w,b));
      const fw=m?441:391,scale=fw/face.width;
      c.drawImage(face,-base.x*scale-39,-(base.eye[1]+base.eye[3]/2)*scale-13+off,fw,face.height*scale);
      rect(-w/2,-b/2,w,b,grad(-w/2,0,w/2,0,[0,col+'33'],[.4,col+'00'],[1,'#070f26e0']));
      rect(-w/2,-b/2,w,b,grad(0,0,0,b/2,[0,'#01051103'],[1,'#010719ef']));
      if(show<1)rect(-w/2+w*show,-b/2,w,b,col)
     });
     path(shape,lit?white:col+'e1',lit?2.1:1.35,true);
     line(-w/2-6,b/2,-w/2+14,-b/2,col,3);
     line(-w/2,b/2+5,-w/2+(g.seen[i]?w-21:58),b/2+5,col,2.1);
     txt(who.name,1,b/2-21,m?26:20.5,white,jp,1.7,'center');
     txt(num(j+1),w/2-20,-b/2+25,25,col,bar,2,'right');
     if(lit)four(0,0,w+20,b+19,12,white,2.3);
     flare(-w/2+40+(w-99)*(.5+.46*sin(t*.69+j)),b/2+3,lit?95:54,col,.72)
    },raised,raised);
    target(i,who.name+'のルート',x-w/2-10,y-b/2-10,w+20,b+20)
   }
   for(let i=5;i<11;i++){
    const [x,y]=pos[i],lit=ix===i||hot==='node'+i,col=tint(i),seen=g.seen[i],size=m?30:25;
    if(lit||seen)light(x,y,84,85,col,.44);
    diamond(x,y,size+8,'#061229');
    diamond(x,y,size+6,col,lit?2:1.2);diamond(x,y,size,seen?col:col+'40',seen?0:1.3);
    if(lit)four(x,y,82,81,11,white,1.8);
    if(seen){star(x,y,13,'#09152c');flare(x+15,y-15,53,col,.76)}
    else{
     dot(x,y-3,6.2,'#d4eaff',2.25,PI,TAU);
     rect(x-8,y-3,16,13,'#e5f3ff');dot(x,y+2,2,ink)
    }
    txt(num(i-4),x+46,y,m?26:18.5,seen?white:col,mono,.6);
    target(i,'結末 '+num(i-4)+'　'+C.info(g,s,i).title,x-44,y-44,140,88)
   }
   const [lx,ly]=pos[g.now],top=ly-(g.now<2?145:g.now<5?89:0);
   if(g.now<5){star(lx,top,7,dawn);line(lx-48,top,lx-12,top,dawn);line(lx+12,top,lx+48,top,dawn)}
   else{star(lx-58,ly,9,dawn);flare(lx-58,ly,44,dawn,.95)}
  },sx,1);
  // Stable foreground labels keep the map usable while the survey moves underneath.
  const top=m?83:72;
  rect(0,0,W,m?192:147,grad(0,0,0,m?192:147,[0,'#010614b9'],[1,'#02081a00']));
  emblem(m?67:83,top,m?1.1:1.01);
  const hx=m?124:139;
  title('CHRONICLE',hx,top-9,m?60:56,white,bar,5.8,700,age+.04);
  txt('航跡記録',hx+1,top+39,m?21:16.5,aqua,jp,5.3);
  txt('ASTER   /   14',hx+(m?161:134),top+39,m?17.5:14,fog,mono,2.9);
  const tally=g.seen.slice(5).filter(Boolean).length;
  const px=m?452:841;
  txt('ENDINGS',px,top-15,m?19:15,white,mono,2.2);
  txt(num(tally),px+(m?112:105),top-16,m?32:28,dawn,mono,.5);
  txt('/ 06',px+(m?155:151),top-13,m?21:18,fog,mono,1.1);
  for(let j=0;j<6;j++){
   const x=px+9+j*32,col=colors[floor(j/2)];
   diamond(x,top+21,7,col,g.seen[j+5]?0:1.35);
   if(j%2===0)line(x+8,top+21,x+24,top+21,col+'79')
  }
  for(const [j,id] of ['mute','fs'].entries()){
    const cx=W-(m?175:174)+(m?106:90)*j;
    dot(cx,top,m?41:31,'#061023ad');dot(cx,top,m?41:31,hot===id?dawn:white+'9c',1.2);
    icon(id,cx,top,m?1.6:1.27,hot===id?dawn:white);
    hit(id,j?'全画面切替':s.muted?'音をオンにする':'消音する',cx-(m?50:41),top-44,m?100:82,88)
  }
  const x=m?43:1095,cap=m?810:444,bot=m?H-142:H-55,bh=m?90:67;
  const barY=m?region+18:475;
  if(m){
   line(21,barY+17,W-21,barY-10,tone,1.65);
   flare(382,barY+6,223,tone,.9)
  }else{
   const tx=533;
   txt('04:59',tx,123,16,white,mono,1.4);
   line(tx+71,122,tx+218,122,ice+'67',1);
   diamond(tx+226,122,4,aqua);
   line(48,768,1009,768,ice+'66');
   for(let j=0;j<=80;j++)line(48+12*j,767,48+12*j,767-(j%10?4:12),ice+(j%10?'5d':'ba'));
   for(let j=0;j<9;j++)txt(j===8?'05:00':'04:'+num(52+j),48+j*120,787,13.4,fog,mono,1,j===8?'right':!j?'left':'center')
  }
  const header=m?barY+79:517;
  const part=ix===0?'PROLOGUE':ix===1?'CHANNEL':ix<5?cast[r].en:'ENDING   '+num(ix-4);
  const tag=ix===g.now?'現在地':k.seen?'到達済み':'未到達';
  txt(part,x,header,m?24:18,tone,mono,2.9);
  const chipsX=m?x+315:x+cap-100;
  path(bevel(chipsX,header-17,103,33,6),tone+'28');
  txt(tag,chipsX+51,header,m?22:16,tone,jp,1.4,'center');
  line(x,header+32,x+cap,header+32,grad(x,0,x+cap,0,[0,tone],[1,tone+'00']));
  if(!m)flare(x+cap*move*.64,header+32,130,tone,.86);
  const titleY=header+(m?88:82),titleSize=m?46:40;
  title(k.title,x,titleY,titleSize,white,serif,m?2.5:3,600,g.age+.03);
  const lines=wrap(k.line,m?17:21);
  for(const [j,str] of lines.entries())txt(str,x+1,titleY+(m?70:65)+j*(m?40:34),m?25:20.5,'#d8e7f6',jp,.55,'left',500);
  const low=bot-bh;
  if(low-titleY>167&&lines.length<3){
   for(let n=0;n<42;n++){
    const l=2+10*abs(sin(n*62.5+t*2.2)*sin(.437*n+t*.94));
    rect(x+cap-164+n*4,low-36-l,2.15,2*l,n<21+16*sin(t*.8)?tone:tone+'65');
   }
   txt(k.time,x,low-35,m?32:22,tone,mono,2);
   txt(ix<2?'艦内時刻':ix<5?cast[r].name:'朝食の時間',x+(m?137:94),low-34,m?22:16.5,fog,jp,2)
  }
  const body=bevel(x,low,cap,bh,13),hi=hot==='readHere';
  path(body,grad(x,low,x+cap,low,[0,hi?white:tone],[.78,white],[1,tone]));
  line(x+12,low-5,x+cap,low-5,tone,1.5);
  const mid=low+bh/2;
  txt(k.label,x+cap*.46,mid,m?32:24,'#071830',jp,3,'center');
  for(let j=0;j<2;j++)path([[x+cap-60+j*10,mid-9],[x+cap-51+j*10,mid],[x+cap-60+j*10,mid+9]],ink,2.2);
  hit('readHere',k.label,x,low,cap,bh);
  if(g.play)rect(x,bot+6,cap*K(g.play.time/1.95),3,tone);
  const foot=m?H-73:846;
  const leave=g.back==='title'?'タイトルへ':g.back==='game'?'本編に戻る':'メニューへ';
  const tour=g.play?'再生を停止':g.seen.filter(Boolean).length<3?'ルート紹介':'航跡を再生';
  const keys=[['leaveMap',leave],['tour',tour],['locate','現在地']];
  for(let j=0;j<3;j++){
   const [id,str]=keys[j],x=m?39+j*281:46+j*232,w=m?260:212,h=m?83:56;
   const col=hot===id?white:j===2?dawn:aqua;
   path(bevel(x,foot-h/2,w,h,11),hot===id?'#29567b':'#081829d1');
   path(bevel(x,foot-h/2,w,h,11),col+'8a',1.3,true);
   at(x+(m?39:35),foot,()=>{
    if(!j)path([[6,-10],[-4,0],[6,10]],col,2.5);
    if(j===1)icon(g.play?'auto':'skip',0,0,.81,col);
    if(j===2){dot(0,0,10,col,1.6);star(0,0,6,col)}
   },m?1.22:1);
   txt(str,x+w*.57,foot,m?27:20,white,jp,m?1.1:1.9,'center');
   hit(id,str,x,foot-h/2,w,h)
  }
  if(!m){
   txt('T',782,foot,17,ice,mono,0,'center');four(782,foot,31,30,8,ice+'ab',1.1);
   txt('マップ切替',808,foot,17,fog,jp,1);
   txt('P',941,foot,17,ice,mono,0,'center');four(941,foot,31,30,8,ice+'ab',1.1);
   txt('再生',968,foot,17,fog,jp,1)
  }
  if(g.confirm){
   hits=[];rect(0,0,W,H,'#010712c9');
   const b=bevel(X-379,Y-200,758,400,21);
   path(b,'#071931');path(b,tone,1.7,true);
   txt('CHRONICLE    /    REPLAY',X,Y-136,20,tone,mono,3,'center');
   txt('この地点から読み直しますか？',X,Y-61,m?37:31,white,jp,1.2,'center');
   txt(C.info(g,s,k.dest).time+'    '+C.info(g,s,k.dest).title,X,Y+5,26,tone,serif,2,'center');
   txt('今の位置をオートセーブに残します。',X,Y+61,m?25:21,fog,jp,1,'center');
   button('cancel','キャンセル',X-334,Y+97,315,73);
   button('accept','読み直す',X+19,Y+97,315,73,true,tone)
  }
 }
