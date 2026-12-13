function makeScene(canvas,plates){
 const c=canvas.getContext('2d',{alpha:false}),{min,max,sin,cos,exp,sqrt,PI,abs,pow}=Math,{clamp:K,S,O,lerp:M,timing}=Director,tau=PI*2;
 const white='#f1f8ff',ice='#89dfff',amber='#ffd28e',signal='#ff5137',mint='#87ffdc',night='#020813',mono='"DM Mono",monospace',sans='"Barlow",sans-serif',display='"Bebas",sans-serif',jp='"Yu Gothic","Noto Sans CJK JP",sans-serif',serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';
 let n=5733,rand=()=>((n=(1664525*n+1013904223)>>>0)/4294967296);
 const dots=Array.from({length:660},()=>[rand(),rand(),rand(),rand(),rand()]);
 let f={},t=0,A=0,idx=0,stamp;
 const save=fn=>{c.save();fn();c.restore()};
 const blend=(a,fn,op)=>{if(a<.001)return;c.save();c.globalAlpha*=K(a);if(op)c.globalCompositeOperation=op;fn();c.restore()};
 const at=(x,y,fn,sx=1,sy=sx,r=0)=>save(()=>{c.translate(x,y);if(r)c.rotate(r);c.scale(sx,sy);fn()});
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const clip=(x,y,w,h,fn)=>save(()=>{c.beginPath();c.rect(x,y,w,h);c.clip();fn()});
 const label=(str,x,y,size,col=white,font=mono,spacing=0,align='left',weight=font===sans?700:400)=>{
  c.fillStyle=col;c.font=weight+' '+size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.letterSpacing=spacing+'px';c.fillText(str,x+(align==='center'?spacing*.5:align==='right'?spacing:0),y);c.letterSpacing='0px'
 };
 const line=(x,y,u,v,col,w=1)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()};
 const path=(ps,col,w=1)=>{c.beginPath();for(let p of ps)c.lineTo(...p);if(w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}else{c.fillStyle=col;c.fill()}};
 const cross=(x,y,r,col,w=1)=>{line(x-r,y,x+r,y,col,w);line(x,y-r,x,y+r,col,w)};
 const arc=(x,y,r,col,w=1,start=0,end=tau)=>{if(r<=0)return;c.beginPath();c.arc(x,y,r,start,end);if(w){c.lineWidth=w;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}};
 const grad=(x,y,u,v,stops)=>{let g=c.createLinearGradient(x,y,u,v);for(let [k,color] of stops)g.addColorStop(k,color);return g};
 const windowed=(v,a,b,d,e)=>S(v,a,b)*(1-S(v,d,e));
 const bell=(v,w)=>exp(-v*v/(w*w));
 const haze=(x,y,w,h,col,a=1)=>{if(!f.glow||a<.003)return;blend(a,()=>at(x,y,()=>{
  let g=c.createRadialGradient(0,0,0,0,0,1);for(let [u,b] of [[0,'ff'],[.14,'93'],[.41,'37'],[.74,'0d'],[1,'00']])g.addColorStop(u,col+b);box(-1,-1,2,2,g)
 },w,h),'lighter')};
 function spark(x,y,w,col=white,a=1,streak=1){
  if(!f.glow||a<.01)return;
  haze(x,y,w*2.6,w*2.6,col,.36*a);haze(x,y,w*5*streak,w*.075,col,a*.47);
  blend(a,()=>at(x,y,()=>path([[0,-1],[.052,-.07],[streak,0],[.055,.064],[0,1],[-.055,.064],[-streak,0],[-.058,-.067]],white,0),w,w),'lighter')
 }
 function diamond(x,y,r,col=white){at(x,y,()=>path([[0,-1],[.12,-.21],[.63,0],[.12,.21],[0,1],[-.12,.21],[-.63,0],[-.12,-.21]],col,0),r,r)}
 function dust(yMax=800,n=150,warm=false){
  if(!f.particles)return;
  blend(.84,()=>{for(let i=0;i<n;i++){
   let [u,v,q,h,m]=dots[i];
   const x=(u*1800+(6+55*m*m)*A)%1800-100,y=((v*(yMax+90)-A*(2+15*q)+90000*(yMax+90))%(yMax+90))-40;
   let a=K(.28+.54*cos(A*(.75+q)+h*43))*m;
   if(a<.03)continue;
   const r=.6+pow(h,7)*3.1;
   blend(a,()=>{line(x,y,x+r,y-r*.22,warm&&q<.7?'#ffbc71':ice,r*.66);if(h>.92&&i<130)haze(x,y,4*r,4*r,warm?amber:ice,.33)})
  }},'lighter')
 }
 function brackets(x,y,w,h,d,col){
  for(let i of [0,1])for(let j of [0,1]){
   let a=x+w*i,b=y+h*j;
   line(a,b,a+d*(1-i*2),b,col,1.3);line(a,b,a,b+d*(1-j*2),col,1.3)
  }
 }
 const shapes=[
  'M0 126 L64 -3 L129 126 L108 126 L58 23 L8 126Z',
  'M107 12 C85 -3 30 -10 11 19 C-11 54 36 65 63 76 C89 86 101 94 92 109 C82 127 32 124 5 98 L5 116 C30 134 88 135 106 109 C129 71 80 59 51 47 C27 38 17 31 25 19 C40 -1 88 10 107 30Z',
  'M0 0 H133 V10 L76 8 V126 H57 V8 L0 10Z',
  'M0 0 H108 V9 H0Z M0 55 H89 V64 H18 V117 H111 V126 H0Z',
  'M0 0 H57 C126 0 135 60 73 69 L131 126 H105 L48 65 H55 C105 65 104 8 56 8 H18 V126 H0Z'
 ].map(p=>new Path2D(p));
 const offsets=[0,198,381,589,774];
 function logo(x,y,scale,opt={}){
  const time=stamp.logo,ty=idx===2,boot=idx===3,silent=idx===0;
  const v=stamp.reveal;
  if(v===0&&!boot)return;
  at(x,y,()=>{
   const to=M(silent?1.1:1,1,O(v,0,1));
   c.scale(to,to);c.translate(-452,-63);
   const sheen=grad(0,0,0,133,[[0,'#ffffff'],[.5,white],[.7,boot?'#a6ffd7':'#c4dcf1'],[1,'#f4faff']]);
   const color=opt.color||sheen;
   const pos=M(-220,1120,S(time,3.85,5.61));
   const shine=grad(pos-60,120,pos+80,0,[[0,'#ffffff00'],[.44,'#ffffff28'],[.5,'#ffffffff'],[.82,'#ffffff11'],[1,'#ffffff00']]);
   for(let j=0;j<5;j++){
    const z=ty?O(v,j*.078,.45+j*.086):O(v,j*.043,.86+j*.032);
    const dx=(1-z)*(j-2)*(silent?95:54);
    at(offsets[j]+dx,0,()=>{
     const glyph=shapes[j],draw=(paint=color)=>{c.fillStyle=paint;c.fill(glyph)};
     if(boot){
      const q=S(time,1.6+j*.085,2.94+j*.085);
      blend(q*(1-z),()=>{c.strokeStyle=mint;c.lineWidth=1.35;c.setLineDash([260*q,360*(1-q)]);c.stroke(glyph)});
      if(z>0)clip(0,0,142,132*z,()=>{draw();box(0,127*z-5,152,4,mint)})
     }else if(ty){
       for(let k=0;k<4;k++){
        const p=O(v,j*.079+k*.04,.42+j*.068+k*.07);
        clip(-5,k*34-4,159,34,()=>at(0,(1-p)*(k%2===0?136:-136),()=>draw()))
       }
     }else blend(S(v,j*.049,.65+j*.057),()=>at(0,(1-z)*19,()=>{
       if(f.glow)blend(.72*(1-z),()=>{c.shadowColor=ice;c.shadowBlur=17+(1-z)*25;draw(ice)});
       draw();if(f.glow&&pos<1040&&pos>0)draw(shine)
     }));
    })
   }
   const u=S(time,[1.47,2.98,4.14,3.17][idx],5.09);
   if(u>0){
    const a=opt.accent||amber;
    const get=q=>[-71+1071*q,103-145*q-24*q*q];
    const pts=Array.from({length:107},(_,k)=>get(k*u/106));
    const [ex,ey]=get(u);
    const g=grad(-70,0,1000,0,[[0,a+'00'],[.11,a],[.31,a+'ac'],[.48,a+'36'],[.62,a+'70'],[.89,a],[1,a+'00']]);
    blend(S(u,0,.21),()=>{path(pts,g,1.5);path(pts.slice(0,30),g,2.7)});
    if(f.glow&&!ty&&u<1)spark(ex,ey,14+9*sin(u*PI),a,sin(PI*u),1.8);
    const [bx,by]=get(.875);
    blend(S(u,.78,.95),()=>{
     diamond(bx,by,30,a);line(bx-31,by,bx+31,by,a,.9);
     if(!ty)spark(bx,by,15+4*sin(A*1.72),a,.8+bell(time-4.75,.38),2.4)
    })
   }
   if(f.detail)blend(S(time,4.22,5.49),()=>{
     const pc=opt.sub||white;
     const spacing=15+(1-S(time,4.22,5.49))*11;
     label('薄明の航路',451,194,26,pc,serif,spacing,'center',500);
     for(let q of [-1,1]){
      const a=452+q*142,b=452+q*282;
      line(a,194,b,194,grad(a,0,b,0,[[0,pc+'c4'],[1,pc+'00']]),1.1);diamond(a,194,5,pc)
     }
   })
  },scale)
 }
 function cue(x,y,accent=amber,txt=white){
  const q=stamp.contact;if(!q||!f.prompt)return;
  const h=(.5+.5*sin(A*2.72));
  blend(q,()=>at(x,y+(1-q)*16,()=>{
    const col=accent;
    for(let k of [-1,1]){
     let r=k*(151+4*h);
     path([[r+k*8,-5],[r,0],[r+k*8,5]],col,1.4);
     line(r+k*16,0,r+k*64,0,grad(r+k*16,0,r+k*64,0,[[0,col+'aa'],[1,col+'00']]))
    }
    blend(.77+.23*h,()=>label('PRESS START',0,0,20,txt,mono,6.4,'center'));
    if(idx!==2)haze(0,2,188,28,col,.065+h*.067)
  }))
 }
 function id(x,y,col,alpha=1){
   if(!f.detail)return;
   blend(alpha,()=>at(x,y,()=>{
    diamond(0,0,23,col);arc(0,0,12,col,.85);line(-27,0,27,0,col,.85);arc(0,0,17,col,.7,PI+.36,1.84*PI);
   }))
 }
 function plate(k,m=1,x=800,y=450,atX=x,atY=y){
   const im=plates[k];
   c.drawImage(im,atX-m*x,atY-m*y,1600*m,900*m)
 }
 function beam(x,y,h,color,dir,pow){
  if(!f.glow)return;
  const dx=dir*h,dy=-h*.17;
  const g=grad(x,y,x+dx,y+dy,[[0,color+'8b'],[.42,color+'3a'],[1,color+'00']]);
  blend(pow,()=>{path([[x,y],[x+dx,y+dy-h*.049],[x+dx,y+dy+h*.046]],g,0);line(x,y,x+dx,y+dy,g,1.1)},'lighter')
 }
 function waves(x,y,col,q=1){
   if(!f.particles)return;
   blend(q,()=>{
    for(let i=0;i<255;i++){
     const [a,v,k,z,h]=dots[i],u=(v+A*(.013+.016*k))%1,dx=(a-.5)*(50+u*u*162)+sin(A*1.42+h*28)*6;
     const reflect=(.48+.52*sin(A*(1.9+2*z)-u*20+a*15))*sin(PI*u)*exp(-dx*dx/(305+u*u*650));
     if(reflect<.025)continue;
     const len=(3+27*u*u)*(.42+sin(k*4)*.6),Y=y+u*u*193;
     blend(reflect*.68,()=>line(x+dx-len,Y,x+dx+len,Y+u*cos(15*k),col,.44+u*1.1))
    }
   },'lighter')
 }
 function stars(mult=1){
  if(!f.particles)return;
  blend(mult,()=>{for(let [u,v,w,z,k] of dots){
    const a=.37+.32*sin(A*1.5*k+v*60);
    if(z<.3||a<.13)continue;
    let x=u*1600,y=v*631,r=(w**3+.21)*1.46;
    blend(a,()=>box(x,y,r,r,ice));if(z>.98&&w>.74)haze(x,y,4,4,ice,a*.5)
  }},'lighter')
 }
 function silent(){
  const rise=S(t,0,3),ign=bell(t-1.5,.5),nightK=1-S(t,0,4.89);
  box(0,0,1600,900,'#020714');
  blend(.17+.83*rise,()=>{
   plate('bay');stars(.73);
   waves(1211,719,amber);waves(345,718,ice,.66)
  });
  box(0,0,1600,900,grad(0,130,0,900,[[0,'#00051508'],[.55,'#00122a00'],[.87,'#00051916'],[1,'#00040fcc']]));
  const b=.5+.5*cos(A*1.1-1.65);
  beam(1211,589,720,amber,-1,.32*b*b);
  haze(1211,589,240,180,'#ff9d42',.14+ign*.24);spark(1211,589,21+20*b+20*ign,amber,.36+.57*b+ign,2.3);
  if(f.glow){
   const v=S(t,.41,2.68);
   blend(windowed(t,.35,.64,2.05,3.02),()=>{
    let pts=Array.from({length:88},(_,j)=>{let d=j*v/87;return [1211-429*d,589-252*d-142*sin(PI*d)]});
    path(pts,grad(1211,0,780,0,[[0,amber+'21'],[1,white]]),1);spark(...pts.at(-1),20,amber,.93,2)
   });
   const side=.6+.26*cos(A*.88);
   haze(327,515,95,95,'#5fd3ff',side*.34);spark(327,515,20,ice,.4*side,5.3);
   for(let j=0;j<4;j++){
    let k=((A*.041+j*.25)%1),x=66+k*1542,y=645-641*k+105*k*k;
    spark(x,y,3+j*1.5,ice,.57*sin(k*PI),1)
   }
  }
  id(800,172,amber,S(stamp.logo,3.5,5));
  logo(800,369,.914);cue(800,620);dust(889,105);
 }
 function cinema(){
  // Three locked camera setups on the two paintings. Only light and airborne layers move.
  const cut=f.motion?t:8;
  box(0,0,1600,900,night);
  if(cut<1.43){
   plate('bay',3.24,1210,589,966,372);
   beam(966,372,1400,amber,-1,.6);spark(966,372,59,amber,.85,4);
   blend(1-S(t,0,.38),()=>box(0,0,1600,900,night));
   if(f.detail)blend(windowed(t,.08,.5,1.2,1.43),()=>label('04  :  53   /   ASTER  BAY',136,463,25,white,mono,4));
  }else if(cut<2.8){
   plate('sera',2.77,1184,234,944,410);
   haze(262,596,624,410,'#ff9346',.28);spark(922,397,21,ice,.47,1.1);
   blend(1-S(t,1.43,1.73),()=>box(0,0,1600,900,'#ffe8cc'))
  }else{
   plate('sera');
   box(0,0,1600,900,grad(0,0,1040,0,[[0,'#01051864'],[.58,'#000a190e'],[1,'#05152400']]));
   const a=bell(t-3.27,.42),g=.45+.35*sin(A*1.62);
   haze(319,782,430,119,'#ff923d',.23+.28*a);
   spark(664,730,21+17*g,amber,.52+.36*g,2);
   haze(1348,445,477,315,'#fb7322',.056+.038*cos(A*1.37));
   spark(627,82,26,white,.22+.48*g);
   if(f.glow){
    haze(721,554,725,602,'#ffc87d',.53*a);
    spark(791,569,28,amber,.89*a,11);
    blend(1-O(t,2.8,3.28),()=>box(0,0,1600,900,'#ffdebd'))
   }
   if(f.detail)blend(S(cut,3.4,4.43),()=>{id(432,190,amber);});
   logo(434,352,.742);cue(434,574);
  }
  dust(908,206,true);
  const h=46+(1-S(cut,0,1.12))*374+56*(1-S(cut,2.78,3.31));
  box(0,0,1600,h,'#01040a');box(0,900-h,1600,h,'#01040a')
 }
