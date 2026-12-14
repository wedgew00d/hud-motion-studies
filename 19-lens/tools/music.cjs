// A 36-second cue. The same clock marks optical flashes and the three-note recognition motif.
const {Film}=require('./core.cjs').load(),{spawnSync}=require('node:child_process');
const sr=44100,N=sr*Film.duration,L=new Float32Array(N),R=new Float32Array(N);
const {min,max,sin,PI,exp,tanh}=Math;
let z=691;const noise=()=>((z=z*16807%2147483647)/2147483647)*2-1;
function voice(t0,d,key,amp,kind,pan=0){
 const freq=440*2**((key-69)/12),omega=2*PI*freq,off=Math.round(sr*t0);
 let slow=0,air=0;
 for(let j=0;j<sr*d&&j+off<N;j++){
  const i=j+off,t=j/sr,x=t/d,w=omega*t;
  let v;
  if(kind==='pad'){
   v=(sin(w)+.44*sin(w*1.003)+.36*sin(w*1.998)+.14*sin(w*3.001))*.66*sin(PI*x)**1.35
  }else if(kind==='tide'){
   slow+=.02*(noise()-slow);air+=.003*(slow-air);
   v=((slow-air)*1.35+air*4+.19*sin(w*(1+x*.37)))*sin(PI*x)**2
  }else if(kind==='low'){
   v=sin(w+17*(1-exp(-t*31)))*min(1,t*50)*exp(-x*4.7)
  }else if(kind==='key'){
   v=(sin(w)+.41*sin(w*2.001)*exp(-t*1.1)+.22*sin(3.007*w)*exp(-t*4)+.03*sin(5.01*w))*min(1,t/.008)*exp(-t*1.91)
  }else if(kind==='lamp'){
   v=(sin(w)+.24*sin(w*2)+.084*sin(w*3))*min(1,t/.022)*(.8+.2*exp(-x*7))*min(1,(d-t)/.069)
  }else v=(sin(w)+.18*sin(2.47*w))*min(1,t/.004)*exp(-x*7);
  const s=v*amp*min(1,(d-t)/.03);L[i]+=s*(1-pan);R[i]+=s*(1+pan)
 }
}
const chords=[[38,50,57,62,65,69],[34,46,53,57,62,65],[29,41,53,57,60,64],[36,48,55,60,64,67],[31,43,50,55,58,62],[34,46,53,57,62,69],[33,45,52,57,60,64],[38,50,53,57,62,69],[34,46,53,57,62,69],[29,41,53,57,60,64],[36,48,55,60,62,67],[38,50,57,62,65,69]];
chords.forEach((ch,k)=>ch.forEach((n,j)=>voice(2.92*k+j*.071,5.76,n,j<2?.061:.032,'pad',j%2?-.23:.28)));
for(let [t,n] of [[.17,74],[.86,81],[2.68,72],[3.66,69],[6.17,74],[8.27,77],[9.36,76],[13.3,74],[16.25,69],[21.98,74],[23.18,81],[24.34,79],[24.92,77],[25.49,76],[26.45,74],[27.36,69],[31.99,62],[32.19,69],[32.83,74]])voice(t,3.2,n,.089,'key',.27*sin(t*4));
for(let j=0;j<24;j++){
 let t=5.84+j*.487;voice(t,.72,j%3?34:29,j%3?.069:.133,'low');
 if(j>4){voice(t+.24,.36,[74,81,84,88][j%4],.031,'bell',.55*sin(j));voice(t+.33,.23,99,.011,'bell',-.67)}
}
for(let t of [5.8,9.4,13.6,17.6,21.8,26.4,31.6]){
 voice(t-1.37,2.13,38,.14,'tide',-.18);voice(t,1.45,32,.137,'low');
 voice(t,.24,89,.032,'bell',.45)
}
for(let j=0;j<3;j++)voice(17.48+1.36*j,2.8,31,.079,'tide',j%2?.44:-.5);
Film.flashes.forEach((t,j)=>{
 let d=j%3===2?.57:.155;
 voice(t,d,j%3===2?76:81,j<3?.068:.093,'lamp',j<3?.29:j<6?-.39:.13);
 voice(t,1.22,j%3===2?88:93,.038,'bell',-.38);
 voice(t+.028,d*1.5,j%3===2?64:69,.052,'key',.16)
});
const raw=Buffer.alloc(N*4);
for(let i=0;i<N;i++){
 if(i>12700){L[i]+=R[i-11370]*.178;R[i]+=L[i-12638]*.186}
 let f=min(1,i/2200,(N-i)/18200);
 raw.writeInt16LE(Math.round(32000*tanh(L[i]*1.57)*f),i*4);
 raw.writeInt16LE(Math.round(32000*tanh(R[i]*1.57)*f),i*4+2)
}
const run=spawnSync('ffmpeg',['-v','error','-y','-f','s16le','-ar','44100','-ac','2','-i','pipe:0','-b:a','160k','audio/lens.mp3'],{input:raw});
if(run.status)throw Error(run.stderr.toString());
