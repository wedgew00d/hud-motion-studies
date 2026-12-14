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
