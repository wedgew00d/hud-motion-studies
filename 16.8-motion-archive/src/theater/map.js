// A and B draw sequentially. Share one GL context, its textures and the geometry.
const TheaterClip=(()=>{
 const renderers=new WeakMap();
 let hasGL;
 function warm(run,surface){
  if(!run.url||run.film)return;
  if(hasGL===undefined){
   const probe=surface(1,1).getContext('webgl2');
   hasGL=!!probe;probe?.getExtension('WEBGL_lose_context')?.loseContext()
  }
  if(!hasGL)run.film=film(run.url,surface)
 }
 // A packed movie has the original shader result above the calm variant.
 // It is fetched only on machines without WebGL 2. HUD and sound stay live.
 function film(url,surface){
  const v=document.createElement('video');
  v.muted=true;v.playsInline=true;v.preload='auto';
  if(!v.canPlayType('video/mp4'))return ()=>null;
  const out=surface(832,468),ctx=out.getContext('2d');
  let repaint,blocked=false,started=false,valid=false;
  v.onloadeddata=v.onseeked=v.onerror=()=>repaint?.();
  v.src=url;
  function pause(){if(!v.paused)v.pause()}
  function read(s,fx,run){
   repaint=run.refresh;
   if(v.error||!fx.relief||!fx.grid||fx.accent||fx.strength!==1||fx.danger>1){
    pause();return null
   }
   const t=s.t+(s.b&&s.t>=24?12:0)+.5/24;
   const play=run.play&&!document.hidden&&!blocked;
   if(!play)pause();
   if(v.readyState>=1&&!v.seeking){
    if(Math.abs(v.currentTime-t)>(play&&started ? .09 : .021))v.currentTime=t;
    if(play){
     v.playbackRate=run.speed||1;
     if(v.paused)v.play().catch(e=>{if(e.name!=='AbortError'){blocked=true;repaint?.()}});
    }
    started=play
   }
   if(v.seeking||v.readyState<2)return valid&&play?out:null;
   const w=v.videoWidth,h=v.videoHeight/2;
   ctx.drawImage(v,0,fx.danger===1?0:h,w,h,0,0,out.width,out.height);
   if(fx.danger>0&&fx.danger<1){
    ctx.globalAlpha=fx.danger;ctx.drawImage(v,0,0,w,h,0,0,out.width,out.height);ctx.globalAlpha=1
   }
   valid=true;return out
  }
  read.pause=pause;return read
 }
 function makeMap(art,surface){
  const towers=new Float32Array(Uint8Array.from(atob('__BLOCKS__'),c=>c.charCodeAt(0)).buffer);
  let gl,plate,soft;
  if(typeof document!=='undefined'&&clip.gpu(surface)){
   plate=surface(1280,720);
   try{gl=Hologram(plate,{...art,towers})}
   catch(e){console.warn('STRATEGIC THEATER / Canvas 2D',e)}
   plate.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null});
   plate.addEventListener('webglcontextrestored',()=>{gl=Hologram(plate,{...art,towers})});
  }
  return (width,s,fx)=>{
   if(!gl||gl.g.isContextLost()){
    const run=fx.run;
    if(run?.url){
     run.film??=film(run.url,surface);
     const plate=run.film(s,fx,run);if(plate)return plate
    }
    soft??=fallback(art,towers,surface);
    return soft(s,fx)
   }
   if(plate.width!==width){plate.width=width;plate.height=width*9/16}
   gl.render(s,fx);
   return plate
  }
 }
 function shared(art,surface){
  // Match on the atlas itself. LENS uses its own smaller source maps.
  const key=art.planet;
  if(!renderers.has(key)){
   let render;
   renderers.set(key,(...args)=>(render??=makeMap(art,surface))(...args))
  }
  return renderers.get(key)
 }
 function clip(c,art,surface){
  const map=shared(art,surface),faces={};
  for(const key of Object.keys(art))if(key.startsWith('st-'))faces[key.slice(3)]=art[key];
  const hud=Overlay(c,faces,surface);
  return (frame,opt)=>{
   const s=Theater.sample(frame/24,opt.route);
   const [relief,weather,h,comm]=opt.layers,accent=opt.color?Archive.palette[opt.color]:null;
   const tint=accent?accent.slice(1).match(/../g).map((v,i)=>(parseInt(v,16)-[89,237,255][i])/255):[0,0,0];
   const fx={run:opt.run,relief,weather:weather&&opt.danger>0,danger:weather?opt.danger/100:0,accent,tint,
    glow:opt.glow>0,strength:opt.glow/100,hud:h,labels:h,echo:h,grid:h,choice:h,comm,sub:comm,
    film:true,preview:frame>=547?s.b:-1};
   hud(s,fx,map(c.canvas.width,s,fx))
  }
 }
 // No-GL path, also used for automated rendering. Keep the same camera, data,
 // storm front, point projections, landmarks and time, with a simpler light model.
 function fallback(art,towers,surface){
  const {smooth:S,clamp:K}=Motion,{R,F}=Theater,{sin,sqrt,abs,min,max,PI}=Math;
  const w=480,h=270,scale=1600/w,plate=surface(w,h),p=plate.getContext('2d');
  const im=p.createImageData(w,h),out=im.data;
  function field(img){
   const a=img.width,b=img.height,tmp=surface(a,b).getContext('2d',{willReadFrequently:true});
   tmp.drawImage(img,0,0);const pixels=tmp.getImageData(0,0,a,b).data;
   tmp.canvas.width=tmp.canvas.height=1;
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
 clip.gpu=surface=>{if(hasGL===undefined){const g=surface(1,1).getContext('webgl2');hasGL=!!g;g?.getExtension('WEBGL_lose_context')?.loseContext()}return hasGL};
 clip.warm=warm;
 clip.shared=shared;
 return clip
})();
