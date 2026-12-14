// Parametric surfaces. Positions are in local space with +Y up and +Z toward the lens.
const Geometry=(()=>{
 const {smooth:S,mix:M,rng}=Motion;
 const {sin,cos,exp,PI,pow,abs,sqrt}=Math;
 function group(){
   const vertices=[], indices=[];
   function grid(nx,ny,part,fn){
     const first=vertices.length/6;
     for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
       const u=i/nx,v=j/ny;
       vertices.push(...fn(u,v),u,v,part);
       if(i*j){const c=first+j*(nx+1)+i,b=c-1,d=c-1-nx,a=d-1;indices.push(a,b,c,c,d,a)}
     }
   }
   return {grid,end:()=>({v:new Float32Array(vertices),i:new Uint32Array(indices)})};
 }
 function noiseSource(){
   const random=rng(7103), a=Float32Array.from({length:65536},random);
   return (x,y)=>{
     const i=Math.floor(x),j=Math.floor(y),k=S(x-i,0,1),l=S(y-j,0,1);
     const row=n=>M(a[((n&255)<<8)+(i&255)],a[((n&255)<<8)+((i+1)&255)],k);
     return M(row(j),row(j+1),l);
   }
 }
 function seabed(){
   const g=group(),n=noiseSource();
   function height(x,z){
     let u=x/265,v=z/315;
     const bed=abs(u+sin(v*1.6)*.52+.26*v+.53*(n(u+11,v+26)-.52));
     let h=0,k=1,b=.55;
     for(let j=0;j<7;j++){
       const r=1-abs(2*n(u,v)-1); h+=b*r*r*k;k=.32+.68*r;
       const p=u*1.73+v*1.06; v=v*1.73-u*1.06+27; u=p+44;b*=.55;
     }
     return -37+S(bed,.3,1.18)*(66+270*h)*(.44+.56*S(-z,-210,290))+58*h;
   }
   g.grid(204,188,0,(u,v)=>{const x=(u-.5)*2030,z=(.5-v)*1630;return [x,height(x,z),z]});
   return g.end();
 }
 function whale(){
   const g=group(),r=rng(709);
   const profile=[
     [-512,4,3,3],[-509,4,15,17],[-500,1,26,36],[-472,1,38,55],
     [-424,0,49,70],[-352,0,61,78],[-303,0,71,81],[-267,0,77,83],
     [-215,1,87,91],[-140,2,94,92],[-80,4,92,88],[-5,7,82,79],
     [80,9,69,60],[162,8,54,45],[225,5,44,32],[280,2,33,23],
     [365,-1,24,15],[427,-3,16,13],[454,-4,6,14],[461,-4,1,2]
   ];
   function shape(x){
     let i=1;while(i<profile.length-1&&x>profile[i][0])i++;
     const a=profile[Math.max(0,i-2)],b=profile[i-1],c=profile[i],d=profile[Math.min(profile.length-1,i+1)];
     const span=c[0]-b[0],t=(x-b[0])/span;
     return [1,2,3].map(j=>M(b[j],c[j],S(t,0,1))+t*(1-t)*span*((1-t)*(c[j]-a[j])/(c[0]-a[0])-t*(d[j]-b[j])/(d[0]-b[0])));
   }
   function body(x,t){
     const [y,h,w]=shape(x);
     const s=sin(t),c=cos(t),jaw=S(x,-510,-449)*(1-S(x,-334,-281));
     const pleat=(1-S(x,-145,12))*S(x,-511,-454)*S(-s,.14,.64)*(1.3*cos(44*t));
     const mouth=jaw*(1.9*exp(-(((s+.09)/.18)**2))-3.4*exp(-(((s-.03)/.066)**2)));
     return [x,y+s*(h+pleat)+(s>0?jaw*7*s*s:0),c*(w+pleat+mouth)];
   }
   g.grid(154,108,1,(u,v)=>body(-512+973*u,PI*2*v));
   function bump(p,dx,dy,dz,part){
     g.grid(9,8,part,(u,v)=>[p[0]+dx*sin(v*PI)*cos(u*PI*2),p[1]+dy*cos(v*PI),p[2]+dz*sin(v*PI)*sin(u*PI*2)]);
   }
   for(let j=0;j<13;j++)bump(body(-501+13*j,1.56+.03*sin(j)),4+r()*3,3+r()*3,4,2);
   for(const sign of [-1,1]){
     for(let j=0;j<38;j++){
       const x=-502+r()*173,a=(j%2===0?.28:.71)+.18*r();
       const p=body(x,a);p[2]*=sign;
       bump(p,2+r()*4,2+r()*3,2+r()*3,2);
     }
     bump([-277,0,sign*82],12,7,5,2);bump([-279,0,sign*86],5.2,3.2,2.4,5);
     // Long, slightly scalloped pectorals. V is the section around the wing.
     g.grid(72,24,3,(u,v)=>{
       const a=2*PI*v,edge=sin(PI*u)**.48;
       const chord=(27*(1-u)**2+edge*(40+6*sin(u*10)))*(1+.054*sin(u*70));
       const flare=sign===1?1:.53;
       return [-226+234*u+cos(a)*chord, -17-flare*(215*u-42*u**3)+sin(a)*(15-11*u)*edge+cos(a)*chord*.31,sign*(68+222*u-31*u**3)-sign*cos(a)*chord*.49];
     });
     // Paired flukes with central notch and recurved tips.
     g.grid(70,24,4,(u,v)=>{
       const a=2*PI*v, f=pow(1-u,.45), c=f*(33+26*sin(PI*u)-12*exp(-u*24));
       return [442+83*u*u+cos(a)*c+sin(45*u)*1.4, -5+27*u*u+sin(a)*13*f-8*sin(u*PI),sign*(171*u)];
     });
   }
   g.grid(30,16,2,(u,v)=>[123+79*u+cos(2*PI*v)*(64-55*u)*(1-u**3),49+42*u+14*sin(u*PI)*.4,sin(2*PI*v)*19*(1-u)]);
   return g.end();
 }
 return {seabed,whale};
})();
