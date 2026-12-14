function makePainter(canvas,art,surface){
 const V=Voyage,{B,F,g,cast,visited,amount,cap:clamp}=V,TAU=2*Math.PI;const K=(n,a=0,b=1)=>clamp(n,a,b),S=(v,l=0,h=1)=>{const n=K((v-l)/(h-l),0,1);return n*n*(3-2*n)},M=(x,y,u)=>x+(y-x)*u;
 const {sin,cos,max,min,abs,round,floor,PI,pow,exp}=Math;
 const ink='#030914',ice='#9eeeff',fog='#b6cddd',white='#f6fbff';
 const mono='"DM Mono",monospace',bar='Barlow,sans-serif',eng='Inter,sans-serif',jp='"Yu Gothic","Hiragino Sans","Noto Sans CJK JP",sans-serif',serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';
 let c=canvas.getContext('2d',{alpha:false});
 let W,H,X,Y,m,s,fx,t,n,hue,hits,hot,age;
 const save=fn=>{c.save();try{fn()}finally{c.restore()}};
 const a=(op,fn,blend)=>{if(op<.001)return;c.save();c.globalAlpha*=K(op);if(blend)c.globalCompositeOperation=blend;fn();c.restore()};
 const at=(x,y,fn,sx=1,sy=sx,r=0)=>save(()=>{c.translate(x,y);if(r)c.rotate(r);c.scale(sx,sy);fn()});
 const rect=(x,y,w,h,fill)=>{c.fillStyle=fill;c.fillRect(x,y,w,h)};
 const path=(points,fill,width=0,closed=false)=>{c.beginPath();for(const p of points)c.lineTo(p[0],p[1]);if(closed)c.closePath();if(width){c.strokeStyle=fill;c.lineWidth=width;c.stroke()}else{c.fillStyle=fill;c.fill()}};
 const line=(x,y,xx,yy,col,w=1)=>path([[x,y],[xx,yy]],col,w);
 const grad=(x,y,x1,y1,...stops)=>{let g=c.createLinearGradient(x,y,x1,y1);for(const [k,col] of stops)g.addColorStop(k,col);return g};
 const bevel=(x,y,b,h,d)=>[[x+d,y],[x+b,y],[x+b,y+h-d],[x+b-d,y+h],[x,y+h],[x,y+d]];
 const clip=(pts,fn)=>save(()=>{c.beginPath();for(let p of pts)c.lineTo(...p);c.closePath();c.clip();fn()});
 const dot=(x,y,r,col,width=0,left=0,right=TAU)=>{c.beginPath();c.arc(x,y,r,left,right);if(width){c.lineWidth=width;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}};
 const txt=(str,x,y,size,col=white,font=jp,sp=0,align="left",wt=font===mono?400:700)=>{
    c.font=wt+' '+size+'px '+font;c.textBaseline="middle";c.fillStyle=col;c.textAlign=align;
    if(sp)c.letterSpacing=sp+'px';c.fillText(str,x+(align==='center'?sp/2:align==='right'?sp:0),y);if(sp)c.letterSpacing='0px'
 };
 const cross=(x,y,r,col,w=1)=>{line(x-r,y,x+r,y,col,w);line(x,y-r,x,y+r,col,w)};
 const diamond=(x,y,b,col,w=0)=>path([[x-b,y],[x,y-b],[x+b,y],[x,y+b]],col,w,true);
 const star=(x,y,r,col)=>path([[x-r,y],[x-r*.16,y-r*.16],[x,y-r*1.45],[x+r*.16,y-r*.16],[x+r,y],[x+r*.16,y+r*.16],[x,y+r*1.45],[x-r*.16,y+r*.16]],col);
 const glows=new Map();
 function light(x,y,w,h,col,op){
  if(!fx.glow||op<=0)return;
  let q=glows.get(col);
  if(!q){q=surface(256,256);let ctx=q.getContext('2d'),g=ctx.createRadialGradient(128,128,0,128,128,128);
   for(const [p,k] of [[0,'ff'],[.12,'ac'],[.35,'45'],[.66,'11'],[1,'00']])g.addColorStop(p,col+k);
   ctx.fillStyle=g;ctx.fillRect(0,0,256,256);glows.set(col,q)}
  a(op*fx.bloom/54,()=>c.drawImage(q,x-w,y-h,2*w,2*h),'lighter')
 }
 function flare(x,y,width,col,str=1){
  if(!fx.glow)return;
  a(str,()=>{light(x,y,width,width*.052,col,.76);light(x,y,width*.19,width*.2,col,.6);
   line(x-width,y,x+width,y,grad(x-width,y,x+width,y,[0,col+'00'],[.5,white],[1,col+'00']),1.6);
   star(x,y,min(7,width*.045),white)},'lighter')
 }
 function hit(id,name,x,y,w,h,op=1){
   const x0=max(0,x),y0=max(0,y),w0=min(W,x+w)-x0,h0=min(H,y+h)-y0;
   if(w0>2&&h0>2)hits.push({id,name,x:x0,y:y0,w:w0,h:h0})
 }
 function icon(id,x,y,k,col){
  at(x,y,()=>{
   c.lineCap='round';c.lineJoin='round';
   const l=(...v)=>path(v,col,2.1),L=(...v)=>line(...v,col,2);
   if(id==='auto'||id==='skip'){
    for(let d of id==='skip'?[-6,4]:[0])path([[-5+d,-9],[7+d,0],[-5+d,9]],col,id==='skip'?1.5:0,true);
    if(id==='auto')dot(0,0,14,col,1.45,-1,3.75)
   }
   if(id==='log'){for(let j=-1;j<=1;j++){L(-6,j*7,12,j*7);rect(-13,j*7-1.4,2.8,2.8,col)}}
   if(id==='hide'){l([-14,0],[-7,-6],[0,-8],[7,-6],[14,0],[7,6],[0,8],[-7,6],[-14,0]);dot(0,0,4,col);L(-10,11,10,-11)}
   if(id==='cfg')for(let i=-1;i<2;i++){let u=i===0?6:-5+i*2;L(-12,8*i,u-4,8*i);L(u+4,i*8,12,i*8);dot(u,i*8,3,col,1.7)}
   if(id==='fs')for(const dx of [-1,1])for(const dy of [-1,1])l([dx*4,dy*11],[dx*11,dy*11],[dx*11,dy*4]);
   if(id==='mute'){
     path([[-13,-4],[-8,-4],[-1,-10],[-1,10],[-8,4],[-13,4]],col,1.9,true);
     if(s.muted){L(4,-4,12,4);L(4,4,12,-4)}else{dot(0,0,7,col,2,-.72,.72);dot(0,0,12,col,2,-.76,.76)}
   }
   if(id==='close'){L(-9,-9,9,9);L(9,-9,-9,9)}
  },k)
 }
 function emblem(x,y,k){
   at(x,y,()=>{
     dot(0,0,24,white+'ac',1.4,.12,5.72);
     dot(0,0,30,gold,2.15,-1.32,.38);
     at(0,0,()=>{star(0,0,18,white);dot(0,0,2.8,ink)},1.06,1.12,.23);
     at(0,0,()=>dot(0,0,39,gold,2,-.17,3.07),1,.26,-.46);
     diamond(9,-29,3,gold)
   },k)
 }
 const gold='#ffe0a3',blue='#70c8fc',dark='#020719',num=i=>String(i).padStart(2,'0');
 let field;
 const center=(str,x,y,sz,cl=white,font=jp,sp=1,wt)=>txt(str,x,y,sz,cl,font,sp,'center',wt);
 function fit(str,x,y,w,size,col=white,font=jp,sp=1,al='left',wt=700){
  c.font=wt+' '+size+'px '+font;
  const width=c.measureText(str).width+str.length*sp;
  txt(str,x,y,min(size,size*w/max(1,width)),col,font,sp,al,wt)
 }
 function wrap(text,limit){
   const lines=[];
   for(let v of text.split('\n')){
    while(v.length>limit){
     let k=limit;
     if('。、？！…」』'.includes(v[k]))k--;
     if('「『'.includes(v[k-1]))k--;
     lines.push(v.slice(0,k));v=v.slice(k)
    }
    lines.push(v)
   }
   return lines
 }
 function type(str,x,y,sz,col,font=jp,sp=1,phase=s.pulse){
   if(!s.motion||phase>.72)return txt(str,x,y,sz,col,font,sp);
   let px=x;c.font='700 '+sz+'px '+font;
   for(const [i,ch] of [...str].entries()){
    const f=S(phase+.08,i*.018,.27+i*.018);
    a(f,()=>txt(ch,px+18*(1-f),y,sz,col,font));px+=c.measureText(ch).width+sp
   }
 }
 function button(id,str,x,y,w,h,lit=false,col=ice,sz=m?29:22){
   const hover=id===hot,shape=bevel(x,y,w,h,11);
   path(shape,lit?grad(x,y,x+w,y,[0,col],[.63,'#f5fdff'],[1,col]):hover?'#23465cfa':'#040e21df');
   path(shape,lit||hover?white:col+'86',hover?2:1.2,true);
   if(lit){line(x+10,y+h-4,x+w*.51,y+h-4,ink+'5f',2);flare(x+w*.32,y,95,col,.55)}
   fit(str,x+w/2,y+h/2,w-23,sz,lit?ink:hover?col:white,jp,1.6,'center');
   hit(id,str,x,y,w,h)
 }
 function stamp(id,x,y,k=1){
  dot(x,y,28*k,'#031022b9');dot(x,y,28*k,id===hot?white:ice+'77',1.3);
  icon(id,x,y,k*1.2,id===hot?gold:white);
  hit(id,id==='mute'?(s.muted?'音をオンにする':'消音する'):'全画面切替',x-34*k,y-34*k,k*68,k*68)
 }
 // Art slots are independent of route count. A single sheet provides the three guest portraits.
 function imagePart(r){
  const pic=art[r.id]||art.guests;
  if(pic!==art.guests)return [pic,0,0,pic.width,pic.height];
  const width=pic.width/3;return [pic,width*(r.i-3)+2,0,width-4,pic.height]
 }
 function frame(r,x,y,w,h,k=1,ex=.52,ey=.32,shot=''){
  let [pic,u,v,pw,ph]=shot?[art[shot],0,0,art[shot].width,art[shot].height]:imagePart(r);
  const z=max(w/pw,h/ph)*k,sw=w/z,sh=h/z,[xx,yy]=shot?[.5,.3]:r.eye;
  c.drawImage(pic,u+K(xx*pw-ex*sw,0,pw-sw),v+K(yy*ph-ey*sh,0,ph-sh),sw,sh,x,y,w,h)
 }
 function medallion(r,x,y,rad){
  save(()=>{
    c.beginPath();c.arc(x,y,rad,0,TAU);c.clip();
    frame(r,x-rad,y-rad,rad*2,rad*2,r.i<3?2.27:1.06,.5,.445);
    rect(x-rad,y,2*rad,rad,grad(0,y,0,y+rad,[0,ink+'00'],[1,ink+'a3']))
  });
  dot(x,y,rad,r.color,2)
 }
 function orbit(x,y,rx,ry,rot,col,width=1,from=0,to=TAU){
  c.beginPath();c.ellipse(x,y,rx,ry,rot,from,to);c.strokeStyle=col;c.lineWidth=width;c.stroke()
 }
 function lock(x,y,col,k=1){
   at(x,y,()=>{
    dot(0,-3,6,col,2.4,PI,TAU);line(-6,-3,-6,2,col,2.4);line(6,-3,6,2,col,2.4);
    rect(-9,0,18,12,col);dot(0,5,2,ink)
   },k)
 }
 let seed=16001;
 const rnd=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
 const dust=Array.from({length:192},()=>[rnd(),rnd(),rnd(),rnd()]);
 function background(){
   const w=W+48,h=H+48,drift=s.motion?s.dx:0;
   frame(null,-24+drift*18,-24+sin(t*.18)*7,w,h,1,.5,.5,'space');
   rect(0,0,W,H,'#00051a3b');
   for(const [u,v,z,q] of dust){
    const x=u*W+(drift*29+sin(t*.2+v*14)*6)*q,y=v*H+7*q*cos(t*.38+u*11);
    const tone=q>.88?gold:ice;
    a(.5+.39*sin(t*1.38+z*69),()=>{star(x,y,1+q*q*2.4,tone);if(q>.9)light(x,y,22,22,tone,.47)})
   }
 }
 function ticks(x,y,r,col,offset,density=96){
   at(x,y,()=>{
    for(let i=0;i<density;i++){
     const j=TAU*i/density,l=i%8===0?13:i%4===0?8:3;
     line(r*cos(j),r*sin(j),(r-l)*cos(j),(r-l)*sin(j),col+(i%4?'4c':'bb'),i%4?1:1.8)
    }
   },1,1,offset)
 }
 function planet(cx,cy,k=1){
  at(cx,cy,()=>{
   light(0,0,318,308,'#2687fd',.57);
   for(let r of [105,114,122,156,174,209,250,310,405,518])dot(0,0,r,ice+(r<175?'3a':'20'),r===156?1.6:1);
   ticks(0,0,155,ice,.08*t,120);ticks(0,0,305,blue,-.025*t,160);
   for(let j=0;j<3;j++)orbit(0,0,536+j*8,238+8*j,-.27,ice+'37');
   for(let i=0;i<3;i++)orbit(0,0,627+27*i,324+i*5,.51,blue+'33');
   for(let i=0;i<48;i++){
    let rot=TAU*i/48,p=cos(rot),q=sin(rot);
    if(i%4===0){line(120*p,120*q,690*p,690*q,ice+'24');diamond(174*p,174*q,3.3,ice+'89')}
    dot(250*p,250*q,1.6,ice+'73')
   }
   for(let j=0;j<5;j++){
    const z=t*(j%2?.11:-.13)+j*TAU/5;
    dot(0,0,115,ice+'8e',2,z,z+.72);dot(0,0,160,gold+'b4',2,z+.6,z+.87);
    dot(114*cos(z),114*sin(z),3.5,white)
   }
   orbit(0,0,190,35,-.42,ice+'99',1.35,PI,TAU);
   c.drawImage(art.orb,-99,-99,198,198);
   dot(0,0,99,ice+'c0',1.45);
   orbit(0,0,190,35,-.42,ice+'dc',1.55,0,PI);
   const a1=1.85+.22*sin(t*.48);at(0,0,()=>flare(190*cos(a1),35*sin(a1),74,gold,.9),1,1,-.42);
   flare(-55,-81,143,ice,1.04);light(-65,-72,85,85,ice,.45);
  },k)
 }
