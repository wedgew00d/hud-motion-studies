/* ORBITAL SYSTEM. Positions in deck metres. The same projection drives rendering and picking. */
const Orbital=(()=>{
 const {abs,cos,sin,PI,exp,min,max,round}=Math,TAU=PI*2,R=4.35;
 const K=(v,a=0,b=1)=>max(a,min(b,v)),M=(a,b,v)=>a+(b-a)*v;
 const S=(v,a=0,b=1)=>{const t=K((v-a)/(b-a));return t*t*(3-2*t)};
 const O=(v,a=0,b=1)=>1-(1-K((v-a)/(b-a)))**4;
 const band=(t,a,b,c,d)=>S(t,a,b)*(1-S(t,c,d));
 const wrap=i=>(i%3+3)%3;
 const crew=[
  {key:'reika',jp:'星宮 礼華',name:'REIKA',en:'REIKA HOSHIMIYA',role:'艦隊指揮官',job:'COMMAND',id:'C–01',hue:'#ff86ae',tint:'#4e193a'},
  {key:'mio',jp:'水瀬 澪',name:'MIO',en:'MIO MINASE',role:'通信技師',job:'SIGNALS',id:'S–07',hue:'#78edff',tint:'#073b59'},
  {key:'sera',jp:'セラ・ヴァレン',name:'SERA',en:'SERA VALEN',role:'テストパイロット',job:'FLIGHT',id:'F–12',hue:'#ffb765',tint:'#582715'}];
 const defaults=()=>({spatial:true,camera:true,glass:true,mirror:true,glow:true,face:true,hud:true});

 const target=p=>wrap(p.focus);
 function rotate(p,dt){
  if(p.drag)return;
  const w=p.fx.camera?9:60,d=p.orbit-p.focus,v=p.speed+w*d,e=exp(-dt*w);
  p.orbit=p.focus+(d+v*dt)*e;p.speed=(p.speed-w*v*dt)*e;
  if(abs(p.orbit-p.focus)<.0001&&abs(p.speed)<.005){p.orbit=p.focus;p.speed=0}
 }
 function camera(p){
  const dolly=S(p.open,0,1),v=S(p.travel,.06,1),motion=p.fx.camera?1:0;
  const sway=motion*(1-v),x=1.706*dolly-.57*v+sway*(p.px*.245+.044*sin(p.t*.68)),z=17.2-3.26*dolly-1.42*v+motion*(.07*cos(p.t*.52)+1.16*(1-S(p.t,0,1.4)));
  const y=2.078-.186*dolly-.29*v+sway*(p.py*.14+.025*sin(p.t*.8));
  const ang=sway*(p.px*-.012+.024*sin(dolly*PI));
  const ca=cos(ang),sa=sin(ang),F=2320,cy=343+13*dolly;
  function project(X,Y,Z){
   let dx=X-x,dz=z-Z,q=F/max(.05,dz*ca+dx*sa);
   return [800+(dx*ca-dz*sa)*q,cy+(y-Y)*q,q]
  }
  function panel(i){
   let a=(i-p.orbit)*TAU/3,c=cos(a),s=sin(a);
   const fade=S(c,-.5,1),active=S(c,.04,.99);
   let X=R*s,Z=R*c;
   if(!p.fx.spatial){
     X=2.63*s/.866;Z=4.18-(1-fade)*.7
   }
   const moving=i===target(p),q=moving?dolly:0,d=moving?v:0;
   const yaw=(p.fx.spatial?-.61*s:0)-q*.082;
   const k=p.fx.spatial?1+.046*(1-fade):.83+.17*fade;
   const h=.115+.048*fade+.048*sin(i*2.7+p.t*1.36)*motion+.08*(1-active)-.09*q-.33*d;
   const W=k*(2.42+.13*q),H=k*(3.13-.32*q);
   const coord=(u,w,b=0,reflection=false)=>{
     const left=(u-.5)*W;
     return project(X+left*cos(yaw)+b*sin(yaw),(reflection?-1:1)*(h+H*(1-w)),Z-left*sin(yaw)+b*cos(yaw))
   };
   const alpha=(moving?1:1-S(dolly,.05,.65))*(1-d);
   return {i,X,Z,W,H,h,alpha,c,fade,active,q,d,coord,center:coord(.5,.5),corners:[coord(0,0),coord(1,0),coord(1,1),coord(0,1)]}
  }
  const panels=[0,1,2].map(panel).sort((a,b)=>a.Z-b.Z);
  return {x,y,z,ang,dolly,v,project,panels}
 }
 function inside(points,x,y){
   let flag=false;
   for(let i=0,j=points.length-1;i<points.length;j=i++){
    let a=points[i],b=points[j];
    if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])flag=!flag
   }return flag
 }
 return {TAU,K,M,S,O,band,wrap,crew,defaults,rotate,target,camera,inside}
})();