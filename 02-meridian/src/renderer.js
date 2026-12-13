async function createEngine(canvas){
 const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:false});
 if(!gl||!globalThis.DecompressionStream)throw Error('WebGL 2 と DecompressionStream が利用できるブラウザで開いてください。');
 const src=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform float t,shot,wire,glow,scan,solid,live,turn,zoom;
uniform vec2 res;
uniform mat3 basis;
uniform vec3 anchor,pivot;
uniform sampler2D terrain,platen,painted,orm,decal;
const vec3 blue=vec3(.16,.69,1.),ice=vec3(.63,.91,1.),red=vec3(1.,.105,.33);
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
mat2 rot(float x){float a=cos(x),b=sin(x);return mat2(a,b,-b,a);}
float hair(float f,float k){float w=fwidth(f);return (1.-smoothstep(.0,max(.0005,k*w),abs(fract(f+.5)-.5)))*(1.-smoothstep(.34,.85,w));}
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
 const space=prog(full,`
 in vec2 uv;out vec4 color;
 void main(){
   vec2 v=(uv-.5)*vec2(1.78,1.);
   vec3 c=vec3(.006,.014,.04)+vec3(.023,.068,.13)*exp(-3.2*length(v-vec2(-.03,.04)));
   c+=vec3(.038,.11,.21)*exp(-9.*abs(v.y+.02)-1.9*abs(v.x));
   c+=vec3(.065,.004,.027)*exp(-7.*abs(v.y+.29)-2.*abs(v.x-.38));
   vec2 screen=uv*vec2(1920.,1080.);
   vec3 eye=pivot+transpose(basis)*vec3(0,0,anchor.z)/(zoom*zoom);
   vec3 ray=transpose(basis)*vec3(screen.x-anchor.x,screen.y+anchor.y-1080.,-anchor.z)/(zoom*zoom);
   float h=(eye.y+.12)/max(-ray.y,.0001);
   vec2 p=(eye+h*ray).xz;
   float r=length(p),fade=1.-smoothstep(12.,43.,r),a=atan(p.y,p.x);
   if(h>0.&&r<45.){
    vec2 f=fract(p*.25+.5)-.5;
    float grid=hair(p.x*.25,1.)+hair(p.y*.25,1.);
    vec2 d=abs(f);float plusSign=(1.-smoothstep(.002,.006,min(d.x,d.y)))*(1.-smoothstep(.035,.055,max(d.x,d.y)));
    float points=hair(p.x*1.5,1.15)*hair(p.y*1.5,1.15);
    float blur=glow*smoothstep(.14,.66,abs(h-1.)) * 2.3;
    vec3 plane=(grid*.172+plusSign*.84+points*.39)*vec3(.37,.68,1.);
    if(shot<.5){
     vec2 tex=p/83.+.5;
     vec3 z=texture(terrain,tex,blur).rgb;
     float land=smoothstep(.46,.59,z.r);
     float pink=smoothstep(.2,3.5,-p.x+.41*p.y+sin(p.y*.55)-1.8+2.*sin(t*1.9))*smoothstep(.2,.54,z.r);
     vec3 tone=mix(vec3(.28,.71,1.),vec3(1.,.16,.43),pink);
     plane+=tone*(z.b*.39+land*.086+z.g*1.53+(.09+.28*pink)*land*hair((p.x+.42*p.y)*2.87,1.4));
     plane+=mix(vec3(.0,.17,.29),vec3(.56,.0,.14),pink)*texture(terrain,tex,3.+blur).g;
     float arc=abs(length(p-vec2(19.,10.))-25.+.1);
     plane+=red*(.14/(.1+arc*arc))*(.32+.56*hair(arc*3.,2.))*smoothstep(.1,.9,t);
     plane+=blue*(.12/(.3+sq(r-mod(t*6.2,14.))))*(1.-smoothstep(10.,14.,r));
    }else{
     plane*=.55;
     plane+=vec3(.0,.122,.25)*exp(-.33*abs(r-5.));
    }
    vec2 q=rot(.075*t)*p/(shot<.5?26.:32.)+.5;
    plane+=texture(platen,q,blur).rgb*float(max(abs(q.x-.5),abs(q.y-.5))<.5)*(shot<.5?.56:1.06);
    plane+=vec3(.14,.73,1.)*float(cos(a*8.+t*2.)>.03)*.12/(.06+sq((r-(shot<.5?2.15:5.12))*9.));
    c+=plane*(shot<.5?.75:1.)*fade*(1.-.43*smoothstep(.28,.75,abs(h-1.)));
   }
   color=vec4(c,1.);
 }`);
 const mech=prog(`
 layout(location=0)in vec3 pos;
 layout(location=1)in vec3 normal;
 layout(location=2)in vec2 uv;
 layout(location=3)in vec3 edges;
 layout(location=4)in float mat;
 layout(location=5)in float groupID;
 uniform vec3 offsets[14];
 out vec3 P,N,V,E;
 out vec2 U;
 flat out int M;
 flat out float shell;
 void main(){
   int id=int(groupID);
   vec3 p=pos,n=normal;
   if(id==13){p.xz=rot(-turn)*(p.xz-vec2(0,.147))+vec2(0,.147);n.xz=rot(-turn)*n.xz;}
   P=p+offsets[id];N=basis*n/zoom;U=uv;E=edges;M=int(mat);shell=float(id>0&&id<13);
   vec3 b=basis*(P-pivot);V=vec3(0.,0.,anchor.z)-b;
   float w=1.-b.z/anchor.z;
   gl_Position=vec4((b.xy+(anchor.xy-vec2(960,540))*vec2(1,-1)*w)/vec2(960,540),.999*w-.1,w);
 }`,`
 uniform vec4 palette[19];
 in vec3 P,N,V,E;
 in vec2 U;
 flat in int M;
 flat in float shell;
 out vec4 col;
 void main(){
   vec3 n=normalize(N),v=normalize(V),R=reflect(-v,n);
   float rim=pow(1.-abs(dot(n,v)),2.75);
   vec4 m=palette[M];vec3 base=m.rgb;
   vec3 mr=texture(orm,U).rgb;
   float ao=M==0?mix(.24,1.,mr.r):.87,metal=M==0?mr.b:m.a,rough=M==0?mr.g:.392;
   if(M==0)base=texture(painted,U).rgb;
   if(M==3){vec4 d=texture(decal,U);if(d.a<.43)discard;base=d.rgb;}
   vec3 w=E/max(fwidth(E),vec3(.00001));
   float edge=1.-smoothstep(.01,.97,min(w.x,min(w.y,w.z)));
   float mainLamp=sat(dot(n,normalize(vec3(-.58+.35*cos(t*2.),1.,.55))));
   float cool=sat(dot(n,normalize(vec3(.72,.3,-.59))));
   float redLamp=sat(dot(n,normalize(vec3(-.6,-.32,-.69))));
   vec3 key=vec3(.14,.22,.33)+vec3(.86,.88,.9)*mainLamp+vec3(.19,.49,.9)*cool+vec3(1.,.089,.22)*redLamp*.84;
   float shine=pow(sat(dot(R,normalize(vec3(-.54,.7,.42)))),19.)+.72*pow(sat(dot(R,normalize(vec3(.82,.35,.21)))),14.);
   shine+=.72*exp(-sq((R.y-.54)*16.))+.56*exp(-sq((R.x-.46)*23.));
   vec3 lit=(base*key*ao*(1.-metal*.21)+vec3(.84,.92,1.)*shine*(1.04-rough)*(.24+.78*metal))*mix(.78,.91,shell);
   lit+=rim*(mix(blue,red,smoothstep(.03,.67,-n.x))*.74+vec3(.11));
   lit+=vec3(.14,.1,.045)*sat(n.y*.84)*base;
   if(M==9)lit=vec3(.015,.11,.19)+live*vec3(.23,1.26,1.8);
   if(M==17)lit=vec3(1.,.48,.17)*(.44+.45*live);
   float sy=P.y+.05*sin(P.x*3.)+.13*P.z;
   float contour=hair(P.y*6.,1.);
   float lines=.92+.08*cos(gl_FragCoord.y*3.14159);
   float mode=1.-smoothstep(-.035,.035,sy-solid);
   if(shot==1.)mode=1.-smoothstep(.0,.1,sy-scan);
   vec3 tone=mix(vec3(.16,.61,1.),vec3(1.,.045,.24),shell*float(shot>1.5)*.92);
   vec3 holo=tone*(.048+.29*mainLamp+rim*.61+.085*contour+.06*base.g)+vec3(.005,.023,.052);
   holo+=mix(tone,vec3(1.),.34)*edge*(.49+.16*shell);holo*=lines;
   float cut=abs(sy-(shot==1.?scan:solid));
   vec3 c=mix(lit,holo,wire*(1.-mode));
   if(shot==1.){
      c=mix(holo,lit*.28+ice*edge*.16,mode*wire);
      c=mix(lit,c,wire);
   }
   c+=wire*vec3(.63,.96,1.)*.0038/(.004+cut*cut*(shot==5.?24.:1.9));
   if(shot==3.||shot==2.||shot==4.){
     c+=wire*shell*(edge*.37+.11)*mix(red,blue,.5+.5*sin(P.y*.5+t))*(1.-smoothstep(13.,14.,t));
   }
   
   col=vec4(c,1.);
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
   vec2 dx=vec2(.61/res.x,0.),dy=vec2(0.,.61/res.y); vec3 c=texture(pic,uv).rgb*.64+.09*(texture(pic,uv-dx).rgb+texture(pic,uv+dx).rgb+texture(pic,uv-dy).rgb+texture(pic,uv+dy).rgb),halo=texture(lens,uv).rgb;
   c+=glow*.32*halo*min(1.,max(halo.r,halo.b)*2.2);
   vec2 q=uv-.5;c*=1.-dot(q,q)*.88;
   float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   c+=(grain-.5)*.014;
   color=vec4(c,1.);
 }`);
 const bytes=Uint8Array.from(atob(AT12.vertices),x=>x.charCodeAt(0));
 const data=new Float32Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 const vao=gl.createVertexArray();gl.bindVertexArray(vao);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
 let off=0;
 [3,3,2,3,1,1].forEach((n,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,52,off*4);off+=n});
 gl.bindVertexArray(null);
 const images=await Promise.all(AT12.textures.map(async x=>{const im=new Image();im.src='data:image/png;base64,'+x;await im.decode();return im}));
 [...images,...surfaces()].forEach((image,i)=>{
   gl.activeTexture(gl.TEXTURE0+4+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(gl.TEXTURE_2D);
 });
 function tex(u,x,y,data=null){
   const o=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,o);
   gl.texImage2D(gl.TEXTURE_2D,0,data?gl.R8:gl.RGBA8,x,y,0,data?gl.RED:gl.RGBA,gl.UNSIGNED_BYTE,data);
   for(const t of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,t,data?gl.REPEAT:gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);return o;
 }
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
     const {t,scan,live,solid,shot,turn}=s;
     for(const [k,v] of Object.entries({t,shot,turn,live,solid,scan,zoom:s.v[2],wire:+options.lines,glow:+options.glow})){
       if(loc[k])gl.uniform1f(loc[k],v);
     }
     if(loc.basis){
       gl.uniformMatrix3fv(loc.basis,false,s.cam.basis);gl.uniform3fv(loc.anchor,s.cam.origin);gl.uniform3fv(loc.pivot,s.pivot);
     }
     if(loc.res)gl.uniform2f(loc.res,W,H);return loc
   }
   const pass=()=>gl.drawArrays(gl.TRIANGLES,0,3);
   const l0=use(space,0);
   gl.uniform1i(l0.terrain,7);gl.uniform1i(l0.platen,8);
   gl.clear(gl.DEPTH_BUFFER_BIT);pass();
   if(s.shot>0){
     gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
     const u=use(mech,0);
     gl.uniform1i(u.orm,4);gl.uniform1i(u.painted,5);gl.uniform1i(u.decal,6);
     gl.uniform4fv(u['palette[0]'],AT12.palette);
     gl.uniform3fv(u['offsets[0]'],s.offsets.flat());
     gl.bindVertexArray(vao);gl.drawArrays(gl.TRIANGLES,0,data.length/13);
     gl.bindVertexArray(null);gl.disable(gl.DEPTH_TEST);
   }
   if(options.glow){
     for(let k=1;k<3;k++){
       const v=use(blur,k);gl.uniform2f(v.delta,k===1?1.5/A:0,k===2?1.5/B:0);gl.uniform1i(v.pic,k);pass();
     }
   }
   const l=use(finish,3);gl.uniform1i(l.pic,1);gl.uniform1i(l.lens,3);pass();
 }
 return paint;
}
