function makePainter(canvas,art,surface){
 const {K,S,M,E,cast,phases,routes,node,length,finished,ready}=Player;const TAU=Math.PI*2;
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
 function four(x,y,w,h,d,col,th=2){
  for(let k of [-1,1])for(let z of [-1,1]){
   const b=x+k*w/2,l=y+z*h/2;path([[b-k*d,l],[b,l],[b,l-z*d]],col,th)
  }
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
 const gold='#ffdb9a',rose='#ff9177',num=n=>('0'+n).slice(-2);
 const opacity=(col,op)=>col+round(255*K(op)).toString(16).padStart(2,'0');
 const eyes=[[[460,346,17,8],[614,324,18,8]],[[423,386,20,11],[592,353,19,11]],[[399,378,16,9],[536,334,16,9]]];
 // A low-res copy is sufficient for a second focal plane. Both layers share the lens.
 const soft=new Map();
 function blur(name){
  if(!soft.has(name)){
   const img=art[name],w=round(img.width/3),h=round(img.height/3);
   const small=surface(w,h),q=small.getContext('2d');
   q.drawImage(img,0,0,w,h);
   const out=surface(w,h),g=out.getContext('2d');g.filter='blur(1.35px)';g.drawImage(small,0,0);
   soft.set(name,out)
  }
  return soft.get(name)
 }
 const grain=surface(236,124),g=grain.getContext('2d');
 let seed=1191;const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 for(let j=0;j<3600;j++){g.fillStyle=rand()<.5?'#a0cdff18':'#00031118';g.fillRect(rand()*236,rand()*124,1,1)}
 const dust=Array.from({length:67},()=>[rand(),rand(),rand(),rand()]);
 const old=surface(1,1),glass=surface(256,68),lens=surface(1,1);
 let version=-1,prior,transition=false,lastFocus=-1,chapterStart=0;
 function actor(i,x,y,k,weight,who){
   const f=faces[i],id=cast[i].id+'-portrait',pic=art[id],cx=f.x,cy=f.eye[1]+f.eye[3]*.5;
   const talk=n.who===i&&s.seen>0&&!finished(s)&&!s.overlay;
   const z=t*1.48+i*1.89;
   const breath=fx.motion?sin(z)*3.5:0;
   const delta=fx.motion?(sin(z*.51)*3+s.px*12):0;
   const b=(t+1.67*i+.38)%4.32;
   const blink=fx.face&&fx.motion?S(b,3.55,3.62)*(1-S(b,3.66,3.78)):0;
   const smile=fx.face&&n.smile&&n.who===i?(fx.motion?S(age,.16,.37)*(1-S(age,1.19,1.5)):1):0;
   at(x+delta,y+breath,()=>{
    c.translate(-cx,-cy);
    c.drawImage(pic,0,0);
    // Aim toward the speaker on two-shots. Translate tiny iris samples inside the eye.
    if(fx.face){
     const gaze=K((who?who:0)*2.8+(fx.motion?sin(z*.73)*.92+s.px*2.3:0),-4,4);
     for(const [ex,ey,r,h] of eyes[i])save(()=>{
      c.beginPath();c.ellipse(ex,ey,r+2,h+1,-.19,0,TAU);c.clip();
      c.drawImage(pic,ex-r-8,ey-h-6,2*r+16,2*h+12,ex-r-8+gaze,ey-h-6,2*r+16,2*h+12)
     });
     a(max(blink,smile),()=>c.drawImage(f.eyePatch,...f.eye.slice(0,2)));
     const speak=talk&&fx.motion?(.18+.52*S(sin(17*t+i)+sin(23*t)*.47,-.62,.79)):0;
     a(max(smile,speak),()=>c.drawImage(f.mouthPatch,...f.mouth.slice(0,2)))
    }
    if(weight<.998&&fx.focus){
     a(1-weight,()=>c.drawImage(blur(id),0,0,pic.width,pic.height));
     a((1-weight)*.48,()=>c.drawImage(shadows[i],0,0,pic.width,pic.height))
    }
    if(fx.focus&&weight>.05)a(weight*.085,()=>c.drawImage(rims[i],0,0,pic.width,pic.height),'screen')
   },k)
 }
 function tint(i,rim){
  const pic=art[cast[i].id+'-portrait'],q=surface(pic.width/2,pic.height/2),f=q.getContext('2d');
  f.drawImage(pic,0,0,q.width,q.height);f.globalCompositeOperation='source-in';
  const g=f.createLinearGradient(0,0,q.width,q.height*.3);
  g.addColorStop(0,gold);g.addColorStop(.42,'#ffffff35');g.addColorStop(1,cast[i].color);
  f.fillStyle=rim?g:'#02112e';f.fillRect(0,0,q.width,q.height);return q
 }
 const shadows=faces.map((_,i)=>tint(i,false)),rims=faces.map((_,i)=>tint(i,true));
 function cover(id,cx,cy,lx,ly,k,soften){
   const p=art[id],w=p.width,h=p.height;
   const z=max(W/w,H/h)*k,dx=K(cx-w*lx*z,W-w*z,0),dy=K(cy-h*ly*z,H-h*z,0);
   c.drawImage(p,dx,dy,w*z,h*z);
   if(soften)a(soften,()=>c.drawImage(blur(id),dx,dy,w*z,h*z));
 }
 function wave(x,y,w,h,col,j,power=1){
  const count=floor(w/5);
  for(let i=0;i<count;i++){
   let u=i/count,b=sin(PI*u),energy=abs(sin(21*u+.4*j)*cos(7*u+j*1.9));
   const v=power*(.55+.45*abs(sin(i*2.721+j)))*(.81+.19*sin(6*t-16*u));
   const hh=1.5+h*v*b*(.1+energy*.91);
   rect(x+u*w,y-hh,2.3,2*hh,opacity(col,.52+b*.44))
  }
 }
 // Four voice tracks. The dotted last segment is resolved in the final scene.
 function recorder(x,y,scale,full=false){
  const cut=n.id==='silence'||n.id==='last',col=cut?rose:ice,complete=n.phase===3;
  at(x,y,()=>{
   light(0,0,382,361,'#215993',.4);
   const grd=c.createRadialGradient(0,0,8,0,0,235);
   grd.addColorStop(0,'#041529d6');grd.addColorStop(.68,'#001631ac');grd.addColorStop(1,'#00153200');
   dot(0,0,235,grd);
   for(const r of [143,153,165,193])dot(0,0,r,col+'54',1.15);
   for(let i=0;i<120;i++){
    const b=i*TAU/120+t*.023,st=i%10?179:172;
    line(cos(b)*st,sin(b)*st,cos(b)*185,sin(b)*185,opacity(col,i%10?.42:.95),i%5?1.05:2.5)
   }
   for(let j=0;j<4;j++){
    const b=-PI/2+.05+j*PI/2,r=156,end=b+PI/2-.1,missing=j===3&&!complete;
    if(missing)c.setLineDash([4,8]);
    dot(0,0,r,missing?rose:col,missing?3:4,b,end);c.setLineDash([]);
    const p=b+.19+.62*S(.5+.5*sin(.8*t+j));
    if(!missing)dot(0,0,164,white,1.85,p,p+.24);
    diamond(201*cos(b-.05),201*sin(b-.05),4.5,white);
   }
   const angle=t*.39-.6;
   dot(0,0,192,col+'d1',2.3,angle,angle+.68);
   flare(192*cos(angle),192*sin(angle),78,col,.72);
   txt('VOICE  LOG',0,-88,16,white,mono,3.8,'center');
   txt(complete?'04':'03',-7,-25,73,white,bar,1,'right');
   line(1,-2,17,-40,col,1.7);
   txt('04',30,-15,33,complete?col:rose,bar,2);
   wave(-109,38,218,33,col,3,cut?.05:1);
   txt(complete?'ALL  HOME':cut?'SIGNAL LOST':'RETURN  CALL',0,91,14.5,cut?rose:col,mono,1.8,'center');
   if(full){
    for(const dir of [-1,1]){
     path([[dir*196,31],[dir*238,73],[dir*308,73]],col+'92',1.3);
     cross(dir*308,73,5,col)
    }
   }
  },scale)
 }
 function track(x,y,w,j){
  const missing=j===3,live=n.id==='last'&&missing,col=missing?rose:cast[j].color;
  const h=79;
  path(bevel(x,y,w,h,10),'#06172dd9');
  line(x,y+h,x+w-8,y+h,col+'78');
  txt(num(j+1),x+16,y+25,16,col,mono,1);
  txt(missing?'WATCH OFFICER':cast[j].en,x+59,y+23,18,white,bar,2);
  wave(x+17,y+54,w-34,17,col,j,missing?(live?.86:.04):1);
  diamond(x+w-24,y+24,6,col,missing?2:0);
 }
 function shot(){
  const phase=n.phase,duo=n.view==='duo',playing=n.view==='scope',all=n.view==='pick',still=n.view==='cg'||n.view==='coffee',i=n.focus;
  const drift=fx.motion?sin(t*.34)*fx.parallax/35:0;
  const eyeY=m?H*.303:all?258:291;
  const bg=phase===2?routes[n.route].bg:phases[phase][4];
  rect(0,0,W,H,ink);
  if(still){
    const id=phase===3?'coffee':cast[i].id,[u,v]=phase===3?[[.22,.284],[.51,.267],[.782,.27]][i]:cast[i].eye;
    const zoom=phase===3?(m?1.03:1.045):(m?1.04:1.22);
    cover(id,X+20*drift,eyeY,u,v,zoom+.021*drift,0)
  }else{
   cover(bg,X+30*drift-28*s.px,Y-18*s.py,.5,.49,1.115,fx.focus?(playing?.89:.58):0);
   if(playing)rect(0,0,W,H,'#020b1f75');
   const col=phase===0?'#ffab69':'#6cc8ff';
   light(W*.18,H*.44,W*.48,H*.48,col,.22+.04*drift);
   if(playing){
    recorder(m?X:W*.342,m?H*.276:342,m?min(1.34,H*.000815):1.036,true);
    for(let j=0;j<4;j++)track(m?56+404*(j%2):891,m?H*.48+floor(j/2)*95:154+99*j,m?384:493,j)
   }else if(all){
    for(let j of [0,2,1]){
     const v=m?.69:.84;
     actor(j,X+(j-1)*(m?293:471),eyeY+(j===1?22:-14),v,j===1?1:.83,0)
    }
   }else if(duo){
    const now=n.pair.indexOf(i),q=fx.motion?S(age,0,.46):1;
    for(let j of [1-now,now]){
     const id=n.pair[j],v=j===now?1:0;
     const w=lastFocus>=0?M(1-v,v,q):v;
     actor(id,X+(j-.5)*(m?460:665),eyeY+(1-w)*(-12)+16,(m?.864:.9)+.061*w,w,(j? -1:1)*(1-w))
    }
   }else{
    const zoom=fx.motion?S(age,0,1.1):1;
    const solo=phase===2;
    const x=m?X+(solo?0:65):W*(solo?.53:.62);
    light(x-222,eyeY+38,520,520,cast[i].color,.18);
    actor(i,x,eyeY+(m?19:5)+3*drift,(m?max(.98,H/1540):.937)+(solo?.112:0)+.018*zoom,1,0);
    if(!solo&&!s.hidden)recorder(m?176:W*.218,m?H*.482:365,m?.7:1.008)
   }
  }
  if(!s.hidden&&phase===3&&(n.end||s.over)){
   const u=fx.motion?S(age,0,.42):1;
   a(u,()=>recorder(m?151:162,m?H*.47:446,m?.51:.56))
  }
  // A portrait crop can expose the bottom of a waist-up sprite on tall displays.
  if(m&&(all||duo)){
   const floorY=min(H,eyeY+(all?720:910));
   rect(0,floorY-235,W,H-floorY+235,grad(0,floorY-235,0,floorY,[0,'#04112400'],[.64,'#04112483'],[1,'#041124']))
  }
  if(!playing)for(const [u,v,r,b] of dust){
   if(b>fx.particles/44)continue;
   const x=W*u+drift*r*14,y=H*((v+1-(t*(.012+b*.007)%1))%1);
   if(x>W*.24&&x<W*.78&&y<H*.6)continue;
   const k=sin(1.33*t+u*52)*.25+.5;
   dot(x,y,1+r,opacity(gold,k));if(b>.52)light(x,y,11,11,gold,k*.46)
  }
  const dark=c.createRadialGradient(X,Y*.86,H*.36,X,Y*.86,W*.67+H*.21);
  dark.addColorStop(0,'#02051a00');dark.addColorStop(1,opacity('#010515',fx.shade*.0171));rect(0,0,W,H,dark);
  if(fx.brightness!==100)rect(0,0,W,H,opacity(fx.brightness<100?'#000000':'#ffffff',abs(100-fx.brightness)*(fx.brightness<100?.01:.005)));
  if(s.hidden)return;
  rect(0,0,W,m?240:178,grad(0,0,0,m?240:178,[0,'#010719d9'],[1,'#03071300']));
  const sy=H-(m?785:431);
  rect(0,sy,W,H-sy,grad(0,sy,0,H,[0,'#02081a00'],[.76,'#03071676'],[1,'#030918df']));
 }
 function scene(){
  const same=version===s.version;
  if(!same){
   if(!prior||prior.phase!==n.phase||prior.route!==n.route)chapterStart=t-age;
   lastFocus=n.pair&&prior?.pair&&n.pair.join()===prior.pair.join()&&n.focus!==prior.focus?prior.focus:-1;
   transition=fx.motion&&prior&&(prior.view!==n.view||prior.phase!==n.phase||prior.route!==n.route||prior.view==='solo'&&prior.focus!==n.focus);
   if(transition&&lens.width===canvas.width&&lens.height===canvas.height){
    old.width=lens.width;old.height=lens.height;old.getContext('2d').drawImage(lens,0,0)
   }else transition=false;
   version=s.version;prior=n
  }
  shot();
  if(lens.width!==canvas.width||lens.height!==canvas.height){
   lens.width=canvas.width;lens.height=canvas.height;transition=false
  }
  if(fx.motion)lens.getContext('2d').drawImage(canvas,0,0);
  if(transition&&age<.45&&fx.motion){
   const q=S(age,0,.45);
   a(1-q,()=>c.drawImage(old,-W*.015*q,0,W*(1+.03*q),H));
   const x=(W+240)*q-120;
   a(.55*sin(PI*q),()=>{light(x,Y,380,H,ice,.52);line(x+88,0,x-88,H,white+'9a',2)})
  }
 }
