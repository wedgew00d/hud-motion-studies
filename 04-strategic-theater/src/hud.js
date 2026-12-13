/* Coordinate frame is always a 1600 by 900 film gate, independent of the GL resolution. */
function Overlay(canvas,images){
 const c=canvas.getContext('2d');
 const {mix:M,clamp:K,unit:U,smooth:S,out:O,band:B,rng,trim}=Motion;
 const {cos,sin,PI,abs,floor,round,min,max,hypot}=Math,R=Theater.R,tau=PI*2;
 const white='#f4fbff',cyan='#65e5ff',mint='#77ffdf',cold='#abcce0',pink='#ff477e',gold='#ffcb75',navy='#030912';
 const slim='Barlow,sans-serif',mono='"DM Mono",monospace',jp='"Yu Gothic","Hiragino Kaku Gothic ProN","Noto Sans CJK JP",sans-serif';
 let s,t,f,P,b,mode,hero,subtitle;const rnd=rng(49);
 const dust=Array.from({length:167},()=>[rnd(),rnd(),rnd(),rnd()]);
 const text=(str,x,y,z,col=white,font=mono,track=0,align='left',weight=font===slim?700:500)=>{
   c.font=weight+' '+z+'px '+font;c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.letterSpacing=track+'px';c.fillText(str,x,y);c.letterSpacing='0px'
 };
 function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function local(x,y,draw,a=0,k=1){c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);draw();c.restore()}
 function alpha(v,draw){if(v<=.002)return;c.save();c.globalAlpha*=K(v);draw();c.restore()}
 function cut(x,y,w,h,draw){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();draw();c.restore()}
 function path(pts,col,width=1,fill=false){
  c.beginPath();for(let p of pts)c.lineTo(p[0],p[1]);
  if(fill){c.fillStyle=col;c.fill()}else{c.lineWidth=width;c.strokeStyle=col;c.stroke()}
 }
 const L=(x,y,X,Y,col,w=1)=>path([[x,y],[X,Y]],col,w);
 const circle=(x,y,r,col,w=1,start=0,end=tau)=>{
  c.beginPath();c.arc(x,y,r,start,end);if(!w){c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 };
 const cross=(x,y,col,r=4)=>{L(x-r,y,x+r,y,col,1);L(x,y-r,x,y+r,col,1)};
 function grad(x,y,a,b,p){let g=c.createLinearGradient(x,y,a,b);p.forEach(([v,col])=>g.addColorStop(v,col));return g}
 function dash(parts,offset,draw){c.save();c.setLineDash(parts);c.lineDashOffset=offset;draw();c.restore()}
 function glow(x,y,r,col,light=1,ratio=1){
  if(f.glow===false)return;
  alpha(light,()=>{
   c.globalCompositeOperation='lighter';c.translate(x,y);c.scale(1,ratio);
   const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,col);g.addColorStop(.32,col+'60');g.addColorStop(1,col+'00');box(-r,-r,r*2,r*2,g)
  })
 }
 function flash(x,y,r,col=cyan,k=1){
  if(f.glow===false)return;
  glow(x,y,r,col,.49*k,.023);glow(x,y,r*.28,col,.32*k,.14);glow(x,y,r*.055,col,.84*k,.56);
  alpha(k,()=>L(x-r,y,x+r,y,grad(x-r,y,x+r,y,[[0,col+'00'],[.5,white],[1,col+'00']]),1.22))
 }
 function brackets(x,y,w,h,r,col,k=1.5){
  for(const i of [-1,1])for(const j of [-1,1]){
   let X=x+(i>0?w:0),Y=y+(j>0?h:0);path([[X-i*r,Y],[X,Y],[X,Y-j*r]],col,k)
  }
 }
 function brand(x,y,k,col=cyan){
  local(x,y,()=>{
   for(let a of [-1,1])for(let i=0;i<3;i++){
    let d=i*5;path([[a*(25-d),-12+d],[a*6,-5+d],[a*6,-1+d],[a*(22-d),-7+d]],i===2?col:white,1,true)
   }
   path([[0,-21],[3,5],[0,18],[-3,5]],col,1,true);circle(0,-2,22,col+'7e',1,-2.27,-.87)
  },0,k)
 }
 function flarePath(points,col,amt=1,w=1){
  if(points.length<2)return;
  alpha(amt,()=>{
   if(f.glow!==false){path(points,col+'18',12*w);path(points,col+'25',6*w)}
   path(points,col,1.6*w)
  })
 }
 function worldGrid(){
  if(!f.grid)return;
  const d=s.d,m=10**floor(Math.log10(d*.09)),k=m/d,sw=B(k,.009,.013,.079,.09);
  const amp=S(t,5.25,7.3)*(1-S(t,17,19.3))*.64*sw;
  alpha(amp,()=>{
    const step=m*(k<.026?4:2);
    for(let i=-10;i<=10;i++)for(let j=-7;j<=7;j++){
      const x=step*i,y=step*j,[u,v,a,z]=P(x,y);
      if(u<74||u>1200||u<350&&v<380||v<105||v>780||z<.48*d||abs(u-800)+abs(v-428)<160)continue;
      const p=P(x+.02*m,y);
      local(u,v,()=>{
       cross(0,0,'#b1e2ffd0',6);
       if((i+j)%3===0)text((x<0?'W ':'E ')+String(abs(x)).padStart(3,'0'),12,1,12,cold,mono,.9)
      },Math.atan2(p[1]-v,p[0]-u),K(a*d/1330,.66,1.19))
    }
  })
 }
 function orbital(){
  const k=1-S(t,4.75,6.75);
  alpha(k,()=>{
    const D=s.d,target=[0,0,-R],v=target.map((p,i)=>p-s.cam[i]),dot=(a,b)=>a.reduce((n,p,i)=>n+p*b[i],0);
    const z=-dot(v,s.eye),x=s.px+1260*dot(v,s.rt)/z,y=s.py-1260*dot(v,s.up)/z;
    const r=1260*R/Math.sqrt(z*z-R*R);
    glow(x-r*.63,y-r*.75,266,'#499fee',.18);
    alpha(.84,()=>{
      for(let i=0;i<3;i++){
        const a=t*.034*(i===1?1:-1),u=r*(1.05+i*.069);
        for(let j=0;j<7;j++){let b=a+j*tau/7;circle(x,y,u,i===1?'#8bdbff91':'#77bcff50',i===2?1:.95,b+.025,b+.725)}
      }
      for(let j=0;j<160;j++){
        const a=j*tau/160+.022*t;
        L(x+cos(a)*(r*1.02),y+sin(a)*(r*1.02),x+cos(a)*(r*1.02+(j%5?5:13)),y+sin(a)*(r*1.02+(j%5?5:13)),j%5?'#b2daff61':'#daeaffab',j%5?.8:1.55)
      }
    });
    for(let j=0;j<3;j++){
     const col=j===0?cyan:j===1?'#bddfff':'#72b5fb';
     const a=[-.37,.34,-1.12][j]+.036*t;
     const orbit=u=>{
       const l=Math.cos(u)*r*(1.53+j*.052),o=Math.sin(u)*r*(.35+j*.061);
       return [x+cos(a)*l-sin(a)*o,y+sin(a)*l+cos(a)*o]
     };
     const curve=Array.from({length:126},(_,i)=>orbit(tau*i/125));
     alpha(.42,()=>{if(j===2)dash([3,7],-t*25,()=>path(curve,col));else path(curve,col)});
     const phase=[.84,2.12,1.37][j]+t*(.23-.021*j);
     const p=orbit(phase);flarePath(Array.from({length:33},(_,i)=>orbit(phase-.44*(1-i/32))),col,.83,1);
     local(p[0],p[1],()=>{box(-4,-4,8,8,white);box(-14,-2,7,4,cyan);box(7,-2,7,4,cyan)},a);
     flash(p[0],p[1],136,col,.89);
     if(p[0]>361&&p[0]<1165&&p[1]>120&&p[1]<728&&f.labels)text('ORB  /  0'+(j+1),p[0]+17,p[1]-15,11,white,mono,1)
    }
    flash(x-r*.61,y-r*.774,r*.95,'#408aff',.58);glow(x-r*.61,y-r*.774,76,'#5aaeff',.48)
  })
 }
 function ring(x,y,r,h,col,w=1,a=0,d=tau){
  path(Array.from({length:98},(_,i)=>{const m=a+d*i/97;return P(x+r*cos(m),y+r*sin(m),h)}),col,w)
 }
 function weather(){
  if(!f.weather)return;
  alpha(s.swell*(1-S(t,17.3,19.5)),()=>{
   const x=64,y=67,r=s.front,top=10.6*(1-.63*S(t,14,18)),p=(a,z=0,rim=0)=>P(x+(r+rim)*cos(a),y+(r+rim)*sin(a),z);
   const wall=Array.from({length:171},(_,i)=>p(tau*i/170,top));
   const lower=Array.from({length:171},(_,i)=>p(tau*i/170));
   path(wall.concat(lower.reverse()),'#ff275b1b',1,true);
   for(let j=0;j<318;j++){
    let a=tau*j/318+.03*t,u=p(a),v=p(a-.049,top);
    if(u[3]<50||v[3]<50)continue;
    const g=grad(u[0],u[1],v[0],v[1],[[0,'#ff236354'],[.7,'#ff467941'],[1,'#ff598dcb']]);
    path([u,v],g,1.9)
   }
   for(let j=0;j<4;j++)ring(x,y,r+j*1.3,top,pink+(j?'54':'c9'),j?1.26:1.92);
   dash([4,9],-t*13,()=>ring(x,y,r+6,top,'#fec6d5de',1.4));
   for(let j=0;j<48;j++){
     const a=j*tau/48+.03*t,u=p(a,top),v=p(a,top,2.3);path([u,v],white+'b0',1.1)
   }
   for(let j=0;j<3;j++){const a=3.66+j*.31+.065*t,u=p(a,top);flarePath(Array.from({length:21},(_,k)=>p(a-.28+k*.014,top)),pink,.84,1.2);flash(u[0],u[1],245,pink,.86)}
   if(f.labels){
    const u=p(3.61,top);
    const endX=1010,endY=166;
    const j=O(t,8.4,9.64);
    alpha(j*(1-S(t,15.35,16.6)),()=>{
      path(trim([u,[u[0]+55,u[1]-57],[endX-86,endY+16],[endX+95,endY+16]],j),pink,1.25);
      box(endX-96,endY-16,197,31,'#5e0c2bef');box(endX-96,endY-16,4,31,pink);
      text('ION STORM',endX-82,endY,19,white,slim,2);
      text('0'+(3+floor(.3*(t-9)))+'  /  K',endX+82,endY,12,'#ffb8cf',mono,.5,'right');
      text('磁気嵐　／　拡大中',endX+86,endY+34,14,'#ffb4cc',jp,2,'right',600)
    })
   }
  })
 }
 function contact(x,y,height,label,col,dir=1){
   const [u,v]=P(x,y),[a,z]=P(x,y,height);
   if(u<63||u>1485||v>709||z<184||u>1120||u<365&&z<360)return;
   L(u,v,a,z,col,1.1);circle(u,v,2.7,white,0);circle(a,z,3.1,col,1.5);
   path([[a,z],[a+dir*18,z-19],[a+dir*98,z-19]],col+'c5',.95);
   text(label,a+dir*22,z-30,12,white,mono,1,dir===1?'left':'right');glow(u,v,14,col,.85)
 }
 function region(){
   alpha(B(t,5.94,8.04,15.3,17.7),()=>{
     const chain=[[-104,-15],[-60,-30],[-29,-52],[8,-68],[53,-52],[82,-29]];
     for(let [i,p] of chain.entries()){
       let dest=i<5?chain[i+1]:[0,0],k=O(t,6.45+i*.34,7.46+i*.34);
       const tr=Array.from({length:48},(_,n)=>{let a=n/47;return P(M(p[0],dest[0],a),M(p[1],dest[1],a),Math.sin(a*PI)*(i===5?22:6)+.59)});
       dash([3,5],-t*13,()=>path(trim(tr,k),'#96f4ffd0',1.65));const a=(t*.49+i*.235)%1;
       if(a<k){let [x,y]=tr[floor(47*a)];glow(x,y,13,cyan);circle(x,y,2,white,0)}
       if(f.labels)contact(...p,7.8,['PORT LEA','RELAY 04','FAROS','BUOY 08','SORA','EAST RIDGE'][i],i===5?pink:cyan,i%2?1:-1)
     }
     const xo=-7,yo=-29;
     for(let j=0;j<3;j++){
       let z=P(-40+j*3,-19-j*2,.36),p=P(xo+j*3,yo-j*2,.36);
       path(trim([z,p],O(t,7.4,10.9)),cyan+'90',1.1)
     }
     for(let r of [36,66,93])dash([1,7],0,()=>ring(0,0,r,.28,'#93d3ff85',1.1,2.09,3.23))
   })
 }
 function beacon(){
   const [x,y]=P(0,0,s.city*1.92),m=s.d*.0088,col=gold;
   const [gx,gy]=P(0,0);
   const power=.64+.36*sin(t*4.8);
   alpha(O(t,0,.51)*(1-S(t,25.05,28.5)),()=>{
     for(let j=0;j<3;j++){
       let a=(t*.66+j/3)%1;alpha((1-a)**1.4,()=>ring(0,0,m*(.82+5*a),.003,col,1.5))
     }
     for(let j=0;j<3;j++)ring(0,0,m*(1.56+j*.17),.016,col,1.3,t*.72+j*tau/3,1.28);
     if(f.echo){
       L(x,y,x,-4,grad(x,y,x,0,[[0,'#ffcd85e0'],[.46,'#ffe5b16c'],[1,'#ffdc8000']]),1.8);
       glow(x,y-110,4.4,col,.34,55)
     }
     circle(x,y,7,navy,0);circle(x,y,6.5,col,2);circle(x,y,2.5,white,0);flash(x,y,205,col,.74+power*.24);
     for(let j=0;j<4;j++)circle(x,y,17+power*3,col,2.3,j*PI*.5+t,j*PI*.5+t+1.03);
     if(s.city>.1)L(x,y,gx,gy,col+'89',1.35);
     if(!f.labels)return;
     const dir=t<17.45?-1:1,ex=x+dir*83,ey=y-(t<17.45?75:34);
     const lip=ex+(dir===-1?-163:163),u=Math.min(ex,lip);
     const pathIn=O(t,.2,1.04);
     path(trim([[x+dir*15,y-12],[ex,ey],[lip,ey]],pathIn),col,1.3);
     alpha(O(t,.36,1.1),()=>{
      box(u,ey-35,163,34,'#100e14eb');box(u,ey-35,4,35,col);
      text('A07',u+13,ey-17,22,col,slim,1.5);text('ASTER',u+66,ey-18,18,white,mono,2);
      if(t<17.45)text('アステル灯台',u+8,ey+18,16,white,jp,2);
     })
   })
 }
 function relay(){
   const k=S(t,17.44,19.66);if(!k)return;
   alpha(k,()=>{
    for(let j=0;j<2;j++){
     const a=t>=24?+(b===j):f.preview===j?1:.63;
     const [sx,sy,z]=Theater.sites[j],dest=P(sx,sy,z);
     const wave=.5+.5*sin(t*5.17+j*3),col=j===0?cyan:mint;
     const r=Theater.branches[j];
     alpha(1-S(t,24,25.25)*(j!==b),()=>{
       const fly=u=>P(sx*u,sy*u-(j===0?.48:1.01)*sin(PI*u),M(1.86,z,u)+.68*sin(PI*u));
       const points=Array.from({length:91},(_,i)=>fly(i/90));
       const draw=O(t,18.42+j*.32,20.78+j*.32);
       const pathIn=trim(points,draw);
       alpha(.55+.44*a,()=>{
         if(f.echo)for(let n=2;n<90*draw;n+=4){
           const v=n/90;path([points[n],P(sx*v,sy*v-(j===0?.48:1.01)*sin(PI*v),0)],col+'36',.91)
         }
         dash([5,6],-t*22,()=>path(pathIn,col,1.96));
         if(t>24&&j===b){
           const u=S(t,24.09,28.06),[x,y]=fly(u);
           flarePath(trim(points,u),col,.83,1.55);
           glow(x,y,37,col,.54);flash(x,y,163,col);circle(x,y,4,white,0);
           if(u>.985&&f.echo){
            alpha(B(t,27.6,28.6,33.8,35.76),()=>{
             L(x,y,x,0,grad(x,y,x,0,[[0,col],[1,col+'05']]),1.5);
             glow(x,y-110,9,col,.37,18)
            })
           }
         }
       });
       const [x,y]=dest;
       if(dest[3]<0||x<2||x>1600||y<0||y>900)return;
       alpha(k,()=>{
        for(let n=0;n<3;n++){
         const o=(t*.54+n/3)%1;
         alpha((1-o)*.78,()=>ring(sx,sy,.10+s.d*.07*o,z,col,1.9))
        }
        circle(x,y,15+wave*3,col,1.25);circle(x,y,5,white,0);flash(x,y,134,col,.88);
        if(f.labels){
          const ex=x+(j?45:-33),ey=y+(y>482?-52:54);
          path([[x,y+(y>482?-15:15)],[ex,ey],[ex+(j?142:-138),ey]],col,1);
          const u=ex-(j?0:138);
          box(u,ey+1,139,31,'#030c1de8');box(u,ey+1,31,31,col);
          text(r.id,u+16,ey+16,20,navy,slim,0,'center');text(j?'東中継局':'西埠頭',u+80,ey+17,17,white,jp,1,'center',600)
        }
       })
     })
    }
    const act=S(t,27.45,29.85);if(act>0){
     const [u,v]=Theater.sites[b],col=b===0?cyan:mint;
     for(let i=0;i<(b===0?4:Theater.shelters.length);i++){
       const angle=i*2.399+.1,r=.34*Math.sqrt(i+1);
       const [x,y]=b?Theater.shelters[i]:[u+cos(angle)*r,v+sin(angle)*r];
       const p=P(x,y,.09);const q=P(x,y,(b&&y>0?.58:.26)+(i%5)*.07);if(q[3]<.4)continue;
       alpha(S(act,i*.05,i*.05+.4),()=>{
        if(b){dash([2.8,6],-t*18,()=>path([P(u,v,.13),q],col+'b6',1))}
        path([p,q],col,1.15);glow(...q.slice(0,2),22,col,.63);circle(q[0],q[1],3,white,0)
       })
     }
    }
   })
 }
 function shade(){
  box(0,0,1600,900,grad(0,0,0,900,[[0,'#020711db'],[.19,'#03071309'],[.57,'#03081300'],[.77,'#01061134'],[1,'#010511f2']]));
  box(0,0,1600,900,grad(0,0,1600,0,[[0,'#010611ac'],[.28,'#03061100'],[.68,'#03061200'],[1,'#00051498']]));
  if(f.glow!==false)for(let i=0;i<116;i++){
    let [a,y,h,d]=dust[i],x=(a*1600+sin(t*.17+i)*33+t*9*d)%1600;
    const z=y*900+7*sin(t*.74+i);
    alpha(.11+.24*sin(i+t*1.52),()=>{circle(x,z,.65+1.1*d,white,0);if(i%7===0)glow(x,z,16,cyan,.58)})
  }
 }
 const spec=[[537,336,[373,264,312,132],[478,421,154,79]],[508,364,[323,298,362,142],[463,447,140,99]],[463,353,[312,276,300,147],[416,412,152,111]]];
 function patch(img,[x,y,a,b]){
   const p=document.createElement('canvas');p.width=a;p.height=b;const cx=p.getContext('2d');
   cx.drawImage(img,x,y,a,b,0,0,a,b);cx.globalCompositeOperation='destination-in';
   for(let j=0;j<2;j++){const g=cx.createLinearGradient(0,0,j?0:a,j?b:0);g.addColorStop(0,'transparent');g.addColorStop(.12,'black');g.addColorStop(.88,'black');g.addColorStop(1,'transparent');cx.fillStyle=g;cx.fillRect(0,0,a,b)}
   return p
 }
 const faces=Theater.cast.map((who,i)=>[images[who[4]],...spec[i].slice(2).map(v=>patch(images[who[4]+'-smile'],v))]);
 function comm(){
   const [en,fam,name,job]=Theater.cast[hero],i=hero;
   const col=[gold,cyan,'#ffab72'][i],d=t-s.line[0],live=B(d,.0,.26,s.line[1]-s.line[0]-.44,s.line[1]-s.line[0]),y=148;
   const w=291,h=241;
   local(1240+25*(1-O(t,0,.7)),y,()=>{
    const inv=B(d,0,.026,.09,.35);
    box(-3,-31,w+6,371,'#020a16ca');
    box(0,-31,5,26,col);
    text('COMMS   /   0'+(i+1),14,-18,13,white,mono,1.4);
    circle(w-63,-18,3.3,col,0);
    text('LIVE',w-6,-18,13,col,mono,2.3,'right');
    cut(0,0,w,h,()=>{
      box(0,0,w,h,grad(0,0,w,h,[[0,'#0c1729'],[.58,'#24425b'],[1,'#051022']]));
      for(let n=0;n<10;n++){let x=n*45;L(x,-2,x-86,h,'#92daff2b',1)}
      glow(w*.6,112,215,col,.32);
      const [cx,cy,eyes,mouth]=spec[i],img=faces[i];
      const blink=B((t+[.07,1.11,.38][i])%3.4,2.28,2.349,2.406,2.51);
      const smile=t>27.6&&t<32.1?B(t,28.45,28.73,29.02,29.42):0;
      const talk=live*K(.35+.46*sin(23*d)+.24*cos(37*d));
      local(w*.5+sin(t*1.1+i)*1.4,102+1.8*sin(t*1.6),()=>{
        c.translate(-cx,-cy);
        c.drawImage(img[0],0,0);
        alpha(max(blink,smile),()=>c.drawImage(img[1],eyes[0],eyes[1]));
        alpha(max(smile,i===2?1-talk:talk),()=>c.drawImage(img[2],mouth[0],mouth[1]))
      },0,[.455,.423,.45][i]);
      box(0,0,w,h,'#1668ab1b');
      box(0,h-73,w,73,grad(0,h-73,0,h,[[0,'#00081800'],[1,'#040b20ac']]));
      for(let n=0;n<h;n+=3)L(0,n,w,n,'#020c2854',.81);
      const scan=inv>.1?(d*4)*h:h*((t*.22)%1);
      box(0,scan-24,w,24,grad(0,scan-24,0,scan,[[0,'#b7edff00'],[1,'#b7edff35']]));
      L(0,scan,w,scan,cyan+'70',1);
      alpha(inv*.72,()=>{box(0,0,w,h,'#94dafe66');for(let j=0;j<25;j++)box(0,dust[j][1]*h,w*dust[j][2],1+dust[j][0]*3,'#93eaffaf')});
      for(let j=0;j<4;j++)box(14+j*5,h-13,3,-4*j-3,white)
    });
    brackets(0,0,w,h,16,'#bfebfb',1.3);
    box(0,h+1,w,92,'#050d1dea');
    text(name,13,h+24,24,white,jp,1,'left',700);
    text(job,w-10,h+23,14,cold,jp,.5,'right');
    text(en+'  '+fam,14,h+52,12,col,mono,1.97);
    for(let n=0;n<78;n++){
     let g=.54+.43*sin(n*1.19-t*13)*Math.cos(n*.28+t*3.8),k=(.5+.5*sin(n*.22+.3*sin(t*26)+t*5.5))**2;
     let a=1.5+live*g*(4+12*k);box(13+n*3.4,h+75-a*.5,1.86,a,col)
    }
   })
 }
 function top(){
  brand(78,56,1.1);
  text('STRATEGIC THEATER',123,54,30,white,slim,2.55);
  L(390,39,390,70,cold+'63',1);text('04',412,54,21,cyan,mono,1.4);
  if(f.grid)for(let i=0;i<102;i++){
    const x=500+6.1*i,y=58;L(x,y,x,y-(i%10===0?12:i%5===0?7:3),i%10===0?'#bcdaffbf':'#bcdaff64',1);
   }
  const caret=500+(s.turn+.73)*258;
  path([[caret-4,65],[caret,59],[caret+4,65]],cyan,1,true);
  const m=(((s.turn*180/PI)%360)+360)%360;
  text('AZ  '+m.toFixed(1).padStart(5,'0')+'°',805,80,11,cold,mono,1,'center');
  text('ORBITAL RESCUE',1237,51,15,white,mono,1.72);
  text('R–07',1538,50,18,cyan,mono,2,'right');
  L(1237,76,1538,76,cyan+'60');
  for(let j=0;j<22;j++)box(1240+j*13.45,76,7,2,j<9?cyan:'#567989');
 }
 function title(){
   const n=mode;
   const key=[0,5.3,15.6,24][n],d=t-key;
   const name=['BLUE HOUR','ASTER STRAIT','HARBOR GRID',b?'EAST RELAY':'WEST PIER'][n];
   const sign=['薄明の救難信号','アステル海峡','中央港湾区',b?'東中継局':'西埠頭'][n];
   const col=n===3?(b?mint:cyan):cyan;
   const k=O(d,-.18,.83),x=59,y=143;
   local(x,y,()=>{
    box(0,-16,31,25,col);text('0'+(n+1),16,-3,15,navy,mono,0,'center');
    text(['MISSION BRIEF','REGIONAL SCAN','CITY MODEL','CONTACT'][n],46,-2,14,col,mono,2.1);
    const size=n===0?87:60;
    for(let j=0;j<9;j++){
     const y0=22+j*size/9;
     const dx=n===0?0:-335*(1-O(d,-.36+.021*j,.52+.031*j));
     cut(-5,y0,466,size/9+.42,()=>{text(name,dx-1,16+size*.51,size,white,slim,n===0?1.5:1.05)})
    }
    const mainY=46+size;
    alpha(k,()=>{text(sign,2,mainY,21,white,jp,3.2);L(1,mainY+24,226,mainY+24,cold+'72');box(0,mainY+22,56,4,col)});
    const scale=s.d*900/1260;
    if(f.grid)alpha(k*.93,()=>{
     const y=mainY+54;
     text('FOV',1,y,12,cold,mono,1.4);text((scale>100?Math.round(scale):scale.toFixed(1))+' KM',70,y,15,white,mono,.6);
     text('TILT',1,y+24,12,cold,mono,1.3);text((s.el*180/PI).toFixed(1)+'°',70,y+24,14,cold,mono,.64);
     for(let i=0;i<13;i++)box(182+i*4,y+17,1.7,i%3===0?12:6,i<7?col:cold+'49')
    })
   })
 }
 function notes(){
  const n=mode;
  if(f.grid){
   for(let i=0;i<52;i++){
    let y=426+i*4.74;
    L(34,y,34+(i%10===0?20:6),y,i%5?'#96cbfb6b':'#d9f7ffaf',1.05)
   }
   const row=597,sy=Math.floor(Math.log10(s.d*.154)),bar=10**sy*1260/s.d;
   for(const [j,label] of ['A07  /  灯台','通信経路','磁気嵐'].entries()){
    if(j===2&&!f.weather)continue;
    const ly=row+j*27;
    if(!j)circle(78,ly,5,gold,1.6);
    else if(j===1)dash([4,3],-t*12,()=>L(68,ly,90,ly,cyan,2));
    else for(let z=0;z<4;z++)L(69+5*z,ly+5,74+5*z,ly-5,pink,2);
    text(label,108,ly,14,j===2?pink:'#d8ebfd',jp,1)
   }
   const x=66,w=min(171,max(28,bar)),y=703;
   L(x,y,x+w,y,white,1.4);for(let j=0;j<5;j++)L(x+j*w/4,y,x+j*w/4,y-(j%2?5:9),white,1.18);
   text((Math.round(w*s.d/1260*100)/100).toLocaleString('en-US')+' km',x+w+12,y-2,12,cold);
   if(n===1){
     local(1251,556,()=>{
       box(-12,-23,296,173,'#02091798');text('STORM FRONT',0,0,14,pink,mono,1.6);
       text('K–'+(3+floor((t-9)*.3)).toString().padStart(2,'0'),272,0,14,white,mono,1,'right');
       for(let j=0;j<5;j++)L(0,19+j*23,272,19+j*23,cold+'4c');
       for(let j=0;j<13;j++)L(22*j,19,22*j,111,cold+'2e');
       for(let j=0;j<2;j++){
        const pts=Array.from({length:132},(_,i)=>{
          let k=i/132;return [i*2,98-k*41-sin(k*14+t+j)*12-sin(k*37-t*2.1+j)*9-dust[i][0]*k*21]
        });path(pts,j?pink:cyan+'ae',j?1.6:1)
       }
       text('FIELD INTENSITY',0,134,11,cold,mono,1)
     })
   }
  }
  if(t>27.64){
    const v=S(t,27.64,28.55),q=Theater.branches[b],col=b?mint:cyan;
    alpha(v,()=>local(1240+32*(1-v),542,()=>{
     box(0,0,289,133,'#030c1bdc');L(0,0,289,0,col,1.35);box(0,0,56,4,col);
     text('SIGNAL RESTORED',13,25,14,col,mono,1.6);
     text(String(round(+q.metric*O(t,27.64,29.02))).padStart(2,'0'),14,82,71,white,slim,1);
     text(q.result,100,70,18,white,jp,1);
     text(q.unit,101,103,11,col,mono,1.08)
    }))
  }
 }
 function routeChoice(){
   const a=B(t,20.05,20.58,24.4,24.98);
   if(!a)return;
   const chosen=t>=24?b:(f.preview??(f.film&&t>=22.78?0:-1));
   alpha(a,()=>{
    for(let i=0;i<2;i++){
     const r=Theater.branches[i],x=475+i*337,y=632+13*(1-a),col=i?mint:cyan,hot=chosen===i;
     local(x,y,()=>{
       const ink=hot?navy:white;
       const shape=[[0,0],[299,0],[313,14],[313,69],[0,69],[0,0]];
       path(shape,hot?col:'#020b1bf3',1,true);path(shape,col,1.45);box(0,0,6,69,hot?white:col);
       text(r.id,36,34,31,hot?navy:col,slim,1,'center');L(60,15,60,53,hot?'#163d55':'#7095ae',1);
       text(r.jp,81,25,19,ink,jp,1.7,'left',700);
       text(r.en,81,51,12,hot?navy:col,mono,2.3);
       text('›',288,31,34,ink,slim,1,'center')
     })
    }
   })
 }
 function sub(){
   const [start,end,who,a,d]=s.line;
   let p=B(t,start-.08,start+.29,end-.17,end+.05);if(t>=35.7)p=1;if(t<.25)p=1;if(t>=23.71&&t<24)p=1;
   const col=[gold,cyan,'#ffab72'][who];
   box(0,688,1600,212,grad(0,688,0,900,[[0,'#01061300'],[.66,'#010613cb'],[1,'#010611f3']]));
   if(f.sub!==false)alpha(p,()=>{
    const y=755+8*(1-p);
    text(Theater.cast[who][2],800,y,16,col,jp,3,'center',600);
    L(602,y,719,y,col+'60',1);L(881,y,998,y,col+'60',1);
    c.shadowColor='#00020a';c.shadowBlur=10;
    text(a,800,y+41,27,white,jp,1.6,'center',600);
    text(d,800,y+81,27,white,jp,1.65,'center',600)
   });
   if(f.hud){
    text('T + '+('00'+Math.floor(t)).slice(-2)+'.'+String(Math.floor(t*100)%100).padStart(2,'0'),64,829,15,cold,mono,1.5);
    for(let j=0;j<4;j++)box(64+j*46,855,39,3,j===mode?cyan:'#50677f');
    text('A S T E R    /    0 7',1533,840,12,cold,mono,.45,'right');
   }
 }
 return (state,fx={},plate=null)=>{
  s=state;t=s.t;b=s.b;P=s.project;mode=s.chapter;hero=s.hero;f={grid:true,hud:true,glow:true,echo:true,labels:true,weather:true,comm:true,...fx};
  c.setTransform(canvas.width/1600,0,0,canvas.height/900,0,0);c.clearRect(0,0,1600,900);
  if(plate)c.drawImage(plate,0,0,1600,900);
  if(f.mapOnly){if(f.choice&&f.awaiting)routeChoice();return}
  if(f.echo)orbital();
  worldGrid();weather();if(f.hud)region();relay();beacon();shade();
  if(f.hud){top();title();notes()}
  if(f.comm)comm();
  if(f.choice!==false)routeChoice();
  sub()
 }
}
