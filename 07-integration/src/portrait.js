 function makePortrait(F){
  const {i,active,q,fade}=F,h=crew[i],col=h.hue;
  c=zctx;const scale=off.width/500;c.setTransform(scale,0,0,scale,0,0);c.clearRect(0,0,500,650);
  const cut=[[0,79],[35,44],[451,44],[500,92],[500,610],[461,649],[29,649],[0,619]];
  const view=F.coord(.5,.52);
  clip(cut,()=>{
   if(fx.glass){
     let w=F.W*view[2],hh=F.H*view[2];
     const part=(x,y)=>c.drawImage(glassBG,(view[0]-w/2+x)*.8,(view[1]-hh/2+y)*.8,w*.8,hh*.8,0,0,500,650);
     part(17+cam.x*11+27*sin(F.c),-25);
     for(const [x,w,z] of [[0,10,-56],[11,7,28],[485,15,52],[466,13,-13]]){
       clip(rect(x,40,w,610),()=>part(z,-16))
     }
   }
   box(0,0,500,650,grad(0,40,500,650,[0,h.tint+'ce'],[.34,'#04182c94'],[.67,h.tint+'cc'],[1,'#010914ef']));
   if(!fx.glass)box(0,0,500,650,h.tint+'8f');
   if(fx.hud){
    for(let j=0;j<16;j++)L(0,j*42,500,j*42,col+'21',1);
    for(let j=0;j<12;j++)L(j*43,24,j*43,650,col+'1e',1);
    arc(250,221,175,col+'44',1.65);arc(250,221,181,col+'49',1.2);
    for(let j=0;j<60;j++){
     let u=TAU*j/60+.18*t; L(250+187*cos(u),221+187*sin(u),250+192*cos(u),221+192*sin(u),col+'65',1.45)
    }
    text('0'+(i+1),24,428,241,col+'31',cond,-5)
   }
   glow(247,276,390,440,col,.59)
  });
  path(cut,col+'d0',1.9,true);
  const x=250+(fx.camera?p.px*6:0),y=2+(fx.face?1.85*sin(t*1.98+i):0),z=.487+.09*q+.016*active;
  const talking=p.mode==='link'&&p.phase>1.06&&p.phase<8.35;
  const mouth=talking?K(.34+.42*sin(t*25)+.15*sin(t*46)):.04;
  clip([[0,0],[500,0],[500,610],[461,649],[29,649],[0,619]],()=>{
   person(i,x,y,z,B(p.phase,5.7,6.1,6.55,6.99),mouth);
   box(0,132,500,528,grad(0,140,0,650,[0,'#00091800'],[.51,'#020c1600'],[.73,'#040c20c4'],[1,'#020714ff']));
   a((1-active)*.21,()=>box(0,8,500,650,'#06132d'));
   if(fx.glass){
    for(let k=92;k<649;k+=6)box(0,k,500,.62,col+'19');
    const m=(t*68+i*260)%1100-230;
    const g=grad(m-118,250,m+116,320,[0,'#ffffff00'],[.55,col+'19'],[.59,col+'0a'],[1,col+'00']);
    box(0,43,500,600,g);
    box(0,78,32,572,grad(0,0,32,0,[0,col+'57'],[.18,'#ffffff15'],[1,col+'00']));
    box(472,92,28,558,grad(472,0,500,0,[0,col+'00'],[.9,col+'36'],[1,'#ffffff91']))
   }
  });
  if(fx.hud){
   box(0,107,6,63,col);box(493,407,7,72,col);box(0,563,7,40,col);
   for(let j=0;j<20;j++)box(17,185+j*12,j%4===0?12:5,1.4,col+'cf');
   for(let j=0;j<7;j++)box(468,218+j*11,13,2,col+'a9');
   path([[0,125],[0,80],[34,45],[105,45]],col,4);
   path([[436,45],[452,45],[499,92],[499,183]],col,4);
   poly([[0,82],[32,50],[102,50],[102,85],[0,85]],'#061125fa');
   text(h.id,62,68,18,col,mono,1.65,'center');
   const dot=sin(t*3.47)*.27+.73;
   a(dot,()=>{disc(460,108,6,col);glow(460,108,36,34,col,.8)});
   text(h.job,36,480,18,col,mono,3.3);
   L(35,502,462,502,grad(35,0,465,0,[0,col],[1,col+'23']),1.4);
   for(let j=0;j<18;j++){
    let v=3+(7+10*active)*(.5+.5*sin(j*144+t*4))*(.53+.47*cos(t*8+j));
    box(359+j*6,481-v,3,v*2,col)
   }
  }
  const w=1-S(q,.13,.5);
  a(w,()=>{
   text(h.jp,36,552,i===2?40:44,white,jp,i===2?1:3,'left',700);
   text(h.en,37,607,20,col,mono,3.7);
   if(p.marks[i]>=0){
    disc(441,598,16,col);path([[433,598],[439,604],[449,591]],black,3)
   }else if(fx.hud){for(let n=0;n<3;n++)path([[416+n*14,589],[423+n*14,598],[416+n*14,607]],col,2.4)}
  });
  a(S(q,.55,.91),()=>{
   text(h.en,37,554,48,white,cond,2.8);
   text(h.role+'   /   '+h.id,38,608,19,col,jp,3)
  });
  path([[0,507],[0,619],[28,649],[463,649],[500,610],[500,487]],col,2);
  box(115,645,266,5,col);c=main
 }
 // Straight upright edges let us sample exact perspective in narrow vertical strips.
 // Quantise strip boundaries in output pixels so adjacent samples share an edge.
 function surface(F,mirror=false){
  const P=F.coord,lo=P(0,0,0,mirror),hi=P(1,0,0,mirror);
  const bot=P(0,1,0,mirror),wid=hi[0]-lo[0],dy=bot[1]-lo[1],ratio=hi[2]/lo[2];
  if(wid<2)return;
  const left=round(lo[0]*unit),right=round(hi[0]*unit),N=abs(1-ratio)<.004?1:round(min(120,wid/3.5));
  const u=f=>f/(ratio*(1-f)+f);
  for(let k=0;k<N;k++){
    const l=round(M(left,right,k/N)),r=round(M(left,right,(k+1)/N));
    if(l===r||r<0||l>canvas.width)continue;
    const a=(l-left)/(right-left),b=(r-left)/(right-left),m=(a+b)*.5;
    let start=u(a),end=u(b),top=M(lo[1],hi[1],m),h=abs(dy)*M(1,ratio,m);
    if(mirror){let offset=sin(top*.4+t*.9+k*.32)*2.4;c.drawImage(off,start*off.width,0,(end-start)*off.width,off.height,l/unit,-top+offset,(r-l)/unit,h)}
    else c.drawImage(off,start*off.width,0,(end-start)*off.width,off.height,l/unit,top,(r-l)/unit,h)
  }
 }
 function portrait(F){
   if(F.alpha<.002)return;
   const {i,alpha,coord:P,active,q}=F,h=crew[i],col=h.hue;
   const tex=textures[i];off=tex.canvas;
   const full=options.film||!options.quality||options.paused;
   const weak=options.quality<.99;
   const width=full?750:(q>.05?(weak?550:750):active>.12?(weak?410:620):(weak?280:430));
   const face=(t+1.19*i)%3.71,blink=face>2.78&&face<3.13;
   const key=[width,p.mode,p.marks[i],blink,fx.hud,fx.glow,fx.glass,fx.face,fx.camera,fx.spatial].join();
   const refresh=active>.1?(weak?1/18:1/30):(weak?1/6:1/12);
   if(full||key!==tex.key||Math.abs(t-tex.time)>=refresh||blink||q>0&&q<1||p.drag){
    if(width!==off.width){off.width=width;off.height=width*1.3}
    zctx=off.getContext('2d');makePortrait(F);
    tex.time=t;tex.key=key
   }
   if(fx.mirror){
    a(alpha*(.11+.064*active)*(1-cam.dolly),()=>{
     c.scale(1,-1);surface(F,true)
    })
   }
   const cut=[[0,.122],[.07,.068],[.9,.068],[1,.142],[1,.94],[.92,.998],[.06,.998],[0,.95]];
   const shape=z=>cut.map(([x,y])=>P(x,y,z));
   const w=F.center[2]/172,frame=shape(0);
   a(alpha,()=>{
    const x=F.center[0],y=F.center[1];
    glow(x,y,470*w,465*w,col,.114+.093*active);
    if(fx.glass){
      const rear=shape(-.2);path(rear,col+'ad',1.3,true);
      for(let j=0;j<8;j++)path([rear[j],frame[j]],col+'92',1);
      poly(rear,'#07162d81');
      const wing=P(1,.6,-.26);
      if(fx.hud)at(...wing.slice(0,2),()=>text('CS   /   '+h.id+'    '+h.job,0,0,13,col,mono,2,'center'),w,w,-PI/2)
    }
    surface(F);
    const [ex,ey]=P(.5,.995);
    flare(ex,ey,196*w,col,.55+active*.2);
    const light=P(.05+.88*((t*.23+i*.33)%1),.067);
    if(abs((light[0]-x)/w)>126)flare(light[0],light[1],76*w,col,.63);
    if(fx.hud){
      for(let s of [0,1]){
       let u=(s?1.028:-.028),v=.56;
       path([P(u,.25),P(u,.41)],col+'85',1);
       if(active>.21)a(active*(1-q),()=>path([P(u,v-.085),P(u,v+.09)],col,3.2))
      }
    }
   });
   if(p.mode==='select'&&p.open<.12)hit('card'+i,F.corners,h.jp)
 }
