function makeScene(canvas,art,surface){
 const {K,ease,mix,people,tabs,palette}=Tune;
 const {max,min,PI,cos,sin,abs}=Math,TAU=PI*2;
 const c=canvas.getContext('2d',{alpha:false});
 let W,H,s,p,m,t,accent,hero,hits,preview;
 const white='#effaff',light='#acc7da',night='#031023';
 const jp='"Yu Gothic","Hiragino Kaku Gothic ProN","Noto Sans CJK JP",sans-serif',serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';
 const mono='"DM Mono",monospace',eng='Inter,sans-serif',bar='Barlow,sans-serif';
 const num=n=>String(n).padStart(2,'0'),alpha=(h,v)=>h+Math.round(255*K(v)).toString(16).padStart(2,'0');
 const at=(x,y,fn,k=1)=>{c.save();c.translate(x,y);c.scale(k,k);fn();c.restore()};
 const fade=(v,fn)=>{if(v<=0)return;c.save();c.globalAlpha*=K(v);fn();c.restore()};
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const grad=(x,y,x1,y1,...st)=>{const g=c.createLinearGradient(x,y,x1,y1);for(let [u,col] of st)g.addColorStop(u,col);return g};
 function trace(v){c.beginPath();for(const pt of v)c.lineTo(...pt)}
 function poly(v,col,l=0,close=true){
  trace(v);if(close)c.closePath();
  if(l){c.strokeStyle=col;c.lineWidth=l;c.stroke()}else{c.fillStyle=col;c.fill()}
 }
 const line=(x,y,X,Y,col,l=1)=>poly([[x,y],[X,Y]],col,l,false);
 const cut=(x,y,w,h,d=10)=>[[x+d,y],[x+w,y],[x+w,y+h-d],[x+w-d,y+h],[x,y+h],[x,y+d]];
 const clip=(vs,fn)=>{c.save();trace(vs);c.closePath();c.clip();fn();c.restore()};
 const arc=(x,y,r,col,l=0,a=0,b=TAU)=>{c.beginPath();c.arc(x,y,r,a,b);if(l){c.strokeStyle=col;c.lineWidth=l;c.stroke()}else{c.fillStyle=col;c.fill()}};
 const diamond=(x,y,r,col,l=0)=>poly([[x,y-r],[x+r,y],[x,y+r],[x-r,y]],col,l);
 function text(str,x,y,size,col=white,font=jp,spacing=0,align='left',weight=font===mono?400:700){
  c.font=weight+' '+size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;
  c.letterSpacing=spacing+'px';c.fillText(String(str),x+(align==='center'?spacing*.5:align==='right'?spacing:0),y);
  c.letterSpacing='0px'
 }
 const cache=new Map();
 function glow(x,y,w,h,col,power){
  if(!p.bloom||power<.001)return;
  if(!cache.has(col)){
   const img=surface(192,192),g=img.getContext('2d'),q=g.createRadialGradient(96,96,0,96,96,96);
   for(const [a,b] of [[0,1],[.2,.65],[.54,.2],[1,0]])q.addColorStop(a,alpha(col,b));
   g.fillStyle=q;g.fillRect(0,0,192,192);cache.set(col,img)
  }
  fade(power*p.bloom/60,()=>{c.globalCompositeOperation='lighter';c.drawImage(cache.get(col),x-w,y-h,w*2,h*2)})
 }
 function hit(id,label,x,y,w,h,key=null,choice=null){
  hits.push({id,label,x,y,w,h,key,choice})
 }
 const hot=id=>id===s.hot;
 const alts=people.map(person=>{
   const pic=art[person.id+'-b'];if(!pic)return;
   const w=pic.width,h=pic.height,img=surface(w,h),a=img.getContext('2d');
   a.drawImage(pic,0,0);a.globalCompositeOperation='destination-in';
   for(const v of [false,true]){
    const g=a.createLinearGradient(0,0,v?0:w,v?h:0);
    for(const [q,r] of [[0,0],[.09,1],[.91,1],[1,0]])g.addColorStop(q,alpha('#000000',r));
    a.fillStyle=g;a.fillRect(0,0,w,h)
   }
   return img
 });
 let seed=101;
 const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
 const dust=Array.from({length:144},()=>[random(),random(),random(),random()]);
 function picture(i){
   const h=people[i],img=art[h.id],height=m&&!s.full?856:H;
   const power=p.motion?p.parallax/100:0;
   const x=W*(m||s.full?.516:.729)+power*(24*s.px+10*sin(t*.38));
   const y=height*(m?.352:.338)+power*(20*s.py+7*cos(t*.58));
   const k=max(height/img.height,W*(s.full?1:.73)/img.width)*(m&&s.full?1:1.22+power*.048*sin(t*.52));
   const dx=K(x-img.width*k*h.eye[0],W-img.width*k,(s.full||m?0:W*.41)),dy=K(y-img.height*k*h.eye[1],height-img.height*k,0);
   c.drawImage(img,dx,dy,img.width*k,img.height*k);
   if(p.motion&&p.face&&alts[i]){
     const z=(t+.6)%6.8,smile=ease(z,3.9,4.05)*(1-ease(z,4.74,4.96));
     if(smile>0&&art.locked?.(i))fade(smile,()=>c.drawImage(art[h.id+'-smile'],dx,dy,img.width*k,img.height*k));
     else if(smile>0)fade(smile,()=>c.drawImage(alts[i],dx+h.offset[0]*k,dy+h.offset[1]*k,alts[i].width*k,alts[i].height*k))
   }
   if(p.brightness<100)box(0,0,W,height,alpha('#00020a',1-p.brightness/100));
   if(p.brightness>100)fade((p.brightness-100)*.013,()=>{c.globalCompositeOperation='screen';c.drawImage(img,dx,dy,img.width*k,img.height*k)});
   glow(x+225,y-60,440,482,h.color,.087);
   if(p.shade){
    const g=c.createRadialGradient(x,y,height*.13,x,y,height*.86);
    g.addColorStop(0,'#02112500');g.addColorStop(1,alpha('#010619',p.shade*.009));box(0,0,W,height,g)
   }
   box(0,0,W,180,grad(0,0,0,175,[0,'#010818ea'],[.53,'#021023a0'],[1,'#01081800']));
   const bottom=m&&!s.full?872:H;
   box(0,bottom-387,W,389,grad(0,bottom-387,0,bottom,[0,'#02081700'],[.67,'#030b1ea0'],[1,'#020a19']));
 }
 function background(){
   box(0,0,W,H,night);picture(s.i);
   if(s.old>=0&&s.sceneAge<.52&&p.motion){
    const x=mix(-260,W+50,ease(s.sceneAge,0,.5));
    clip([[x,0],[W,0],[W,H],[x+184,H]],()=>{box(0,0,W,H,night);picture(s.old)});
    line(x,0,x+184,H,white,2);line(x-13,0,x+171,H,accent,2);
    glow(x+90,H*.47,270,H,accent,.22)
   }
   if(!s.full&&!m){
     box(0,0,933,H,grad(0,0,925,0,[0,'#030c1b'],[.58,'#041326'],[.77,'#061427fb'],[.87,'#07182ddd'],[1,'#06132900']));
     poly([[0,0],[786,0],[729,H],[0,H]],grad(0,0,800,H,[0,'#051a31e8'],[.5,'#031326f0'],[1,'#020a1cf5']));
     line(785,0,728,H,accent+'40');line(791,0,734,H,white+'13');
     for(let n=0;n<78;n++){
       const y=n*11+8,x=785-y*.06333;
       line(x,y,x+(n%6?4:10),y,white+(n%6?'42':'89'))
     }
     glow(711,310,335,500,accent,.067)
   }else if(m&&!s.full)box(0,860,W,H-860,grad(0,860,0,H,[0,'#020a19'],[.4,'#081b31'],[1,'#030c1b']));
   if(!s.full){
    const y=m?862:0,w=m?W:714;
    for(let i=0;i<w;i+=49)line(i,y,i,H,'#8acaff08');
    for(let j=y;j<H;j+=49)line(0,j,w,j,'#8acaff08');
    glow(90,m?990:248,452,190,accent,.091)
   }
   for(let j=0;j<(p.motion?dust.length:0)*p.particles/100;j++){
    const [u,v,l,r]=dust[j],x=(m||s.full?0:780)+u*(m||s.full?W:820)+11*sin(t*.27+u*19);
    const y=(m&&!s.full?820:H)*((v+1-t*(.012+l*.006)%1)%1);
    if((m||s.full?Math.abs(x-W*.5)<184:Math.abs(x-1160)<218)&&y<493)continue;
    const op=.55+.29*sin(t*1.6+v*25);
    arc(x,y,.65+1.4*r,alpha(white,op));
    if(l>.5)glow(x,y,14,14,accent,op*.66)
   }
 }
 function instrument(){
   if(!p.hud||s.full)return;
   const x=m?41:828,y=m?141:155,r=W-(m?41:61),bt=m?499:568;
   for(const a of [x,r])for(const b of [y,bt]){
    const dx=a===x?1:-1,dy=b===y?1:-1;
    poly([[a,b+dy*17],[a,b],[a+dx*20,b]],white+'bf',2.2,false)
   }
   const q=m?1.17:1;
   arc(x+26,y+25,4,accent);glow(x+26,y+25,18,18,accent,.55);
   text('LIVE PREVIEW',x+42,y+25,15*q,white,bar,3);
   text('CH  /  '+num(s.i+1),r-25,y+25,14*q,white,mono,2,'right');
   if(p.hud<2)return;
   const cx=m?453:1176,cy=m?321:358,R=m?340:323;
   for(let side of [-1,1]){
    const a=side>0?0:PI;
    arc(cx,cy,R,white+'58',1,a-.54,a+.54);arc(cx,cy,R+9,accent+'64',1,a-.43,a+.43);
    const q=a+.32*sin(t*.58+side);
    arc(cx,cy,R,accent,2,q-.084,q+.084);const u=cx+cos(q)*R,v=cy+sin(q)*R;
    diamond(u,v,4.1,white);glow(u,v,28,28,accent,.64);
    for(let i=-28;i<=28;i++){
     const a1=a+i*.018,b=cos(a1),d=sin(a1),k=R+(i%7?17:26);
     line(cx+b*(R+11),cy+d*(R+11),cx+b*k,cy+d*k,white+(i%7?'6b':'c1'),i%7?1:1.55)
    }
   }
   const marks=31;
   for(let i=0;i<marks;i++)box(x+24+i*4,bt-19,i%6?1:2,i%6?6:11,accent+'a8');
   text('ASTER   /   10',r-21,bt-19,14*q,white,mono,2,'right')
 }
