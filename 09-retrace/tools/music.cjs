// "The Third Bell"   •   80 bpm, 12 bars. All voices synthesized, no recorded samples.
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
 [39,55,58,62,65,70],[41,53,57,60,63,67],[43,53,58,62,65,69],[38,53,57,60,62,65],
 [36,51,55,58,62,67],[41,51,55,58,60,65],[34,53,57,60,62,65],[38,50,53,57,60,65],
 [39,55,58,62,65,70],[36,51,55,58,62,67],[41,51,55,58,60,65],[34,53,57,60,62,65]];
const lead=[[70,74,77],[79,0,72],[74,70,69],[65,0,0],[67,70,74],[72,0,65],[65,77,74],[69,0,0],[70,74,82],[79,77,74],[72,0,70],[70,0,0]];
chords.forEach(([root,...ch],i)=>{
 let t=i*3;
 tone(t,root,3.52,.155,0,'bass');
 ch.forEach((n,j)=>{
  tone(t-1.25+j*.087,n,6.21,.035,j%2?-.65:.65,'air');
  tone(t-.91+j*.087,n-12,5.67,.022,j%2?.46:-.46,'air');
  tone(t+.064*j,n,4.35,.033,j/4-.5)
 });
 for(let j=0;j<3;j++){
  if(lead[i][j])tone(t+[0,1.5,2.25][j],lead[i][j],4.8,[.078,.051,.044][j],.17*sin(i*3+j));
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
 tone(start+2.48,34,1.32,.16,0,'bass');
 tone(start+6.51,[82,82,89][j],2.28,.039,.24);
 tone(start+6.69,[89,89,86][j],2.05,.025,-.32)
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
execFileSync('ffmpeg',['-y','-nostdin','-loglevel','error','-f','s16le','-ar','44100','-ac','2','-i','film.pcm','-b:a','128k','reply.mp3']);
fs.unlinkSync('film.pcm');
