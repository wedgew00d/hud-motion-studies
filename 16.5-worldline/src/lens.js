// A moving camera is shared by the ground, raised paths, captions and pointer tests.
const Optics=(()=>{
 const {C,N,groups}=Route;
 const {cos,sin,exp,min,max,abs}=Math;
 const mix=(a,b,f)=>a+(b-a)*f;
 function place(k){
  const n=N[k],p=C[n.ch],layout=eventLayout[n.ch];
  const [x,y]=layout[k];return [p.x+x,p.y+y]
 }
 const eventLayout=groups.map((list,ch)=>{
  const {pos,columns}=Route.F.layout(Route.g,list);
  return Object.fromEntries(list.map(k=>{
   const {x,y}=pos.get(k);
   const dx=columns.length===1?0:(x-(columns.length-1)*.5)*92;
   const dy=y*min(82,180/max(1,columns[x].length-1));
   return [k,[dx+dy*.27,dy-.3*dx]]
  }))
 });
 function view(s,W,H,dt){
  const m=H>W,t=s.t,ch=N[s.k].ch,n=C[ch],wide=!s.layer;
  const [x,y]=place(s.k);
  let aim={x:0,y:9,yaw:(m?-.5:-.01)+.036*sin(t*.31),pitch:(m?.86:.64)+.052*cos(t*.29),dist:m?1930:1395,px:m?W*.5:700,py:m?(H-410)*.5+48:467};
  if(!wide){
    const close=s.layer===2;
    Object.assign(aim,{x:close?x:n.x,y:close?y:n.y,yaw:.18+.15*sin(t*.54),pitch:.78+.053*sin(t*.46),dist:(close?306:455)*(m?1.46:1),px:m?450:745,py:m?(H-410)*.5+70:468})
  }
  if(s.tour){
    const tr=s.tour,p=tr.elapsed/tr.duration,ratio=tr.index/(tr.order.length-1||1);
    const [tx,ty]=tr.track?place(s.k):[n.x,n.y],high=tr.index===0||tr.index===tr.order.length-1;
    Object.assign(aim,{x:tx,y:ty,yaw:-.48+.9*ratio+.14*p,pitch:.43+.27*(.5+.5*sin(tr.index*1.81+p)),dist:(high?839:560+130*cos(tr.index*3.3))*(1.11-p*.23)*(m?1.24:1),px:m?450:804,py:m?H*.46:488})
  }else if(wide&&s.motion){
    const a=Math.max(0,1-s.appeared/1.48)**3;
    aim.dist+=410*a;aim.yaw-=a*.19;aim.pitch-=a*.26
  }
  if(wide&&!s.tour&&s.mag>1){
    const f=1-1/s.mag;aim.x=mix(aim.x,n.x,f);aim.y=mix(aim.y,n.y,f)
  }
  aim.dist/=s.mag;aim.yaw+=s.drag;aim.pitch=Route.clamp(aim.pitch+s.tilt,.34,1.445);
  if(!s.cam||s.cam.m!==m||!s.motion)s.cam={a:aim,b:{...aim},m};
  // Cascaded damping keeps velocity continuous if the destination changes mid-flight.
  const {a,b}=s.cam,f=1-exp(-dt*(s.tour?(s.tour.track?7.2:4.8):9.4));
  for(let k of Object.keys(aim)){a[k]=mix(a[k],aim[k],f);b[k]=mix(b[k],a[k],f)}
  const {yaw,pitch,dist,px,py}=b,F=m?1010:1240,u=cos(yaw),v=sin(yaw),sp=sin(pitch),cp=cos(pitch);
  function project(x,y,z=0){
   x-=b.x;y-=b.y;
   const rx=u*x-v*y,ry=v*x+u*y,depth=dist-ry*cp-z*sp,k=F/max(42,depth);
   return [px+rx*k,py+(ry*sp-z*cp)*k,k,depth]
  }
  return {...b,F,u,v,sp,cp,project}
 }
 return {view,place}
})();
// GPU projection on browsers with a software projection for movie rendering and older devices.
function seafloor(image,surface){
 const el=surface(8,8);
 let gl=typeof document==='undefined'?null:el.getContext('webgl2',{antialias:false,alpha:false,depth:false,preserveDrawingBuffer:false});
 let gpu,soft;
 if(gl)try{
  const program=gl.createProgram();
  function attach(type,src){
   const shader=gl.createShader(type);gl.shaderSource(shader,'#version 300 es\n'+src);gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
   gl.attachShader(program,shader)
  }
  attach(gl.VERTEX_SHADER,'void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.); }');
  attach(gl.FRAGMENT_SHADER,`precision highp float;
    uniform sampler2D tex;
    uniform vec4 heading,axis,pixel;
    uniform vec2 centre;
    out vec4 col;
    void main(){
     vec2 xy=gl_FragCoord.xy*pixel.xy+pixel.zw;
     float s=axis.x,c=axis.y,d=axis.z,f=axis.w;
     float slope=f*s+xy.y*c;
     float b=xy.y*d/max(1.,slope),a=xy.x*(d-b*c)/f;
     vec2 p=centre+vec2(a*heading.x+b*heading.y,b*heading.x-a*heading.y);
     vec2 uv=p/vec2(3000.,2000.)+.5;
     float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
     float soft=1.45*smoothstep(115.,385.,abs(xy.y));
     vec3 ground=texture(tex,uv,soft-.4).rgb;
     vec3 fog=vec3(.008,.014,.044);
     col=vec4(mix(fog,ground,smoothstep(.0,.095,edge)*smoothstep(0.,160.,slope)),1.);
    }`);
  gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Projection link');
  gl.useProgram(program);
  const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  for(let k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
  const u=Object.fromEntries(['heading','axis','pixel','centre'].map(k=>[k,gl.getUniformLocation(program,k)]));
  gpu=(cam,W,H,w,h)=>{
   if(el.width!==w||el.height!==h){el.width=w;el.height=h;gl.viewport(0,0,w,h)}
   gl.uniform4f(u.heading,cam.u,cam.v,0,0);
   gl.uniform4f(u.axis,cam.sp,cam.cp,cam.dist,cam.F);
   gl.uniform4f(u.pixel,W/w,-H/h,-cam.px,H-cam.py);
   gl.uniform2f(u.centre,cam.x,cam.y);
   gl.drawArrays(gl.TRIANGLES,0,3);return el
  };
  el.addEventListener('webglcontextlost',()=>{gpu=null})
 }catch{gpu=null}
 function cpu(){
  const tex=surface(image.width,image.height),tc=tex.getContext('2d');tc.drawImage(image,0,0);
  const plate=surface(8,8),pc=plate.getContext('2d');let pixels,dst;
  const data=tc.getImageData(0,0,image.width,image.height).data,src=new Uint32Array(data.buffer);
  const R=image.width,H0=image.height;
  return (cam,W,H,w,h)=>{
   if(w!==plate.width||h!==plate.height){plate.width=w;plate.height=h;pixels=pc.createImageData(w,h);dst=new Uint32Array(pixels.data.buffer)}
   const {px,py,F,cp,sp,u,v,dist,x,y}=cam;
   for(let j=0,k=0;j<h;j++){
    const dy=(j+.5)*H/h-py,sy=dy*dist/Math.max(1,F*sp+dy*cp),step=(dist-sy*cp)/F;
    let U=(x+sy*v-px*step*u)*1.2+R*.5,V=(y+sy*u+px*step*v)*1.2+H0*.5;
    const du=step*u*W/w*1.2,dv=-step*v*W/w*1.2;
    for(let i=0;i<w;i++,U+=du,V+=dv){
      dst[k++]=U>=0&&V>=0&&U<R&&V<H0?src[(U|0)+(V|0)*R]:0xff0b0402
    }
   }
   pc.putImageData(pixels,0,0);return plate
  }
 }
 return (context,cam,W,H)=>{
  const k=Math.min(gpu?1.24:typeof document==='undefined'?1:.78,context.canvas.width/W);
  const plate=(gpu||(soft??=cpu()))(cam,W,H,Math.round(W*k),Math.round(H*k));context.drawImage(plate,0,0,W,H)
 }
}
