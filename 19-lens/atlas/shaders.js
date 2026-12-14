const Programs=(()=>{
const head=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform vec2 res,at;
uniform vec3 cam,rt,up,eye;
uniform float D,T,rise,front,storm,glow,grids,relief,post,echo;
const float R=1800.,tau=6.283185307;
const vec3 ice=vec3(.16,.76,1.),rose=vec3(1.,.092,.324);
float sat(float f){return clamp(f,0.,1.);}
float hash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float stripe(float value,float width){return 1.-smoothstep(.0,width,abs(value));}
float tube(float x){return abs(fract(x+.5)-.5);}
vec4 clip3(vec3 p){
 vec3 v=p-cam;float z=-dot(v,eye);vec2 ndc=vec2(dot(v,rt),dot(v,up))*vec2(1.575,2.8)+vec2(at.x/800.-1.,1.-at.y/450.)*z;
 return vec4(ndc,z-.16,z);
}
`;
const quad=head+`
out vec2 uv;
void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0,1);}
`;
const sea=head+`
in vec2 uv;out vec4 frag;
uniform sampler2D world,bay,harbor;
vec3 sky(vec2 q){
 vec2 p=q*vec2(2.,1.)+vec2(.002*T,-.00055*T);
 float a=noise(p*3.1)*.55+noise(p*7.3)*.32+noise(p*17.)*.13;
 float b=stripe(.27+q.x*.54-q.y*.87+.19*a,.38);
 vec3 c=vec3(.005,.014,.045)+vec3(.025,.08,.164)*b*(.18+.82*a)+vec3(.026,.032,.088)*a;
 for(int j=0;j<3;j++){
   vec2 s=p*(j==0?119.:j==1?81.:37.);
   float h=hash(floor(s));vec2 f=fract(s)-.5;
   float r=length(f)*(j==2?7.:4.);
   c+=vec3(.61,.82,1.)*(.8*exp(-11.*r*r)+.1*exp(-r*2.))*step(.957+float(j)*.008,h)*fract(h*686.)*(.7+.3*cos(T*1.8+h*40.));
 }
 return c;
}
vec3 field(vec2 p){
 vec2 u=p/vec2(tau*R,tau*.5*R)+.5;
 vec3 a=texture(world,u).rgb;
 vec3 b=texture(bay,p/540.+.5).rgb;
 vec3 c=texture(harbor,p/38.4+.5).rgb;
 float d=max(abs(p.x),abs(p.y));
 float mid=(1.-smoothstep(151.,268.,d))*(1.-smoothstep(480.,1720.,D));
 float fine=(1.-smoothstep(12.,18.7,d))*(1.-smoothstep(38.,139.,D));
 return mix(mix(a,b,mid),c,fine);
}
float linegrid(vec2 p,float s,float size,float f){
 vec2 g=p/s;vec2 q=abs(fract(g+.5)-.5);
 vec2 fw=vec2(size,size*f)/s;
 vec2 edge=1.-smoothstep(vec2(0.),fw*.92,q);
 return max(edge.x,edge.y)+1.2*stripe(length(q/fw),2.0);
}
vec3 water(vec2 p,float pitch,float size,float z){
 vec3 data=field(p);
 float v=(data.r-.5)*72.,h=data.g;
 float sigma=max(.5,fwidth(v)*.60);
 float land=smoothstep(-sigma*.51,sigma*.51,v);
 float r=abs(v)/sigma;
 float cont=tube(h*13.)/max(.009,fwidth(h)*13.);
 float ridge=.16+.84*data.b;
 float f=1./max(pitch,.17);
 float border=stripe(r,1.43);
 float halo=exp(-r*.19);
 float paper=(.1+.87*ridge)*(.38+h);
 vec3 ocean=vec3(.004,.024,.064)+vec3(.01,.09,.12)*exp(-r*.165)*glow;
 vec3 rock=vec3(.015,.104,.186)*paper+vec3(.025,.094,.173)*ridge*ridge*relief;
 vec3 topo=vec3(.056,.184,.23)*stripe(cont,1.)*sat(1.15-fwidth(h)*24.)*relief;
 rock+=topo+sat((data.b-.884)*12.)*vec3(1.,.89,.64);
 vec3 color=mix(ocean,rock,land);
 vec2 s=p*vec2(1.,.995);
 float loc=length(p-vec2(64.,67.))-front;
 float rwidth=clamp(size*1.24,.04,2.);
 float fnt=loc+sin(p.x*.1+T*.3)*1.25+.52*sin(p.y*.39-p.x*.22);
 float alert=sat(storm*(1.-smoothstep(-rwidth,rwidth,fnt)));
 float gridsize=pow(10.,floor(log(D*.096)/log(10.)));
 float phase=smoothstep(.47,.99,fract(log(D*.096)/log(10.)));
 float detail=mix(linegrid(s,gridsize*.25,size,f),linegrid(s,gridsize*2.5,size,f),phase);
 float major=mix(linegrid(s,gridsize,size,f),linegrid(s,gridsize*10.,size,f),phase);
 float g=(detail*.077+major*.17)*sat(pitch*2.);
 vec2 ico=fract(s/gridsize*10.+.5)-.5;
 float dots=1.-smoothstep(.0,.10,length(ico));
 color+=grids*(ice*g+vec3(.5,.89,1.)*dots*.45)*smoothstep(.03,.45,pitch);
 if(alert>.0){
  float hatch=.5+.5*sin((p.x+p.y*.57)*3.34+T*.72);
  color=mix(color,vec3(.101,.005,.052)*(.31+ridge)+rock.b*rose*.93+vec3(.078,.003,.038)*hatch,alert*.93);
 }
 vec3 coast=mix(vec3(.45,.82,1.),vec3(1.,.18,.51),alert);
 color+=coast*(border*.68+.138*glow*halo)+vec3(.55,.71,.86)*stripe(r,.71);
 color+=coast*(stripe(r-5.4,.8)*.22+stripe(r-9.7,.7)*.10)*relief;
 if(echo>.0){
   vec2 shift=vec2(dot(eye.xy,vec2(1.,0.)),eye.y)*size*f*6.;
   float u=(field(p+shift).r-.5)*72.;
   color+=coast*stripe(u/sigma,1.47)*echo*.41;
   color+=coast*echo*.06*step(0.,u)*step(v,0.);
 }
 float luminous=stripe(fnt/rwidth,1.42)+.36*exp(-abs(fnt)*.28)*glow;
 float gale=exp(-abs(fnt)*.045);
 color+=rose*(.27*pow(.5+.5*sin(fnt*.45+T*2.),4.)+.028)*gale*storm;
 color+=vec3(.054,.21,.32)*step(.962,hash(floor(p/max(.05,D*.0018))))*land*relief;
 color+=rose*storm*(luminous+.31*stripe((fnt+5.)/rwidth,1.2));
 // Building lots and coast observatories.
 vec2 st=vec2((p.x+.01)/.263,p.y/.24);
 float streets=stripe(min(tube(st.x-.6),tube(st.y-.5)),.064);
 float road=stripe(min(tube(st.x/6.-.43),tube(st.y/5.-.07)),.027);
 color+=rise*land*(vec3(.086,.23,.38)*streets+vec3(.41,.61,.67)*road*.51);
 color+=vec3(.12,.44,.7)*stripe(tube((length(p)/(D*.86))-.175*T),.018)*.18;
 return color;
}
void main(){
 vec2 pixel=vec2(uv.x*1600.,(1.-uv.y)*900.);
 vec3 rd=normalize(-eye*1260.+rt*(pixel.x-at.x)+up*(at.y-pixel.y));
 float b=dot(cam,rd)+R*rd.z;
 float c=dot(cam,cam)+2.*R*cam.z;
 float h=b*b-c;
 float edge=abs(h)/(R*R);
 float rim=exp(-edge*10.);
 float globe=smoothstep(190.,2600.,D);
 vec3 col;
 if(h<=0.||b>0.){
   col=sky(uv)+ice*globe*(rim*.12+.66*exp(-edge*57.)+.16*exp(-edge*4.));
 }else{
   float r=sqrt(h),hit=c/(-b+r);vec3 p=cam+rd*hit;
   vec2 chart=R*vec2(atan(p.x,p.z+R),asin(clamp(p.y/R,-1.,1.)));
   float pitch=r/R;
   col=water(chart,pitch,hit/1260.,hit);
   vec3 norm=vec3(p.xy,p.z+R)/R;
   float sun=smoothstep(-.35,.72,dot(norm,vec3(-.67,.72,.02)));
   col=mix(col,col*(.46+.68*sun)+vec3(.005,.037,.073)*sun,globe);
   col*=.94-.24*rise;

   float n=sat((hit/D-1.)*.87);
   col*=1.-.52*n;
   col+=ice*(.021*n+.24*rim*globe+.7*exp(-edge*67.)*globe);
   col*=.59+.41*smoothstep(.02,.19,pitch);
   col+=vec3(.024,.055,.093)*n;
   col+=ice*.022*exp(-length((pixel-at)/890.));
 }
 frag=vec4(col,1.);
}`;
const city=head+`
layout(location=0) in vec3 unitBox;
layout(location=1) in vec3 orientation;
layout(location=2) in vec2 vtx;
layout(location=3) in vec4 rect;
layout(location=4) in vec2 style;
out vec2 tex;flat out vec3 normal;flat out vec3 info;
void main(){
 vec2 xy=rect.xy+unitBox.xy*rect.zw;
 float h=style.x*rise*(.06+.94*relief);
 float z=h*unitBox.z-dot(xy,xy)/(2.*R);
 gl_Position=clip3(vec3(xy,z));tex=vtx;normal=orientation;info=vec3(h,style.y,length(xy));
}`;
const facade=head+`
in vec2 tex;flat in vec3 normal;flat in vec3 info;out vec4 frag;
void main(){
 vec2 f=1.-abs(2.*tex-1.);vec2 q=f/max(fwidth(f),vec2(.0001));
 float edge=1.-smoothstep(.09,1.08,min(q.x,q.y));
 float ring=info.y>1.?1.:0.;
 float top=step(.9,normal.z);
 float shade=.16+.19*normal.x-.11*normal.y+top*.6;
 vec3 c=vec3(.01,.052,.108)+vec3(.074,.19,.28)*shade*(.58+.6*fract(info.y));
 vec2 windows=tex*vec2(7.,floor(info.x*44.)+1.);
 float cell=hash(floor(windows)+info.y);
 float panes=step(.66,cell)*step(.25,fract(windows.x))*step(.58,fract(windows.y));
 c+=mix(vec3(.19,.82,1.),vec3(1.,.81,.61),step(.965,cell))*panes*(1.-top)*(.4+.24*info.y);
 c+=vec3(.34,.75,1.)*edge*(.28+.15*info.y+.27*top);
 c+=ring*vec3(.08,.4,.5)*(.5+step(.61,fract(windows.y*.42)));
 c+=ring*vec3(.5,1.,1.)*edge;
 c+=vec3(.77,.12,.27)*smoothstep(3.85,8.,info.z)*.42;
 frag=vec4(c*mix(.27,1.,rise)*(.32+.68*relief),1.);
}`;
const lens=head+`
in vec2 uv;out vec4 frag;uniform sampler2D pic;uniform vec3 tint;
void main(){
 vec2 p=uv-.5;
 float k=abs(uv.y-.495);
 float f=post*mix(.05,1.,1.-smoothstep(270.,3500.,D));
 float def=f*(smoothstep(.16,.57,k)*2.46);
 vec2 aberr=post*p*.0014;
 vec3 base=textureLod(pic,uv,def).rgb;
 base.r=textureLod(pic,uv+aberr,def).r;base.b=textureLod(pic,uv-aberr,def).b;
 vec3 g1=textureLod(pic,uv,2.1).rgb;
 vec3 g2=textureLod(pic,uv,3.64).rgb;
 vec3 g3=textureLod(pic,uv,5.25).rgb;
 vec3 br=max(g1-.262,0.)*.64+max(g2-.205,0.)*.54+max(g3-.122,0.)*.49;
 vec3 sum=base+glow*(br*.85+g3*.081);
 sum*=1.12-.59*dot(p,p)*post;
 sum=sum/(.99+.32*sum);
 sum+=post*(hash(gl_FragCoord.xy)-.5)*.011;
 // Only remap the blue channel's excess. Keep the reds, whites and amber anchor intact.
 sum+=max(0.,sum.b-sum.r)*tint;
 frag=vec4(sum,1.);
}`;
return [[quad,sea],[city,facade],[quad,lens]];
})();
