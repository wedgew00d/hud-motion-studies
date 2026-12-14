/* The deck and each glass sheet live in a single metric space. Only the fixed controls use screen coordinates. */
function stage(canvas,art){
 const {K,M,S,O,band:B,wrap,crew,target,camera,TAU}=Orbital,{sin,cos,PI,exp,sqrt,abs,floor,round,max,min}=Math;
 const white='#f5faff',cold='#a9c3d9',ice='#7ae6ff',black='#041020',gold='#ffd28c',mono='"DM Mono", monospace',cond='Barlow, sans-serif',jp='"Yu Gothic","Hiragino Kaku Gothic ProN","Noto Sans CJK JP",sans-serif';
 const main=canvas.getContext('2d',{alpha:false});
 let c=main,p,t,fx,cam,hero,fav,bloom,hits=[],unit=1,bg,options;
 const sheet=(w,h)=>{let q=document.createElement('canvas');q.width=w;q.height=h;return q};
 // Keep separate textures. Updating one glass panel must not flush the other two.
 const textures=crew.map(()=>({canvas:sheet(750,975),time:-1,key:''}));
 let off,zctx;
 const glassBG=sheet(1280,720),gctx=glassBG.getContext('2d',{alpha:false});
 let seed=53912;
 const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 const motes=Array.from({length:270},()=>[rand(),rand(),rand(),rand()]);
 const save=fn=>{c.save();fn();c.restore()};
 const a=(v,fn,op)=>{if(v<=.002)return;c.save();c.globalAlpha*=K(v);if(op)c.globalCompositeOperation=op;fn();c.restore()};
 const at=(x,y,fn,s=1,sy=s,r=0)=>save(()=>{c.translate(x,y);c.rotate(r);c.scale(s,sy);fn()});
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const grad=(x,y,w,h,...r)=>{let g=c.createLinearGradient(x,y,w,h);for(let [u,col] of r)g.addColorStop(u,col);return g};
 const pen=(pts,close=false)=>{c.beginPath();for(let [x,y] of pts)c.lineTo(x,y);if(close)c.closePath()};
 const path=(pts,col,width=1,close=false)=>{pen(pts,close);if(width){c.strokeStyle=col;c.lineWidth=width;c.stroke()}else{c.fillStyle=col;c.fill()}};
 const poly=(points,col)=>path(points,col,0);
 const L=(x,y,u,v,col,w=1)=>{c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
 const plus=(x,y,r,col)=>{L(x-r,y,x+r,y,col);L(x,y-r,x,y+r,col)};
 const clip=(pts,fn)=>save(()=>{pen(pts,true);c.clip();fn()});
 const arc=(x,y,r,col,w=1,s=0,e=TAU)=>{c.beginPath();c.arc(x,y,max(0,r),s,e);if(w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}else{c.fillStyle=col;c.fill()}};
 const text=(str,x,y,size,col=white,font=mono,spacing=0,align='left',weight=font===cond?700:500)=>{
   c.font=weight+' '+size+'px '+font;c.letterSpacing=spacing+'px';c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';
   c.fillText(str,x+(align==='center'?spacing*.5:align==='right'?spacing:0),y);c.letterSpacing='0px'
 };
 const disc=(x,y,r,col)=>arc(x,y,r,col,0);
 const star=(x,y,r,col)=>at(x,y,()=>poly([[0,-1],[.125,-.145],[.74,0],[.12,.15],[0,1],[-.12,.15],[-.74,0],[-.12,-.15]],col),r);
 const lights=new Map();
 function glow(x,y,w,h,col,strength=1){
   if(!fx.glow||strength<.001||w<=0||h<=0)return;
   if(!options.film){
    let img=lights.get(col);
    if(!img){
     img=sheet(192,192);const g=img.getContext('2d'),v=g.createRadialGradient(96,96,0,96,96,96);
     for(let [i,s] of [[0,'ff'],[.12,'9f'],[.36,'39'],[.68,'10'],[1,'00']])v.addColorStop(i,col+s);
     g.fillStyle=v;g.fillRect(0,0,192,192);lights.set(col,img)
    }
    a(strength,()=>c.drawImage(img,x-w,y-h,w*2,h*2),'lighter');return
   }
   a(strength,()=>at(x,y,()=>{
    let g=c.createRadialGradient(0,0,0,0,0,1);
    for(let [k,v] of [[0,'ff'],[.12,'9f'],[.36,'39'],[.68,'10'],[1,'00']])g.addColorStop(k,col+v);
    box(-1,-1,2,2,g)
   },w,h),'lighter')
 }
 function flare(x,y,w,col,k=.7){
   if(!fx.glow)return;glow(x,y,w,w*.06,col,.65*k);glow(x,y,w*.21,w*.19,col,.52*k);
   a(k,()=>{star(x,y,8,white);L(x-w,y,x+w,y,grad(x-w,y,x+w,y,[0,col+'00'],[.5,white],[1,col+'00']),1.4)},'lighter')
 }
 function hit(name,pts,caption){hits.push({name,pts,caption})}
 function rect(x,y,w,h){return [[x,y],[x+w,y],[x+w,y+h],[x,y+h]]}
 const bevel=(x,y,w,h,k)=>[[x,y+k],[x+k,y],[x+w,y],[x+w,y+h-k],[x+w-k,y+h],[x,y+h]];
 function field(points,col,w=.9){if(fx.glow)path(points,col+'27',w*4);path(points,col,w)}
 const spec=[
  {x:537,eye:[373,264,312,132],mouth:[478,421,154,79]},
  {x:508,eye:[323,298,362,142],mouth:[463,447,140,99]},
  {x:463,eye:[312,276,300,147],mouth:[416,412,152,111]}];
 for(let [i,v] of spec.entries()){
   for(let k of ['eye','mouth']){
    const [x,y,w,h]=v[k],pat=sheet(w,h),m=pat.getContext('2d');
    m.drawImage(art[crew[i].key+'-smile'],x,y,w,h,0,0,w,h);m.globalCompositeOperation='destination-in';
    for(let l=0;l<2;l++){
      let g=m.createLinearGradient(0,0,l?0:w,l?h:0);
      for(let [u,h] of [[0,'transparent'],[.14,'black'],[.86,'black'],[1,'transparent']])g.addColorStop(u,h);
      m.fillStyle=g;m.fillRect(0,0,w,pat.height)
    }
    v[k+'Patch']=pat
   }
 }
 function person(i,x,y,s,smile=0,talk=0){
   let v=spec[i],bl=fx.face?B((t+1.19*i)%3.71,2.81,2.9,2.974,3.09):0;
   at(x-v.x*s,y,()=>{
    c.drawImage(art[crew[i].key],0,0);
    a(fx.face?max(smile,bl):0,()=>c.drawImage(v.eyePatch,v.eye[0],v.eye[1]));
    a(fx.face?max(smile,talk):0,()=>c.drawImage(v.mouthPatch,v.mouth[0],v.mouth[1]))
   },s)
 }
 function scenery(){
  c=gctx;c.setTransform(.8,0,0,.8,0,0);
  let o=cam.dolly,s=1.038+.072*o;
  const X=800-800*s-cam.x*32,Y=450-450*s+(cam.y-2.07)*36;
  bg=[X,Y,s];
  c.drawImage(art.deck,X,Y,1600*s,900*s);
  box(0,0,1600,900,grad(0,0,0,900,[0,'#010718bc'],[.24,'#030d2352'],[.58,'#02091986'],[.84,'#03122338'],[1,'#020715b5']));
  glow(1388-cam.x*28,297,560,330,'#91caff',.13+.02*cos(t));
  glow(152-cam.x*18,339,462,284,'#005baa',.29);
  for(let i=0;i<80;i++){
    let [u,v,z,d]=motes[i],x=1600*u-cam.x*30,y=350*v;
    a((.37+.34*sin(t*2*z+d*38))*z,()=>disc(x,y,.44+d,white))
  }
  c=main;c.drawImage(glassBG,0,0,1600,900)
 }
 function ring(X,Y,Z,R,start=0,end=TAU,n=112){
   return Array.from({length:n+1},(_,j)=>{let u=M(start,end,j/n);return cam.project(X+sin(u)*R,Y,Z+cos(u)*R)})
 }
 function floorRings(){
  const P=cam.project;
  const k=1-S(cam.dolly,.01,.94);
  a(.87*k,()=>{
   for(let [r,b] of [[4.34,'5a'],[4.39,'74'],[4.24,'33'],[5.77,'6f'],[5.82,'2e']])path(ring(0,.018,0,r),ice+b,1.12);
   if(fx.hud)for(let i=0;i<270;i++){
     let u=i*TAU/270+t*.014,l=sin(u),b=cos(u),r=i%9===0?6.11:i%3===0?5.99:5.91;
     path([P(l*5.83,0,b*5.83),P(l*r,0,b*r)],i%9===0?'#88eaffb4':'#8deaff57',i%9===0?1.8:1.25)
   }
   for(let m=0;m<3;m++){
    const u=m*TAU/3-t*.225,co=crew[m].hue;
    let ps=ring(0,.035,0,5.78,u,u+.64,48);
    field(ps,co,1.58);flare(ps[0][0],ps[0][1],76,co,.66)
   }
  })
 }
 function pedestal(sheet){
  const {X,Z,i,active,center,alpha}=sheet,[x,y,s]=cam.project(X,0,Z),col=crew[i].hue;
  const u=t*.44;
  a(alpha*(1-S(cam.dolly,.2,1)),()=>{
   glow(x,y,s*2.1,s*.43,col,.36+.25*active);
   poly(ring(X,.032,Z,1.34),'#020b19b8');
   path(ring(X,.042,Z,1.31),col+'7c',1.36);
   path(ring(X,.05,Z,1.15),col+'82',1.1);
   for(let a=0;a<3;a++){
    const h=a*TAU/3;
    field(ring(X,.05,Z,1.37,h+u,h+u+1.62,35),col,1.2+active);
    path(ring(X,.06,Z,1.26,h-u,h-u+.39,14),col,2.55)
   }
   const [ex,ey]=sheet.coord(.5,1);
   poly([sheet.coord(.03,.94),sheet.coord(.97,.94),[x+s*.45,y],[x-s*.45,y]],grad(x,ey-32,x,y,[0,col+'0c'],[1,col+'84']));
   flare(x,y,s*(1+active*.34),col,.66);
   if(fx.hud)for(let j=0;j<44;j++){
     let u=(j+t*.92)/44*TAU;
     path([cam.project(X+1.47*sin(u),.01,Z+1.47*cos(u)),cam.project(X+1.52*sin(u),.01,Z+1.52*cos(u))],col+'a4',1.15)
   }
  })
 }
