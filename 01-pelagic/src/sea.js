/* WebGL 2. Render data, light and optics here. Type is composited separately at display resolution. */
function createSea(canvas){
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:false});
 if(!gl)throw Error('WebGL 2 を有効にしたブラウザで開いてください。');
 const src=`#version 300 es
precision highp float;
uniform float t,water,blend,stage,wire,glow,small;
uniform vec2 res;
uniform sampler2D rnd;
uniform mat3 basis;
uniform vec3 anchor;
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float noise(vec2 p){return texture(rnd,p*(1./256.)).r;}
float fb(vec2 p){return .54*noise(p)+.26*noise(2.1*p+24.)+.13*noise(4.5*p)+.07*noise(p*9.3+13.);}
float hair(float f,float k){float w=fwidth(f);return (1.-smoothstep(.0,max(.0005,k*w),abs(fract(f+.5)-.5)))*(1.-smoothstep(.34,.85,w));}
const vec3 mint=vec3(.43,.95,.935), ice=vec3(.77,1.,.996), amber=vec3(1.,.56,.23);
`;
 function prog(vs,fs){
   const p=gl.createProgram();
   for(const [type,str] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
     const sh=gl.createShader(type);gl.shaderSource(sh,(type===gl.VERTEX_SHADER?src.split('float hair')[0]:src)+str);gl.compileShader(sh);
     if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
     gl.attachShader(p,sh);
   }
   gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
   const loc={};
   for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){
     const name=gl.getActiveUniform(p,i).name;loc[name]=gl.getUniformLocation(p,name);
   }return {p,loc};
 }
 const full=`
 out vec2 uv;
 void main(){
   uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
   gl_Position=vec4(uv*2.-1.,1.,1.);
 }`;
 const sky=prog(full,`
 in vec2 uv;out vec4 color;
 void main(){
  vec2 q=uv-vec2(.61,.53);
  float fog=fb(q*vec2(4.,3.)+t*.04);
  vec3 base=vec3(.009,.026,.045)+vec3(.018,.107,.139)*exp(-dot(q,q)*5.)*(fog+.14);
  if(water>0.){
    vec2 u=vec2(uv.x,1.-uv.y);
    float h=u.y+.095, d=u.x-.58+.22*u.y;
    float a=d/(h+.36)+.033*noise(u*4.+t*.17);
    float shaft=fb(vec2(a*15.+t*.09,t*.14))*.7+noise(vec2(a*61.,t*.29))*.2+noise(vec2(a*137.,t*.6))*.1;
    float ray=pow(shaft*1.26,3.5)*exp(-h*1.47)*exp(-d*d*3.6);
    vec2 surface=vec2((u.x-.6)/(h+.1)*4.,3.1/(h+.1)+t*.47);
    float wave=fb(1.7*surface+fb(surface*1.6-t*.65)*2.7);
    float surf=pow(wave*1.5,4.)*exp(-12.*u.y-6.*d*d);
    float beam=exp(-h*2.02-5.*d*d);
    vec3 ocean=vec3(.006,.038,.079)+vec3(.012,.164,.222)*exp(-h*.94)+vec3(.028,.396,.463)*beam;
    ocean+=ray*vec3(.16,.42,.46)+vec3(.58,.86,.83)*surf*.87+pow(beam,4.)*vec3(.47,.66,.59);
    ocean*=.88+.22*fog;
    base=mix(base,ocean,water);
  }
  color=vec4(base,1.);
 }`);
 const vs=`
 layout(location=0) in vec3 pos;layout(location=1) in vec3 data;
 out vec3 raw,p,info;out float vanish;
 void main(){
   raw=pos;info=data;
   vec3 model=pos;
   float s=small;
   if(data.z>.5){
     float tail=smoothstep(-140.,555.,pos.x);
     float clock=t*(1.44+s*.62)+s*3.16;
     float ph=clock-pos.x*.004;
     float wing=step(2.9,data.z)*step(data.z,3.1);
     model.y+=tail*(85.+water*47.)*sin(ph)+tail*.22*pos.z*cos(ph);
     model.z+=tail*25.*cos(ph*.9);
     model.y+=wing*data.x*data.x*(48.*sin(clock-.7)+pos.z*.11);
     model.z+=wing*data.x*52.*sin(clock);
     model.y+=5.*sin(clock+.1);
   }
   p=basis*model;
   float w=1.-p.z/anchor.z;
   vec2 q=(anchor.xy-vec2(960.,540.))*w+vec2(p.x,-p.y);
   gl_Position=vec4(q/vec2(960.,-540.),-p.z/2400.,w);
   vanish=w;
 }`;
 const geo=prog(vs,`
 in vec3 raw,p,info;in float vanish;
 out vec4 color;
 void main(){
   vec2 screen=gl_FragCoord.xy/res;
   vec3 N=normalize(cross(dFdx(p),dFdy(p)));
   if(N.z<0.)N=-N;
   vec3 V=normalize(vec3(-p.xy,anchor.z-p.z));
   float rim=1.-sat(dot(N,V)), lit=sat(dot(N,normalize(vec3(-.48,.81,.3))));
   float fog=fb(raw.xz*.013);
   float part=info.z;
   if(part<.5){
     float r=length(raw.xz), y=raw.y;
     float wave=mod(t-.82+1.66,1.66)*590.;
     float ping=exp(-abs(r-wave)*.052)*smoothstep(.73,.85,t);
     float scan=mix(1500.,-1210.+smoothstep(-.55,2.12,t)*2700.,stage)-raw.x;
     float fade=smoothstep(0.,246.,scan)*(1.-smoothstep(.59,1.,length(raw.xz/vec2(1050.,860.))));
     fade*=smoothstep(.17,.39,screen.x)*smoothstep(.05,.24,screen.y)*(1.-smoothstep(.77,.98,screen.y));
     fade*=1.-smoothstep(0.,.93,blend);
     float contour=hair(y/9.,1.07),heavy=hair(y/45.,1.28);
     float gx=hair(raw.x/92.,.85),gz=hair(raw.z/92.,.85);
     float dots=hair(raw.x/9.,1.25)*hair(raw.z/9.,1.25);
     float fine=hair(raw.x/19.,.76)+hair(raw.z/19.,.76);
     float ring=hair(r/200.,1.3)*.45;
     float b=.035+.15*lit+.14*rim+.17*sat(y/420.)+.04*fog;
     b*=.63+.47*smoothstep(-30.,220.,y);
     vec3 col=vec3(.22,.82,.98)*b;
     col+=mix(vec3(.06,.65,.78),ice,lit*.69)*(contour*.38+heavy*.31+dots*.52+fine*.073+gx*.117+gz*.117+ring)*wire;
     col+=ping*mint*(.1+.24*contour+.27*dots+.22*lit)+ice*exp(-abs(scan-78.)*.027)*.54;
     col+=amber*exp(-r*.016)*(.61+.17*sin(t*4.))*smoothstep(.48,.82,t);
     col+=ice*sat(rim*rim*rim)*.18;
     color=vec4(col,fade);
   }else{
     vec2 uv=info.xy;
     float body=1.-step(1.5,part),wing=step(2.9,part)*step(part,3.1);
     float ph=uv.y*6.283185;
     float ring=hair(uv.x*(body*58.+24.),.86);
     float ribs=hair(uv.y*(body*24.+10.),.86);
     float dots=hair(uv.y*(body*80.+28.),1.23)*hair(uv.x*(body*186.+40.),1.26);
     float throat=body*smoothstep(.04,.4,-sin(ph))*(1.-smoothstep(.35,.57,uv.x));
     float seam=body*(1.-smoothstep(.2,.26,uv.x))*(1.-smoothstep(.016,.052,abs(sin(ph)-.031)));
     float comb=hair(uv.y*46.,1.6)*throat;
     float gleam=pow(rim,2.5);
     float field=.05+.22*lit+.13*fog+.32*gleam;
     float band=stage*(mod((t-5.93)*.385,1.38)*1130.-675.-raw.x);
     float beam=stage*exp(-.031*abs(band));
     vec3 line=mix(mint,ice,lit);
     vec3 col=vec3(.068,.43,.58)*field+line*(.37*gleam+.048*lit+.26*beam);
     col+=wire*line*(.52*ring+.41*ribs+.57*dots+.42*comb)*(.62+.42*lit+.4*beam);
     col+=.18*mint*throat;
     col=mix(col,ice*.82,seam*.86);
     if(part>4.9)col=amber;
     float s=fb(.056*(raw.xy+vec2(.55,.74)*raw.z));
     float wear=smoothstep(.61,.78,fb(.15*raw.yx+raw.xz*.13));
     float belly=body*smoothstep(.22,.48,-sin(ph)+.16*(s-.5))*(1.-smoothstep(.3,.98,uv.x));
     float fin=wing*smoothstep(.06,.44,uv.x+.28*s);
     vec3 L=normalize(vec3(.18,.91,-.42));
     float light=sat(dot(N,L)),soft=sat(dot(N,normalize(vec3(-.42,.85,.35))));
     float caustic=pow(fb(raw.xz*vec2(.025,.059)+raw.y*.024+vec2(t*.74,-t*.61)),4.);
     float spot=smoothstep(.56,.72,s);
     vec3 skin=vec3(.021,.061,.104)+vec3(.035,.128,.15)*soft;
     skin+=vec3(.054,.176,.199)*light*(.7+s*.7);
     skin+=vec3(.39,.73,.77)*light*(caustic*2.+.065*wear);
     skin+=vec3(.15,.34,.4)*(belly+fin*.78)*(.36+.47*soft+.23*s+.25*spot-.23*comb);
     skin+=vec3(.061,.17,.197)*wear*.24;
     skin*=1.-.65*seam;
     skin+=vec3(.26,.55,.56)*pow(rim,4.)*(.15+light);
     skin+=vec3(.016,.17,.22)*sat((p.x+355.)/1040.)*.82;
     if(part>4.9)skin=vec3(.003,.014,.021)+.34*pow(sat(dot(N,normalize(vec3(-.5,.49,.76)))),23.);
     float reveal=mix(blend,smoothstep(-.38,.22,blend-.48*uv.x),stage);
     float wipe=mix(water,smoothstep(-.23,.23,water*1.55-.26-(raw.x+520.)*.001),stage);
     float alpha=reveal*smoothstep(.34,.85,blend);
     if(small>.5){skin=mix(skin,vec3(.014,.226,.3),.125);alpha=water*smoothstep(13.,15.6,t);}
     color=vec4(mix(col,skin,wipe),alpha);
   }
 }`);
 const blur=prog(full,`
 in vec2 uv;out vec4 color;uniform sampler2D pic;uniform vec2 delta;
 void main(){
   vec3 b=texture(pic,uv).rgb*.227;
   b+=.3162*(texture(pic,uv+1.385*delta).rgb+texture(pic,uv-1.385*delta).rgb);
   b+=.0703*(texture(pic,uv+3.23*delta).rgb+texture(pic,uv-3.23*delta).rgb);
   color=vec4(b,1.);
 }`);
 const finish=prog(full,`
 in vec2 uv;out vec4 color;uniform sampler2D pic,lens;
 void main(){
   vec3 c=texture(pic,uv).rgb,halo=texture(lens,uv).rgb;
   c+=glow*mix(.48,.16,water)*halo*min(1.,halo.g*2.55);
   vec2 q=uv-.5;c*=1.-dot(q,q)*(.93+.21*water);
   float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   c+=(grain-.5)*.014;
   color=vec4(c,1.);
 }`);
 function mesh({v,i}){
   const vtx=gl.createVertexArray();gl.bindVertexArray(vtx);
   for(const [target,arr] of [[gl.ARRAY_BUFFER,v],[gl.ELEMENT_ARRAY_BUFFER,i]]){
     gl.bindBuffer(target,gl.createBuffer());gl.bufferData(target,arr,gl.STATIC_DRAW);
   }
   for(let j=0;j<2;j++){gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,3,gl.FLOAT,false,24,j*12)}
   gl.bindVertexArray(null);return {vtx,n:i.length};
 }
 const map=mesh(Geometry.seabed()),animal=mesh(Geometry.whale());
 function tex(u,x,y,data=null){
   const o=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,o);
   gl.texImage2D(gl.TEXTURE_2D,0,data?gl.R8:gl.RGBA8,x,y,0,data?gl.RED:gl.RGBA,gl.UNSIGNED_BYTE,data);
   for(const t of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,t,data?gl.REPEAT:gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);return o;
 }
 const r=Motion.rng(634);
 tex(0,256,256,Uint8Array.from({length:65536},()=>r()*256));
 let targets=[];
 function target(unit,w,h,depth){
    const texture=tex(unit,w,h),f=gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER,f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,texture,0);
    let z=null;
    if(depth){
     z=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,z);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);
     gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,z);
    }
    return {texture,f,w,h,z};
 }
 function paint(s,options){
   const W=canvas.width,H=canvas.height,A=Math.ceil(W/4),B=Math.ceil(H/4);
   if(!targets.length||targets[0].w!==W||targets[0].h!==H){
     for(const {texture,f,z} of targets){gl.deleteTexture(texture);gl.deleteFramebuffer(f);if(z)gl.deleteRenderbuffer(z)}
     targets=[target(1,W,H,true),target(2,A,B),target(3,A,B)];
   }
   function use({p,loc},i){
     const {f,w,h}=targets[i]||{f:null,w:W,h:H};
     gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,w,h);gl.useProgram(p);
     for(const [k,v] of Object.entries({t:s.t,water:s.w,blend:s.m,stage:+s.staged,wire:+options.lines,glow:+options.glow})){
       if(loc[k])gl.uniform1f(loc[k],v);
     }
     if(loc.res)gl.uniform2f(loc.res,W,H);
     return loc;
   }
   const pass=()=>gl.drawArrays(gl.TRIANGLES,0,3);
   use(sky,0);gl.clear(gl.DEPTH_BUFFER_BIT);pass();
   gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
   const u=use(geo,0);
   function draw(m,r,k=0){
     gl.uniform1f(u.small,k);gl.uniformMatrix3fv(u.basis,false,r.basis);gl.uniform3fv(u.anchor,r.origin);
     gl.bindVertexArray(m.vtx);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0);
   }
   if(s.m<.97)draw(map,s.terrain);
   if(s.m>.0){
     gl.clear(gl.DEPTH_BUFFER_BIT);draw(animal,s.whale);
     if(s.t>13){gl.clear(gl.DEPTH_BUFFER_BIT);draw(animal,s.calf,1)}
   }
   gl.bindVertexArray(null);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
   if(options.glow){
     for(let k=1;k<3;k++){
       const v=use(blur,k);gl.uniform2f(v.delta,k===1?1.5/A:0,k===2?1.5/B:0);gl.uniform1i(v.pic,k);pass();
     }
   }
   const l=use(finish,3);gl.uniform1i(l.pic,1);gl.uniform1i(l.lens,3);pass();
 }
 return paint;
}
