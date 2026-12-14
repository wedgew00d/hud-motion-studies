 // A shared camera for the episode, its card and the selected artwork in flight.
 const {events,eid,current,number,positions}=Memory;
 const num=j=>String(j).padStart(2,'0');
 // Motifs for the new episodes. Draw in shot coordinates so the page,
 // portrait view and replay keep the same visual cues at every aspect.
 function ambience(kind,w,h,unit,col,j){
   const flow=fx.motion?t:0;
   if(kind==='rain'||kind==='snow'){
     const rain=kind==='rain';
     rect(0,0,w,h,grad(0,0,0,h,[0,rain?'#08396869':'#7ac8ee44'],[.54,'#0525510d'],[1,'#0c275b3a']));
     light(.15*w,.35*h,.54*w,.48*h,'#78d8ff',.32);
     for(const [u,v,k,p] of stars){
       const x=((u+j*.117+1-flow*(rain?.012:.006)%1)%1)*w;
       const y=((v+flow*(rain?.22:.033)*(1+p))%1)*h;
       if(x>.31*w&&x<.76*w&&y<h*.6)continue;
       if(rain){
         const len=(k*30+12)*unit;
         line(x,y,x-len*.3,y+len,'#b8e8ff6d',unit*(1.1+p*1.1))
       }else{
         dot(x,y,(1.1+k*k*4)*unit,'#eefaffc4');
         if(k>.92)light(x,y,unit*26,unit*26,white,.42)
       }
     }
   }else if(kind==='waltz'){
     const warm='#ffb16c';
     rect(0,0,w,h,grad(0,0,w,h,[0,'#ff97594a'],[.43,'#f78b6609'],[1,'#4b13344b']));
     light(w*.08,h*.35,w*.66,h*.69,warm,.46);
     for(let n=0;n<53;n++){
       const [u,v,k,p]=stars[n],x=u*w,y=((v+1-flow*.013%1)%1)*h,r=unit*(3+25*k*k);
       if(x>w*.32&&x<w*.74)continue;
       dot(x,y,r,'#ffca7c40');dot(x,y,r,warm+'71',unit*1.4);
       if(p>.63)light(x,y,r*3,r*3,warm,.38)
     }
   }else if(kind==='map'){
     const xx=w*.19,yy=h*.41,r=min(w,h)*.26;
     light(xx,yy,r*2,r*2,col,.21);
     for(let i=1;i<=4;i++)dot(xx,yy,r*i/3,col+'93',unit*1.2);
     for(let i=0;i<24;i++){
       const a=i*TAU/24+flow*.08;
       line(xx+cos(a)*r,yy+sin(a)*r,xx+cos(a)*r*1.06,yy+sin(a)*r*1.06,white+'ad',1.6*unit)
     }
     path([[-10,yy+.49*r],[xx-.38*r,yy+.49*r],[xx,yy],[xx+.68*r,yy-.43*r],[xx+.68*r,0]],col,3*unit);
     for(const [x,y] of [[xx,yy],[xx+.68*r,yy-.43*r]]){
       light(x,y,r*.29,r*.28,col,.65);diamond(x,y,r*.044,white)
     }
   }else if(kind==='scope'){
     const d=min(w,h);
     four(w*.5,h*.48,w-d*.18,h*.79,d*.055,white+'cb',3*unit);
     dot(w*.15,h*.215,10*unit,'#ff676e');
     if(w>h*1.4)txt('REC',w*.15+23*unit,h*.215,25*unit,white,mono,2*unit);
     for(let i=0;i<23;i++)rect(w*.15+unit*i*8,h*.72,2*unit,(i%5?9:18)*unit,'#f1f5ffa6')
   }else if(kind==='signal'){
     const y=h*.51;
     line(0,y,w*.39,y,col+'70',unit);
     for(let i=0;i<54;i++){
       const x=w*(.039+i*.0053),b=h*(.007+.13*abs(sin(i*.545+flow*2))*sin(i*.12)**2);
       rect(x,y-b,w*.0028,2*b,col+'d1')
     }
     light(.2*w,y,w*.24,h*.12,col,.2)
   }
 }
 function shot(j,x,y,w,h,z=1,ax=.56,ay=.3,mix=0,cover=false){
   const e=events[j],i=e.who,col=cast[i].color;
   if(e.kind==='after')return still(i,x,y,w,h,z*1.18,ax+.03,ay,fx.face?1-mix*.66:0);
   if(e.kind==='cg')return still(i,x,y,w,h,z,ax,ay,mix);
   let eye;
   at(x,y,()=>{
    const unit=max(w/1600,h/900),narrow=w<h*1.16;
    const duo=e.kind==='pair'||e.kind==='duet',call=e.kind==='call';
    if(e.kind==='breakfast'||e.kind==='sunrise'){
     const sunrise=e.kind==='sunrise',im=art[sunrise?'sun':'coffee'];
     const k=max(w/im.width,h/im.height)*(sunrise?z:min(z,1.33));
     const fw=im.width*k,fh=im.height*k;
     const tx=sunrise?.741:.226,ty=sunrise?.261:.24;
     let dx=K(ax*w-tx*fw,w-fw,0);
     if(!sunrise&&!narrow&&(cover||ax>.69)){
       bg('lounge',w,h,1.23);
       dx=w*(ax>.69?.448:.255);
       rect(0,0,dx,h,grad(0,0,dx,0,[0,'#02091522'],[1,ink]))
     }
     const dy=K(ay*h-ty*fh,h-fh,0);
     c.drawImage(im,dx,dy,fw,fh);
     if(dx>1)rect(dx,0,w*.175,h,grad(dx,0,dx+w*.175,0,[0,ink],[1,'#03091400']));
     eye=[x+dx+fw*tx,y+dy+fh*ty,k];return
    }
    bg(e.bg,w,h,1+max(z-1,0)*.35,ax);
    if(duo||call)rect(0,0,w,h,'#08112a25');
    if(e.kind==='stars'){
     const x0=w*(narrow?.26:.3),y0=h*.27;
     if(e.id==='letter')light(w*.16,h*.24,w*.54,h*.56,'#e1abff',.44);
     for(let a0=0;a0<3;a0++)dot(x0,y0,w*(.072+.027*a0),col+'7f',unit*1.6,-.52,4.96-a0*.53);
     star(x0,y0,19*unit,white);light(x0,y0,120*unit,120*unit,col,.54);
     for(let n=0;n<52;n++){
       const [u,v,l]=stars[n];if(v>.41)continue;
       star(w*u,v*h,(1.5+l*2.7)*unit,white)
     }
    }
    const full=duo&&z<1.22;
    const ax2=full?(narrow?.678:cover?.736:.684):call?ax:ax+.065;
    let hx=w*ax2,hy=h*(full?.265:call?ay+.035:ay+.04);
    if(narrow)hy=max(h*.264,hy);
    if(e.kind==='scope'||e.kind==='signal')hx+=w*.046;
    const size=(e.kind==='rain'?1.22:e.kind==='scope'?1.15:e.kind==='waltz'?.86:e.kind==='map'?1.06:1)*(full?(narrow?.49:cover?.81:.92):call?(narrow?.89:1.21):.94)*z*unit;
    if(duo){
      const partner=(i+1)%3,p=faces[partner];
      const bs=size*(full?.91:.76),xx=hx-(narrow?w*.39:unit*(cover?441:535)*z);
      actor(partner,xx,hy+.058*h-(p.eye[1]+p.eye[3]*.5)*bs,bs,full?.06:0,0)
    }
    const f=faces[i];
    actor(i,hx,hy-(f.eye[1]+f.eye[3]*.5)*size,size,fx.face?mix:0,0);
    ambience(e.kind,w,h,unit,col,j);
    eye=[x+hx,y+hy,size];
    if(call){
      const m=min(w/1600,h/900);
      four(hx,hy+unit*48,min(w*.62,670*size),min(h*.61,476*size),42*m,col+'b5',4*m);
      if(!narrow&&!cover&&ax<.69){
        const xx=w*.117,yy=h*.434;
        rect(xx,yy-12*m,11*m,28*m,col);
        txt('PRIVATE LINE',xx+26*m,yy,42*m,white,bar,4*m);
        txt('CH  0'+(i+1),xx,yy+47*m,27*m,col,mono,4*m);
        for(let l=0;l<28;l++){
          const a0=(4+19*abs(sin(l*.34)*cos(l*1.32)))*m;
          rect(xx+l*8*m,yy+114*m-a0,4*m,2*a0,col)
        }
      }
      rect(0,0,w,h,grad(0,0,w,0,[0,col+'2b'],[.47,col+'00'],[1,col+'20']));
    }
   });
   return eye
 }
 function menuArea(j){
   const e=events[j],bot=mobile?H-620:716;
   let x=mobile?0:(e.kind==='breakfast'?.28:e.kind==='cg'?[.18,.2,.31][e.who]:.19)*W;
   return {x,y:0,w:W-x,h:bot}
 }
 function menuImage(j,box,ratio=0){
   const {x,y,w,h}=box;
   const top=mobile?M(165,0,S(H,1500,1950))*(1-ratio):0;
   const dy=top-30*(1-ratio),hh=h+(mobile?52:49)*(1-ratio)-top*.73;
   const z=(1+(fx.motion?.013*sin(t*.66)+.006:0))*(mobile?1.05:1.08);
   let point;
   clip(bevel(x,y,w,h,ratio*10),()=>{
    rect(x,y,w,h,ink);
    point=shot(j,x,y+dy,w,hh,M(z,1,ratio),M(mobile?.53+s.px*.018:.625+s.px*.014,.52,ratio),
      M(mobile?.345:.372+s.py*.01,.343,ratio),0,ratio<.5)
   });
   return point
 }
