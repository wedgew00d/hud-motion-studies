// Offline procedural plates. No external textures. Coordinates are fixed so parallax never crawls.
const {createCanvas}=require('@napi-rs/canvas'),fs=require('node:fs'),path=require('node:path');
const {sin,cos,pow,max,min,sqrt,abs,floor,PI}=Math;
let state=161616;
const rnd=()=> (state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296;
const tile=Float32Array.from({length:512*512},()=>rnd());
const point=(x,y)=>tile[(x&511)+((y&511)<<9)];
function noise(x,y){
 const i=floor(x),j=floor(y);let u=x-i,v=y-j;
 u*=u*(3-2*u);v*=v*(3-2*v);
 return ((1-u)*point(i,j)+u*point(i+1,j))*(1-v)+((1-u)*point(i,j+1)+u*point(i+1,j+1))*v
}
function fb(x,y,l=7,fall=.57){
 let sum=0,p=1-fall;
 for(let i=0;i<l;i++){
  sum+=p*noise(x,y);p*=fall;[x,y]=[x*1.78-y*.94+32,y*1.78+x*.94+14]
 }
 return sum
}
function image(w,h,file,shader){
 const cv=createCanvas(w,h),c=cv.getContext('2d'),pixels=c.createImageData(w,h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)pixels.data.set(shader(x/w,y/h),4*(x+y*w));
 c.putImageData(pixels,0,0);fs.writeFileSync(path.join(__dirname,'../art/'+file+'.webp'),cv.toBuffer('image/webp',95))
}
image(1800,1140,'space',(x,y)=>{
 let u=x*5,v=3*y,d=y-.8+x*.72;
 const r=fb(u,v),q=fb(u+r*2,v-r*.9),k=fb(u+q*3,-v+2*r);
 const a=Math.exp(-20*(d+(q-.46))**2),b=abs(q-.45)+abs(k-.42)*.55;
 let t=pow(max(0,1-b*3),2)*a,w=pow(r,2)*2.1,star=rnd()>.9986?100*pow(rnd(),2):0;
 return [3+14*t+23*x*w*a+star,7+35*t+16*w+star,21+65*t+35*w+star,255]
});
image(600,600,'orb',(u,v)=>{
 const x=2*u-1,y=2*v-1,r=sqrt(x*x+y*y);if(r>1)return [0,0,0,0];
 const z=sqrt(1-r*r),a=Math.atan2(x,z)*6,b=Math.asin(y)*6;
 const land=fb(a+10,b,8),cloud=fb(a+9+sin(b)*.3,b+7+x,7),city=land>.485&&land<.58?pow(rnd(),4)*pow(noise(a*5,b*5),2):0;
 const lit=max(0,-x*.48-y*.77-z*.69),rim=pow(r,15),f=pow(lit,1.8),glow=pow(r,62)*(.28+lit*2);
 const value=(land>.485?48+17*land:8)+max(0,cloud-.42)*174;
 const red=value*(.12+f)+city*340;
 return [4+red+glow*200+rim*22,11+value*(.24+f)+city*220+rim*96+glow*185+lit*39,27+value*(.32+f)+city*106+rim*114+glow*171+lit*132,255]
});
