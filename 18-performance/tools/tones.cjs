// Stereo audition. Use the same cue times as the score, with A to the left and B to the right.
const A=require('../src/score.js'),rate=44100,data=new Float32Array(24*rate*2);
function tone(t,f,d,gain,pan){
 for(let n=0;n<rate*d;n++){
  const dt=n/rate,k=2*(Math.floor(t*rate)+n);
  if(k>=data.length)break;
  let q=gain*Math.sin(2*Math.PI*f*dt)*Math.min(1,dt/.008)*Math.exp(-6*dt/d);
  data[k]+=q*(1-pan);data[k+1]+=q*(1+pan)
 }
}
A.defaults().forEach((doc,i)=>{
 const show=A.pair(i,doc);
 for(let j of [0,1])for(let q of show.takes[j].sounds){
  const t=i*8+q.t,p=j?.46:-.46,base=[880,659.25,987.77][i];
  if(q.kind==='link'){
   if(!j){tone(t,560,.112,.065,0);tone(t+.05,880,.25,.06,0)}
  }else if(q.kind==='cloth'){
   tone(t,164,.22,.044,p);tone(t+.033,276,.14,.021,p)
  }else{
   const f=base*(q.kind==='echo'?1.5:(j?1:.75));
   tone(t,f,1.52,.06,p);tone(t,f*2.01,.52,.015,p);tone(t+.174,f,1.29,.018,-p)
  }
 }
});
process.stdout.write(Buffer.from(data.buffer));
