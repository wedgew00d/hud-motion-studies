 // Card-local u,v map to a tilted rectangle at depth. Rasterize in device-aligned columns.
 const cache=[],recent=[];
 function plate(i,mix){
   if(!cache[i]){
     if(recent.length>=7){const k=recent.shift();cache[k]=undefined}
     cache[i]={};recent.push(i)
   }
   const b=cache[i],key=mix>.5?1:0;
   if(!b.img||b.v!==key||b.src!==art[cast[i].id]||b.part!==art[cast[i].id+'-b']){
    const im=art[cast[i].id],sheet=art['sheet'+pageOf(i)];if(!im&&!sheet)return;
    const q=b.img||(b.img=surface(864,486)),m=q.getContext('2d');
    if(im)m.drawImage(im,0,0,864,486);
    else m.drawImage(sheet,i%5*256,floor(i%size/5)*144,256,144,0,0,864,486);
    const part=alternate(i);
    if(part&&key){let [x,y]=regions[i];m.drawImage(part,x*864/im.width,y*486/im.height,part.width*864/im.width,part.height*486/im.height)}
    const m2=b.floor||(b.floor=surface(288,162)),m3=m2.getContext('2d');
    m3.save();m3.clearRect(0,0,288,162);m3.translate(0,162);m3.scale(1,-1);
    m3.filter='blur(2.8px)';m3.drawImage(q,0,0,288,162);m3.restore();
    m3.save();m3.globalCompositeOperation='destination-in';
    const fade=m3.createLinearGradient(0,0,0,162);
    for(let l=0;l<=18;l++)fade.addColorStop(l/18,'rgba(0,0,0,'+(exp(-l*.34)*(1-l/18))+')');
    m3.fillStyle=fade;m3.fillRect(0,0,288,162);m3.restore();
    b.v=key;b.src=im;b.part=art[cast[i].id+'-b'];
   }
   return b.img
 }
 function layout(d){
   const j=abs(d),sg=Math.sign(d),q=E(j,0,1),z=E(enter,.12,.65);
   const float=fx.motion?sin(clock*.88+d*.9)*2.55:0;
   if(mobile){
    const k=E(j,0,.995);
    return [X+sg*(k*215+max(0,j-1)*650),M(baseY,H-215,k)+float,M(baseW,386,k),M(baseH,218,k),0]
   }
   const dx=j<1?M(775*j,720*j,q):720+(j-1)*438;
   let x=X+sg*(dx+(fx.space?0:35*q)+z*q*389)+s.px*11*(.38+q);
   let y=baseY+M(0,12,q)+float+s.py*(2+q*7);
   const w=M(baseW,(fx.space?466:548)*(1-.4*z),q),h=M(baseH,(fx.space?363:310)*(1-.4*z),q);
   return [x,y,w,h,fx.space?(sg*q*.126):0]
 }
 function pane(index,d){
  const person=cast[index],j=abs(d),side=S(j,.04,.94),cardColor=person.color,front=j<.5;
  const level=1-S(j,1.01,1.48),alpha=level*(1-(front?0:S(enter,.04,.52)));
  if(alpha<.001)return;
  const mix=front?s.mix:(s.auto?0:s.variant[index]);
  let [x,y,w,h,tilt]=layout(d);
  const mv=front?slide:0;
  if(front){
    const [fw,fh]=fitted(W,H,s.zoom);
    x=M(x,X+s.ox,mv);y=M(y,Y+s.oy,mv);w=M(w,fw,mv);h=M(h,fh,mv);tilt*=1-mv
  }
  const L=x-w/2,T=y-h/2,R=x+w/2,B=y+h/2,rise=h*tilt*.5;
  const br=(1-mv)*(front?19:12);
  const quad=(extra=0)=>[[L+br-extra,T+rise-extra],[R+extra,T-rise-extra],[R+extra,B+rise-br+extra],[R-br+extra,B+rise+extra],[L-extra,B-rise+extra],[L-extra,T+rise+br-extra]];
  const pos=(n,q)=>[L+w*n,y+(q-.5)*h*(1+tilt*(2*n-1))];
  const bank=plate(index,mix);
  if(!bank)return;
  if(fx.mirror&&!mobile&&enter<.76){
   const bottom=baseY+baseH/2+25,ground=max(B+10,bottom-(side*31));
   const refY=ground*2-B,refH=h*.77;
   a(alpha*.226*(1-S(enter,0,.44)),()=>c.drawImage(cache[index].floor,L,refY,w,refH));
   light(x,ground+4,w*.67,28,cardColor,(1-side*.38)*.4*alpha*(1-S(enter,0,.4)))
  }
  a(alpha,()=>{
    if(mv>=.9999){image(index,L,T,w,h,mix);return}
    a(1-S(enter,.48,.89),()=>{
     path(quad(10),'#010912ed');path(quad(9),cardColor+(front?'82':'48'),1.3,true);
     if(fx.glass)path(quad(5),cardColor+(front?'50':'28'),1.25,true)
    });
    clip(quad(),()=>{
     if(abs(tilt)<.003){
       image(index,L,T,w,h,mix)
     }else{
       const dx=canvas.width/W,l=round(L*dx),r=round(R*dx),stride=max(2,round(3.35*dx));
       const uu=g=>g*(1+tilt)/(1+tilt*(2*g-1));
       const scale=w/h*9/16,offset=K((1-scale)*(person.eye[0]+Math.sign(d)*.11),0,max(0,1-scale));
       for(let k=max(l,-stride);k<min(canvas.width,r);k+=stride){
        const e=min(k+stride,r),v=(k-l)/(r-l),vn=(e-l)/(r-l);
        const height=h*(1+tilt*(v+vn-1));
        c.drawImage(bank,(offset+scale*uu(v))*bank.width,0,(uu(vn)-uu(v))*scale*bank.width,bank.height,k/dx,y-height*.5,(e-k)/dx,height)
       }
     }
     a(side*(s.hover==='side'+index ? .20 : .39),()=>rect(L,T-h*.2,w,h*1.4,'#020c21'));
     if(fx.glass){
      a((1-mv)*(.08+.38*side),()=>{
       rect(L,T-60,w,h+120,grad(L,T,R,T+h*.43,[0,cardColor+'ba'],[.19,white+'33'],[.39,white+'10'],[.4,'#8ccaff24'],[.46,'#03122f00'],[1,cardColor+'82']));
       if(side>.05)for(let j=0;j<h*1.24;j+=4)rect(L,T-h*.12+j,w,1,'#9fc8fe32')
      });
      const scan=((clock*.105+index*.25+1)%1)*1.8-.4;
      const m=L+w*scan;
      a(.095*(1-mv),()=>rect(L,T-55,w,h+110,grad(m-158,T,m+98,B,[0,'#ffffff00'],[.52,'#ffffff00'],[.53,'#ffffff55'],[.65,'#ffffffde'],[.9,'#ffffff00'],[1,'#ffffff00'])), 'lighter');
     }
     if(j>.45){
       const dir=Math.sign(d),tx=mobile?x:(dir<0?49:W-49);
       a(S(j,.45,.97),()=>{
        rect(L,y,w,h*.78,grad(0,y,0,B,[0,'#01061600'],[.87,'#020c1bd3'],[1,'#020919fd']));
        if(!mobile){
         let al=dir<0?'left':'right';
         txt(stamp(index)+'   /   '+person.short,tx,B-45,18,white,eng,2.2,al);
         line(tx,B-23,tx-dir*123,B-23,cardColor,1.5);rect(tx+(dir>0?-30:0),B-25,30,4,cardColor)
        }else{txt(person.jp,tx,B-39,29,white,jp,2,'center')}
       })
     }
     if(front&&enter>0&&fx.glass){
       const scan=S(enter,.01,.46)*1.45-.21,m=L+w*scan;
       a(band(enter,0,.14,.31,.64)*.52,()=>rect(L-20,T-10,w+40,h+20,grad(m-265,T,m+112,B,[0,cardColor+'00'],[.65,cardColor+'44'],[.71,white+'99'],[.72,white+'aa'],[.75,cardColor+'22'],[1,cardColor+'00'])),'lighter')
     }
    });
    a(1-S(enter,.35,.82),()=>{
     path(quad(1.6),cardColor+(front?'fd':'8a'),front?1.8:1.3,true);
     if(!front)return;
     const v=1-S(j,.16,.49);
     a(v,()=>{
      const f=fx.glass?12:4;
      const c0=quad(f);
      for(let k of [0,1,2,3,4,5]){
       const p=c0[k],p1=c0[(k+1)%6],p0=c0[(k+5)%6];
       for(let b of [p1,p0]){
        const u=min(1,(k===1||k===4?24:13)/Math.hypot(b[0]-p[0],b[1]-p[1]));
        line(...p,M(p[0],b[0],u),M(p[1],b[1],u),white,2.7)
       }
      }
      if(fx.glass){
       for(let e=0;e<2;e++){
        const k=e===1?-1:1,x0=e?R:L,y0=e?B:T;
        path([[x0+33*k,y0-9*k],[x0+100*k,y0-9*k],[x0+92*k,y0-3*k],[x0+27*k,y0-3*k]],cardColor);
        for(let j=0;j<5;j++)line(x0+k*(102+j*7),y0-k*3,x0+k*(109+j*7),y0-k*9,cardColor,3)
       }
       for(let j=-4;j<=4;j++)for(const b of [L-6,R+6])rect(b-1,y+j*8-1,2,3,cardColor)
      }
      flare(L+w*(.16+.11*sin(clock*.54)),T-2,157,cardColor,.97);
      flare(L+w*(.77+.16*cos(clock*.47)),B+2,192,cardColor,.9);
      if(s.hover==='view')path(quad(5),white,1.65,true);
      if(enter>0){
       const [xx,yy]=pos(...person.spark);const b=band(enter,.0,.12,.21,.38);
       flare(xx,yy,318,cardColor,b);
       a(b,()=>{dot(xx,yy,128*S(enter,0,.38),white,1);dot(xx,yy,134*S(enter,0,.38),cardColor,2)})
      }
     })
    })
  });
  if(enter<.02&&!s.auto&&abs(d)<1.23){
    hit(front?'view':'side'+index,front?person.name+'を鑑賞する':person.name+'を選択',L,T,w,h);
  }
 }
