// Usage: node mix.cjs line.pcm   (stereo signed 16 bit little endian, 44100 Hz)
const fs=require('node:fs'),path=require('node:path');
const {Story,Reel,Signal}=Function(['motion','story','demo','sound'].map(n=>fs.readFileSync(path.join(__dirname,'src',n+'.js'),'utf8')).join('\n')+'\nreturn {Story,Reel,Signal}')();
const {rate}=Signal,frames=Reel.length*rate;
const bed=Signal.score(),out=bed.map(a=>Float32Array.from({length:frames},(_,i)=>a[i%a.length]));
const s=Story.scene();
for(let f=1;f<=60*Reel.length;f++){
 Reel.tick(s,f/60-s.t,(k,i)=>{
   const type=Signal.action(s,k),cue=Signal.cue(type,i),p=Math.round(s.t*rate);
   if(!cue)return;
   console.log(s.t.toFixed(2),type);
   cue.forEach((a,ch)=>{for(let j=0;j<a.length&&p+j<frames;j++)out[ch][p+j]+=a[j]});
 })
}
const b=Buffer.alloc(frames*4);
let peak=0;
for(let j=0;j<frames;j++)for(let c=0;c<2;c++){
 const g=Math.min(1,j/(.24*rate),(frames-1-j)/(1.2*rate));
 const sample=Math.tanh(out[c][j]*1.83)*.95*g;
 peak=Math.max(peak,Math.abs(sample));b.writeInt16LE(Math.round(sample*32767),4*j+2*c);
}
console.log({peak});fs.writeFileSync(process.argv[2]||'line.pcm',b);
