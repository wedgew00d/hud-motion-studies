// Single deterministic time input. 1600 x 900 design coordinates.
function Painter(canvas,art,makeSurface){
 const c=canvas.getContext('2d',{alpha:false}),{sin,cos,min,max,PI,abs,floor,round,sqrt}=Math;
 const {clamp:K,unit:U,out:O,smooth:S,mix:M,band:B,rng,trim,rig}=Motion;
 const W=1600,H=900,T=PI*2,bg='#030919',white='#f3faff',dim='#a8c4d6',gold='#ffac59',red='#ff547d',sky='#66e6ff';
 const mono='"DM Mono",monospace',bar='Barlow,Impact,sans-serif',jp='"Yu Gothic","Hiragino Sans","Noto Sans CJK JP",sans-serif',sans='Inter,Arial,sans-serif';
 const save=fn=>{c.save();fn();c.restore()};
 const alpha=(k,fn)=>{if(k>.001)save(()=>{c.globalAlpha*=K(k);fn()})};
 const at=(x,y,fn,rot=0,k=1)=>save(()=>{c.translate(x,y);c.rotate(rot);c.scale(k,k);fn()});
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const frame=(x,y,w,h,col,b=1)=>{c.strokeStyle=col;c.lineWidth=b;c.strokeRect(x,y,w,h)};
 const shape=pts=>{c.beginPath();for(let p of pts)c.lineTo(p[0],p[1])};
 const stroke=(col,b=1)=>{c.strokeStyle=col;c.lineWidth=b;c.stroke()};
 const path=(pts,col,b=1)=>{shape(pts);if(b)stroke(col,b);else{c.fillStyle=col;c.fill()}};
 const line=(x,y,X,Y,col,b=1)=>path([[x,y],[X,Y]],col,b);
 const clip=(pts,fn)=>save(()=>{shape(pts);c.clip();fn()});
 const crop=(x,y,w,h,fn)=>save(()=>{c.beginPath();c.rect(x,y,w,h);c.clip();fn()});
 function arc(x,y,r,col,width=1,a=0,b=T,ry=r,rot=0){
  c.beginPath();c.ellipse(x,y,max(.01,r),max(.01,ry),rot,a,b);
  if(width)stroke(col,width);else{c.fillStyle=col;c.fill()}
 }
 function txt(str,x,y,sz,col=white,font=mono,sp=0,align='left',mw=1760){
  c.font=(font===mono?'400 ':'700 ')+sz+'px '+font;c.textBaseline='middle';c.textAlign=align;c.fillStyle=col;c.letterSpacing=sp+'px';c.fillText(str,x,y,mw);c.letterSpacing='0px'
 }
 const mid=(s,x,y,z,color=white,f=bar,sp=1,maxW=1550)=>txt(s,x,y,z,color,f,sp,'center',maxW);
 const grad=(x,y,u,v,...stops)=>{const g=c.createLinearGradient(x,y,u,v);for(let [a,b] of stops)g.addColorStop(a,b);return g};
 const shade=(r=1)=>rect(0,0,W,H,grad(0,0,W*r,0,[0,'#020815f7'],[.38,'#041223bb'],[.82,'#02102000']));
 const cover=(id,x=0,y=0,w=W,h=H,k=1,ex=.5,ey=.5)=>{
  const a=art[id],d=max(w/a.width,h/a.height)*k,u=w/d,v=h/d;
  c.drawImage(a,(a.width-u)*ex,(a.height-v)*ey,u,v,x,y,w,h)
 };
 const portrait=(id,x,y,z)=>{
  let [a,b]=({mioP:[508,364],seraP:[463,353],reikaP:[537,336]})[id],p=art[id];
  c.drawImage(p,x-a*z,y-b*z,p.width*z,p.height*z)
 };
 const plus=(x,y,r,col,b=1)=>{line(x-r,y,x+r,y,col,b);line(x,y-r,x,y+r,col,b)};
 const box=(x,y,w,h,col,d=27,b=3)=>{for(let i of [-1,1])for(let j of [-1,1]){
  const a=x+w*i/2,f=y+h*j/2;path([[a-d*i,f],[a,f],[a,f-d*j]],col,b)
 }};
 const seeds=rng(831),specks=Array.from({length:360},()=>[seeds(),seeds(),seeds(),seeds()]);
 let p,t,u,id,C,f,base,fx,ink,lit,entrance,end,zoom,glow,sea,whale,rand;
 const spots=new Map();
 function light(x,y,r,col=C,v=1,ry=r){
  if(!lit||v<=0||!glow)return;
  if(!spots.has(col)){
   let v=makeSurface(200,200),d=v.getContext('2d'),g=d.createRadialGradient(100,100,0,100,100,100);
   for(let [a,b] of [[0,'ff'],[.08,'aa'],[.29,'50'],[.58,'1d'],[1,'00']])g.addColorStop(a,col+b);
   d.fillStyle=g;d.fillRect(0,0,200,200);spots.set(col,v)
  }
  alpha(v*glow,()=>{c.globalCompositeOperation='lighter';c.drawImage(spots.get(col),x-r,y-ry,2*r,2*ry)})
 }
 function flare(x,y,w,col=C,v=1){
  light(x,y,w*.29,col,v*.73);light(x,y,w,col,v,w*.029);light(x,y,w*.07,white,v,w*.041)
 }
 function stars(n=153){
  for(let i=0;i<n;i++){
   const [a,b,r,q]=specks[i];let x=a*W,y=(b*H+u*(q>.65?-H:H)+H)%H;
   rect(x,y,1+r*3,1+r*2,(r>.6?C:white)+'69');if(i%11===0)light(x,y,23*r,C,.45)
  }
 }
 function grid(step=78){
  for(let i=0;i<W;i+=step)line(i,0,i,H,C+'18');
  for(let j=0;j<H;j+=step)line(0,j,W,j,C+'17');
  for(let i=step;i<W;i+=step*2)for(let j=step;j<H;j+=step*2)plus(i,j,4,C+'4a')
 }
 function ticks(x,y,r,n,rot,col,span=T,d=10,major=5){
  c.beginPath();for(let i=0;i<n;i++){
   let z=rot+span*i/n,q=i%major?d*.45:d;
   c.moveTo(x+r*cos(z),y+r*sin(z));c.lineTo(x+(r+q)*cos(z),y+(r+q)*sin(z))
  }stroke(col,2)
 }
 function ring(x,y,r,col=C,k=0){
  arc(x,y,r,col+'59',1.6);arc(x,y,r*.93,col+'35',1.1);
  ticks(x,y,r*1.015,140,t*.12+k,col+'77',T,12);
  for(let j=0;j<5;j++){
   let a=k+j*T/5+t*.24;
   arc(x,y,r*.985,col+'af',j%2?3:6,a,a+.15+j*.067);
   arc(x,y,r*1.06,col+'65',1.6,-a-.2,-a+.25)
  }
 }
 function leader(pts,col=C,k=1){if(k<=0)return;const a=trim(pts,k);path(a,col,2);const [x,y]=a.at(-1);arc(x,y,4,white,0);light(x,y,25,col.slice(0,7),.6)}
 const num=(a,l=2)=>String(floor(a)).padStart(l,'0');
 function scope(a,b){
  if(!ink)return;
  box(800,450,1506,810,C+'c5',31,3);
  txt(a,79,90,23,white,mono,2);txt(b,1525,90,22,C,mono,2,'right');
  line(75,120,268,120,C,3);line(275,120,425,120,C+'72');
  for(let j=0;j<35;j++)rect(1506-j*4,800,1.8,12+j%3*6,C+'a0');
  txt('T + 0'+t.toFixed(3)+'  /   144 F',77,808,21,dim,mono,1)
 }
 function waves(x,y,w,h,col,n=78){
  for(let i=0;i<n;i++){
   let v=i/n,k=h*(.09+.4*abs(sin(i*41.79+t*8))+.28*abs(sin(i*5+t*3)))*(.14+.86*sin(v*PI)**2)*(.35+.61*abs(sin(i*.14-t*4)));
   rect(x+i*w/n,y-k,w/n*.48,2*k,i%11?col:white)
  }
 }
 function slices(str,x,y,size,count,w,st,dir=1,color=white){
  for(let i=0;i<count;i++){
   const yy=y-size*.57+i*size*1.15/count;
   let offset=(1-O(t,st+i*.029,st+.43+i*.029))*dir*(i%2?1:-1);
   crop(x-100,yy,w+270,size*1.15/count+.69,()=>at(x+offset*240,y,()=>{
    c.transform(1,0,-.13,1,0,0);txt(str,0,0,size,color,bar,2,'left',w)
   }))
  }
 }
 function link(){
  const x=1072+sin(u*T)*14,y=354+cos(u*T)*7,z=1.13+.026*sin(u*T);
  let h=1-S(t,0,.81)+S(t,5.53,6),a=x+193*z,b=y+11*z;
  if(base){
   cover('lounge',0,0,W,H,1.08+.03*cos(u*T));rect(0,0,W,H,'#0314256c');shade(.83)
  }
  if(fx){
   grid(92);stars(99);light(x,y,665,C,.67);ring(x,y+48,438);ring(x,y+48,478,C,1.92);
   for(let j=0;j<60;j++)arc(1042,449,551+j*4,C+'24',.9,2.49+j*.009,3.05+j*.009);
   line(0,225,W,225,C+'36');line(0,732,W,732,C+'42')
  }
  if(base){
   portrait('mioP',x,y,z);
   rect(0,0,W,H,grad(0,570,0,925,[0,'#02112200'],[1,'#020a18f8']));
   rect(0,0,910,H,grad(0,0,910,0,[0,'#030c19bb'],[.61,'#0412228c'],[1,'#02091400']))
  }
  const k=O(t,.14,1.03),scan=94+706*(.5-.5*cos(T*u));
  if(fx){
   line(28,scan,1570,scan,C+'37');rect(35,scan-2,16,4,C);rect(1542,scan-2,16,4,C);
   waves(113,643,445,80,C,95);line(109,643,577,643,C+'55');
   arc(a,b,48,C,2,t,4.6+t);arc(a,b,57,C+'af',1,2-t,6-t);
   box(a,b,112,112,C+'bb',13,3);
   leader([[a+39,b-44],[a+156,b-161],[1492,b-161]],C+'de',k);
   for(let j=0;j<58;j++){let w=j%5?10:24;line(1550-w,270+j*8,1550,270+j*8,C+'91',1.7)}
   rect(115,184,36,7,C);rect(161,184,12,7,C);line(187,188,576,188,C+'69',1.6);
   for(let i=0;i<8;i++)rect(111+i*19,751-2*i,12,9+2*i,i<6?C:C+'41')
  }
  if(ink){
   box(800,450,1508,812,C+'bf',31,3);
   txt('PRIVATE  /  LINE',108,107,28,C,mono,3);arc(82,107,6,C,0);
   txt('SECURE  /  CH 02',1512,93,23,white,mono,2,'right');
   txt('02    /    COMMS ENGINEER',113,245,24,C,mono,2);
   alpha(.96-h*.52,()=>slices('MIO',102,376,256,12,544,.12));
   txt('水瀬 澪',116,528,53,white,jp,6);txt('M I N A S E',374,531,24,C,mono,3);
   txt('VOICE  /  '+(h>.5?'SYNC':'LIVE'),290,750,24,white,mono,1.8);
   txt('S / N   '+(48+.7*sin(t*4)).toFixed(1)+' dB',1515,792,21,C,mono,1.5,'right');
   txt('LINK   '+num(74+25*k)+'%',1495,b-190,20,white,mono,2,'right')
  }
  flare(a,b,144,C,.65+.2*sin(4*t));flare(126+439*k,186,193,C,.92);
  light(1580,655,396,C,.26);light(82,643,235,C,.26);flare(729,scan,887,C,h*.39)
 }

 function map(){
  const yaw=-.21+.26*sin(T*u),pitch=.56+.17*cos(T*u),px=800,py=505,F=1300;
  const cam={yaw,pitch,px,py,F,x:0,y:16,dist:1215+150*cos(T*u),u:cos(yaw),v:sin(yaw),sp:sin(pitch),cp:cos(pitch)};
  const P=(x,y,z=0)=>{
   const a=x*cam.u-(y-16)*cam.v,b=x*cam.v+(y-16)*cam.u,h=F/max(40,cam.dist-b*cam.cp-z*cam.sp);
   return [px+a*h,py+(b*cam.sp-z*cam.cp)*h]
  };
  if(base){
   sea??=seafloor(art.chart,makeSurface);sea(c,cam,W,H);
   rect(0,0,W,H,grad(0,0,0,H,[0,'#010611ec'],[.34,'#01061119'],[.72,'#0b1a350d'],[1,'#020512b8']))
  }
  if(fx)for(let i=-17;i<=17;i++){
   let a=i*77;
   path([P(a,-1005),P(a,850)],C+'2b');path([P(-1300,a),P(1300,a)],C+'30');
   for(let j=-10;j<=10;j++){let [x,y]=P(a,j*77);plus(x,y,3,C+'83',1.5)}
  }
  const route=[[-486,245],[-318,72],[-212,-159],[-36,67],[129,237],[291,63],[435,-148],[557,-37]];
  const init=K(.12+O(t,0,2)*.88);
  for(let i=0;i<8;i++){
   const [x,y]=route[i],z=60+i%3*24,[a,b]=P(x,y,z),col=i>5?red:C;
   const [ux,uy]=P(x,y);
   if(fx){
    if(i>0){
     let prev=route[i-1],points=[];
     for(let j=0;j<=40;j++)points.push(P(M(prev[0],x,j/40),M(prev[1],y,j/40),M(60+((i-1)%3)*24,z,j/40)+36*sin(j/40*PI)));
     path(points,col+'65',3);let chain=trim(points,K(init*7-i+1));if(chain.length>1){path(chain,col+'44',8);path(chain,white,2.3)}
     for(let j=0;j<40;j+=3)arc(...points[j],2,col,0);
     const point=points[floor((t*.79+i*.22)%1*40)];flare(...point,66,col)
    }
    for(let j=0;j<3;j++)arc(ux,uy,20+j*11+sin(j+t*3)*6,col+'91',2,0,T,7+5*j,yaw*.5);
    line(ux,uy,a,b,col,3);at(a,b,()=>{rect(-10,-10,20,20,col);rect(-6,-6,12,12,bg)},.785)
   }
   if(ink)mid('0'+(i+1),a,b-38,24,white,mono);
   flare(ux,uy,120,col,.85);light(a,b,69,col,.8)
  }
  if(ink){txt('ASTER STRAIT',80,191,75,white,bar,3);txt('04:38 — 05:12   /   8 LOCATIONS',86,254,20,C,mono,1)}
  scope('WORLDLINE   /   MAP   08','CHAPTER NETWORK')
 }
 function tech(){
  const whaleMode=id==='listen',center=whaleMode?485:450;
  if(base){light(827,420,800,C,.16);grid(82);stars();rect(0,0,W,H,grad(0,0,0,H,[0,'#0107108c'],[1,'#07152747']))}
  const spin=.36*sin(T*u)-.25;
  if(whaleMode){
   whale??=Geometry.whale().v;
   const rig1=rig([800,center,1.27,spin,.29*cos(T*u),-.08],2200),xs=[[],[],[]];
   for(let j=0;j<whale.length;j+=12){
    let [x,y,z]=[whale[j],whale[j+1],whale[j+2]],a=rig1.project([x,y+22*(x/520)*sin(t*2.1+x*.006),z]);
    if(base)xs[j%7===0?2:abs(x+500-1000*u)<56?1:0].push(a)
   }
   xs.forEach((list,i)=>{c.fillStyle=[C+'88',white,C][i];for(let a of list)c.fillRect(a[0],a[1],2.4,2.4)});
   if(fx){let xx=230+1140*u;line(xx,163,xx,765,C);box(802,461,1270,458,C,30);flare(xx,445,270)}
   if(ink){txt('HUMPBACK',95,178,74,white,bar,4);txt('MEGAPTERA NOVAEANGLIAE',948,789,23,C,mono)}
   scope('PELAGIC   /   VOLUME SCAN','E–07   /   1284 M');return
  }
  const q=rig([800,438,57,spin,.074,0],2100);
  for(let j=0;j<7;j++){
   const shell=j<3,piece=AT12[j],spread=fx?B(t,.48+j*.17,1.73+j*.18,4.03+j*.1,5.48+j*.14):0;
   if(!base)continue;

   c.beginPath();
   for(let k=0;k<piece.length;k+=6){
    let side=piece[k]+piece[k+3]<0?-1:1;
    for(let m=0;m<2;m++){
     let a=k+3*m,x=piece[a]/70+(shell?side*(j===1?3.74:2.25)*spread:0),y=piece[a+1]/70-5.94+(j===3?spread*.92:0),z=piece[a+2]/70+(j===0?1.2*spread:0);
     const pt=q.project([x,y,z]);if(m)c.lineTo(pt[0],pt[1]);else c.moveTo(pt[0],pt[1])
    }
   }
   stroke(shell?C+'af':sky+'8e',shell?1.84:1.43);
  }
  for(let i=1;i<6;i++)arc(800,800,223+i*47,sky+'72',1.7,t+i*1.05,t+i*1.05+4,23+i*6);
  if(fx)for(let j=0;j<4;j++){
   let side=j%2?1:-1,x=800+side*(229-43*floor(j/2)+64*sin(PI*u)),y=j>1?597:281;
   const xx=800+side*608,yy=y+side*81;
   leader([[x,y],[x+side*73,yy],[xx,yy]],j%2?C:sky,O(t,.04+j*.17,.81+j*.17));
   box(x,y,48,48,white,11,2);flare(x,y,105,C);
   if(ink)txt(['SHELL   L','SHELL   R','FRAME    01','FRAME    02'][j],xx,yy-28,23,white,mono,1,j%2?'right':'left');
  }
  if(ink){txt('AT-12',85,194,91,white,bar,3);txt('07 / 07',1516,758,28,C,mono,1,'right')}
  scope('MERIDIAN   /   FRAME SYNC','MODEL  •  3D');flare(802,801,397,sky,.6)
 }
 function radar(){
  let r=352;
  if(base){grid();stars();arc(800,450,r,'#0c2d3663',0);for(let j=1;j<=6;j++)arc(800,450,r*j/6,C+'5d',1.3)}
  let d=t*T/3-1.57;
  if(fx){
   ring(800,450,r);ticks(800,450,380,108,0,C,T,19,9);
   for(let i=0;i<12;i++)line(800,450,800+r*cos(i*T/12),450+r*sin(i*T/12),C+'67');
   for(let i=0;i<60;i++){
    let z=d-i*.016;alpha((1-i/60)*.28,()=>path([[800,450],[800+r*cos(z),450+r*sin(z)],[800+r*cos(z-.017),450+r*sin(z-.017)]],C,0))
   }
   for(let i=0;i<3;i++){let k=(i/3+t/2)%1;alpha(1-k,()=>arc(800,450,k*r,C,3))}
   line(800,450,800+r*cos(d),450+r*sin(d),white,2)
  }
  for(let i=0;i<14;i++){
   let z=i*2.27,a=800+cos(z)*(86+(i*69)%239),b=450+sin(z)*(86+(i*69)%239),col=i===4?gold:C;
   const m=1-((d-z+12*T)%T)/T;
   if(fx)arc(a,b,3+5*m,col,0);light(a,b,68,col,m*m);if(ink&&m>.85)txt('E'+num(i),a+12,b-13,18,white)
  }
  if(ink){txt('ECHO 07',82,211,85,white,bar,3);txt('PASSIVE  /  PING',88,280,23,C,mono,1);
   for(let i=0;i<4;i++)waves(1245,418+i*67,266,31,i===0?gold:C,50)}
  scope('PELAGIC    /    SONAR','N   •   34° 26′')
 }
 function stellar(){
  const globe=id==='orbit',x=globe?948:795,z=globe?1.09+.46*(1-cos(T*u)):1;
  if(base){cover('space');stars();light(x,445,670,C,.4)}
  if(fx)for(let i=0;i<5;i++){
   const a=i*.73+t*.07,r=302+i*84,b=93+i*14;
   arc(x,449,r,i===1?gold+'bb':C+'6e',2,0,T,b,a)
  }
  if(base){let r=globe?259*z:224;c.drawImage(art.orb,x-r,450-r,2*r,2*r);arc(x,450,r*.967,C+'7b',2);flare(x-r*.78,450-r*.55,240,C)}
  if(fx)for(let i=0;i<6;i++){
    const a=i*.73+t*.07,r=302+i*84,b=93+i*14,q=i*1.61+t*.51;
    let h=x+cos(a)*r*cos(q)-sin(a)*b*sin(q),j=450+sin(a)*r*cos(q)+cos(a)*b*sin(q),col=i%2?C:gold;
    if(j<122||j>782)continue;
    plus(h,j,19,white,2);arc(h,j,7,col,0);flare(h,j,94,col,1);
    let dir=h>x?-1:1;
    leader([[h,j],[h+44*dir,j-43],[h+143*dir,j-43]],col,O(t,i*.1,.72+i*.1));
    if(ink&&(!globe||i===3))mid(['VEGA','SIRIUS','CAPELLA','MIRA','RIGEL','ALTAIR'][i],h+95*dir,j-68,21,white,mono)
  }
  if(ink){txt(globe?'BLUE HOUR':'ORBITAL  /  06',85,192,71,white,bar,2);txt(globe?'ASTER   BAY':'CONSTELLATION',87,254,24,C,mono,3)}
  scope(globe?'STRATEGIC THEATER':'STELLAR ATLAS','AXIS / '+num(110+36*sin(t),3)+'°')
 }
 function typography(){
  if(id==='return'){
   if(base){cover('aster',0,0,W,H,1.03+.02*cos(u*T));shade(.96)}
   if(fx){stars();arc(454,380,407,C+'a6',2,0,T,77,-.32+t*.013)}
   if(ink){
    for(const [j,k] of [...'ASTER'].entries()){
     const h=O(t,.15+j*.12,1.44+j*.12);
     alpha(.35+.65*h,()=>mid(k,445+(j-2)*(134+(1-h)*46),397+(1-h)*62,156,white,'Georgia,serif',0))
    }
    alpha(.25+.75*O(t,1.2,2.36),()=>mid('午前五時の忘れ物',441,551,39,white,jp,12));
    mid('F I R S T    D A W N',445,257,23,C,mono,5)
   }
   flare(69+758*O(t,.26,3.68),491,425,C);light(704,634,359,gold,.43);return
  }
  const h=1-O(t,0,1.6)+S(t,5.3,6);
  if(base){
   rect(0,0,W,H,'#eceae3');
   clip([[791+317*h,900],[1219+317*h,0],[W,0],[W,H]],()=>{
    rect(640,0,960,H,'#120e1c');portrait('seraP',1330+320*h,297,1.01+.02*cos(T*u))
   })
  }
  if(fx){
   for(let i=0;i<3;i++)at(990+338*h-i*48,410,()=>rect(-21,-720,i===0?44:i===1?7:1,1620,i===0?C:'#10101b'),.444);
   rect(68,78,92,90,C);for(let j=0;j<68;j++)rect(75+4*j,726,1+rand()*3,56,'#1d1c26')
  }
  if(ink){
   const tone=base?'#121522':white;
   txt('A07',78,120,46,tone,bar,2);txt('CONTACT    SERIES   /   05',210,117,22,tone,mono,2);
   slices('ASTER',85,392,229,7,753,.35,1,tone);
   txt('THE  FIRST  CONTACT',85,556,34,tone,mono,7);txt('軌 道 上 の 夜 明 け',86,641,38,tone,jp,1);
   txt('ED.  '+num(1+floor(t/.75)),468,753,23,tone,mono,2)
  }
  flare(862+349*h,735,335,C)
 }
 function cards(){
  const wide=id==='call',arr=['reikaP','mioP','seraP'],names=['REIKA','MIO','SERA'];
  if(base){cover(wide?'lounge':'deck',0,0,W,H,1.09);rect(0,0,W,H,'#03081988');shade(.71)}
  let k=1+B(t,.15,1.36,2.07,3.12)-B(t,3.14,4.04,4.85,5.89),sel=round(k);
  if(fx){
   if(!wide){for(let i=0;i<5;i++)arc(800,696,580+i*56,C+'62',1.8,0,T,92+i*14)}
   const cuts=[-99,480+195*(1-K(abs(k))),1020-155*(1-K(abs(k-2))),1720];if(wide&&k<1)cuts[2]+=80*(1-k);
   const order=arr.map((p,i)=>({p,i,r:cos((i-k)*1.3)})).sort((a,b)=>a.r-b.r);
   for(let {p,i,r} of order){
    let x=wide?(cuts[i]+cuts[i+1])/2:800+500*sin((i-k)*1.3),b=wide?cuts[i+1]-cuts[i]:419+78*r,y=wide?0:154-28*r,h=wide?H:504+154*r,d=wide?86:25,col=sel===i?C:[red,sky,gold][i];
    const poly=[[x-b/2+d,y],[x+b/2+d,y],[x+b/2-d,y+h],[x-b/2-d,y+h],[x-b/2+d,y]];
    clip(poly,()=>{
     rect(x-b/2-d,y,b+2*d,h,grad(x,y,x,y+h,[0,'#081929'],[.7,col+'4a'],[1,bg]));
     grid(90);portrait(p,x+22,y+h*.29,h*.000826);
     rect(x-b/2-d,y,b+2*d,h,grad(0,y,0,y+h,[0,'#01041600'],[.58,'#03071000'],[1,'#030910f7']));
     if(sel!==i)rect(0,0,W,H,'#03102865')
    });
    path(poly,col+'c3',sel===i?4:1.4);if(sel===i)flare(x,y+h,318,col)
   }
  }
  if(ink){
   const name=names[sel];if(wide){const px=[340,775,1240][sel];mid(name,px,697,125,white,bar,10);mid('PRIVATE LINE    /    0'+(sel+1),px,808,24,C,mono,2)}
   else{mid(name,800,669,84,white,bar,7);mid('0'+(sel+1)+'    /    03',800,745,25,C,mono,3);scope('ORBITAL   SYSTEM','RELAY ONLINE')}
  }
 }
 function stills(){
  let progress=B(t,.42,2.58,3.42,5.58);
  if(id==='film'){
   const q=3*S(t,.19,5.69),off=floor(q)+S(q%1,0,.64);
   if(base){cover('reika');rect(0,0,W,H,'#020718ea')}
   if(fx)for(let i=-1;i<=4;i++){
    let x=800+(i-off)*1021;
    cover(['reika','mio','sera'][(i+3)%3],x-498,165,996,560);frame(x-498,165,996,560,C+'aa',2)
   }
   for(let j=0;j<33;j++)for(let y of [107,750])rect(j*54-(off*1021)%54,y,31,24,'#dae5e8');
   if(ink)mid('TAKE   0'+(round(off)%3+1)+'     /     MEMORY   REEL',800,836,24,C,mono,4);
   flare(90+1420*u,727,318,C);return
  }
  if(base)cover(id==='wipe'?'reika':'lounge');
  if(id==='wipe'){
   for(let i=0;i<14;i++){
    let x=i*143-63,w=143*S(progress,.034*i,.51+.034*i);
    if(fx&&w>0)clip([[x,0],[x+w+.65,0],[x+w-205,H],[x-205,H]],()=>cover('mio'));
    if(w>0&&w<143){line(x+w,0,x+w-205,H,C+'ae',3);flare(x+w-95,450,144,C)}
   }
  }else{
   const r=939*progress;
   if(fx)save(()=>{c.beginPath();c.arc(800,450,r,0,T);c.clip();cover('bay')});
   if(fx)ring(800,450,r+7,C);flare(800+r*.83,450-r*.54,240,C)
  }
  if(ink){rect(47,730,425,106,bg+'e2');txt(id==='wipe'?'AFTERIMAGE':'TRANSFER',73,766,41,white,bar,4);txt('PASS   '+num(progress*100,3)+'  /  100',75,811,20,C,mono,1)}
 }
 function adv(){
  const pause=id==='pause',sub=id==='sub';
  if(base){cover(sub?'mio':pause?'deck':'lounge',0,0,W,H,1.025+.018*sin(T*u));
   if(pause)portrait('reikaP',1100,287,.81);
   if(!sub)shade()
  }
  let k=S(t,1,1.48)+S(t,2.08,2.59)-2*S(t,4.11,5.22);
  if(sub){
   const x=74,y=604+73*(1-O(t,0,.57));
   if(fx){
    rect(x,y,1452,221,'#060f20ed');rect(x,y,1452*O(t,0,.62),3,C);
    path([[x,y],[x,y-62],[x+322,y-62],[x+360,y]],'#061325f1',0)
   }
   if(ink){
    txt('水瀬 澪',x+40,y-34,33,C,jp,4);
    txt('……今の音、聞こえました？　あの島、まだ誰かいます。'.slice(0,floor(t*12)),x+52,y+75,42,white,jp,2);
    txt('AUTO     /     LOG     /     MENU',x+54,y+175,20,dim,mono,3)
   }
   if(t>2.26)at(1442,y+157+7*sin(4*t),()=>{rect(-10,-10,20,20,C);light(0,0,55,C)},.78);
   flare(x+339*O(t,.13,.85),y,193,C);return
  }
  if(ink)txt(pause?'PAUSE':'CHECKPOINT',91,145,92,white,bar,4);
  for(let j=0;j<3;j++){
   let y=251+j*177,x=103-223*(1-O(t,j*.13,.5+j*.13)),w=pause?546:928;
   if(fx){rect(x,y,w,152,'#061122e3');frame(x,y,w,152,dim+'61');if(!pause)cover(['mio','reika','sera'][j],x+16,y+15,216,122)}
   if(ink){
    txt('0'+(j+1),x+(pause?44:264),y+74,28,C,mono,2);
    txt((pause?['会話に戻る','航行記録','設定']:['夜明け前の着信','日誌の余白','朝を追う翼'])[j],x+(pause?124:358),y+74,39,white,jp,3)
   }
  }
  const y=251+k*177;
  if(fx){rect(105,y,9,152,C);rect(110,y,pause?543:916,152,C+'22')}
  flare(134,y+154,211)
 }
 function route(){
  if(base){cover('space');grid();stars()}
  const pts=[[115,447],[370,447],[591,252],[956,252],[1149,447],[1470,447]],h=O(t,.31,4.27);
  if(fx){
   const second=[[370,447],[591,653],[956,653],[1149,447]];
   path(second,sky+'82',2);path(pts,dim+'99',3);
   const tr=trim(pts,h);path(tr,C+'51',19);path(tr,C,5);flare(...tr.at(-1),133,C)
  }
  for(let [i,[x,y]] of [...pts,[591,653],[956,653]].entries()){
   const col=i<=h*5+.1?C:dim;
   if(fx){arc(x,y,37,bg,0);arc(x,y,37,col,2.2);arc(x,y,9,col,0);ticks(x,y,42,48,t/4,col,T,6)}
   if(ink)mid(['起点','着信','星宮 礼華','日誌','合流','帰還','水瀬 澪','録音'][i],x,y+93,28,white,jp);
   light(x,y,69,col,.37)
  }
  scope('CHRONICLE    /    BRANCHES','ROUTE   01')
 }
 function optic(){
  const head=id==='head',beacon=id==='flare',focus=id==='focus',amp=.5+.5*cos(2*T*u);
  const k=focus?1.01+.14*(1-amp):1;
  const file=head?'at12':beacon?'light':focus?'sera':'reika';
  if(base)cover(file,0,0,W,H,k,.45,.27);
  if(head){
   const b=119+652*(1-amp);
   if(fx){
    grid();box(801,438,992,596,C);
    rect(0,b-94,W,94,grad(0,b-94,0,b,[0,C+'00'],[1,C+'75']));line(0,b,W,b,C,3);
    for(let i=0;i<59;i++)line(250,147+10*i,250+(i%5?24:57),147+10*i,C,2)
   }
   if(ink){txt('AT–12',907,735,133,white,bar);txt('Y     '+num(b,3),107,round(b),24,C,mono)}
   flare(503,b,698,C);scope('MERIDIAN   /   SCAN','CAM   01')
  }else if(beacon){
   const x=1075,y=219;
   if(fx)at(x,y,()=>{const d=cos(t*T/3)*1190;path([[0,-13],[d,-89],[d,98],[0,13]],grad(0,0,d,0,[0,C+'ca'],[1,C+'00']),0)},.036*sin(t));
   flare(x,y,280+699*amp,C,.48+amp*.5);light(x,y,367,C,amp);
   if(ink){txt('05:12',92,663,145,white,bar,3);txt('七番岬　／　最後の灯台',101,784,34,C,jp,4)}
  }else if(focus){
   if(fx)at(668,210,()=>{
    c.scale(1,.77);const d=c.createRadialGradient(0,0,110,0,0,715+190*amp);
    d.addColorStop(0,'#03051a00');d.addColorStop(1,'#03051ae9');rect(-1400,-900,3200,2700,d)
   });
   if(ink){box(668,221,469+95*amp,302+84*amp,C,36);txt('FOCUS   /   '+num(100*k,3)+'%',94,745,32,white,mono)}
   light(1505,215,750,C,.51);flare(1395,583,552,C,.7)
  }else{
   const q=max(0,sin(t*3)*.67+.31);
   if(fx)for(let j=0;j<44;j++){
    const y=rand()*H,h=rand()*37*q,dx=(rand()-.5)*313*q;
    if(h>1)crop(0,y,W,h,()=>{cover('reika',dx);rect(0,y,W,h,C+'22')})
   }
   if(ink){rect(66,661,522,113,bg+'de');txt(q>.51?'RECONNECT':'UPLINK  04',90,719,64,C,bar,4)}
   flare(595,662,426,C,q)
  }
 }
 function sound(){
  const bell=id==='bell';
  if(base){if(bell){cover('sun');rect(0,0,W,H,'#080c1ba8')}else grid(74);stars()}
  if(fx&&!bell)waves(124,455,1352,293,C,194);
  for(const [i,fr] of f.cues.entries()){
   const x=bell?800:124+1352*fr/144,a=p-fr;
   if(fx&&!bell){line(x,234,x,663,C+'79');arc(x,455,9,white,0)}
   if(ink&&!bell)mid('0'+(i+1),x,713,23,white,mono);
   if(a<0||a>45)continue;
   alpha(1-a/45,()=>{
    if(fx)arc(x,450,36+a*(bell?8:3),C,3);flare(x,450,253,C)
   })
  }
  if(!bell&&fx)line(124+1352*u,199,124+1352*u,695,white,3);
  if(ink){mid(bell?'ARRIVAL':'RELAY TONE',800,bell?445:178,bell?136:67,white,bar,12);scope('SOUND   /   '+num(f.cues.length)+' CUES','24 FPS')}
 }
 let contact,theater,later;
 const scenes={theater:opt=>{theater??=TheaterClip(c,art,makeSurface);theater(p,opt)},type:opt=>{contact??=FirstContact(c,art.first,makeSurface);contact(p,opt)},link,stratum:map,split:tech,listen:tech,echo:radar,orbit:stellar,stars:stellar,shutter:typography,return:typography,call:cards,select:cards,film:stills,wipe:stills,cut:stills,pause:adv,save:adv,sub:adv,path:route,head:optic,flare:optic,noise:optic,focus:optic,beat:sound,bell:sound};
 return (item,frameNo,prefs)=>{
  f=item;id=f.id;p=K(floor(frameNo),0,item.frames-1);t=p/24;u=p/item.frames;
  [base,fx,ink,lit]=prefs.layers;C=Archive.palette[prefs.color];glow=prefs.glow/100;
  zoom=prefs.zoom/100;rand=rng(4091+p);
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);rect(0,0,W,H,'#030815');
  at(800,450,()=>{c.translate(-800,-450);if(f.recent){
    later??=Collection(c,art,makeSurface,{rect,frame,txt,mid,cover,line,path,save,alpha,at,arc,grad,crop,clip,box,flare,grid,plus});
    later(f,p,prefs)
   }else scenes[id](prefs)},0,zoom);
  if(prefs.scan){alpha(prefs.scan/100,()=>{for(let y=0;y<H;y+=5)rect(0,y,W,1.55,'#030617')})}
 }
}
