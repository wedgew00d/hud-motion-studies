function towerMesh(){
 const a=[];
 for(let d=0;d<3;d++)for(let s of [-1,1]){
   const normal=[0,0,0];normal[d]=s;
   for(let [u,v] of [[0,0],[1,0],[1,1],[1,1],[0,1],[0,0]]){
     const m=[0,0,0];m[d]=s*.5;m[d===0?1:0]=u-.5;m[d===2?1:2]=v-.5;m[2]+=.5;
     a.push(...m,...normal,u,v)
   }
 }
 return new Float32Array(a)
}
function Hologram(canvas,assets){
 const g=canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});
 if(!g)throw Error('WebGL 2 を使えるブラウザで開いてください');
 const prog=Programs.map(pair=>{
   const p=g.createProgram();
   pair.forEach((src,i)=>{const sh=g.createShader(i?g.FRAGMENT_SHADER:g.VERTEX_SHADER);g.shaderSource(sh,src);g.compileShader(sh);
    if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));g.attachShader(p,sh)});
   g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));
   const loc={};
   for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){
     const key=g.getActiveUniform(p,i).name;loc[key]=g.getUniformLocation(p,key)
   }return {p,loc}
 });
 g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);
 const fb=g.createFramebuffer(),dep=g.createRenderbuffer();
 const tex=[assets.planet,assets.region,assets.local,null].map((im,i)=>{
   const t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);
   for(const k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
   if(im){g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);g.generateMipmap(g.TEXTURE_2D)}
   return t
 });
 const vao=g.createVertexArray();g.bindVertexArray(vao);
 function buf(arr){g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,arr,g.STATIC_DRAW)}
 function attr(i,count,stride,off,div=0){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,count,g.FLOAT,false,stride*4,off*4);g.vertexAttribDivisor(i,div)}
 buf(towerMesh());attr(0,3,8,0);attr(1,3,8,3);attr(2,2,8,6);
 buf(assets.towers);attr(3,4,6,0,1);attr(4,2,6,4,1);g.bindVertexArray(null);
 let w,h;
 function render(s,fx={}){
   if(canvas.width!==w||canvas.height!==h){
    w=canvas.width;h=canvas.height;g.viewport(0,0,w,h);
    g.bindTexture(g.TEXTURE_2D,tex[3]);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);
    g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,tex[3],0);
    g.bindRenderbuffer(g.RENDERBUFFER,dep);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT24,w,h);
    g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,dep)
   }
   function use(i){
     const {p,loc:l}=prog[i];g.useProgram(p);
     for(const [name,value] of Object.entries({D:s.d,T:s.t,rise:s.city,storm:s.swell*fx.danger,front:s.front,glow:fx.strength,grids:+(fx.grid!==false),relief:+(fx.relief!==false),post:+(fx.lens!==false),echo:+(fx.echo!==false)}))if(l[name])g.uniform1f(l[name],value);
     for(const name of ['cam','rt','up','eye'])if(l[name])g.uniform3fv(l[name],s[name]);
     if(l.tint)g.uniform3fv(l.tint,fx.tint);
     if(l.at)g.uniform2f(l.at,s.px,s.py);
     ['world','bay','harbor','pic'].forEach((k,n)=>{if(l[k])g.uniform1i(l[k],n)})
   }
   g.bindFramebuffer(g.FRAMEBUFFER,fb);g.clear(g.DEPTH_BUFFER_BIT);use(0);g.drawArrays(g.TRIANGLES,0,3);
   if(s.city>.001&&fx.relief!==false){
     use(1);g.bindVertexArray(vao);g.enable(g.DEPTH_TEST);g.drawArraysInstanced(g.TRIANGLES,0,36,assets.towers.length/6);g.disable(g.DEPTH_TEST);g.bindVertexArray(null)
   }
   g.bindFramebuffer(g.FRAMEBUFFER,null);g.generateMipmap(g.TEXTURE_2D);use(2);g.drawArrays(g.TRIANGLES,0,3)
 }
 return {render,g}
}
