/* Synthesised stereo cue sheet. The same sample buffers drive the movie and Web Audio. */
function soundtrack(hz=32000){
 const n=Math.ceil(Score.length*hz),L=new Float32Array(n),R=new Float32Array(n);
 const {sin,cos,PI,exp,pow,tanh}=Math,{smooth:S,band:B,rng}=Motion;
 const tau=2*PI,random=rng(413),note=(start,duration,f,amp,pan=0,attack=.008,decay=4,detune=0)=>{
   const from=Math.floor(hz*start),len=Math.floor(hz*duration);
   const l=Math.sqrt((1-pan)*.5)*amp,r=Math.sqrt((1+pan)*.5)*amp;
   for(let j=0;j<len&&from+j<n;j++){
     const t=j/hz,e=t/duration,a=S(t,0,attack)*exp(-e*decay)*(1-S(e,.75,1))*sin(tau*(f*t+detune*.11*(1-exp(-t/.11))));
     L[from+j]+=l*a;R[from+j]+=r*a;
   }
 };
 let lp=0,slow=0,hi=0;
 for(let i=0;i<n;i++){
    const t=i/hz,wind=B(t,4.4,5.91,6.05,6.75)+B(t,10.85,12.48,12.75,14.52);
    lp+=.075*(2*random()-1-lp);slow+=.018*(lp-slow);hi+=.33*(random()-.5-hi);
    const air=(lp-slow)*(.049+wind*.18+S(t,12,14)*.068)+hi*.027*wind;
    const a=sin(t*tau*48.999+.14*sin(t))* .063+.028*sin(t*tau*73.416+.25*sin(t*.7));
    L[i]=air+a+.016*sin(2*tau*49.1*t);R[i]=air+a+.016*sin(2*tau*48.9*t);
 }
 for(let [t,mul] of [[0,.74],[5.98,.93],[12.37,1.0],[16.33,.45]]){
   note(t,2.96,49,.205*mul,0,.018,4,59);
   note(t,1.65,98,.125*mul,0,.006,5,113);
   for(let j=0;j<5;j++)note(t+.045*j,.13,940+221*j,.023*mul,(j-2)*.27,.002,8,1053);
 }
 for(let [ix,t] of Score.pings.entries()){
    note(t,1.83,783.99,.123,0,.014,5,62);
    note(t,1.04,1567.98,.025,-.25,.004,6,270);
    note(t+.155,1.53,782,.046,.63,.01,4);
    note(t+.356,1.64,784,.022,-.67,.025,4);
    note(t,.83,195.99,.082,0,.005,5,32);
    note(t+.43,.34,1174.66,.024,.2,.005,7);
 }
 for(let t of [1.47,6.42,7.06,7.6,8.52,8.68,13.87,15.51,16.34]){
    note(t,.28,t===8.68?1318.51:880,.036,.16,.002,6,460);
    note(t,1.64,t===8.68?659.25:440,.037,-.12,.012,7);
 }
 for(let [start,freq,volume] of [[.1,146.83,.032],[2.9,196,.025],[5.7,146.83,.041],[6,174.61,.019],[8.4,220,.033],[10,293.66,.02],[11.65,146.83,.047],[12.2,196,.052],[12.56,246.94,.034],[13,293.665,.027],[15.35,329.63,.026],[16,392,.012]]){
    note(start,7.7,freq,volume,-.48,1.32,1.62);note(start+.11,7.6,freq*1.002,volume,.58,1.48,1.61);
 }
 // Paired, pitch-bending calls. Fictional sound design, not field recordings.
 for(const [start,len,f0,f1,gain,pan] of [[7.23,2.67,130,87,.064,.24],[12.82,3.86,195,83,.115,-.43],[15.87,2.33,302,178,.077,.51],[17.3,2.64,169,112,.06,-.37]]){
   let ph=0;
   for(let i=0;i<len*hz;i++){
     const t=i/hz,h=t/len,pos=Math.round(hz*start)+i;
     const f=f0+(f1-f0)*S(h,.21,.85)+f0*(.21*sin(h*4.5)+.011*sin(t*23)+.024*sin(t*8.9));
     ph+=tau*f/hz;
     const a=(sin(ph)+.34*sin(2*ph+.23)+.161*sin(3*ph+.18)*sin(t*3))*gain*B(h,0,.29,.62,1);
     for(let j=0;j<=5;j++){
       let idx=pos+Math.floor(hz*j*.281);if(idx>=n)break;
       const d=pow(.48,j),p=pan*(j%2?-1:1);
       L[idx]+=d*a*(1-p)*.58;R[idx]+=d*a*(1+p)*.58;
     }
   }
 }
 for(let i=0;i<n;i++){const e=B(i/hz,0,.11,19.02,19.98);L[i]=e*tanh(1.45*L[i]);R[i]=e*tanh(1.45*R[i]);}
 return {L,R,hz};
}
