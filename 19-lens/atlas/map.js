// Live atlas, with a ray-cast CPU fallback on devices without WebGL 2.
function atlasRenderer(art,surface,notify){
 const towers=new Float32Array(Uint8Array.from(atob('__BLOCKS__'),c=>c.charCodeAt(0)).buffer);
 let gl,soft,plate=surface(1024,576);
 function init(){
  try{gl=Hologram(plate,{...art,towers})}catch{gl=null}
  notify?.(!!gl)
 }
 if(typeof document!=='undefined'){
  init();
  plate.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;notify?.(false)});
  plate.addEventListener('webglcontextrestored',init)
 }
 return (s,fx,width)=>{
  if(gl&&!gl.g.isContextLost()){
   if(plate.width!==width){plate.width=width;plate.height=width*9/16}
   gl.render(s,fx);return plate
  }
  soft??=fallback(art,towers,surface);return soft(s,fx)
 }
}
 function fallback(art,towers,surface){
  const {smooth:S,clamp:K}=Motion,{R,F}=Theater,{sin,sqrt,abs,min,max,PI}=Math;
  const w=480,h=270,scale=1600/w,plate=surface(w,h),p=plate.getContext('2d');
  const im=p.createImageData(w,h),out=im.data;
  function field(img){
   const a=img.width,b=img.height,tmp=surface(a,b).getContext('2d');
   tmp.drawImage(img,0,0);const pixels=tmp.getImageData(0,0,a,b).data;
   return (u,v,ch)=>{
    const x=K(u*a-.5,0,a-1.001),y=K(v*b-.5,0,b-1.001);
    const i=x|0,j=y|0,k=(j*a+i)*4+ch,z=k+a*4;
    return (pixels[k]*(1-x+i)+pixels[k+4]*(x-i))*(1-y+j)+(pixels[z]*(1-x+i)+pixels[z+4]*(x-i))*(y-j)
   }
  }
  const world=field(art.planet),bay=field(art.region),port=field(art.local);
  const blocks=[];
  for(let i=0;i<towers.length;i+=6)blocks.push(towers.subarray(i,i+6));
  function buildings(s,fx){
   const {eye,city,project}=s;
   blocks.sort((a,b)=>eye[0]*(a[0]-b[0])+eye[1]*(a[1]-b[1]));
   p.save();p.scale(1/scale,1/scale);p.lineWidth=1.55;
   p.globalAlpha=city;
   for(const [x,y,a,b,height,style] of blocks){
    const [u,v,z,d]=project(x,y);if(u<-100||u>1700||v<-40||v>1140||d<=0)continue;
    const top=project(x,y,height*city),bw=max(1.5,a*z),bh=max(1,b*z*eye[2]);
    const beacon=style>1,alert=fx.danger*S(x*x+y*y,15,64);
    p.fillStyle=beacon?'#39e6f1':alert>.42?'#48233b':'#0a223b';p.fillRect(u-bw/2,top[1],bw,v-top[1]+bh/2);
    p.strokeStyle=beacon?'#beffff':alert>.42?'#bc5488':'#469fcd';p.strokeRect(u-bw/2,top[1],bw,v-top[1]+bh/2);
    p.fillStyle=beacon?'#eaffff':alert>.42?'#b94d7a':'#73d1e8';p.fillRect(u-bw/2,top[1]-bh/2,bw,bh)
   }
   p.restore()
  }
  return (s,fx)=>{
   const {eye,cam,up,rt,d,px,py,t}=s,cc=cam[0]**2+cam[1]**2+cam[2]**2+2*R*cam[2];
   const mid=1-S(d,480,1720),near=1-S(d,38,139),globe=S(d,190,2600);
   const storm=s.swell*fx.danger,light=fx.strength,grid=10**Math.floor(Math.log10(.096*d));
   for(let j=0,k=0;j<h;j++){
    const dy=py-scale*(j+.5),bx=up[0]*dy-eye[0]*F,by=up[1]*dy-eye[1]*F,bz=up[2]*dy-eye[2]*F;
    for(let i=0;i<w;i++,k+=4){
     const dx=scale*(i+.5)-px,q=1/sqrt(dx*dx+dy*dy+F*F),rx=(bx+rt[0]*dx)*q,ry=(by+rt[1]*dx)*q,rz=bz*q;
     const b=cam[0]*rx+cam[1]*ry+(R+cam[2])*rz,H=b*b-cc,edge=abs(H)/(R*R);
     let r=4,g=10,l=21,shine=globe*(.75*Math.exp(-edge*49)+.18*Math.exp(-edge*6))*light;
     if(H>0&&b<0){
      const hit=cc/(-b+sqrt(H)),x=R*Math.atan2(cam[0]+rx*hit,R+cam[2]+rz*hit),y=R*Math.asin(K((cam[1]+ry*hit)/R,-1,1));
      const m=max(abs(x),abs(y)),a=mid*(1-S(m,151,268)),n=near*(1-S(m,12,18.7));
      const read=ch=>(a<1?world(.5+x/(2*PI*R),.5+y/(PI*R),ch)*(1-a):0)+(a>0&&n<1?bay(.5+x/540,.5+y/540,ch)*a*(1-n):0)+(n>0?port(.5+x/38.4,.5+y/38.4,ch)*n:0);
      const coast=read(0)-127.5,land=K(.5+coast/12),ridge=read(2)/255;
      const dist=abs(coast)/(2.1+min(16,hit/F*2.5));
      const fence=storm?sqrt((x-64)**2+(y-67)**2)-s.front+1.25*sin(x*.1+t*.3)+.52*sin(y*.39-x*.22):500;
      const danger=K(storm*(1-S(fence,-.8,.8))),rim=storm*(Math.exp(-abs(fence)*.29)*.5*light+1-S(abs(fence),0,max(.08,hit*.003)));
      const shineLand=land*(.075+.18*ridge+.6*S(ridge,.87,.99));
      let blue=(1-S(dist,0,2))*.72+light*.26*Math.exp(-dist*.26);
      if(fx.grid&&min(abs(x-grid*Math.round(x/grid)),abs(y-grid*Math.round(y/grid)))<hit*.0011)blue+=.116;
      const lum=(shineLand+blue)*(1-.56*S(hit/d,1,2.2));
      r+=255*(blue*.4+danger*(.12+lum*.71+.048*sin((x+y*.57)*3.34+t*.72))+rim);
      g+=255*(lum*.82*(1-danger*.84)+rim*.09);
      l+=255*(lum*(1-danger*.52)+rim*.32);
     }
     r+=shine*46;g+=shine*194;l+=shine*255;
     let cool=max(0,l-r);out[k]=r+cool*fx.tint[0];out[k+1]=g+cool*fx.tint[1];out[k+2]=l+cool*fx.tint[2];out[k+3]=255
    }
   }
   p.putImageData(im,0,0);if(s.city>.001&&fx.relief)buildings(s,fx);
   return plate
  }
 }
