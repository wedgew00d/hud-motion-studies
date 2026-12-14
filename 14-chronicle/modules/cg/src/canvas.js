function makePainter(canvas,art,surface){
 const {K,S,M,E,band,TAU,wrap,cast,count,fitted,number,pageOf,pages,size,total,viewed,seen}=Archive;
 const ring=n=>wrap(n,s.auto?Archive.eventCount:total);
 const limit=()=>s.auto?Archive.eventCount:total;
 const stamp=n=>number(n+1,s.auto?2:3);
 const {sin,cos,max,min,abs,round,floor,PI,pow,exp}=Math;
 const ink='#030914',ice='#9eeeff',fog='#b6cddd',white='#f6fbff';
 const mono='"DM Mono",monospace',bar='Barlow,sans-serif',eng='Inter,sans-serif',jp='"Yu Gothic","Hiragino Sans","Noto Sans CJK JP",sans-serif',serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';
 const c=canvas.getContext('2d',{alpha:false});
 let W,H,X,Y,mobile,s,fx,t,hero,hue,idx,hits,clock,baseW,baseH,baseY,u,slide,enter,hot;
 const save=fn=>{c.save();fn();c.restore()};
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
  a(op,()=>c.drawImage(q,x-w,y-h,2*w,2*h),'lighter')
 }
 function flare(x,y,width,col,str=1){
  if(!fx.glow)return;
  a(str,()=>{light(x,y,width,width*.052,col,.76);light(x,y,width*.19,width*.2,col,.6);
   line(x-width,y,x+width,y,grad(x-width,y,x+width,y,[0,col+'00'],[.5,white],[1,col+'00']),1.6);
   star(x,y,min(7,width*.045),white)},'lighter')
 }
 function hit(id,name,x,y,w,h,op=1){
   if(!op||s.film||(!s.auto&&s.open>0&&s.open<1)||s.auto&&!['demo','sound','settings','full'].includes(id))return;
   const x0=max(0,x),y0=max(0,y),w0=min(W,x+w)-x0,h0=min(H,y+h)-y0;
   if(w0>2&&h0>2)hits.push({id,name,x:x0,y:y0,w:w0,h:h0})
 }
 function four(x,y,w,h,d,col,th=2){
  for(let k of [-1,1])for(let z of [-1,1]){
   const b=x+k*w/2,l=y+z*h/2;path([[b-k*d,l],[b,l],[b,l-z*d]],col,th)
  }
 }
 // Sprite deltas are feathered once in original source coordinates.
 const regions=[[824,110],[724,148],[524,100]];
 const patch=[null,null,null];
 function alternate(i){
  if(patch[i])return patch[i];
  const pic=art[cast[i].id+'-b'];if(!pic)return null;
  let w=pic.width,h=pic.height,q=surface(w,h),m=q.getContext('2d');m.drawImage(pic,0,0);m.globalCompositeOperation='destination-in';
  for(const vertical of [false,true]){
   let g=m.createLinearGradient(0,0,vertical?0:w,vertical?h:0);
   for(const [z,col] of [[0,'transparent'],[.093,'black'],[.91,'black'],[1,'transparent']])g.addColorStop(z,col);
   m.fillStyle=g;m.fillRect(0,0,w,h)
  }
  patch[i]=q;return q
 }
 function small(i,x,y,w,h){
   const im=art['sheet'+pageOf(i)];
   if(!im){rect(x,y,w,h,'#11253d');four(x+w*.5,y+h*.5,w*.84,h*.81,9,'#759ca766',1);return}
   const n=i%size,sw=im.width/5,sh=im.height/5;
   c.drawImage(im,(n%5)*sw+.5,floor(n/5)*sh+.5,sw-1,sh-1,x,y,w,h)
 }
 function image(i,x,y,w,h,mix,src){
   const im=art[cast[i].id];if(!im){small(i,x,y,w,h);return}
   const [l,r,sw,sh]=src||[0,0,im.width,im.height];
   c.drawImage(im,l,r,sw,sh,x,y,w,h);
   const part=mix>.001?alternate(i):null;
   if(part){
    const [px,py]=regions[i],xx=x+(px-l)*w/sw,yy=y+(py-r)*h/sh;
    a(mix,()=>c.drawImage(part,xx,yy,part.width*w/sw,part.height*h/sh))
   }
 }
 let seed=8153;function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 const stars=Array.from({length:335},()=>[rand(),rand(),rand(),rand()]);
 function backdrop(){
   rect(0,0,W,H,ink);
   const k=max(W/1600,H/900)*1.055;
   const x=X-800*k+s.px*15,y=Y-450*k+s.py*8;
   if(art.hall)c.drawImage(art.hall,x,y,1600*k,900*k);
   rect(0,0,W,H,grad(0,0,0,H,[0,'#030915ee'],[.19,'#01112555'],[.58,'#02071930'],[.89,'#0207129a'],[1,'#000510f2']));
   light(X,H*.5,W*.68,H*.59,hue,.17);
   light(X,H*.712,W*.45,H*.17,hue,.25);
   for(let side of [-1,1]){
    let h=cast[ring(idx+side)],z=X+side*W*.43;
    light(z,H*.566,W*.26,H*.32,h.color,.16);
    light(z,H*.69,W*.19,H*.072,h.color,.19);
   }
   for(const [a,b,v,n] of stars){
    let xx=a*W+v*s.px*23+6*sin(clock*.24+12*n),yy=(b*H-clock*(v*3+1)+8*H)%H;if(yy<0)yy+=H;
    let f=.5+.46*sin(clock*(.4+n)+v*49);
    if(n>.948&&yy>H*.18&&yy<.94*H){light(xx,yy,12*v+4,12*v+4,hue,.7*f);star(xx,yy,1.2+v*2.45,hue)}
    else aDot(xx,yy,1+v*1.7,f*.61)
   }
   if(mobile)return;
   // Ticks are drawn in a flattened orbital plane. Fine arcs pick up the selector's hue.
   at(X,H*.722,()=>{
    for(let [r,op] of [[510,.24],[533,.36],[542,.17],[703,.34],[714,.13]]){
     a(op,()=>{c.beginPath();c.ellipse(0,0,r,r*.177,0,0,TAU);c.lineWidth=1.1;c.strokeStyle=hue;c.stroke()})
    }
    for(let i=0;i<144;i++){const th=TAU*i/144+clock*.019-s.x*.15,m=cos(th),n=sin(th)*.177,b=i%6?543:560;
     line(533*m,533*n,b*m,b*n,i%6?hue+'4a':hue+'aa',i%6?1:2);
     if(i%36===0){diamond(544*m,544*n,3,hue);light(544*m,544*n,60,8,hue,.42)}
    }
   })
 }
 function aDot(x,y,r,alpha){c.globalAlpha=alpha;rect(x,y,r,r,ice);c.globalAlpha=1}
