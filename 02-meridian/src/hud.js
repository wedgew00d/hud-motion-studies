/* Two independent layers, world accents and screen typography. The HUD accepts projected data. */
function createOverlay(canvas,plates){
 const c=canvas.getContext('2d'),{mix:M,clamp:K,unit:U,smooth:S,out:O,band:B,rng,trim}=Motion;
 const {sin,cos,hypot,PI,floor,abs,exp}=Math,TAU=PI*2;
 const white='#edfaff',soft='#b2d8f2',teal='#67dcff',dim='#7baccf',ink='#05111e',red='#ff3268';
 const mono='"DM Mono",monospace',cond='Barlow, sans-serif',sans='Inter,Arial,sans-serif',jp='"Yu Gothic","Hiragino Sans","Noto Sans CJK JP",sans-serif';
 const r=rng(7107),dust=Array.from({length:1150},()=>[r(),r(),r(),r()]),spectrum=Array.from({length:1720},()=>r());
 let t,s,opt,q;
 const layer=(a,fn)=>{if(a<=0)return;c.save();c.globalAlpha*=K(a);fn();c.restore()};
 function txt(str,x,y,size,col=white,track=0,font=mono,align='left',weight=400){
   c.font=weight+' '+size+'px '+font;c.textBaseline='middle';c.textAlign=align;c.fillStyle=col;
   c.letterSpacing=track+'px';c.fillText(str,x,y);c.letterSpacing='0px';
 }
 function path(points,col,width=1,fill=false){
   if(points.length<2)return;
   c.beginPath();c.moveTo(...points[0]);for(let i=1;i<points.length;i++)c.lineTo(...points[i]);
   if(fill){c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=width;c.stroke()}
 }
 const line=(x,y,x2,y2,col,w=1)=>path([[x,y],[x2,y2]],col,w);
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 function arc(x,y,r,col,w=1,a=0,b=TAU){c.beginPath();c.arc(x,y,r,a,b);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
 const cross=(x,y,k,col,w=1)=>{line(x-k,y,x+k,y,col,w);line(x,y-k,x,y+k,col,w)};
 function glow(x,y,size,col,opacity){
  if(!opt.glow)return;
  layer(opacity,()=>{const g=c.createRadialGradient(x,y,0,x,y,size);g.addColorStop(0,col);g.addColorStop(.29,col+'5b');g.addColorStop(1,col+'00');c.globalCompositeOperation='lighter';box(x-size,y-size,size*2,size*2,g)});
 }
 function tick(x,y,a,r,d,col,w=1){line(x+cos(a)*r,y+sin(a)*r,x+cos(a)*(r+d),y+sin(a)*(r+d),col,w)}
 function bracket(x,y,w,h,l,col,width=1){
   for(let a of [-1,1])for(let b of [-1,1]){
     let X=x+a*w,Y=y+b*h;path([[X-a*l,Y],[X,Y],[X,Y-b*l]],col,width);
   }
 }
 const num=(n,k=2)=>('00000'+floor(n)).slice(-k);
 const mask=(x,y,w,h,fn)=>{c.save();c.beginPath();c.rect(x,y,w,h);c.clip();fn();c.restore()};
 const reveal=(a,d=.5)=>s.staged?O(s.u,a,a+d):1;
 const pulse=(at,len=.18)=>t>=at?exp(-(t-at)/len):0;
 function flare(x,y,size,power,color='#44b1ff'){
   if(!opt.glow)return;
   layer(power,()=>{
     c.globalCompositeOperation='lighter';
     for(let [w,h,a,col] of [[size,size*.018,.26,color],[size*.74,1.7,.9,color],[size*.23,size*.079,.43,color],[size*.087,size*.044,.84,'#ddfeff']]){
       c.save();c.translate(x,y);c.scale(w,h);c.globalAlpha*=a;
       const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(.25,col+'73');g.addColorStop(1,col+'00');box(-1,-1,2,2,g);c.restore()
     }
   })
 }
 function linework(){
   const {shot:i,u,project:P}=s;
   const g=c.createLinearGradient(0,0,1920,0);
   for(const [a,color]of [[0,'#00000ae5'],[.18,'#030b1852'],[.36,'#02081900'],[.69,'#02081900'],[.875,'#030b185a'],[1,'#00000adf']])g.addColorStop(a,color);
   box(0,0,1920,1080,g);
   const n=c.createLinearGradient(0,0,0,1080);
   n.addColorStop(0,'#00010bb5');n.addColorStop(.17,'#02081800');n.addColorStop(.77,'#03071000');n.addColorStop(1,'#00010bd0');box(0,0,1920,1080,n);
   for(let j=0;j<360;j++){
     const [a,b,z,seed]=dust[j],h=z*z;
     const x=(a*2110+190+t*7*(1+h)+36*sin(seed*31+t*.39)-s.v[3]*189*h)%2110-90;
     const y=(b*1280+1280-t*(4+h*13))%1280-60,sz=(.57+2*h)*(i===5?1.5:1);
     layer((.09+.51*seed)*(.65+.35*sin(t*2+z*13)),()=>{
       box(x,y,sz,sz,z>.95?red:soft);
       if(seed>.92)glow(x,y,sz*7,teal,.32)
     })
   }
   if(i>0&&i!==2&&i!==5){
    // Outer rotating gantry. Project at multiple depths with near glass kept soft.
    for(let j=0;j<36;j++){
     const angle=j*TAU/36+t*.079,r=9.5+.9*sin(j*1.7),a=r*cos(angle),b=r*sin(angle);
     const [x,y,z]=P([a,.01,b]),[xx,yy]=P([a,14,b]),l=j%6===0;
     if(x<-180||x>2050)continue;
     layer((l?.39:.15)*(z>1.15?.41:1),()=>{
       const col=j%8===0?red:'#7bbdff';
       line(x,y,xx,yy,col,l?1.2:.69);
       const e=(j*.221+t*.17)%1;line(M(x,xx,e),M(y,yy,e),M(x,xx,e+.048),M(y,yy,e+.048),col,l?3:1.4);
       if(l)for(let k=0;k<51;k++){let d=k/51;line(M(x,xx,d),M(y,yy,d),M(x,xx,d)+(k%5?5:12),M(y,yy,d),col,1)}
       cross(x,y,6,white);
       if(z>1.14)glow(x,y,85,col,.8)
     })
    }
    layer(.48,()=>{
      for(let k of [0,1,2]){
        let h=[.08,6.26,11.76][k];
        const pathAt=a=>P([(7.25+.35*k)*cos(a),h,(7.25+.35*k)*sin(a)]);
        for(let j=0;j<16;j++){
          const a=j*TAU/16+t*(k%2?.14:-.09);
          const pt=pathAt(a);if(pt[2]<.98&&k&&abs(pt[0]-s.v[0])<321)continue;
          if(!k||j%3===1||j%4===0)path(Array.from({length:14},(_,p)=>pathAt(a+p*.024)),j%7?'#45b7ec92':red,j%4?.95:2.2)
        }
      }
    })
   }
   // Drifting out-of-focus fine instrumentation at the focal plane edges.
   if(opt.glow){
    c.save();c.globalCompositeOperation='lighter';
    for(let j=0;j<18;j++){
     const x=j%2?2000-j*12-u*31:-110+j*10+u*43, y=(j*367+115*t)%1460-175;
     const hue=j%5?'#067fee':'#ff1349';
     glow(x,y,45+10*(j%6),hue,.19);
     flare(x,y,440,.17,hue)
    }c.restore();
   }
 }
 function banks(x,y,w,n,color,seed){
   for(let i=0;i<n;i++){
    const b=spectrum[(i+seed)%1000];
    box(x+i*w/n,y,Math.max(.95,w/n*.68),-3-17*b*(.53+.47*cos(i*.43+6*t+b*1.2)),i%13?color:white);
   }
 }
 function band(x,y,w,str,code,col=teal){
   line(x,y,x+w,y,col,1.3);
   box(x,y+3,w*.27,3.6,col);box(x+.276*w,y+3,w*.12,3.6,col);
   for(let j=0;j<15;j++)box(x+w-3*j,y+3,1.65,4,j%3?col:white);
   txt(str,x,y-12,14,white,.82,sans,'left',700);txt(code,x+w,y-11,11,col,1,mono,'right');
 }
 function columns(x,y,w,n,idx,col=soft){
   const keys=['MTR.REF','DAMP.L','BRG 12','HULL.R','CRC.B','OPTIC','ENV.03','PLATE','LIFT.Z','DELTA'];
   for(let j=0;j<n;j++){
    let k=j*13+y,d=spectrum[j+idx]*910+sin(t*3+j)*1.13;
    const tint=j===(floor(t*4)%n)?white:col;
    box(x,k-2,3,3,tint);txt(keys[(idx+j)%10],x+9,k,9.8,tint,.6);
    txt((d*.109).toFixed(3).padStart(6,'0'),x+w*.36,k,10.1,tint);
    txt((d*.558).toFixed(2).padStart(6,'0'),x+w*.66,k,10.1,tint);
    box(x+w-19,k-2,18,3,'#315274');box(x+w-19,k-2,4+13*spectrum[j+idx],3,tint)
   }
 }
 function imagePanel(x,y,w,p,id,title,angle=0){
   if(p<.005)return;
   const h=w*.528;
   c.save();c.translate(x,y);c.rotate(angle);
   mask(-6,-28,w*p+16,h+75,()=>{
    band(0,0,w,title,'0'+(id+1)+'  //  M',white);
    mask(0,10,w,h,()=>{
      const d=(1-p)*.28+.035*sin(2*t),f=1.07+d;
      c.drawImage(plates[id],w*(1-f)/2,10+h*(1-f)/2,w*f,h*f);
      box(0,10,w,h,'#298ad81e');
      for(let k=10;k<10+h;k+=4)box(0,k,w,1,'#00182b58');
      box(0,10+(t*66)%h,w,1,teal);
      bracket(w*.5,10+h*.5,w*.45,h*.422,8,soft,1.35);
      cross(.5*w,h*.5+10,6,white);
    });
    line(0,h+13,w,h+13,soft);
    box(0,h+16,w*.31,4,white);txt('REF /  '+num(id+1)+'     A T – 1 2     '+num(t*24,4),w,h+25,10.5,soft,.7,mono,'right');
    box(w*p-3,-1,4,h+20,p>.99?'#0000':white)
   });c.restore()
 }
 function dial(x,y,r,col,number,ratio=1,multi=true){
   c.save();c.translate(x,y);c.rotate(-PI*.5);
   const ang=t*.57;
   arc(0,0,r,col,.8,.3,5.96);arc(0,0,r-5,dim,1,.14,6.15);
   arc(0,0,r-10,col,4.6,.23,.24+5.8*K(ratio));
   for(let j=0;j<96;j++)tick(0,0,j*TAU/96,r+3,j%8?4:10,j%8?dim:white,j%8?.8:1.45);
   for(let j=0;j<4;j++)arc(0,0,r+15,col,1.7,ang+1.57*j,ang+1.57*j+.62);
   if(multi){
    for(let j=0;j<11;j++)arc(0,0,r-19,j%3?soft:col,3,j*TAU/11-ang,j*TAU/11-ang+.3);
    for(let j=0;j<52;j++)tick(0,0,-ang+j*TAU/52,r-26,3,soft,1);
   }
   tick(0,0,.23+5.8*ratio,r-16,28,white,2.3);c.rotate(PI*.5);
   txt(number,0,-1,r*.45,white,.2,cond,'center',700);
   c.restore()
 }
 function trace(pt,x,y,w,title,code,p,col=teal,large=false){
   if(p<=0)return;
   const [a,b]=pt,left=x<a,tip=x+(left?w:0),dir=left?-1:1;
   const bend=Math.min(abs(a-tip)*.69,abs(b-y)*.97);
   const pts=[[a,b],[a+dir*26,b],[a+dir*(26+bend),y],[tip,y],[left?x:x+w,y]];
   const seg=trim(pts,K(p*1.15));
   layer(.92,()=>{
     path(seg,col,1.28);
     arc(a,b,7.7,col,1.4);box(a-2.5,b-2.5,5,5,white);
     arc(a,b,15,col,1.45,t*1.6,t*1.6+1.46);arc(a,b,15,col,1.45,t*1.6+PI,t*1.6+PI+1.46);
     glow(a,b,36,col,.52);glow(...seg[seg.length-1].slice(0,2),22,col,.58)
   });
   layer(S(p,.51,.95),()=>{
     if(!title)return;const size=large?23:16;
     box(x-4,y-size-10,w+8,size+9,'#020a169a');
     txt(title,x,y-size*.66-3,size,white,1,cond,'left',700);
     box(x,y+3,w*.23,4,col);txt(code,x+w,y+11,11.5,col,.65,mono,'right');
     for(let j=0;j<5;j++)box(x+w-3-j*4,y-11,2,j===4?6:9,col)
   })
 }
 function wireTree(x,y,side,count,len,scale=1){
   c.save();c.translate(x,y);c.scale(side*scale,scale);
   for(let j=0;j<count;j++){
    const yy=j*4,dx=14*(j%4),k=12+j*.74,end=len+41*sin(j*5);
    const col=j%6===0?teal:'#81c8ffa3';
    path([[0,yy],[len*.25+dx,yy],[len*.25+k+dx,yy+k],[end,yy+k]],col,.85);
    box(end-2,yy+k-1.5,3,3,col);
    box((t*60+j*5)%(len*.26)+len*.61,yy+k-1,7,1.8,col)
   }c.restore()
 }
 function map(){
  const {u,project:P}=s,m=P([0,0,0]),[x,y]=m;
  const places=[[-14,-6,'BRINE / 05'],[-12,6,'CROWN'],[7,-12,'NORD'],[11,5,'PORT 09'],[19,-5,'RIFT S.'],[-5,9,'IS. 68'],[5,8,'V / 02']];
  for(let [i,[a,b,label]] of places.entries()){
    const p=P([a,0,b]),q=P([a,1.8+.7*cos(i*3),b]),col=i<2||i===5?red:teal;
    const d=reveal(.09+i*.079,.6);
    layer(d,()=>{
     const top=Motion.tween(p,q,d),[xx,yy]=top;
     line(p[0],p[1],xx,yy,col,1.4);cross(p[0],p[1],7,white);arc(p[0],p[1],11,col,1.2);
     glow(p[0],p[1],63,col,.88);
     line(xx,yy,xx+83,yy,col,1.35);txt(label,xx,yy-11,12,white,1.1);
     for(let j=0;j<7;j++)box(xx+j*5,yy+4,3,3,col);
     if(i===0||i===2||i===3||i===5){
       const pathAt=k=>P([k*a,sin(PI*k)*2.44,b*k]);
       let pts=Array.from({length:65},(_,j)=>pathAt(j/64));
       c.setLineDash([4,5]);path(trim(pts,d),col,1.75);c.setLineDash([]);
       const [ax,ay]=pathAt(1-(u*.61+i*.22)%1);
       flare(ax,ay,240,.63,col);box(ax-3,ay-3,6,6,white);
     }
    })
  }
  for(let k=0;k<3;k++){
    const r=1.1+k*.74+u*.16;
    for(let j=0;j<5;j++){
     const a=j*TAU/5+(k%2?u:-u)*.53;
     path(Array.from({length:25},(_,l)=>P([r*cos(a+l*.043),.22+.13*k,r*sin(a+l*.043)])),k===2?soft:teal,k===1?2.4:1.2);
    }
  }
  const lift=reveal(.23,.85),top=P([0,lift*6.2,0]);line(x,y,top[0],top[1],white,2.8);
  flare(x,y,903,.84+pulse(.56));glow(x,y,160,teal,.42);
  for(let j=0;j<11;j++){const h=(t*2.1+j/2)%6.2,pt=P([0,h*lift,0]);line(pt[0]-6,pt[1],pt[0]+6,pt[1],teal,1.4)}
  if(opt.labels){
   const gg=c.createRadialGradient(256,358,90,256,358,350);
   gg.addColorStop(0,'#000614be');gg.addColorStop(1,'#00061400');box(-100,0,720,720,gg);
   trace(top,1360,207,0,'','',reveal(.5,.73),white);
   imagePanel(1360,207,357,reveal(.84,.57),1,'MERIDIAN    /    AT–12');
   layer(reveal(1.05),()=>columns(1360,457,306,5,6));
   mask(141,212,565*reveal(.12,.77),317,()=>{
     txt('SECTOR   07     /     NORTH BASIN',161,277,15,teal,2.1);
     txt('DOCK  07',153,357,123,white,1,cond,'left',700);
     band(163,461,321,'ASSEMBLY   TERMINAL','L–07');
     txt('CONNECTION    '+num(100*O(t,.04,1.1),3)+' %',164,489,15,soft,1.15);
   });
   layer(reveal(.6),()=>{
     for(let j=0;j<7;j++){
       let k=P([-4-j*.48,-.2,2.6+j*.22]);
       path([[119,624+j*12],[350,624+j*12],[550,555+j*12],k],'#b8e4ff83',.93);
       box(k[0]-2,k[1]-2,4,4,white)
     }
     columns(146,741,236,7,4);banks(147,860,237,49,teal,34)
   });
  }
 }
 function scan(){
   const {project:P,u}=s;
   const p=U(t,3.55,6.23),[xx,y]=P([0,s.scan,0]);
   if(opt.lines&&s.scan<12.25&&s.scan>-.6){
    line(xx-520,y,xx+520,y,'#91faff82',1.6);
    flare(xx,y,965,.79);flare(xx+327*cos(t*4),y,546,.66);
    for(let a of [-1,1])path([[xx+a*498,y],[xx+a*537,y-8],[xx+a*537,y+8]],teal,1,true)
   }
   if(!opt.labels)return;
   layer(reveal(.05),()=>{
    band(152,244,307,'GEOMETRY   /   A','01–12');
    txt('AT–12',145,319,111,white,2,cond,'left',700);
    txt('MERIDIAN',155,393,24,teal,8,sans,'left',700);
    columns(155,458,255,7,7);
    imagePanel(153,664,236,reveal(.47),2,'LATERAL');
    dial(1612,342,106,teal,num(100*p,3),p);
    band(1464,539,311,'SURFACE   READ','0.03');
    banks(1465,600,310,68,teal,68);columns(1467,624,295,8,4)
   });
   const a=P([0,11.92,0]),b=P([0,0,0]),x=507;
   layer(reveal(.3),()=>{
    line(x,a[1],x,b[1],soft,1.1);
    for(let j=0;j<=60;j++){
      let y=M(a[1],b[1],j/60);line(x-(j%5?6:17),y,x,y,j%5?dim:white,1);
      if(!(j%10))txt(num(12-j/5),x-25,y,13,white,0,mono,'right')
    }
    txt('11.92 M',x+7,(a[1]+b[1])/2,14,white,1);
    for(let pt of [a,b]){c.setLineDash([3,6]);line(x,pt[1],pt[0],pt[1],soft);c.setLineDash([])}
   });
   trace(P([.44,11.36,.52],13),1405,143,250,'SENSOR   POD','OPT.   13',reveal(.25),teal);
   trace(P([1.24,6.43,.68]),1466,836,253,'LOAD   FRAME','LF.   06',reveal(1.42),teal);
 }
 function split(){
   const {project:P,u,shot:i}=s;
   const units=[
    [[-.81,9.87,1.42],1,'PECTORAL'],[[.87,9.61,-1.48],2,'DORSAL'],
    [[-3.25,10.12,.87],3,'SHOULDER  L'],[[3.25,10.12,.87],4,'SHOULDER  R'],
    [[-3.88,6.89,.71],5,'FOREARM  L'],[[3.88,6.89,.71],6,'FOREARM  R'],
    [[-1.55,5.44,.81],7,'HIP  L'],[[1.55,5.44,.81],8,'HIP  R'],
    [[-2.33,2.66,.89],9,'TIBIA  L'],[[2.33,2.66,.89],10,'TIBIA  R'],
    [[-2.69,.53,1.82],11,'TOE  L'],[[2.69,.53,1.82],12,'TOE  R']
   ];
   const count=units.filter(([,id])=>!s.offsets[id].some(Boolean)).length;
   if(i===2){
    const [x,y]=P([2.64,9.815,.58]);
    layer(reveal(.06),()=>{
      for(let j=0;j<3;j++){
       let a=(j%2?1:-1)*u*.94+j*1.2,r=180+j*11;
       for(let k=0;k<5;k++)arc(x,y,r,j===0?red:soft,j===0?3:1,a+k*1.26,a+k*1.26+.92)
      }
      for(let j=0;j<100;j++)tick(x,y,j*TAU/100+u*.14,211,j%5?5:16,j%5?soft:white,1.6);
      cross(x,y,19,white);flare(x,y,448,.36);
    });
    if(!opt.labels)return;
    trace([x,y],148,497,302,'ROTARY   JOINT','M-03 /  AXIS  X',reveal(.05),teal,true);
    trace(P(...units[3].slice(0,2)),1511,597,258,'OUTER   SHELL','P-04   /   R',reveal(.41),red,true);
    layer(reveal(.17),()=>{
      box(134,685,582,204,'#020813ca');
      band(155,725,515,'STAGE    03      /      EXTERIOR','F–04',red);
      txt('SEPARATE',150,803,112,white,2.7,cond,'left',700);banks(155,874,512,95,red,145);
      columns(1512,649,246,8,1)
    });
    return
   }
   if(!opt.labels)return;
   for(let [p,id,title] of units){
     if(!s.offsets[id].some(Boolean))continue;
     const a=P(p),b=P(p,id);
     layer(.84*reveal(.018*id),()=>{
       c.setLineDash([5,5]);line(...a.slice(0,2),...b.slice(0,2),'#b5eaff',1.36);c.setLineDash([]);
       const [x,y]=Motion.tween(a,b,i===4?1-u%1:(u*.86+.25*id)%1);
       box(x-2.4,y-2.4,4.8,4.8,white);arc(...a.slice(0,2),4.4,teal,1.5);
       arc(...b.slice(0,2),6.1,red,1.6);glow(...b.slice(0,2),31,red,.84)
     })
   }
   if(i===4){
    band(145,223,298,'PHASE   LOCK','01 – 12',red);
    txt(num(count)+' / 12',141,309,100,white,1.5,cond,'left',700);
    for(let j=0;j<12;j++){
     const col=s.offsets[j+1].some(Boolean)?red:teal;
     box(148,399+j*24,8,12,col);txt(num(j+1)+'    '+units[j][2],174,405+j*24,14,white,1);
     box(371,402+j*24,s.offsets[j+1].some(Boolean)?17:60,6,col)
    }
    dial(1628,466,119,teal,num(count),count/12);
    columns(1499,678,259,7,7);
    for(let j=0;j<12;j++){
      const k=pulse(13.02+(.5-Score.delays[j+1])*1.9,.09);
      if(k>.02)flare(...P(units[j][0]).slice(0,2),550,k)
    }
    return
   }
   layer(reveal(.08),()=>{
    for(let [j,x,y,w] of [[3,149,219,209],[4,1571,219,204],[5,149,480,210],[6,1587,480,188],[9,150,754,206],[10,1569,754,207]]){
     let [point,id,title]=units[j-1],pt=P(point,id);
     trace(pt,x,y,w,title,'P.'+num(j)+'   /   '+hypot(...s.offsets[j]).toFixed(2)+' M',reveal(.055*j),red,true);
     layer(reveal(.06*j+.18),()=>{
       if(j===5||j===6){columns(x,y+42,w,6,j);banks(x,y+142,w,39,red,j)}
       else if(j===3||j===4){
         imagePanel(x,y+65,179,reveal(.5),j===3?3:4,j===3?'REAR VIEW':'CAP  /  03')
       }else{
        banks(x,y+50,w,45,red,j);columns(x,y+71,w,3,j)
       }
     })
    }
    trace(P([.1,11.36,.52],13),1111,107,206,'SENSOR  POD','OPT.  13',reveal(.08),teal);
    layer(reveal(.35),()=>wireTree(126,662,1,9,325,.79))
   })
 }
 function optical(){
   const {project:P,u,live}=s;
   const [x,y]=P([0,11.272,.87],13),turn=s.turn*180/PI;
   if(opt.labels){
     layer(reveal(.05),()=>{
       dial(351,390,134,live>.5?teal:red,(turn<0?'−':'+')+abs(turn).toFixed(1),.5+turn/48);
       txt('AZIMUTH   /   DEG',351,581,17,white,3,mono,'center');
       box(150,613,376,204,'#020712b9');box(1470,575,340,210,'#020712bf');band(170,656,346,'GIMBAL    /    13','S.OPT');
       columns(171,682,334,8,4);
       imagePanel(1510,219,256,reveal(.21),2,'PROFILE   /   Y');
       wireTree(1794,426,-1,13,342);
       band(1488,612,295,'OPTICAL   BUS','03');
       banks(1489,683,295,73,teal,2);
       txt(live>.5?'ONLINE':'STANDBY',1488,737,67,live>.5?teal:white,2,cond,'left',700);
       trace(P([-.39,11.45,.79],13),566,200,223,'VISOR   LINK','C.13',reveal(.31),teal);
       bracket(x,y,340,98,20,white,1.55);
       for(let j=0;j<39;j++){
        let l=j%4?7:14;
        line(x-285+j*15,y+92,x-285+j*15,y+92-l,soft,1.1)
       }
     })
   }
   const a=K(live*1.1+pulse(15.22,.19));
   flare(x,y,1498,a*.96);flare(x-170,y,720,.51*a);glow(x,y,347,teal,.27*a);
   if(live>.5)flare(x+227*cos(t*4),y,435,.9);
 }
 function online(){
   const k=reveal(.21,.8),[x,y]=s.project([0,11.263,.89],13);
   flare(x,y,607,.59);glow(x,y,75,teal,.37);
   if(!opt.labels)return;
   mask(145,187,622*k,609,()=>{
     txt('M E R I D I A N',167,306,46,white,3.7,sans,'left',700);
     line(159,359,659,359,teal,2);box(159,362,88,6,teal);
     txt('AT–12',142,502,265,white,-3,cond,'left',700);
     box(160,649,216,35,teal);
     txt('SYNCHRONIZED',270,667,19,ink,1.6,cond,'center',700);
     txt('12   /   12      +      01   OPT',403,667,14,soft,1.3);
     for(let j=0;j<52;j++)box(160+9.5*j,720,6,5,j<52*reveal(.6,.93)?teal:dim)
   });
   layer(reveal(.79),()=>{
     columns(162,786,263,6,7);banks(456,846,181,51,teal,40);
     txt('MRD   |   SERIES  01',455,872,13,soft,1.13);
     dial(1691,274,81,teal,'100',1);
     imagePanel(1575,642,210,reveal(.95),5,'ORTHO   /   F');
     columns(1576,806,211,5,5);
     trace(s.project([3.22,10.11,.89],4),1592,488,191,'EXT.  04','ATTACHED',reveal(.85),teal)
   })
 }
 function rails(){
   const n=s.chapter,i=s.shot;
   for(let [x,dir]of [[102,1],[1821,-1]]){
     line(x,0,x,1080,'#b1d7ff64');line(x-7*dir,0,x-7*dir,1080,'#7ea6d354',.8);
     for(let j=0;j<111;j++){
        const y=j*9+44;
        line(x,y,x-dir*(j%5?5:14),y,j%10?dim:white,j%10?.68:1.1);
        if(j%10===0)txt(num(j*10,4),x-dir*20,y,10,soft,.72,mono,dir>0?'right':'left')
     }
     const y=80+(t*56)%895;
     box(x-dir*4,y,5,42,teal);box(x-dir*4,y+46,5,5,white);
     for(const k of [56,955])cross(x,k,10,white,1.5);
   }
   // Broken feather emblem, shared throughout the series.
   for(let j=0;j<3;j++){
    const x=139+j*17,y=89;
    path([[x,y],[x+24,y-41],[x+37,y-41],[x+13,y]],j===2?red:white,1,true)
   }
   txt('MERIDIAN',225,61,24,white,3,sans,'left',700);
   txt('FRAME    SYNCHRONIZATION',225,88,11,teal,1.59);
   line(453,64,687,64,dim,.8);box(454,66,82,3,white);
   for(let j=0;j<29;j++)box(544+j*5,69,2,3,j%3?soft:white);
   txt('MRD   07    /    A–12',454,88,10,soft,1.4);
   txt('0'+(n+1),1776,69,52,white,.3,cond,'right',700);
   txt(Score.scenes[n][0],1701,57,21,white,2,sans,'right',700);
   txt('V I S U A L    S E Q U E N C E',1703,84,10.5,teal,.7,mono,'right');
   box(1718,44,2,49,red);
   for(let j=0;j<5;j++)box(1422+10*j,50,6,12,j===n?red:'#7cafd29c');
   const xp=135,yp=967;
   line(xp,yp,552,yp,dim);line(1368,yp,1789,yp,dim);
   for(let j=0;j<69;j++)box(xp+j*4.4,977,spectrum[j]*3+.36,7+18*spectrum[53+j],soft);
   txt('AT12   /   MRD.07      +      0'+(i+1)+'  ·  07',xp,1017,12,soft,1.43);
   txt('T C     '+num(t)+'  :  '+num((t+.000001)*24%24),1784,1003,21,white,1.5,mono,'right');
   for(let j=0;j<37;j++)box(1370+j*5.5,989,3,j%6?9:16,(j/37)<t/20?teal:'#305576');
   const captions=['第七ドックに接続。整備記録を展開します。','機体照合。識別コード、AT-12。','肩部外装を分離。','外装１２群の位置を記録しました。','外装を再結合。','光学系、起動。','全系統の同期を確認。起動完了。'];
   if(s.inspect){
     box(562,956,798,71,'#010816d9');
     txt('ORBIT  '+(s.inspect.yaw*180/PI).toFixed(1)+'°     /     SHELL   '+num(Math.round(s.inspect.amount*100),3)+' %',960,976,16,teal,2,mono,'center');
     txt('左右で回転　　上下で開閉　　再生で映像に戻る',960,1008,22,white,1,jp,'center',500)
   }else if(opt.captions!==false)layer(B(s.u,.07,.32,[3.21,2.77,1.78,3.7,1.26,2.25,3.12][i],[3.48,3,2,4,1.5,2.5,3.42][i]),()=>{
     c.shadowColor='#00030a';c.shadowBlur=8;
     txt(captions[i],960,995,29,white,1.1,jp,'center',500)
   })
 }
 function glass(){
   if(!opt.glow)return;
   const n=s.shot,u=s.u;
   c.save();c.globalCompositeOperation='lighter';
   if(n===0){
     // A ring of foreground survey ticks; soft, with optical bleeds at the card edges.
     for(let j=0;j<26;j++){
       const angle=j*.24+.11*u;
       const pt=s.project([cos(angle)*14,0,sin(angle)*14]),[x,y]=pt;
       if(y<745||x<0||x>1920)continue;
       const hue=cos(angle)<-.15?red:teal,h=20+56*spectrum[j];
       glow(x,y,h,hue,.38);glow(x,y,17,white,.47);
       flare(x,y,333,.26,hue)
     }
   }
   for(let k=0;k<2;k++){
    const x=k?1823:99,y=k?131+sin(t*1.77)*73:838+cos(t*1.75)*68;
    const hue=k?red:teal;
    flare(x,y,748,.26,hue);glow(x,y,188,hue,.14)
   }
   if(n===3||n===1){
    const [x,y]=s.project([0,6.38,0]);
    glow(x,y,514,'#0976e0',.12);flare(x,y,1014,.115);
    const h=72+((t*.35)%1)*882;
    for(let k=0;k<8;k++){
       const xx=425+k*145;
       line(xx,h,xx+104,h,'#8bd6ff44',.78);cross(xx,h,4,soft);
    }
    flare(1350,h,427,.39)
   }
   c.restore()
 }
 function splice(){
   if(!opt.labels||!s.staged)return;
   for(const [mid,ids]of [[3.5,[1,5,2]],[8.5,[4,3,0]],[14,[5,2,0]],[16.5,[0,1,4]]]){
    const z=t-mid;
    if(z<-.38||z>.16)continue;
    layer(B(z,-.38,-.12,.0,.16),()=>{
     for(let k=0;k<3;k++){
       const f=O(z,-.38+k*.065,-.06+k*.047);
       const x=185+536*k+227*(1-f)-189*S(z,0,.18);
       const y=314+(k===1?0:73)+82*(1-f);
       const w=k===1?556:475;
       imagePanel(x,y,w,f,ids[k],['MRD.  /  REF','AT–12    VISUAL INDEX','AUX.  /  LINK'][k],.019*(k-1));
       if(k>0)path([[x-42,y-87],[x-9,y-87],[x+58,y-26]],teal,1.4)
     }
    })
   }
 }
 function cut(){
   let a=s.u;
   if(s.shot>0&&a<.195&&s.staged){
    const e=1-a/.195;
    layer(e*.78,()=>{
      for(let k=0;k<27;k++){
        const col=k%5===0?red:teal,y=spectrum[k]*1080,x=(spectrum[85+k]+a*5)%1*1920;
        box(x,y,(.4+spectrum[k+10])*380,k%4?2:7,col)
      }
      box(0,0,1920,1080,'#76c8fd48');
      box(1920*(1-e),0,63*e,1080,'#9dceff63');
    })
   }
   if(t<.23||t>19.58)layer(1-B(t,-.065,.23,19.58,20),()=>box(0,0,1920,1080,'#000309'));
 }
 return (state,options,underlay)=>{
   t=state.t;s=state;opt=options;q=canvas.width/1920;
   c.setTransform(q,0,0,q,0,0);c.clearRect(0,0,1920,1080);
   if(underlay)c.drawImage(underlay,0,0,1920,1080);
   if(!opt.hud)return;
   if(opt.isolate)box(0,0,1920,1080,'#020713');
   linework();
   [map,scan,split,split,split,optical,online][s.shot]();
   glass();rails();splice();cut();
 }
}
