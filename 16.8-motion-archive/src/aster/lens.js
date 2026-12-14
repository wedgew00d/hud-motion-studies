function Lens(surface,art,getMap){
 const F=Film,{smooth:S,band:B,clamp:K,out:O,mix}=Motion,{sin,cos,PI,max,min,abs}=Math;
 let ice='#81edff',gain=1,focus=true,graphics=true;
 const full=PI*2,rose='#ff507a',gold='#ffce88',white='#f1f9ff';
 const mono='"DM Mono",monospace',slab='Barlow,sans-serif',jp='"Yu Gothic UI","Hiragino Sans","Noto Sans CJK JP",sans-serif';
 const rig=Acting.cast.map((a,i)=>Theatre.prep(surface,art[a.id+'-portrait'],art[a.id+'-smile'],null,i));
 const blurred=new Map();
 let c,previous,composite;
 function scope(f,v=1,mode){
  if(v<.003)return;
  c.save();c.globalAlpha*=K(v);if(mode)c.globalCompositeOperation=mode;f();c.restore()
 }
 function blur(id,img){
  if(!blurred.has(id)){
   const w=Math.round(img.width*.49),h=Math.round(img.height*.49),q=surface(w,h),g=q.getContext('2d');
   g.filter='blur(4px)';g.drawImage(img,0,0,w,h);blurred.set(id,q)
  }
  return blurred.get(id)
 }
 function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function gradient(x,y,u,v,stops){
  const g=c.createLinearGradient(x,y,u,v);stops.forEach(([p,t])=>g.addColorStop(p,t));return g
 }
 function text(str,x,y,n,col=white,font=mono,align='left',weight=400){
  c.font=weight+' '+n+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;
  c.fillText(str,x,y);return c.measureText(str).width
 }
 function path(pts,col,w=1.5,closed=false){
  c.beginPath();c.moveTo(...pts[0].slice(0,2));for(let i=1;i<pts.length;i++)c.lineTo(...pts[i].slice(0,2));
  if(closed){c.closePath();c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 }
 function line(x,y,u,v,col,w){path([[x,y],[u,v]],col,w)}
 function ring(x,y,r,col,w=1.4,a=0,b=full){
  c.beginPath();c.arc(x,y,r,a,b);
  if(w===0){c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 }
 function cross(x,y,r,col){line(x-r,y,x+r,y,col);line(x,y-r,x,y+r,col)}
 function glow(x,y,rx,ry,col,v){
  scope(()=>{
   c.translate(x,y);c.scale(rx,ry);
   const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(.16,col+'82');g.addColorStop(.49,col+'32');g.addColorStop(1,col+'00');
   box(-1,-1,2,2,g)
  },v*gain,'screen')
 }
 function glint(x,y,col,v){glow(x,y,255,4,col,v*.86);glow(x,y,84,48,col,v*.65);glow(x,y,17,15,white,v)}
 function dust(t,n,v){
  scope(()=>{
   for(let j=1;j<=n;j++){
    const x=(951.07*j%1599)+9*sin(t*.76+j),y=(415.31*j%862)+23*cos(t*.46+j*.82);
    const col=j%5?ice:gold;
    glow(x,y,4+j%7,4+j%7,col,.49*(.55+.4*sin(t+j*1.34)));
    if(j%2)ring(x,y,j%3*.56+.6,col+'a1',0)
   }
  },v*gain,'screen')
 }
 function bracket(x,y,w,h,col,n=18){
  for(let a of [-1,1])for(let b of [-1,1]){
   const xx=x+a*w*.5,yy=y+b*h*.5;
   path([[xx-a*n,yy],[xx,yy],[xx,yy-b*n]],col,1.4)
  }
 }
 function person(s,i,x,y,z,defocus=0){
  const item=rig[i],r=item.r,p=F.actor(i,s.t);
  c.save();c.translate(x+p.x*z,y+p.y*z);c.rotate(p.tilt);c.scale(z,z);c.translate(-r.x,-r.y);
  if(!focus)defocus=0;
  if(defocus<.84)Theatre.draw(c,item,p);
  if(defocus>.002)scope(()=>c.drawImage(blur('P'+i,item.portrait),0,0,item.portrait.width,item.portrait.height),Math.min(1,defocus/.84));
  c.restore()
 }
 function image(img,zoom=1,dx=0,dy=0){
  const k=max(1600/img.width,900/img.height)*zoom,w=img.width*k,h=img.height*k;
  c.drawImage(img,(1600-w)*.5+dx,(900-h)*.5+dy,w,h)
 }
 function bridge(s){
  const {t,rack,light:l,w,raw}=s;
  image(art.deck,1.105,raw?0:40-76*w,16);
  if(!raw){
   box(0,0,1600,900,'#04092739');
   glow(843-w*80,338,392,165,'#5eb5ff',.7*l);
   const x=826-92*w;
   scope(()=>{
    c.translate(x,416);c.rotate(-.14+t*.037);
    for(let r of [99,129,136,155])ring(0,0,r,ice+'74',1);
    for(let i=0;i<120;i++){
     const a=i*full/120,d=i%5?131:141;line(127*cos(a),127*sin(a),d*cos(a),d*sin(a),ice+'cc',1.4)
    }
    for(let i=0;i<3;i++)ring(0,0,149,ice,4,i*2.09+t*.17,i*2.09+.74+t*.17);
    cross(0,0,71,ice+'75');ring(0,0,5,white,0);
    for(let n=0;n<4;n++){c.rotate(.57);c.beginPath();c.ellipse(0,0,101,30,t*.12,0,full);c.strokeStyle=ice+'89';c.stroke()}
   },l*.69);
   for(let j=0;j<33;j++){
    let y=564.5,sig=5+38*Math.pow(abs(sin(.79*j+t*3.3)),3)*(.55+.4*cos(t*5.1+.3*j));
    line(x-97+j*6,y-sig*.5,x-97+j*6,y+sig*.5,ice+'93',2)
   }
   glint(x,416,ice,.7*l)
  }
  const m=raw?0:s.rack;
  person(s,0,1155-49*(raw?0:w),334,.798+.047*(raw?0:w),raw?0:.93*(1-m));
  person(s,1,395-134*(raw?0:w),294,1.026+.039*(raw?0:w),raw?0:m*.94);
  if(!raw){
   glow(133,233,310,474,'#8b88ff',.23*l);glow(1375,412,252,386,ice,.16*l);
   glint(821-w*107,287,ice,l*.54*(.7+.23*sin(t*2.3)));dust(t,29,l*.55)
  }
 }
 function world(s,width,plate){
  const {t,geo:g,raw,light:l}=s;
  // Theater and LENS share a mutable map texture. Redraw before each read.
  const map=plate||getMap(g,{danger:raw?0:1,strength:l*gain,grid:!raw,relief:true,tint:[0,0,0],lens:!raw,echo:!raw},width);
  c.drawImage(map,0,0,1600,900);
  if(raw||!graphics)return;
  const P=g.project,[x,y]=P(0,0,g.city*1.92),[bx,by]=P(0,0);
  const city=S(t,14.65,16.25),power=.65+.22*sin(t*7);
  scope(()=>{
   for(let j=0;j<3;j++){
    let f=(t*.51+j/3)%1,d=(.012+f*.099)*g.d;
    const pts=Array.from({length:85},(_,k)=>P(d*sin(k*full/84),d*cos(k*full/84),.00012*g.d));
    scope(()=>path(pts,gold,1.4),1-f)
   }
   const grid=.062*g.d;
   for(let j=-5;j<=5;j++)for(let k=-2;k<=2;k++){
    const [u,v,z,depth]=P(j*grid,k*grid);
    if(depth>0&&u>32&&u<1568&&v>72&&v<746)cross(u,v,4,ice+'89')
   }
  },S(t,6.04,6.65));
  const relay=(a,b,h,tag,col,dir=1)=>{
   const [u,v]=P(a,b,h),bottom=P(a,b);
   if(u<130||u>1470||v<92||v>660)return;
   const ex=u+dir*38;
   line(u,v,...bottom.slice(0,2),col+'ba',1.6);ring(u,v,4,col,0);ring(bottom[0],bottom[1],8,col,1.2);
   path([[u,v],[ex,v-38],[ex+dir*119,v-38]],col,1);
   box(dir>0?ex:ex-119,v-64,119,25,'#071526ca');
   text(tag,ex+dir*6,v-51,16,col,mono,dir>0?'left':'right');
   glow(u,v,22,22,col,.7*l);
   scope(()=>{c.setLineDash([4,7]);c.lineDashOffset=-t*20;line(x,y,u,v,col+'a0',1.75)})
  };
  scope(()=>{
   relay(-48,18,6,'WEST / 03',ice,-1);relay(41,-18,7,'BUOY / 06',ice);
   relay(14,36,9,'LOST / 12',rose,1);relay(-18,-58,3,'SEA / 04',ice,-1)
  },B(t,9.4,10.3,13.7,14.4));
  scope(()=>{
   relay(-3.43,-.49,.73,'PIER / 07',ice,-1);relay(2.72,-2.08,.66,'RELAY / 12',ice);
   relay(-4.46,3.13,.84,'GATE / 09',rose,-1)
  },city*(1-S(t,17,17.59)));
  if(t>9.4&&t<14.59)scope(()=>{
   for(let a=0;a<63;a++){
    const k=a/62,u=-93+k*186,b=57+12*sin(k*4.8+.38*t);
    const pt=P(u,b,0),up=P(u,b,4.7+1.9*sin(t*1.5+k*8));
    line(...pt.slice(0,2),...up.slice(0,2),rose+'b3',1.25)
   }
   const hit=P(24,55,3);
   path([[hit[0],hit[1]],[1190,173],[1450,173]],rose+'d9');
   box(1190,140,222,33,'#580d2ecf');box(1190,140,4,33,rose);
   text('MAGNETIC STORM',1204,157,20,'#ffd4df');text('通信途絶域',1194,196,18,'#ffc5d5',jp);
   glint(...hit.slice(0,2),rose,.77*l)
  },B(t,9.57,10.5,13.48,14.58));
  const dir=t<15.8?1:-1;
  scope(()=>{
   let ex=x+dir*89,ey=y-78;
   path([[x+dir*17,y-14],[ex,ey],[ex+dir*238,ey]],gold,1.6);
   box(dir===1?ex:ex-238,ey-39,238,38,'#080e19dd');
   text('A07  /  ASTER',ex+dir*10,ey-19,23,gold,mono,dir===1?'left':'right');
   text('アステル灯台',ex+dir*10,ey+23,17,white,jp,dir===1?'left':'right')
  },B(t,5.93,6.68,15.34,15.76)+B(t,15.8,16.22,17.22,17.55));
  line(bx,by,x,y,gold+'bc');line(x,y,x,0,gradient(0,y,0,0,[[0,gold],[1,gold+'00']]),1.3);
  for(let i=0;i<4;i++)ring(x,y,19+power*6,gold,2,i*1.57+t,i*1.57+1.05+t);
  ring(x,y,6,white,0);glint(x,y,gold,l*(power+.53+S(t,17.16,17.59)));
  scope(()=>{glow(x,y,372,185,gold,l*.83);glint(x,y,gold,1)},S(t,17.19,17.59))
 }

 function tower(s){
  image(art.light);
  if(s.raw)return;
  const x=1086,y=214,l=s.light,v=s.blink,t=s.t;
  glow(x,y,278,200,gold,l*(.4+.53*v));glint(x,y,gold,l*(.46+v));
  scope(()=>{
   const k=-.04+.053*sin(t*2.07);
   path([[x,y-7],[0,y+109+k*1000],[0,y-90+k*1000],[x,y+7]],
    gradient(0,0,x,0,[[0,'#ffdaa500'],[1,'#ffdfacda']]),1,true)
  },l*v,'screen');
  for(let j=0;j<84;j++){
   const z=sin(j*15.39),a=(j*67.26)%220+501,u=946+z*137+46*sin(a+j*12.76);
   scope(()=>line(u,a,u+1+j%16,a,gold,1+j%2),l*(.14+.46*v)*(.5+.49*sin(t*3+1.49*j)),'screen')
  }
  for(let j=0;j<42;j++){
   const x0=82+(j*65.81)%623,y0=639+120*cos(j*3.21+t*.22);
   scope(()=>line(x0,y0,x0+11,y0,ice,1.8),.22*(.5+.5*sin(j+t*4)))
  }
  for(let j=0;j<3;j++){
   let age=t-F.flashes[j];
   if(age>=0&&age<.8)scope(()=>ring(x,y,9+age*97,gold,1.65),.81*(1-age/.8))
  }
 }
 function close(s){
  const {t,light:l,w,raw}=s;
  image(raw||!focus?art.deck:blur('deck',art.deck),1.31,raw?0:96-81*w,40);
  if(!raw){box(0,0,1600,900,'#0b14384c');glow(310,377,419,225,ice,.36*l)}
  person(s,0,861-19*(raw?0:w),318,1.282,0);
  if(!raw){
   glow(1167,227,258,339,gold,l*.24);glow(488,312,273,295,ice,l*.21);
   dust(t,36,l*.6)
  }
 }
 function cg(s){
  const end=s.id==='reply',t=s.t,l=s.light;
  image(end?art.bay:art.mio);
  if(s.raw)return;
  if(!end){
   const srcX=437,srcY=391;
   glint(srcX,srcY,ice,(.24+s.blink*.95)*l);
   glow(1426,372,234,131,ice,l*(.32+s.blink*.6));
   for(let j=0;j<36;j++){
    const x=1193+6*j,y=316+j*.53;
    const a=(.3+s.blink*.65)*18*abs(sin(3.51*j+9*t));
    line(x,y-a,x,y+a,ice+'aa',2)
   }
   dust(t,25,l*.7)
  }else{
   const v=F.flare(t);
   glint(1210,589,gold,l*(.38+v));glow(1210,589,206,134,gold,(.2+v*.65)*l);
   for(let j=0;j<93;j++){
    const x=1210+38*sin(j*7.99)*(1+j/23),y=690+j*2;
    scope(()=>line(x,y,x+7+j%18,y,gold,1.6),l*(.28+.47*v)*(.5+.5*sin(t*3.22+j*17)))
   }
   dust(t,89,.69*l)
  }
 }
 function comm(s){
  const k=B(s.t,17.66,18.33,21.31,21.8);
  scope(()=>{
   const x=89-(1-k)*112,y=175;
   c.translate(x,y);
   box(0,-5,313,4,ice);box(0,0,313,41,'#06112bee');
   text('SERA  /  AIR 03',16,20,20,ice);ring(286,20,5,ice,0);
   scope(()=>{
    c.beginPath();c.rect(0,42,313,265);c.clip();c.translate(0,42);
    c.drawImage(art.hangar,0,0,465,265);box(0,0,313,265,'#04112668');
    person(s,2,151,101,.449);
    for(let n=0;n<60;n++)box(0,n*5,313,1,'#0e112142');
    box(0,0,313,264,gradient(0,0,0,265,[[0,'#88d9ff14'],[.77,'#0a203000'],[1,'#03102688']]))
   });
   bracket(156,175,315,267,ice,14);
   for(let j=0;j<3;j++){
    const hit=s.t>=F.flashes[j],ww=j===2?92:34,xx=j*51;
    box(xx,325,ww,5,hit?gold:'#4c637c');if(hit)glow(xx+ww/2,328,ww,10,gold,.73)
   }
   text('RX   03',309,329,16,white,mono,'right')
  },k)
 }
 function lensHood(s){
  const edge=gradient(0,0,0,900,[[0,'#01071667'],[.21,'#03081900'],[.62,'#01081500'],[.83,'#01071648'],[1,'#010718ba']]);
  box(0,0,1600,900,edge);
  box(0,0,1600,900,gradient(0,0,1600,0,[[0,'#03081c63'],[.2,'#020a1600'],[.83,'#05071800'],[1,'#0006175d']]))
 }
 function kinetics(s){
  const a=s.local,t=s.t,m=s.geo;
  const n=s.shot,b=B(a,0,.45,F.end(n)-F.cuts[n][1]-.53,F.end(n)-F.cuts[n][1]-.02);
  if(n===0){
   scope(()=>{
    const v=O(a,.06,.83);
    c.translate(814-85*s.w,204);
    box(-86,-26,172,1,ice+'a4');text('A  S  T  E  R',0,0,19,white,mono,'center');
    text('OBSERVATION   /   07',0,32,14,ice,mono,'center');
    line(0,58,0,58+69*v,ice+'81');cross(0,127,5,ice)
   },b)
  }
  if(m){
   const title=['','ORBIT','BLACKOUT','HARBOR'][n],note=['','全球観測','磁気嵐','アステル港'][n],col=n===2?rose:ice;
   scope(()=>{
    const x=92,y=462;
    box(0,0,600,900,gradient(0,0,600,0,[[0,'#020917b7'],[1,'#01081500']]));
    text('A S T E R    /    0'+n,x,y-85,17,col);
    for(let j=0,w=x;j<title.length;j++){
     const v=O(a,.04+j*.039,.55+j*.039);
     scope(()=>{text(title[j],w,y+(1-v)*38,105,white,slab,'left',700)},v);
     c.font='700 105px '+slab;w+=c.measureText(title[j]).width+1+19*(1-v)
    }
    box(x,y+65,94,3,col);text(note,x+116,y+66,23,col,jp);
    text('RANGE    '+m.d.toFixed(1).padStart(6,'0'),x,y+118,18,white);
    for(let j=0;j<44;j++)box(x+j*5,y+143,2,j%5?6:14,j/44<1-Math.log(m.d/13)/6?col:ice+'4a')
   },b);
   const px=1460;
   scope(()=>{
    for(let j=-14;j<=14;j++){
     const y=445+j*17;
     line(px,y,px+(j%5?10:24),y,'#abd5ee99',1);
     if(j%5===0)text(''+(45+j),px+35,y,13,white)
    }
    const y=421+110*sin(m.turn);path([[px+12,y],[px-9,y-6],[px-9,y+6]],gold,1,true);
    text('ELV',px,169,16,col);
    text('A07  /  OPTICAL',1497,718,15,gold,mono,'right')
   },b*.83);
  }
  if(n===4)comm(s);
  if(n===7){
   const k=O(a,.04,1.2);
   scope(()=>{
    c.translate(99+(1-k)*48,361);
    text('A S T E R      /      A 0 7',0,-101,18,ice);
    for(let [j,char] of [...'灯台の返事'].entries()){
     let w=O(a,.03+j*.104,1.22+j*.06);
     scope(()=>text(char,j*88,18*(1-w),73,white,'"Noto Serif CJK JP","Yu Mincho",serif'),w)
    }
    box(0,82,450*k,1,white);text('T H E   R E P L Y',0,118,19,white);
    box(337,114,18,5,gold);box(371,114,18,5,gold);box(405,114,42,5,gold)
   },k)
  }
 }
 function caption(s){
  if(!s.line)return;
  const [a,b,i,str]=s.line,who=Acting.cast[i];
  const vis=B(s.t,a,a+.145,b-.105,b);
  scope(()=>{
   box(0,613,1600,287,gradient(0,613,0,900,[[0,'#03091a00'],[.66,'#030714ae'],[1,'#020610d8']]));
   const y=771+12*(1-vis),col=who.color;
   box(90,y-24,5,36,col);glow(92,y-5,40,42,col,.27);
   const w=text(who.name,112,y-8,26,col,jp,'left',600);
   text(who.en+'  '+who.last,136+w,y-5,16,white);
   const h=F.actor(i,s.t).mouth;
   for(let k=0;k<22;k++){
    const v=3+(.17+.87*h)*20*abs(sin(6.9*s.t+k*.9)*cos(k*.49));
    box(1410+k*5,y-v/2,2,v,col)
   }
   box(90,y+24,1422,1,gradient(90,0,1512,0,[[0,col+'a8'],[.66,col+'1d'],[1,col+'6e']]));
   text(str,96,y+70,36,white,jp,'left',500)
  },vis)
 }
 function paint(s,w,plate){
  c.save();
  c.translate(s.x,s.y);c.scale(s.k,s.k);
  switch(s.id){
   case 'bridge':bridge(s);break;
   case 'tower':tower(s);break;
   case 'mio':close(s);break;
   case 'listen':case 'reply':cg(s);break;
   default:world(s,w,plate)
  }
  c.restore();
  if(!s.raw){lensHood(s);if(graphics)kinetics(s)}
 }
 function draw(canvas,t,doc,opts={}){
  const {raw=false,sub=true,plate=null,width=1024}=opts;
  const {ctx,accent,glow:power=1,rack=true,hud=true}=opts;
  c=ctx||canvas.getContext('2d',{alpha:false});
  ice=accent||'#81edff';gain=power;focus=rack;graphics=hud;
  const s=F.sample(t,doc,raw),dt=s.local;
  c.save();if(!ctx)c.scale(canvas.width/1600,canvas.height/900);
  c.imageSmoothingEnabled=true;
  const blend=!opts.inspect&&s.shot>0&&(s.trans==='dissolve'||s.trans==='scan')&&dt<.65;
  if(blend){
   previous=F.sample(F.cuts[s.shot][1]-.00001,doc,false,s.shot-1);
   paint(previous,width,null);
   const w=S(dt,0,.65);
   if(s.trans==='scan'){
    const edge=w*1810-65;
    scope(()=>{c.beginPath();c.rect(0,0,edge,900);c.clip();paint(s,width,plate)});
    glow(edge,430,167,1230,ice,.47);box(edge,0,3,900,ice)
   }else {
    const outer=c;
    if(!composite||composite.width!==canvas.width||composite.height!==canvas.height)composite=surface(canvas.width,canvas.height);
    // The outer camera already owns the user's zoom. Compose only at output scale.
    c=composite.getContext("2d");c.save();c.clearRect(0,0,canvas.width,canvas.height);
    c.scale(canvas.width/1600,canvas.height/900);paint(s,width,plate);c.restore();
    c=outer;scope(()=>c.drawImage(composite,0,0,1600,900),w)
   }
  }else paint(s,width,plate);
  if(!opts.inspect&&s.trans==='flash'&&dt<.48){
   const x=s.shot===4?1086:800,y=s.shot===4?282:430,w=1-S(dt,0,.48);
   glow(x,y,1880,1230,'#fff3d9',w);glow(x,y,775,711,white,w);glint(x,y,gold,w)
  }
  if(sub)caption(s);
  if(!opts.inspect&&!raw&&s.t>35.69)box(0,0,1600,900,'rgba(3,8,19,'+S(t,35.69,36)+')');
  c.restore();return s
 }
 return {draw}
}
