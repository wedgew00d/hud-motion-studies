 const sea=seafloor(art.chart,surface),pink='#ff558b',aqua='#2acffa',sky='#70deff',orange='#ffb754',dim='#8daec8',black='#020714';
 let lens,P,marks=[],pins=[],people,chapter,now,mode;
 const colFor=i=>i>=6?pink:i===5?'#d3bcff':sky;
 const hidden=k=>!read(s,k)&&(N[k].private||N[k].end||N[k].ch===1&&!N[k].pick||N[k].ch===3&&!N[k].pick);
 const nameOf=k=>hidden(k)?(N[k].end?'結末 ':N[k].private?'個別通信 ':'未観測 ')+num(groups[N[k].ch].filter(x=>!N[x].pick&&N[x].private===N[k].private).indexOf(k)+1):N[k].title;
 const photo=(key,x,y,w,h,zoom=1,ex=.5,ey=.4)=>{
  const actor=cast.find(r=>r.id===key);
  return frame(actor,x,y,w,h,zoom,ex,ey,actor?'':key)
 };
 function paintBase(){
  sea(c,lens,W,H);
  rect(0,0,W,H,grad(0,0,0,H,[0,'#000313f5'],[.19,'#00031466'],[.42,'#03112720'],[.64,'#02163528'],[.85,'#020715ad'],[1,black]));
  light(W*.68,H*.38,W*.52,H*.29,'#3e386c',.29);
  if(!s.detail)return;
  for(let j=-15;j<=15;j++){
    for(let i=-22;i<=22;i++){
     const q=P(i*65,j*65),[x,y,k,d]=q;
     if(d<120||x<-265||x>W+260||y<-123||y>H+130)continue;
     const tone=(i*65-j*44>140&&j<2)?pink:ice;
     const bold=j%4===0&&i%4===0;
     const u=P((i+1)*65,j*65),v=P(i*65,(j+1)*65);
     line(x,y,u[0],u[1],ice+(j%4===0?'3d':'1c'),.85);
     line(x,y,v[0],v[1],ice+(i%4===0?'38':'1b'),.9);
     if(bold){
      cross(x,y,K(k*5,3,9),ice+'c9',1.2);
      txt((i+28)+' / '+(j+24),x+8,y-8,K(10*k,9,15),ice+'9a',mono,.8)
     }else dot(x,y,K(k*1.12,.8,1.65),tone+'a4')
    }
  }
  for(const [x,y,p] of Ports){
    const [a,b,sc,z]=P(x,y);
    if(a<-76||a>W+76||b<-56||b>H+90||z<130)continue;
    const col=p?pink:sky;
    for(let i=0;i<21;i++){
      const u=x+cos(i*11.3+x)*i*1.24,v=y+sin(i*4.2+y)*i*.94;
      const h=2+13*(.5+.5*cos(i*7.3-x*.5))**5;
      const [tx,ty,k]=P(u,v,h),bot=P(u,v,0);
      line(bot[0],bot[1],tx,ty,col+'67',min(4.2,k*1.8));
      if(i%4===0)rect(tx-1,ty,min(3.4,k*1.5),1.25,white+'b0')
    }
    light(a,b-4*sc,46*sc,27*sc,col,.19)
  }
  const floorLabels=[[-648,103,'NORTH   BASIN'],[-315,355,'S H E L F    0 7'],[-95,-330,'N A R U   I S L E S'],[85,-110,'ASTER    STRAIT'],[357,271,'LOW   TIDE'],[580,-310,'E A S T     B A N K'],[-840,-167,'LORAN'],[21,423,'MIZUHO  BANK']];
  for(let [x,y,name] of floorLabels){
   const [u,v,k,d]=P(x,y),[u1,v1]=P(x+43,y);if(d<180||u<0||u>W||v<0||v>H)continue;
   at(u,v,()=>center(name,0,0,16,white+'87',mono,3),K(k,.65,1.76),K(k*.83,.57,1.5),Math.atan2(v1-v,u1-u))
  }
  // Reference meridians and an illuminated sea-level contour, visible through the route.
  for(let j=0;j<2;j++){
   const col=j?pink:ice,ar=[];
   for(let i=0;i<=100;i++){
    const x=142+j*27+sin(i*.11)*50+i*3.9,y=-625+i*7.12,z=18+8*sin(i*.11+t);
    const D=P(x,y,z),E=P(x,y,0);if(D[3]<130)continue;
    if(i%2===0)line(...D.slice(0,2),...E.slice(0,2),col+(j?'51':'37'),1.3);
    ar.push(D)
   }
   if(ar.length>2)path(ar,col+(j?'97':'4a'),1.35)
  }
  for(let [u,v,w,b] of dust){
    const x=u*W+sin(v*15+t*.33)*4,y=H*((v-t*.006*b)%1);
    if(y<0)continue;
    const tone=u>.54&&v<.43?pink:sky;
    if(w>.91)light(x,y,32*b+4,25*b+4,tone,.26);
    a(.4+.34*sin(u*13+t),()=>dot(x,y,1+b,tone))
  }
 }
 function loop(x,y,z,rad,col,width=1,from=0,to=TAU){
  const p=[];
  for(let j=0;j<=56;j++){
   const b=M(from,to,j/56),q=P(x+rad*cos(b),y+rad*sin(b),z);
   if(q[3]>124)p.push(q)
  }
  if(p.length>1)path(p,col,width)
 }
 function post(x,y,h,col,sel,tag,active){
  const low=P(x,y),tip=P(x,y,h);
  const [a,b,k,d]=tip;
  if(d<150||a<-180||a>W+180||b<-155||b>H+190)return;
  let sz=K(k,.65,2),r=(sel?37:21)/sz,base=low.slice(0,2);
  const pulse=(t*.46)%1;
  light(...base,90,49,col,sel?.98:.44);
  loop(x,y,0,r,col+'ed',sel?2.2:1.2);
  loop(x,y,0,r*.58,col+'d4',2.2);
  if(sel){
   loop(x,y,0,r*1.33,white+'9e');
   for(let i=0;i<2;i++){
    const p=(pulse+i*.5)%1;
    loop(x,y,0,r*(1.1+p*1.6),col+round(255*(1-p)).toString(16).padStart(2,"0"),1.6);
    loop(x,y,0,r*1.8,col,2.8,t*.8+i*PI,t*.8+.94+i*PI)
   }
   for(let i=0;i<44;i++){
    const b=i*TAU/44+t*.16;
    const q=P(x+r*1.58*cos(b),y+r*1.58*sin(b)),p=P(x+r*1.7*cos(b),y+r*1.7*sin(b));
    line(q[0],q[1],p[0],p[1],col+'98',i%4?1:1.9)
   }
   path([[low[0]-r*k,low[1]],[a-3,b],[a+3,b],[low[0]+r*k,low[1]]],grad(0,b,0,low[1],[0,col+'06'],[1,col+'53']));
   flare(...base,163,col,.86)
  }
  line(...base,a,b,col+'35',sel?10:6);line(...base,a,b,col,sel?2.2:1.4);
  const v=M(low[0],a,pulse),w=M(low[1],b,pulse);
  star(v,w,4.2,white);light(v,w,21,32,col,.66);
  diamond(...base,5,white);
  const size=m?1.23:1;
  light(a,b,sel?78:36,sel?78:36,col,sel?.76:.57);
  if(sel){
   dot(a,b,22*size,col+'64',1.45);
   for(let i=0;i<4;i++)dot(a,b,25*size,col,2.2,t*.55+i*PI/2,t*.55+i*PI/2+.74);
   flare(a,b,119,col,1)
  }
  diamond(a,b,(sel?16:11)*size,sel?gold:black);
  diamond(a,b,(sel?16:11)*size,sel?white:col,1.9);
  if(tag==='pick')diamond(a,b,6*size,sel?ink:ice);
  else if(tag==='locked')lock(a,b,col,.58*size);
  else dot(a,b,(sel?5:4)*size,sel?black:active?gold:white);
  return tip
 }
 function link(u,v,col,active,index=0,arc=28){
  const points=[],base=[],dash=[];let p1;
  for(let j=0;j<=38;j++){
   const r=j/38,a=M(u[0],v[0],r),b=M(u[1],v[1],r),z=M(u[2],v[2],r)+arc*4*r*(1-r);
   const d=P(a,b,z);
   if(d[3]<146)continue;
   points.push(d);base.push(P(a,b,1));
   if(s.detail&&j%6===0)line(d[0],d[1],base.at(-1)[0],base.at(-1)[1],col+'37',1);
   if((j+index)%4===0)dash.push(d)
  }
  if(points.length<2)return;
  path(base,col+'4d',2);path(points,col+(active?'2c':'12'),active?12:8);
  path(points,col+(active?'69':'3d'),active?5:3.4);
  save(()=>{
   if(!active){c.setLineDash([7,6]);c.lineDashOffset=-t*16}
   path(points,active?white:col,active?2.5:1.85)
  });
  for(let q of dash)dot(q[0],q[1],1.56,white+'c7');
  const at=(t*(active?.54:.32)+index*.21)%1;
  const j=floor(at*(points.length-1)),r=at*(points.length-1)-j;
  const a=M(points[j][0],points[j+1][0],r),b=M(points[j][1],points[j+1][1],r);
  light(a,b,48,48,col,active?.95:.67);star(a,b,active?7:4,white)
 }
 function drawMap(){
  paintBase();
  const detailed=s.layer>0&&!s.tour,route=V.restore(V.record(s,s.k)||s.current?.r);
  const seen=new Set(route?.trail.map(({n,e})=>n.id+'>'+e.to)||[]);
  const top=C.map((p,i)=>[p.x,p.y,[75,96,85,63,101,88,106,61][i]]);
  marks=[];pins=[];
  if(s.tour?.track){
   const {order,index}=s.tour;
   const trail=order.map(k=>[...Optics.place(k),58]);
   for(let j=1;j<trail.length;j++)link(trail[j-1],trail[j],j<=index?gold:sky,j<=index,j,18);
   for(const [i,k] of order.entries()){
     const col=i===index?gold:i<index?ice:sky;
     const tip=post(...trail[i],col,i===index,N[k].pick?'pick':'point',i<=index);
     if(tip&&i===index)marks.push({tip,col,sel:true,id:'event:'+k,i:N[k].ch,str:C[N[k].ch].title})
   }
  }else if(!detailed){
   for(let j=0;j<7;j++){
    const used=visited(s,j+1),on=chapter.i===j||s.tour?.index===j+1;
    link(top[j],top[j+1],used?gold:colFor(j+1),used||on,j,34+(j%3)*14)
   }
   for(const j of [1,3,6]){
    const f=top[j],g=top[j+1],h=[M(f[0],g[0],.5)+(j===1?-102:88),M(f[1],g[1],.5)+(j===1?-12:30),28];
    a(.68,()=>{link(f,h,j===6?pink:sky,false,2,8);link(h,g,j===6?pink:sky,false,3,12)});
    const q=P(...h);if(q[3]>146)diamond(q[0],q[1],6,white,1.8)
   }
   for(const i of [2,6,7,1,3,5,4,0]){
    const ok=people.includes(i),id='ch:'+i,sel=i===chapter.i,col=sel?gold:visited(s,i)?orange:colFor(i);
    a(ok?1:.19,()=>{
     const tip=post(...top[i],col,sel||id===hot,'point',visited(s,i));
     if(tip&&ok)marks.push({tip,col,sel,id,i,str:C[i].title})
    })
   }
  }else{
   const list=groups[chapter.i];
   const pts=Object.fromEntries(list.map(k=>[k,[...Optics.place(k),42]]));
   const next=C[chapter.i+1],prev=C[chapter.i-1];
   for(let k of list){
    const n=N[k];
    for(const e of n.out){
     const used=seen.has(k+'>'+e.to);
     if(pts[e.to])link(pts[k],pts[e.to],used?gold:sky,used,2,14);
     else if(next)a(.45,()=>link(pts[k],[next.x,next.y,65],sky,false,5,32))
    }
    if(prev&&g.prev.get(k)?.some(q=>!pts[q]))a(.45,()=>link([prev.x,prev.y,65],pts[k],sky,false,0,28))
   }
   for(const [i,k] of list.entries()){
    const ok=V.visible(s,chapter.i).includes(k),sel=s.k===k,col=sel?gold:read(s,k)?sky:hidden(k)?pink:ice,id='event:'+k;
    a(ok?1:.23,()=>{
     const tip=post(...pts[k],col,sel||id===hot,N[k].pick?'pick':hidden(k)?'locked':'point',read(s,k));
     if(tip&&ok)marks.push({tip,col,sel,id,i,str:nameOf(k)})
    })
   }
  }
  // Fade defocused terrain behind the heads-up layer.
  rect(0,0,W,H,grad(0,0,0,H,[0,black+'f3'],[.19,black+'23'],[.53,black+'00'],[.77,black+'39'],[1,black]));
  if(!m&&!s.tour)rect(1112,0,488,H,grad(1112,0,W,0,[0,black+'00'],[.5,black+'c5'],[1,black+'f8']));
  for(const q of marks)if(!q.sel)caption(q,detailed);
  const target=marks.find(q=>q.sel);
  if(target)caption(target,detailed);
  return target?.tip
 }
 function caption(q,local){
  const [x,y]=q.tip,{str,col,sel,id,i}=q;
  if(x<0||x>W||y<(m?171:99)||y>H-110)return;
  if(s.tour&&!sel)return;
  const d=m?1.26:1,sz=sel?21:17;
  const label=local?str:num(i+1)+'  '+str;
  const width=min(local?226:189,sz*(label.length+.73))*d;
  let lx=K(x,m?108:width*.5+29,W-(m?108:310)),ly=y-48*d;
  if(!local&&[1,7].includes(i))ly=y+43*d;
  if(!local&&i===4&&!m)ly=y+109;
  if(local&&!m&&N[s.k].ch===7){lx=x+130;ly=y}
  const small=m&&(!local||!sel)&&!s.tour;
  if(small){
   center(num(i+1),x,y-48,30,col,mono,1)
  }else{
   rect(lx-width/2,ly-16*d,width,32*d,grad(lx-width/2,0,lx+width/2,0,[0,black+'75'],[.15,black+'df'],[.91,black+'dd'],[1,black+'66']));
   line(lx-width/2,ly+16*d,lx+width/2,ly+16*d,col+(sel?'da':'75'),sel?2:1);
   fit(label,lx,ly,width-11,sz*d,sel?gold:white,jp,.95,'center')
  }
  if(s.tour)return;
  const rad=m?45:30;
  if(x<(m?W:1290)&&y<(m?H*.72:720))hit(id,label,x-rad,y-rad,rad*2,rad*2);
  if(!small&&lx+width*.5<(m?W:1301))hit('label.'+id,label+'を選択',lx-width/2,ly-18*d,width,36*d)
 }
