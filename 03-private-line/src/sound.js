/* Soft keys, sustained fifths, radio chimes. Stereo samples shared by player and film. */
function makeSignal(){
 const rate=44100, tau=Math.PI*2,{sin,exp,min,max}=Math;
 const buffer=sec=>[new Float32Array(Math.round(sec*rate)),new Float32Array(Math.round(sec*rate))];
 const pitch=n=>440*2**((n-69)/12);
 function voice(dst,at,note,level,duration,pan=0,kind='bell',stretch=1){
   const [L,R]=dst,start=Math.round(at*rate),len=Math.floor(duration*rate),f=pitch(note),a=tau*f/rate;
   let p=0,seed=46752,z=0;
   for(let j=0;j<len;j++){
     let x=j/len,t=j/rate,i=(j+start)%L.length,v;
     p+=a*(1+x*(stretch-1));
     if(kind==='pad'){
       v=(sin(p)+.45*sin(p*1.003)+.22*sin(p*1.997))*sin(Math.PI*x)**2;
     }else if(kind==='air'){
       seed=(Math.imul(seed,1664525)+1013904223)>>>0;
       z+=.18*((seed/2147483648-1)-z);
       v=z*sin(x*Math.PI)**2;
     }else{
       const attack=min(1,t/(kind==='key'?.012:.003)),e=attack*exp(-4*x)*min(1,(1-x)*12);
       v=(sin(p)+.21*sin(2.002*p)*exp(-8*x)+.15*sin(3.01*p)*exp(-12*x))*e;
     }
     v*=level;
     L[i]+=v*(1-pan)*.72;R[i]+=v*(1+pan)*.72;
   }
 }
 function space([L,R],t=.277){
   const a=Math.floor(rate*t),b=Math.floor(rate*t*1.46);
   for(let i=b;i<L.length;i++){L[i]+=R[i-a]*.204;R[i]+=L[i-b]*.22}
 }
 function score(){
   const out=buffer(24);
   const chords=[[38,57,61,64,66],[42,57,61,64,68],[35,54,57,62,66],[33,52,59,61,64],[31,54,57,59,62],[38,54,57,61,64],[40,55,59,62,66],[33,52,57,59,64]];
   const top=[[76,73,69],[68,73,76],[78,76,73],[71,69,64],[66,69,73],[76,73,69],[71,74,78],[76,71,73]];
   chords.forEach(([bass,...ns],j)=>{
     const beat=j*3;
     voice(out,beat-.42+24,bass,.124,4.23,0,'pad');
     voice(out,beat,bass+12,.091,3.2,-.08,'key');
     ns.forEach((m,k)=>voice(out,beat+24-.97+k*.1,m,.038,4.8,Math.sin(j+k)*.54,'pad'));
     [0,1,2,1,3].forEach((k,u)=>voice(out,beat+[0,.375,.75,1.875,2.625][u],ns[k],u===0?.058:.036,2.4,Math.cos(u+j)*.47,'key'));
     top[j].forEach((n,k)=>voice(out,beat+[.03,1.155,1.53][k],n,[.068,.038,.031][k],2.95,.39*Math.cos(k+2*j),'key'));
   });
   // Wrap the room tail into the start of this finite, seamless bed.
   const ext=out.map(a=>{const x=new Float32Array(a.length+rate*3);x.set(a.slice(-rate*3));x.set(a,rate*3);return x});
   space(ext,.374);return ext.map(b=>b.slice(rate*3))
 }
 function cue(key,i=1,speed=0){
   const figure=[[61,69,73],[64,71,78],[66,73,81]][i],k=[1,.52,.167][speed];
   const dur={select:.29,tap:.43,dial:2.16*k+.33,choose:.65,stop:.84,connect:1.09,intimate:2.06,return:.86,bells:2.3,save:1.59,open:1.12*k+.33}[key];
   if(!dur)return null;
   const out=buffer(dur);
   const play=(...notes)=>notes.forEach(([t,n,a,d,p,s,g])=>voice(out,t,n,a,min(d,dur-t-.01),p,s,g));
   if(key==='dial'||key==='open'){
     const b=key==='dial'?1:.5;
     play([0,48,.18,.32*k,0,'bell',.42],[.11*k,50,.18,1.8*k*b,0,'air'],[.22*k*b,52,.027,1.66*k*b,0,'pad',1.97]);
     figure.forEach((n,j)=>play([(.11+j*.245)*k*b,n,.147,1.1*k*b+.07,.32*(j-1)]));
     if(key==='dial')play([1.36*k,figure[1]+12,.06,.68*k,.1],[1.62*k,figure[2]+12,.043,.5*k,-.2])
   }
   if(key==='select')play([0,figure[2]+5,.087,.13,(i-1)*.56],[.019,figure[1]+12,.051,.14,0]);
   if(key==='choose'||key==='tap')play([0,76,.111,.15,-.28],[.061,81,.081,.28,.25]);
   if(key==='connect')play([0,figure[1],.144,.6,.2],[.097,figure[2],.119,.79,-.26]);
   if(key==='intimate'||key==='save'){
     [62,66,69,76,81].forEach((n,j)=>play([.08*j,n,.075,1.33,-.43+.19*j,'key']));
     play([0,38,.11,1.45,0,'pad']);
   }
   if(key==='bells')play([0,90,.13,1.4,-.42],[.56,85,.117,1.61,.38]);
   if(key==='stop')play([0,76,.12,.45,.17],[.116,69,.111,.58,-.15],[.01,40,.13,.35,0,'air']);
   if(key==='return')play([.016,76,.044,.78,0,'key']);
   space(out,.112);
   for (const arr of out)for(let t=0;t<900;t++)arr[arr.length-1-t]*=t/900;
   return out
 }
 function action(s,k){
   if(k==='choose'){
     if(s.mode==='end')return s.outcome?'save':'stop';
     if(s.mode==='switch')return 'open';
     if(s.i===1&&s.node==='brief')return 'bells';
   }
   if(k==='intimate'&&s.i===1&&s.node==='again')return 'bells';
   return k
 }
 return {score,cue,rate,action}
}
const Signal=makeSignal();

