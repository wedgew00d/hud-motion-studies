// "One Side Each"   •   80 bpm, 12 bars. All voices synthesized, no recorded samples.
const fs=require('fs'),{execFileSync}=require('child_process');
process.chdir(require('path').join(__dirname,'..'));
const R=44100, L=36*R, {sin,cos,exp,PI,tanh}=Math, tau=PI*2;
const l=new Float32Array(L),r=new Float32Array(L);
let seed=814; const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function layer(when,dur,pan,g,fn){
 let start=Math.round(when*R+L),a=Math.sqrt(1-pan)*g,b=Math.sqrt(1+pan)*g;
 for(let i=0;i<R*dur;i++){let u=(i+start)%L,v=fn(i/R,i);l[u]+=v*a;r[u]+=v*b}
}
function tone(at,n,d,g,p,kind='keys'){
 let w=tau*440*2**((n-69)/12),q=rand()*tau;
 layer(at,d,p,g,t=>{
  let v=t*w,s=t/d;
  if(kind==='air')return sin(s*PI)**2*(sin(v+q+.3*sin(t*2.1))+.34*sin(v*2.003+.21*sin(t*4+q)));
  if(kind==='bass')return (1-exp(-t*5))*(1-s**4)*(sin(v)+.18*sin(v*2));
  let env=(1-exp(-t*160))*(1-s)**2;
  return env*(exp(-t*1.31)*(sin(v+.24*exp(-3*t)*sin(v*2))+.19*sin(v*2.001)+.07*sin(v*3.02)*exp(-t*10))+.27*sin(v*1.001)*exp(-.32*t))
 })
}
const chords=[
 [38,54,57,61,64,69],[40,52,56,59,62,66],[37,52,56,59,64,68],[42,52,57,61,64,68],
 [38,54,57,61,64,66],[45,52,57,59,61,64],[35,50,54,57,61,66],[40,52,57,59,64,68],
 [42,52,56,57,61,64],[37,52,56,59,61,64],[35,50,54,57,61,64],[40,52,57,59,62,66]];
const lead=[[76,73,71],[69,0,64],[68,73,76],[78,76,0],[76,78,81],[80,0,76],[73,71,69],[71,73,0],[76,73,68],[71,0,68],[69,64,61],[64,68,71]];
chords.forEach(([root,...ch],i)=>{
 let t=i*3;
 tone(t,root,3.52,.155,0,'bass');
 ch.forEach((n,j)=>{
  tone(t-1.25+j*.087,n,6.21,.035,j%2?-.65:.65,'air');
  tone(t-.91+j*.087,n-12,5.67,.022,j%2?.46:-.46,'air');
  tone(t+.064*j,n,4.35,.033,j/4-.5)
 });
 for(let j=0;j<3;j++){
  if(lead[i][j])tone(t+[0,1.125,1.875][j],lead[i][j],4.8,[.078,.051,.044][j],.17*sin(i*3+j));
 }
 if(i%4!==3)tone(t+2.625,ch[i%4]+12,2.65,.032,-.5)
});
for(let j=0;j<3;j++){
 let start=j*12;
 for(let [d,dur,g] of [[2.02,.76,.058],[6.39,.52,.032],[9.52,.77,.034],[10.49,1.36,.041]]){
  for(let pan of [-.63,.63]){
   let a=0,b=0;
   layer(start+d,dur,pan,g,t=>{
     a+=(rand()*2-1-a)*(.08+.24*t/dur);b+=(a-b)*.10;
     return sin(PI*t/dur)**3*(a-b)
   })
  }
 }
 tone(start+2.48,33,1.32,.16,0,'bass');
 tone(start+6.51,[85,81,76][j],2.28,.039,.24);
 tone(start+6.69,[88,85,83][j],2.05,.025,-.32)
}
// Circular delay keeps the final release alive at the start of the loop.
for(const [seconds,g] of [[.5625,.182],[.84375,.091],[.149,.105],[.193,.121],[.241,.108],[.277,.091],[.35,.089],[.394,.073]]){
 const delay=Math.round(R*seconds);
 const a=l.slice(),b=r.slice();
 for(let i=0;i<L;i++){
   let j=(i+L-delay)%L;
   l[i]+=g*b[j];r[i]+=g*a[(j+799)%L]
 }
}
let buf=Buffer.alloc(L*4);
for(let i=0;i<L;i++)for(let ch of [0,1])buf.writeInt16LE(Math.round(29000*tanh(1.72*(ch?r:l)[i])),i*4+ch*2);
fs.writeFileSync('film.pcm',buf);
execFileSync('ffmpeg',['-y','-nostdin','-loglevel','error','-f','s16le','-ar','44100','-ac','2','-i','film.pcm','-b:a','128k','night.mp3']);
