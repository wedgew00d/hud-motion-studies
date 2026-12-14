function makePainter(canvas,art,surface){
 const {K,S,M,E,band,TAU,wrap,cast,stories,duration,chapters,gate,stamp,beat,caption}=Memory;
 const {sin,cos,max,min,abs,round,floor,PI,pow,exp}=Math;
 const ink='#030914',ice='#9eeeff',fog='#b6cddd',white='#f6fbff';
 const mono='"DM Mono",monospace',bar='Barlow,sans-serif',eng='Inter,sans-serif',jp='"Yu Gothic","Hiragino Sans","Noto Sans CJK JP",sans-serif',serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';
 let c=canvas.getContext('2d',{alpha:false});
 let W,H,X,Y,mobile,s,fx,t,hero,hue,idx,hits,hot;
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
 const faces=[
  {x:537,eye:[373,264,312,132],mouth:[478,421,154,79]},
  {x:508,eye:[323,298,362,142],mouth:[463,447,140,99]},
  {x:463,eye:[312,276,300,147],mouth:[416,412,152,111]}];
 for(const [i,v] of faces.entries()){
  for(const key of ['eye','mouth']){
   const [x,y,w,h]=v[key],can=surface(w,h),m=can.getContext('2d');
   m.drawImage(art[cast[i].id+'-smile'],x,y,w,h,0,0,w,h);
   m.globalCompositeOperation='destination-in';
   for(let j=0;j<2;j++){
    const g=m.createLinearGradient(0,0,j?0:w,j?h:0);
    for(const [u,color] of [[0,'transparent'],[.14,'black'],[.86,'black'],[1,'transparent']])g.addColorStop(u,color);
    m.fillStyle=g;m.fillRect(0,0,w,h)
   }
   v[key+'Patch']=can
  }
 }
 function actor(i,x,y,k,smile=0,blink=0){
  const f=faces[i];
  at(x-k*f.x,y,()=>{
   c.drawImage(art[cast[i].id+'-portrait'],0,0);
   a(max(blink,smile),()=>c.drawImage(f.eyePatch,...f.eye.slice(0,2)));
   a(smile,()=>c.drawImage(f.mouthPatch,...f.mouth.slice(0,2)))
  },k)
 }
 const sceneOf=()=>current(s).bg;
 // Keep both versions registered even while the camera tracks the subject.
 function still(i,x,y,w,h,zoom=1,ax=.5,ay=.3,mix=0){
  const info=cast[i],pic=art[info.id],k=max(w/pic.width,h/pic.height)*zoom;
  const dx=K(w*ax-pic.width*info.eye[0]*k,w-pic.width*k,0)+x;
  const dy=K(h*ay-pic.height*info.eye[1]*k,h-pic.height*k,0)+y;
  at(dx,dy,()=>{
    c.drawImage(pic,0,0);
    if(mix>.001)a(mix,()=>c.drawImage(alternate(i),...regions[i]))
  },k);
  return [dx+pic.width*info.eye[0]*k,dy+pic.height*info.eye[1]*k,k]
 }
 function bg(name,w,h,zoom=1,ax=.5){
   const p=art[name],k=max(w/p.width,h/p.height)*zoom;
   c.drawImage(p,(w-p.width*k)*ax,(h-p.height*k)*.5,p.width*k,p.height*k)
 }
 let seed=9031;function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 const stars=Array.from({length:149},()=>[rand(),rand(),rand(),rand()]);
 function dust(){
  if(!fx.dust)return;
  for(const [u,v,w,q] of stars){
   const b=(u*W+50*sin(t*.12+q*54)+W)%W,d=(v*H-t*(4+w*10)%H+H)%H;
   const op=.18+.16*cos(q*14+t*1.6);
   if(b>W*.49&&b<W*.84&&d<H*.55)continue;
   if(w>.90)light(b,d,q*24+7,q*24+7,hue,op*.55);
   a(op,()=>dot(b,d,.7+2*w*w,white))
  }
 }
 function icon(which,x,y,k,col){
  at(x,y,()=>{
   const l=(...p)=>path(p,col,1.9);
   if(which==='play')path([[-7,-10],[9,0],[-7,10]],col);
   if(which==='pause')for(let n of [-6,1])rect(n,-9,5,18,col);
   if(which==='skip'||which==='prev'||which==='rewind'){
    at(0,0,()=>{
     path([[-9,-9],[3,0],[-9,9]],col);
     if(which==='rewind')path([[1,-9],[12,0],[1,9]],col);
     else rect(5,-9,2.6,18,col)
    },which==='skip'?1:-1,1)
   }
   if(which==='sound'||which==='mute'){
    for(let n=-2;n<=2;n++){let h=which==='sound'?5+3.8*cos(t*5+n*1.68):[2,4,7,4,2][n+2];rect(n*4-1,-h,2,h*2,col)}
    if(which==='mute')l([-10,10],[10,-10])
   }
   if(which==='full')four(0,0,19,17,6,col,2);
   if(which==='settings'){
    for(let n=-1;n<=1;n++){let y=n*7,x=n?4:-4;line(-10,y,x-3,y,col,1.6);line(x+3,y,10,y,col,1.6);dot(x,y,2.5,col,1.6)}
   }
   if(which==='back')l([-8,0],[11,0]),l([-1,-8],[-9,0],[-1,8]);
   if(which==='hide'){path([[-11,0],[-6,-5],[0,-7],[6,-5],[11,0],[6,5],[0,7],[-6,5]],col,1.7,true);dot(0,0,3,col)}
   if(which==='mark'||which==='saved')path([[-7,-10],[7,-10],[7,10],[0,5],[-7,10]],col,which==='mark'?1.6:0,true)
  },k)
 }
 const on=id=>s.hot===id;
 function control(id,name,which,x,y,r=28,color=white){
  if(on(id)){light(x,y,58,44,hue,.33);four(x,y,2*r-8,2*r-8,6,hue,1.4)}
  icon(which,x,y,r/24,on(id)?hue:color);hit(id,name,x-r,y-r,r*2,r*2)
 }
 function tools(){
  let p=mobile?86:64,b=mobile?W-72:W-82,y=mobile?68:51;
  control('sound',fx.sound?'消音':'音をオン',fx.sound?'sound':'mute',b-p*2,y,p/2);
  control('settings','回想設定','settings',b-p,y,p/2);
  control('full','全画面','full',b,y,p/2)
 }
 function spectrum(x,y,w,fill=0,scale=1,marks=false){
  const n=floor(w/4.4);
  line(x,y,x+w,y,hue+'60');
  for(let i=0;i<n;i++){
    let u=i/n,z=u*117;
    let h=(1.3+pow(abs(sin(z*.37+1)*.42+.52*cos(2.4*z)+.14*sin(33*z)),2)*18+
      6*abs(sin(z*7))**8)*scale;
    let f=1-S(abs(fill-u),0,.026);h*=1+.37*f;
    rect(x+w*u,y-h,2.15,2*h,u<fill?hue:f>.2?white:'#9ec3db7f')
  }
  if(marks)for(let j of chapters){
    let p=x+w*j/duration;
    diamond(p,y,6,ink);diamond(p,y,5,j===gate?'#ffbc86':white,1.5)
  }
  const pos=x+w*fill;rect(pos-1.2,y-22*scale,2.4,44*scale,white);flare(pos,y,52,hue,.65)
 }
 const portrait=(im,px,py,w,h,i)=>clip([[px,py],[px+w,py],[px+w,py+h],[px,py+h]],()=>{
   const v=faces[i],k=w/560;at(px+w*.5-v.x*k,py+h*.45-(v.eye[1]+v.eye[3]*.5)*k,()=>c.drawImage(im,0,0),k)
 });
 function moveLabel(str,x,y,h,color,font,tracking,op){
   for(let j=0;j<str.length;j++){
    const z=E(op*1.42-j*.048);
    a(z,()=>txt(str[j],x+j*(h+tracking),y+19*(1-z),h,color,font,0,'left',500))
   }
 }