function lineMixer(){
 let ctx=null,vol,src,fx=new Set(),bed=null,loopBuffer=null,on=false,stamp=0;
 const cache=new Map();
 function buffer(a){
   const b=ctx.createBuffer(2,a[0].length,Signal.rate);
   a.forEach((v,i)=>b.copyToChannel(v,i));return b
 }
 function start(b,loop=false,offset=0){
   const s=ctx.createBufferSource();s.buffer=b;s.connect(vol);s.loop=loop;
   s.start(0,offset%b.duration);return s
 }
 function sync(t){
   stamp=performance.now()/1000-t;
   if(src){src.stop();src=null}
   if(ctx&&bed&&on){if(!loopBuffer)loopBuffer=buffer(bed);src=start(loopBuffer,true,t)}
 }
 // Prepare the long reverb bed off the main thread, even with no network.
 try{
   const code=makeSignal.toString()+';const b=makeSignal().score();postMessage(b,b.map(a=>a.buffer));';
   const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
   const worker=new Worker(url);
   worker.onmessage=ev=>{bed=ev.data;worker.terminate();URL.revokeObjectURL(url);if(on)sync(performance.now()/1000-stamp)};
   worker.onerror=()=>{worker.terminate();URL.revokeObjectURL(url);bed=Signal.score();if(on)sync(performance.now()/1000-stamp)}
 }catch(_){setTimeout(()=>{bed=Signal.score();if(on)sync(performance.now()/1000-stamp)},100)}
 function enable(state,t){
    if(state&&!ctx){
      try{ctx=new(window.AudioContext||window.webkitAudioContext)();vol=ctx.createGain();vol.gain.value=0;vol.connect(ctx.destination)}
      catch(_){return false}
    }
    if(ctx){
      if(state)ctx.resume().catch(()=>{});
      vol.gain.setTargetAtTime(state?1.5:0,ctx.currentTime,.035);
    }
    on=state;
    if(on)sync(t);
    return on
 }
 function cue(key,i,speed=0){
   if(!ctx||!on)return;
   const id=key+':'+i+':'+speed;
   if(!cache.has(id)){
     const a=Signal.cue(key,i,speed);if(!a)return;
     cache.set(id,buffer(a));
   }
   const f=start(cache.get(id));fx.add(f);f.onended=()=>fx.delete(f)
 }
 function clear(){for(const f of fx)f.stop();fx.clear()}
 function pause(yes){
    if(!ctx||!on)return;
    (yes?ctx.suspend():ctx.resume()).catch(()=>{})
 }
 return {enable,cue,sync,pause,clear}
}
