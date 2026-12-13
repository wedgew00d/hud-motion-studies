/* Portrait cels, projection marks, panels and call UI use the same film coordinates. */
function paintLine(canvas,images){
 const c=canvas.getContext('2d',{alpha:false}),{rng,smooth:S,clamp:K,out:O,unit:U,mix:M,band:B}=Motion;
 const {PI,sin,cos,sqrt,abs,round,max,min,floor}=Math,T=PI*2, rand=rng(348);
 const {crew,speeds,line}=Story;
 const white='#f5fbff',pale='#bccee2',ice='#74ecf1',navy='#040912',mono='"DM Mono",monospace',cond='Barlow,Impact,sans-serif',inter='Inter,Arial,sans-serif',jp='"Yu Gothic","Hiragino Sans","Noto Sans CJK JP",sans-serif';
 const particles=Array.from({length:177},()=>[rand(),rand(),rand(),rand()]);
 let s,t,w,h,v,hits,over,H,accent,priv;
 const q=(str,x,y,size,clr=white,font=mono,spacing=0,align='left',bold=font===inter||font===cond?700:500)=>{
   c.fillStyle=clr;c.font=bold+' '+size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.letterSpacing=spacing+'px';c.fillText(str,x,y);c.letterSpacing='0px'
 };
 const rect=(x,y,a,b,color)=>{c.fillStyle=color;c.fillRect(x,y,a,b)};
 const stroke=(x,y,a,b,color,k=1)=>{c.strokeStyle=color;c.lineWidth=k;c.strokeRect(x,y,a,b)};
 const path=(pts,color,k=1,fill=false)=>{c.beginPath();for(let [x,y]of pts)c.lineTo(x,y);if(fill){c.fillStyle=color;c.fill()}else{c.strokeStyle=color;c.lineWidth=k;c.stroke()}};
 const l=(x,y,X,Y,color,k=1)=>path([[x,y],[X,Y]],color,k);
 const arc=(x,y,r,a=0,b=T,color=white,k=1,fill=false)=>{c.beginPath();c.arc(x,y,r,a,b);if(fill){c.fillStyle=color;c.fill()}else{c.lineWidth=k;c.strokeStyle=color;c.stroke()}};
 function grad(x,y,X,Y,...stops){const g=c.createLinearGradient(x,y,X,Y);stops.forEach(([p,col])=>g.addColorStop(p,col));return g}
 const alpha=(a,draw)=>{if(a<=.001)return;c.save();c.globalAlpha*=K(a);draw();c.restore()};
 const local=(x,y,draw,scale=1,a=0)=>{c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(a);draw();c.restore()};
 const cut=(pts,draw)=>{c.save();c.beginPath();pts.forEach(p=>c.lineTo(...p));c.closePath();c.clip();draw();c.restore()};
 function glow(x,y,r,clr,amt=1,ratio=1){
   if(!s.glow)return;
   alpha(amt,()=>{c.translate(x,y);c.scale(1,ratio);c.globalCompositeOperation='lighter';const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,clr);g.addColorStop(.36,clr+'54');g.addColorStop(1,clr+'00');rect(-r,-r,r*2,r*2,g)})
 }
 function flare(x,y,r,clr=ice,a=1){
  if(!s.glow)return;
  glow(x,y,r,clr,.31*a,.035);glow(x,y,r*.29,clr,.41*a,.25);glow(x,y,r*.06,white,.76*a,.42);
  alpha(a,()=>rect(x-r,y-1,2*r,2,grad(x-r,0,x+r,0,[0,clr+'00'],[.5,white],[1,clr+'00'])))
 }
 function tick(x,y,a,r,d,col,k=1){l(x+cos(a)*r,y+sin(a)*r,x+cos(a)*(r+d),y+sin(a)*(r+d),col,k)}
 function plus(x,y,r,clr=white){l(x-r,y,x+r,y,clr,1.6);l(x,y-r,x,y+r,clr,1.6)}
 function bracket(x,y,a,b,n,col,k=2){
  for(let i of [-1,1])for(let j of [-1,1]){
    const X=x+(i===1?a:0),Y=y+(j===1?b:0);path([[X-i*n,Y],[X,Y],[X,Y-j*n]],col,k)
  }
 }
 function wave(x,y,a,b,col,amp=1,count=44){
  for(let i=0;i<count;i++){
   const d=i/count,p=t*8-d*22,u=(.12+.57*abs(cos(p*.31+i*2.2))+.31*sin(p*2.13)**2)*(.24+.76*cos(d*6.8-t*2)**2);
   const z=1.4+b*u*amp;
   rect(x+i*a/count,y-z/2,max(1.4,a/count*.57),z,col)
  }
 }
 const hit=(id,x,y,width,height,name)=>hits.push({id,x,y,width,height,name});
 function symbol(x,y,col,k=1){
   local(x,y,()=>{
    for(let j=0;j<3;j++)path([[-38+21*j,17],[-18+21*j,-17],[-3+21*j,-17],[-23+21*j,17]],j===2?col:white,1,true);
    rect(-11,21,26,2,col)
   },k)
 }
 function phone(x,y,col,d=1,angle=0){
   local(x,y,()=>{c.strokeStyle=col;c.lineWidth=2.7;c.lineCap='round';c.beginPath();c.moveTo(-14,-8);c.quadraticCurveTo(-12,-16,-7,-15);c.lineTo(-3,-7);c.lineTo(-7,-3);c.quadraticCurveTo(-4,4,3,7);c.lineTo(8,3);c.lineTo(15,8);c.quadraticCurveTo(14,15,8,15);c.quadraticCurveTo(-10,11,-14,-8);c.closePath();c.stroke()},d,angle)
 }
 function heart(x,y,r,col,fill){
   local(x,y,()=>{c.beginPath();c.moveTo(0,9);c.bezierCurveTo(-18,-2,-7,-14,0,-6);c.bezierCurveTo(7,-14,18,-2,0,9);c.closePath();c.lineWidth=1.7;c.strokeStyle=col;c.stroke();if(fill){c.fillStyle=col;c.fill()}},r/10)
 }
 const format=n=>String(floor(n)).padStart(2,'0');
 function dust(n=100,amount=1){
  if(!s.glow)return;
  alpha(amount,()=>{
   c.globalCompositeOperation='lighter';
   for(let j=0;j<n;j++){
     const [a,b,z,p]=particles[j],x=(a*w+sin(t*.31+p*43)*26+t*13*z)%w,y=(b*h+2*h-t*(7+z*17)%h)%h;
     const size=.6+z*z*2;
     alpha(.24+.25*sin(t*2+p*73),()=>{rect(x,y,size,size,white);if(z>.87)glow(x,y,size*6,accent,.8)})
   }
  })
 }
 function environment(x,y,a,b,tint,fade=0){
   const img=images.lounge;
   const k=max(a/img.width,b/img.height)*1.16,sw=k*img.width,sh=k*img.height;
   c.drawImage(img,x+(a-sw)*.5+13*sin(t*.205),y+(b-sh)*.5+6*cos(t*.3),sw,sh);
   rect(x,y,a,b,tint);
   if(fade)rect(x,y,a,b,grad(x,0,x+a,0,[0,'#010617eb'],[.28,'#020714af'],[.56,'#06142a00'],[1,'#08122e19']));
 }
 // Sprite coordinates are in pixels of the original drawing. Cross-fades affect only
 // the eyelids or mouth. Separate RGBA cels keep uniform seams and hair stationary.
 const spec=[
  {x:537,y:336,eye:[373,264,312,132],mouth:[478,421,154,79],glint:[699,434],hair:[-1,1]},
  {x:508,y:364,eye:[323,298,362,142],mouth:[463,447,140,99],glint:[701,375]},
  {x:463,y:353,eye:[312,276,300,147],mouth:[416,412,152,111],glint:[653,384]}
 ];
 function patch(im,coords){
   const [x,y,a,b]=coords,el=document.createElement('canvas');el.width=a;el.height=b;
   const d=el.getContext('2d');d.drawImage(im,x,y,a,b,0,0,a,b);d.globalCompositeOperation='destination-in';
   for(let j=0;j<2;j++){
    const g=d.createLinearGradient(0,0,j?0:a,j?b:0);g.addColorStop(0,'transparent');g.addColorStop(j?.16:.09,'black');g.addColorStop(j?.84:.91,'black');g.addColorStop(1,'transparent');d.fillStyle=g;d.fillRect(0,0,a,b)
   }
   return el;
 }
 spec.forEach((p,i)=>{p.eyes=patch(images[crew[i].key+'-smile'],p.eye);p.lips=patch(images[crew[i].key+'-smile'],p.mouth)});
 function person(i,x,eyes,scale,opt={}){
   const who=crew[i],p=spec[i],im=images[who.key],f=opt.active||0;
   const breath=s.face?sin(t*1.69+i*3.8):0;
   const offset=(s.face?3.3*sin(.94*t+i):0)+(opt.dx||0);
   const wave=sin(t*1.4+i);
   const phase=(t+[2.4,.06,1.46][i])%[4.79,3.76,4.03][i];
   const blink=B(phase,2.69,2.758,2.837,2.94);
   const smile=opt.smile||0,talk=opt.speak?K((sin(t*27)+sin(t*14.7)+1.1)*.51):0;
   const lid=s.face?max(blink,smile):0;
   const lips=i===2?(opt.dialogue?1-talk:0):(opt.dialogue?talk:0);
   local(x+offset,eyes+3.2*breath,()=>{
    c.translate(-p.x,-p.y);
    c.drawImage(im,0,0);
    if(s.face){
     alpha(lid,()=>c.drawImage(p.eyes,p.eye[0],p.eye[1]));
     alpha(max(smile*.94,lips),()=>c.drawImage(p.lips,p.mouth[0],p.mouth[1]));
    }
    glow(p.glint[0],p.glint[1],48,who.color,(.13+.09*wave)*(.6+f));
    if(f>.45&&s.glow){
     const k=K((sin(t*2.2+i)+.82)*.45);
     flare(...p.glint,94,who.color,k*.68)
    }
    // Fine flyaways bend about the hairline with progressively delayed tip motion.
    if(s.face){
     const knots=[[[343,167,222,270,321,439,173,570],[707,201,840,360,741,409,844,574]],[[285,224,81,424,261,619,339,579],[740,298,845,475,709,559,672,552]],[[331,106,200,137,125,527,312,482],[761,185,904,88,818,596,970,513]]];
     for(let [a,b,d,e,g,j,k,m] of knots[i])for(let h=0;h<3;h++){
       const twist=sin(t*1.48+i+h*.8)*8;
       c.lineWidth=1.6-h*.35;c.strokeStyle=['#9886bc62','#cdefff8c','#ffda888e'][i];c.beginPath();c.moveTo(a,b);
       c.bezierCurveTo(d+h*9,e+4*wave,g+twist,j+h*10,k+twist*2.6,m+7*wave);c.stroke()
     }
    }
   },scale,(s.face?.0038*wave:0)+(opt.lean||0));
 }
 function radar(x,y,r,col,dir=1){
    const a=t*.13*dir;
    for(let j=0;j<3;j++){
     arc(x,y,r+j*11,0,T,col+jx(j),1.25);
     for(let k=0;k<7;k++)arc(x,y,r+j*11,a*(2*j-1)+k*T/7,a*(2*j-1)+k*T/7+.14+.29*particles[k+j][1],col+'89',j===0?3:1.5);
    }
    for(let j=0;j<100;j++)tick(x,y,a+j*T/100,r+27,j%5?5:13,col+'86',j%5?1:2);
    function jx(i){return ['69','32','50'][i]}
 }
 function top(connected=false){
   const y=v?83:59,F=v?1.15:1;
   rect(0,0,w,v?153:112,'#040a15f2');
   l(0,v?152:111,w,v?152:111,'#61819a81');
   symbol(v?76:93,y,accent,v?.99:1.04);
   q('PRIVATE LINE',v?137:159,y-6,v?47:46,white,cond,2.8);
   if(!v){
    l(471,33,471,83,'#59708c');
    q(connected?(priv>.5?'個人回線':s.mode==='dial'?'回線接続中':'通話中'):'通信相手を選択',507,y,24,white,jp,3);
    if(s.demo&&!s.film){
      hit('pause',798,12,421,88,s.paused?'再生':'一時停止');
      if(s.paused)path([[814,41],[814,73],[841,57]],ice,1,true);
      else {rect(814,44,7,26,ice);rect(828,44,7,26,ice)}
      q((s.paused?'PAUSED  ':'REEL    ')+format(Math.floor((s.t+1e-6)*30)/30)+' s',859,y,21,white,mono,1.5);
      q('F '+String(Math.floor((s.t+1e-6)*30)%30).padStart(2,'0')+'  /  42 s',1054,y,18,accent,mono,.75)
    }else if(s.hud){q('ORBITAL RELAY     /     03',807,y,15,pale,mono,1.75);wave(1104,y,125,26,accent,.83,32)}
   }
   const toggle=(id,X,width,label,mode)=>{
    const active=over===id;const height=v?100:67;
    hit(id,X,y-height*.5,width,height,label);
    if(active)rect(X,y-height*.45,width,height*.9,'#214568');
    const G=mode?accent:pale;
    if(id==='audio'){
      wave(X+18,y,34,43,G,mode?.95:.13,7);if(!mode)l(X+18,y+16,X+50,y-16,G,1.7)
    }else if(id==='options'){
      for(let j=0;j<3;j++){let yy=y-13+j*13;l(X+15,yy,X+47,yy,G,2);rect(X+(j===1?34:21),yy-4,6,8,G)}
    }else{
      if(s.demo)rect(X+17,y-9,18,18,accent);
      else path([[X+14,y-11],[X+14,y+11],[X+32,y]],G,1,true)
    }
    q(label,X+(id==='demo'?48:63),y+(v?0:1),v?25:21,G,jp,1.3)
   };
   if(s.demo&&!s.film){
    const y=v?153:111;
    const px=w*K(s.t/Reel.length);
    rect(0,y-3,w,6,'#41536d');rect(0,y-3,px,6,accent);arc(px,y,8,0,T,white,0,true);
   }
   if(v&&s.demo&&!s.film){
    hit('pause',397,y-48,93,98,s.paused?'再生':'一時停止');
    if(s.paused)path([[431,64],[431,102],[461,83]],ice,1,true);
    else {rect(428,65,8,35,ice);rect(448,65,8,35,ice)}
    
   }
   if(!s.demo||!s.film){
    const pad=v?17:55;
    if(!connected||s.demo)toggle('demo',w-pad-(v?565:553),v?212:175,s.demo?'上映終了':'自動上映',s.demo);
    toggle('audio',w-pad-(v?345:357),v?168:185,s.sound?'音 ON':'音 OFF',s.sound);
    toggle('options',w-pad-(v?164:154),v?164:154,'設定',s.panel);
   }
 }
 function strip(i,points,bounds,active,enter){
   const who=crew[i],col=who.color;
   const [x,y,a,b]=bounds;
   const cx=x+a/2,cy=y+b/2,Y=v?y+b*.389:376;
   const px=v?x+a*.708:cx+(1-i)*8;
   const picScale=v?.826+.09*active:(i===0?.765:i===1?.712:.725)+.068*active;
   cut(points,()=>{
    rect(0,y,w,b,who.dark);
    alpha(.87,()=>environment(v?0:x-160,y,v?w:a+320,b,who.dark+'63'));
    rect(0,y,w,b,grad(0,y,0,y+b,[0,'#010415ae'],[.23,'#06101a2e'],[.69,'#04091858'],[1,'#020916de']));
    glow(px,Y+25,v?409:477,col,.31+active*.27);
    if(s.hud){
     alpha(.58,()=>radar(px,Y,v?238:263,col,i===1?-1:1));
     alpha(.25,()=>{for(let k=0;k<18;k++)l(x+39*k,y,x+39*k-110,y+b,col+'69',.85)});
     alpha(.38,()=>q('0'+(i+1),v?x+123:cx-a*.406,y+(v?93:135),v?205:241,col,cond,-2));
     for(let j=0;j<27;j++){
       let ax=x+a*particles[12*i+j][0],ay=y+b*particles[24*i+j][1];plus(ax,ay,4,col+'9a')
     }
    }
    person(i,px,Y+36*(1-enter),picScale,{active,dx:s.mx*13,lean:.008*active*(i-1)});
    rect(0,y,w,b,'#040820'+Math.floor((1-active)*58).toString(16).padStart(2,'0'));
    if(!v){
     rect(0,y,w,b,grad(0,y,0,y+b,[0,'#00000000'],[.48,'#00000000'],[.66,'#04091260'],[.84,'#010815eb'],[1,'#040b15']));
    }else rect(0,y,w,b,grad(0,0,w,0,[0,'#050916fe'],[.28,'#060b18e1'],[.59,'#08102700']));
    const anchor=v?64:x+48-(i===0?0:41),base=v?y+b*.6:y+b-166;
    if(s.hud){
     const lx=v?71:x+105-(i===0?55:0),ly=y+(v?51:53);
     if(!v){rect(lx-5,ly-17,107,33,'#020613be');q('CH  0'+(i+1),lx+8,ly,18,col,mono,1.4)}
     else q('CH  0'+(i+1),lx,ly,23,col,mono,1.6);
     const rx=v?w-61:x+a-43;
     for(let k=0;k<(v?34:51);k++){
      const yy=y+62+8*k;
      const start=rx+(v?0:-(yy-cy)*.115);
      l(start,yy,start-(k%5?6:16),yy,col+(k%5?'6e':'c7'),1.1)
     }
     if(!v)q(who.zone,rx-9,y+456,13,pale,mono,2,'right')
    }
    local(anchor,base+31*(1-enter),()=>{
     const nmY=v?-30:0;
     rect(0,nmY-99,43,4,col);
     q(who.role,57,nmY-99,v?23:18,col,mono,3.1);
     local(0,nmY-13,()=>{c.transform(1,0,-.098,1,0,0);q(who.en,0,0,v?128:116+active*15,white,cond,2)});
     q(who.jp,3,nmY+80,v?34:29,white,jp,v?3:2,'left',700);
     const nameWidth=[163,138,214][i];
     q(who.job,v?3:nameWidth+22,nmY+(v?133:81),v?24:20,pale,jp,1.4);
     if(s.known[i]){heart(v?373:a-117,nmY+76,15,col,true)}
     if(!v){
       const stripW=a-116;
       l(0,127,stripW,127,col+'76',1);rect(0,124,stripW*(.16+.84*active),5,col);
       if(active>.28)flare(stripW*(.16+.84*active),126,259,col,.87);
       wave(stripW-72,0,66,36,col,.48+active*.52,15)
     }
    });
    if(active>.01){
      rect(0,y,w,4,col);flare(px+sin(t*1.51)*264,y+4,440,col,active*.87);
      if(s.hud&&!v)alpha(active,()=>{bracket(px-199,Y-185,398,382,18,col+'b6',2.6);plus(px-217,Y,6,col)})
    }
   })
 }
 function geometry(){
   const box=[],xx=[0],wide=v?0:48;
   for(let i=0;i<3;i++)xx.push(xx[i]+w/3+wide*(s.fx[i]*3-1));
   for(let i=0;i<3;i++){
    const y=v?157+i*505:118,b=v?497:826,dx=47;
    let L=xx[i]+(i?5:0),R=xx[i+1]-(i===2?0:5);
    const points=v?[[0,y],[w,y],[w,y+b],[0,y+b]]:[[L+(i?dx:0),y],[R+(i===2?0:dx),y],[R-(i===2?0:dx),y+b],[L-(i?dx:0),y+b]];
    box.push({points,bds:[v?0:L,y,v?w:R-L,b]})
   }
   return box
 }
 function selection(interactive=true){
   rect(0,0,w,h,navy);
   const geom=geometry();
   for(let [i,{points,bds}]of geom.entries()){
    const p=s.reduced?1:O(s.t,-.11+i*.091,.47+i*.091);
    if(interactive){hit('p'+i,...bds,crew[i].jp+' に発信');hits.at(-1).points=points}
    alpha(.22+.78*p,()=>strip(i,points,bds,s.fx[i],p));
    if(!v&&i>0){l(...points[0],...points[3],crew[i].color+'8b',1.7);const a=(.15+.24*t+i*.33)%1;
      flare(M(points[0][0],points[3][0],a),M(points[0][1],points[3][1],a),164,crew[i].color,.44)}
   }
   dust();top();
   const base=v?1673:946;
   rect(0,base,w,h-base,'#060c18');
   rect(0,base,w,1,'#5e7a99');
   const yy=base+(v?62:68),pos=v?49:81;
   rect(pos,yy-28,4,55,accent);
   q(s.known[s.i]?'PROMISE   /   '+H.en:'INBOX   /   '+H.en,pos+23,yy-23,v?19:16,accent,mono,2);
   q(s.known[s.i]?H.saved:H.note,pos+23,yy+14,v?30:25,white,jp,.9);
   if(!v&&!s.film&&!s.demo)q('←  →   選択       ENTER   発信',1250,yy,18,pale,jp,1.7,'right');
   const x=v?46:1319,y=v?1798:970,a=v?988:531,b=v?98:84;
   hit('dial',x,y,a,b,'通信開始');
   path([[x+21,y],[x+a,y],[x+a-20,y+b],[x,y+b]],over==='dial'?white:accent,1,true);
   phone(x+(v?265:99),y+b/2,navy,v?1.3:1);
   q(s.demo&&!s.film?(s.paused?'一時停止中':'自動上映中'):H.short+' に発信',x+a*.535,y+b*.495,v?35:28,navy,jp,3,'center',700);
   for(let k=0;k<3;k++){
    const X=x+a-95+k*13;
    path([[X,y+b/2-9],[X+8,y+b/2],[X,y+b/2+9]],'#061626',2.7)
   }
 }
 function orbit(x,y,width,p){
  local(x,y,()=>{
   const r=Motion.rig([306,139,1,.22+.1*sin(t*.47),.49+.06*cos(t*.71),-.09],1130);
   const proj=(a,b,e=0)=>r.project([a,e,b]);
   const pos=(a,z=1)=>proj(z*235*cos(a),z*195*sin(a));
   const ring=(r,col,k,a=0,b=T)=>path(Array.from({length:101},(_,i)=>pos(M(a,b,i/100),r)),col,k);
   alpha(p,()=>{
    for(let j=-5;j<=5;j++){path([proj(48*j,-240),proj(48*j,240)],'#86d4fb44');path([proj(-260,48*j),proj(260,48*j)],'#86d4fb44')}
    for(let n=0;n<4;n++)ring([.58,.73,.95,1.04][n],n%2?ice:'#b5e6ffa6',n===1?3:1.3);
    for(let n=0;n<10;n++)ring(1.12,n%3?accent:white,3,n*T/10+t*.18,n*T/10+.37+t*.18);
    for(let i=0;i<85;i++){
     const a=i*T/85;path([pos(a,1.19),pos(a,1.19+(i%5?.023:.062))],pale,1.4)
    }
    for(let j=0;j<12;j++){
     let a=T*j/12;
     const [xx,yy]=pos(a,.84);path([pos(a,.52),pos(a,1.05)],pale,1);plus(xx,yy,4,white)
    }
    const a=[-1.1,.17,2.24][s.i],m=pos(a,.96),k=O(s.age,0,.93),p1=[m[0],m[1]-87*k];
    path([proj(0,0),m,p1],accent,2.8);arc(m[0],m[1],9,0,T,accent,2);flare(...m.slice(0,2),272,accent,.8);glow(m[0],m[1],110,accent,.55);
    const labelX=K(m[0]-92,0,448);
    rect(labelX,p1[1]-33,184,33,accent);q(H.map,labelX+92,p1[1]-15,17,navy,mono,1,'center');
    q('SECTOR  '+H.id,2,258,16,ice,mono,1.5);
    q('SUNRISE    '+H.stamp,613,258,16,white,mono,1.5,'right')
   })
  },width/620)
 }
 function callView(p=1){
   const i=s.i,pl=priv,pop=O(p,.62,.99),claim=pl>.45,early=s.mode==='dial';
   const brief=s.node==='brief',last=s.node.startsWith('end')||s.node==='again';
   const bg=geometry()[i].bds,at=v?w*.708:bg[0]+bg[2]*.5+(1-i)*8;
   const ease=S(p,.08,.68);
   const cx=M(at,v?538:1314-95*pl,ease)+s.mx*18;
   const ey=M(v?bg[1]+bg[3]*.389:376,v?518:394+29*pl,ease);
   const far=[.833,.78,.793][i];
   const z=M(v?.916:far,v?1.13+pl*.12:(i===0?1:.974)+.14*pl,ease);
   const data=line(i,s.node,s.known[i]),n=Story.typing(s);
   const speak=s.mode==='call'&&n<data.text.length&&n>0;
   const smile=(last?B(s.age,.14,.29,1.21,1.66):s.node==='private'?B(s.age,.33,.55,1,1.35):s.node==='brief'?0:B(s.age,.21,.43,.61,.89))*(early?0:1);
   environment(0,0,w,h,claim?'#390e2418':'#031e3b2b',1);
   if(v)rect(0,h*.45,w,h*.55,grad(0,h*.45,0,h,[0,'#01091400'],[1,navy]));
   glow(cx,ey+50,639,claim?'#ff8848':accent,.18);
   if(s.hud){
    alpha((1-pl)*.68,()=>radar(cx,ey,416,accent));
    alpha((1-pl)*.43,()=>{
     for(let k=0;k<35;k++){
      const x=k*61-(t*17)%61;
      l(x,123,x,1011,'#77c7f739');
      if(k%3===1)plus(x,662,5,ice)
     }
    });
    if(!v&&!brief)alpha((1-pl)*pop,()=>{
     q('CHANNEL    '+H.id,100,217,17,accent,mono,3);
     q(H.en,93,325,157,white,cond,4);
     q(H.family,104,430,26,accent,inter,10);
     l(101,471,541,471,pale+'a6');rect(100,469,124,5,accent);
     q(H.job+'   /   '+H.age+' 歳',102,511,23,pale,jp,2);
     for(let k=0;k<13;k++){rect(492+k*4,499,1.6,15,k%3===1?white:accent)}
     const off=O(s.age,0,.75);path(Motion.trim([[547,471],[680,471],[821,330],[cx-242,330]],off),accent,1.4);
     arc(cx-242,330,7,0,T,accent,1.5);glow(cx-242,330,34,accent,.38)
    })
   }
   if(pl>.01){
    alpha(pl,()=>{
     if(!v){
       q('P R I V A T E    L I N E',104,247,21,'#ffe2b7',mono,2.9);
       q(H.short,99,329,82,white,jp,6,'left',600);
       l(103,414,385,414,'#f9d7baa1');heart(414,414,11,'#ffb6ad',true)
     }
     if(s.glow)for(let j=0;j<45;j++){
       const [a,b,z,o]=particles[j],x=a*w+28*sin(t*.52+j),y=b*h-17*sin(t*.7+j);
       if(abs(x-cx)<260)continue;
       glow(x,y,16+z*68,j%3?'#ffb576':'#97c8ff',.12+o*.3)
     }
    });
   }
   if(brief&&s.hud&&!v)orbit(113,274,672,O(s.age,0,.55));
   // Typographic pass, behind the live picture.
   if(p<1){
     const sw=S(p,0,.115)*(1-S(p,.68,.95));
     alpha(sw,()=>{
       for(let j=0;j<3;j++){
        const x=(j-1)*120+(j%2?1:-1)*(p-.65)*570+40;
        c.font='700 '+(v?365:478)+'px Barlow';c.textAlign='left';c.lineWidth=2;c.strokeStyle='#f5fdff92';c.textBaseline='middle';
        c.strokeText(H.en,x,(v?458:180)+386*j)
       }
       rect(0,0,w,h,accent+'2a')
     })
   }
   person(i,cx,ey,z,{active:1,smile,speak,dialogue:!early,lean:.012*pl*sin(s.session*1.08)});
   if(v){
    rect(0,885,w,1035,grad(0,885,0,1785,[0,'#02061300'],[.28,'#010514cc'],[.63,'#030919f8'],[1,'#030915']));
    if(brief&&s.hud)alpha(.95,()=>{rect(52,769,560,284,'#010f25b3');orbit(78,805,497,O(s.age,0,.51))})
   }else if(s.hud){
    alpha((1-pl)*pop,()=>{
     const x=1812;
     for(let j=0;j<84;j++){
        const y=214+j*8;l(x,y,x-(j%6?7:16),y,accent+'b2',1.4);
        if(j%12===0)q(String(12+j),x-25,y,13,white,mono,1,'right')
     }
     bracket(879,168,912,799,43,white+'bd',2);
     for(let j=0;j<12;j++)rect(932+j*18,933,13,5,j<10?accent:pale);
     q('RX    /    '+H.id,1734,927,14,white,mono,1.4,'right')
    })
   }
   if(s.hud&&pl>0&&s.glow){
    flare(w*.344,h*.499,704,'#ff945e',pl*.65);
    for(let j=0;j<5;j++)glow(100+j*347,1054+40*cos(j*32+1.6*t),190,'#fd8048',pl*.32)
   }
   dust(89,.69);
   if(p<1){
    const x=v?0:88,base=v?1040:411,span=v?1080:822;
    alpha(B(p,.1,.25,.73,.92),()=>{
     for(let j=0;j<12;j++){
       const k=O(p,.12+j*.014,.52+j*.014),end=S(p,.59+j*.012,.83+j*.012),x0=(1-k)*-1036-end*1080;
       cut([[0,base-157+j*28],[w,base-157+j*28],[w,base-129+j*28],[0,base-129+j*28]],()=>{
          rect(x+x0,base-155,span,325,navy);
          local(x+36+x0,base,()=>{c.transform(1,0,-.1,1,0,0);q(H.en,0,-20,v?224:214,white,cond,6)});
          q(H.family+'    /    '+H.role,x+56+x0,base+110,22,accent,mono,5)
       })
     }
     rect(0,base+164,w*S(p,.19,.58),4,accent);flare(w*S(p,.19,.58),base+163,625,accent,.9)
    });
    const y=h*(1.12*U(p,.23,.86));
    if(p<.88){
      rect(0,y-148,w,148,grad(0,y-148,0,y,[0,accent+'00'],[1,accent+'61']));
      for(let j=0;j<18;j++)rect(0,y-j*5,w,1,accent+'6a');
      l(0,y,w,y,white,2);flare(cx,y,732,accent);
    }
    const row=v?1467:836;
    alpha(S(p,.23,.37)*(1-pop),()=>{
     rect(x,row,span,73,'#010614db');
     q('ESTABLISHING   LINK',x+32,row+36,24,white,mono,2.5);
     q(String(floor(p*100)).padStart(3,'0')+' %',x+span-34,row+36,23,accent,mono,2,'right');
     rect(x,row+71,span*p,4,accent)
    })
   }
   if(s.mode==='switch'&&pl>=.02&&pl<1){
     const e=sin(pl*PI);alpha(e,()=>{
       rect(0,0,w,h,'#0a122782');
       rect(0,h*.5-42,w,84,'#051220dd');
       q('PRIVATE    /    LINK',w/2,h*.5,34,white,mono,9,'center');flare(w*pl,h*.5+43,856,'#ff9b83')
     })
   }
   top(true);
   if(early){
     if(!s.demo){hit('skip',w-300,h-126,274,116,'接続演出をスキップ');rect(w-273,h-105,233,73,'#020914d9');q('スキップ  »',w-154,h-70,v?29:23,white,jp,1.5,'center')}
     return
   }
   const tint=claim?'#ffc3ad':accent;
   const x=v?45:94,y=v?1132:664,a=v?990:762;
   alpha(s.mode==='switch'?1-B(pl,0,.16,.73,1):1,()=>{
    const long=v?134:97;
    if(!v){
      rect(x-34,y-71,a+77,439,grad(x,0,x+a+46,0,[0,'#030913fa'],[.9,'#040a17ec'],[1,'#04091564']));
      l(x-34,y-71,x+a+43,y-71,tint+'a5');rect(x-34,y-71,142,3,tint)
    }
    if(claim)heart(x+16,y-19,v?15:12,tint,true);
    else{arc(x+13,y-19,7,0,T,ice,1,true);glow(x+13,y-19,32,ice,.55)}
    q(claim?'PRIVATE':'LIVE',x+49,y-18,v?27:20,tint,mono,2);
    q(v?H.jp:H.short,x+(claim?(v?229:188):(v?174:147)),y-21,v?36:27,white,jp,2,'left',700);
    wave(x+a-(v?305:254),y-19,v?139:126,v?54:42,tint,speak?1:.21);
    q(format(s.session/60)+':'+format(s.session%60),x+a-7,y-19,v?30:22,pale,mono,1,'right');
    const fs=v?39:31,txt=data.text.slice(0,n);
    txt.split('\n').forEach((ln,j)=>q(ln,x+4,y+(v?62:47)+j*(v?65:49),fs,white,jp,.49));
    if(speak&&s.hud){const row=txt.split('\n');let px=x+9+c.measureText(row.at(-1)).width;rect(px,y+(v?44:34)+(row.length-1)*(v?65:49),3,v?41:32,tint)}
    const topY=y+(v?209:149),bh=v?126:76,gap=v?22:12;
    if(s.mode==='call'){
      hit('reveal',x-14,y+2,a+25,topY-y-3,'セリフをすべて表示');
      data.choices.forEach(({label,next},k)=>{
       let Y=topY+k*(bh+gap),hot=over==='opt'+k||s.hovered===k,em=['again','private','save'].includes(next);
       const ac=em?'#ffafbe':tint;
       hit('opt'+k,x,Y,a,bh,label);
       const p=O(s.age,.04+.099*k,.36+.099*k);
       alpha(.16+.84*p,()=>local(x+42*(1-p),Y,()=>{
         const shape=[[0,0],[a-16,0],[a,16],[a,bh],[0,bh],[0,0]];
         path(shape,hot?ac:em?'#32192bef':'#0a1c30f5',1,true);
         path(shape,ac+'93',1.25);rect(0,0,5,bh,ac);
         const col=hot?navy:white;
         if(em)heart(v?53:41,bh/2,v?16:12,hot?navy:ac,false);
         else q('0'+(k+1),v?53:42,bh/2,v?28:19,hot?navy:ac,mono,1,'center');
         q(label,v?103:78,bh*.49,v?35:26,col,jp,.56,'left',600);
         q('›',a-36,bh*.43,v?50:38,col,inter,0,'center')
       }))
      })
    }
   });
   if(s.mode==='call'&&!s.demo){
     const ex=v?w*.5:w-209,ey=v?1780:1004;
     const sx=v?520:249;
     hit('exit',ex-sx*.5,ey-(v?52:37),sx,v?105:74,'通話を切る');
     rect(ex-sx*.5,ey-(v?52:37),sx,v?105:74,over==='exit'?'#9d2945':'#170d1bea');
     stroke(ex-sx*.5,ey-(v?52:37),sx,v?105:74,'#ff6d8d9a',1.6);
     phone(ex-(v?101:68),ey,'#ff7692',v?1.26:.92,PI*.75);
     q('通話終了',ex+(v?39:26),ey,v?32:23,white,jp,2.6,'center')
   }
 }
 function dialing(){
   let p=K(s.u/speeds[s.speed][2]),g=geometry()[s.i],k=S(p,0,.43);
   if(p<.435){selection(false);hits=[]}
   const points=g.points.map(([x,y],i)=>[M(x,i===0||i===3?0:w,k),M(y,i<2?0:h,k)]);
   cut(points,()=>callView(p));
   if(k<1){path(points,accent,3);flare(...points[0],289,accent,.77)}
 }
 function ending(){
    const dur=(s.outcome?1.5:.95)*(.48+.52*speeds[s.speed][2]/2.16),z=K(s.u/dur);
    if(z<.45){callView(1);hits=[];rect(0,0,w,h,'#020612'+round(S(z,0,.38)*255).toString(16).padStart(2,'0'))}
    else if(z<.77)rect(0,0,w,h,navy);
    else {selection(false);hits=[];rect(0,0,w,h,'#010411'+round(255*(1-S(z,.77,1))).toString(16).padStart(2,'0'))}
    const R=(1-S(z,0,.39))*h/2;
    if(z<.45){rect(0,0,w,h/2-R,navy);rect(0,h/2+R,w,h/2-R,navy)}
    flare(w/2,h*.5,957,accent,B(z,.04,.26,.28,.5));
    alpha(B(z,.21,.36,.76,.91),()=>{
     const col=s.outcome?'#ffafbf':accent;glow(w/2,h/2,540,col,.13,.5);
     q(s.outcome?'PROMISE     /     '+H.en:'SIGNAL    CLOSED',w*.5,h*.5-50,24,col,mono,6,'center');
     q(s.outcome?H.promise:'通話を終了しました',w/2,h/2+32,46,white,jp,3,'center');
     if(s.outcome)heart(w/2,h/2-122,19,col,true)
    })
 }
 // Hold the same two expression layers used in dialogue, with no idle motion.
 function gallery(){
    hits=[];const g=s.cast,header=v?155:102,base=v?1637:962;
    const on=g.smile;
    rect(0,0,w,h,'#070d18');
    symbol(v?89:94,header/2,ice);
    q('PRIVATE LINE',150,header/2-4,v?47:42,white,cond,2.9);
    if(!v){
      l(457,28,457,77,'#516376');
      q('CHARACTER FILES',494,header/2-1,25,pale,mono,4)
    }
    for(let i=0;i<2;i++){
      const x=w-(v?624:637)+i*(v?239:228),b=v?96:66,a=v?220:214,y=(header-b)/2;
      const hot=on===!!i;
      hit('cel'+i,x,y,a,b,i?'笑顔':'通常');
      rect(x,y,a,b,hot?ice:over==='cel'+i?'#355169':'#172940');
      q(i?'笑顔':'通常',x+a/2,header/2-1,v?33:25,hot?navy:white,jp,4,'center',700)
    }
    q('×',w-81,header/2-3,52,white,inter,0,'center');hit('back',w-146,0,146,header,'閉じる');
    for(let i=0;i<3;i++){
      const who=crew[i],im=images[who.key],col=who.color;
      if(!v||i===g.index){
        const X=v?0:640*i,A=v?w:640,Y=header+4,B=base-Y;
        const bg=grad(X,Y,X+A,Y+B,[0,'#edf5fc'],[.51,who.tone],[1,'#b4cbe1']);
        rect(X+3,Y,A-6,B,bg);
        rect(X+3,Y,A-6,B,'#e9f3fe6a');
        cut([[X+3,Y],[X+A-3,Y],[X+A-3,base],[X+3,base]],()=>{
          q('0'+(i+1),X+A-15,Y+(v?245:180),v?600:409,'#ffffff74',cond,-8,'right');
          for(let k=0;k<42;k++){
            const y=Y+(k+1)*B/43;
            l(X+4,y,X+A-3,y,'#70869c2a',1);
            rect(X+11,y,k%5?8:23,1.8,'#36405488')
          }
          const zoom=Math.min(B/im.height,A/im.width);
          const dx=X+(A-im.width*zoom)/2,dy=base-im.height*zoom;
          local(dx,dy,()=>{
            c.drawImage(im,0,0);
            if(on){
              const p=spec[i];
              c.drawImage(p.eyes,p.eye[0],p.eye[1]);
              c.drawImage(p.lips,p.mouth[0],p.mouth[1])
            }
          },zoom);
          rect(X+27,Y+23,v?187:122,v?56:38,navy);
          rect(X+27,Y+23,6,v?56:38,col);
          q('CH  0'+(i+1),X+(v?120:89),Y+(v?52:43),v?28:18,white,mono,2,'center')
        });
        rect(X+4,base,A-8,5,col);
        q(who.en,X+(v?52:39),base+(v?76:54),v?74:54,white,cond,2);
        q(who.jp,X+(v?315:213),base+(v?50:42),v?38:26,white,jp,2,'left',600);
        q(who.job+'   /   '+who.age+' 歳',X+(v?315:213),base+(v?104:80),v?28:20,pale,jp,1.5);
        if(!v)q(who.role,X+A-40,base+58,18,col,mono,2,'right');
      }
      if(v){
        const x=38+i*339;
        rect(x,1795,324,96,g.index===i?col:'#18293f');
        q(who.en,x+162,1841,42,g.index===i?navy:white,cond,3,'center');
        hit('cast'+i,x,1795,324,96,who.jp)
      }
    }
 }
 function settings(){
   hits=[];rect(0,0,w,h,'#020410cd');hit('options',0,0,w,h,'設定を閉じる');
   const X=w/2-470,Y=h/2-413;
   local(X,Y,()=>{
     rect(0,0,940,826,'#091525');stroke(0,0,940,826,'#527d93',1.4);
     hit('noop',X,Y,940,826,'設定');rect(0,0,281,5,ice);
     q('LINE  CONTROL',54,72,47,white,cond,2.8);q('演出設定',397,74,30,pale,jp,2);
     hit('gallery',X+593,Y+25,202,87,'立ち絵を見る');
     rect(593,29,202,79,over==='gallery'?'#395674':'#1b304b');q('立ち絵を見る',694,69,24,ice,jp,1,'center',600);
     hit('back',X+805,Y+15,112,106,'閉じる');q('×',865,68,44,ice,inter,1,'center');
     q(s.demo?'上映中は接続時間を固定':'接続演出の長さ',57,164,30,white,jp,2);
     speeds.forEach(([label,name,sec],i)=>{
        const x=57+i*278,on=s.speed===i;if(!s.demo)hit('speed'+i,X+x,Y+202,266,102,name);
        rect(x,202,264,102,on?ice:over==='speed'+i?'#274b66':'#142a41');q(label,x+132,234,24,on?navy:white,inter,1,'center');
        q(sec.toFixed(2)+' s',x+132,277,22,on?navy:pale,mono,1,'center')
     });
     for(const [i,[key,name]]of [['glow','光のにじみ・浮遊光'],['face','表情・まばたき・呼吸'],['hud','計器・装飾レイヤー']].entries()){
       const y=372+87*i;hit(key,X+50,Y+y-40,840,79,name);
       q(name,57,y,31,white,jp,2);l(56,y+42,881,y+42,'#304863');
       rect(764,y-20,118,40,s[key]?ice:'#2c394f');
       q(s[key]?'ON':'OFF',823,y,24,s[key]?navy:white,mono,1,'center');
     }
     q(s.volatile?'この環境では、約束の記録はこの画面を閉じるまでです':s.demo?'表情や光の比較は上映中だけ反映されます':'数字キーで選択　／　Esc で戻る　／　M で音を切替',56,638,23,pale,jp,.45);
     for(const [i,[key,name]] of [['full',document.fullscreenEnabled?(document.fullscreenElement?'全画面を解除':'全画面'):'全画面非対応'],['reset',s.confirm?'もう一度押して消去':'約束をリセット'],['back','閉じる']].entries()){
       const x=57+i*278;rect(x,693,262,83,i===2?ice:'#172e45');q(name,x+131,734,24,i===2?navy:i===1?'#ffb1b4':white,jp,1,'center',600);
       if(key!=='full'||document.fullscreenEnabled)hit(key,X+x,Y+693,262,83,name)
     }
   })
 }
 return state=>{
   s=state;t=s.t;v=canvas.width<canvas.height;w=v?1080:1920;h=v?1920:1080;H=crew[s.i];accent=H.color;priv=s.priv;
   over=s.over;hits=[];c.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
   if(s.cast){gallery();return hits}
   if(s.mode==='select')selection();
   else if(s.mode==='dial')dialing();
   else if(s.mode==='end')ending();
   else callView();
   if(s.film){rect(0,0,w,111,'#040b15');symbol(87,55,accent);q('PRIVATE LINE',152,51,46,white,cond,3);q('HUD MOTION STUDIES     /     03',w-81,55,21,pale,mono,3,'right');wave(w-750,54,120,42,accent,.98)}
   if(s.demo&&!s.film){
     hit('scrub',0,v?137:96,w,v?54:35,'上映位置を変更')
   }
   if(s.panel)settings();
   return hits;
 }
}
