/* Synthesised stereo cue sheet. The same sample buffers drive the movie and HTML player. */
function soundtrack(hz=48000){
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
 const cuts=[0,3.5,6.5,8.5,12.5,14,16.5];
 // Portamento motor whine, filtered air valve and spring rattle.
 function machine(at,len,gain,pan,rise){
   let phase=0,air=0,lpf=0;
   for(let j=0;j<len*hz;j++){
     const idx=j+Math.floor(at*hz);
     if(idx>=n)break;
     const t=j/hz,x=t/len,y=rise?x:1-x;
     const f=72+137*y**2+2.3*sin(t*94);
     phase+=tau*f/hz;
     const env=B(x,0,.23,.8,1);
     air+=.22*(random()-.5-air);lpf+=.049*(air-lpf);
     const v=gain*env*(.34*(sin(phase)+.39*sin(phase*2.02)+.18*sin(phase*5.14))*(1+.31*cos(t*91))+1.82*(air-lpf));
     L[idx]+=v*(1-pan);R[idx]+=v*(1+pan)
   }
 }
 function latch(at,gain,pan=0){
   note(at,.44,93,gain,pan,.0025,8,270);
   for(let [j,f]of [340,567,1037,2234,3680,6672].entries())note(at,.24+j*.042,f,gain*.39,pan,.0017,11+j,390);
   note(at+.046,.16,982,gain*.36,-pan,.001,8,1517);
   note(at+.075,.32,212,gain*.63,-pan,.003,11,161);
 }
 for(let k=0;k<cuts.length;k++){
   const z=cuts[k],w=k===6?1.15:k===5?.48:.85;
   if(k)machine(z-.44,.5,.11*w,k%2?.43:-.33,true);
   for(let [i,f] of [41.2,82.4,123.47,164.81].entries()){
    note(z,2.78-i*.44,f,.205*w/(1+.48*i),0,.012,6,48+32*i)
   }
   latch(z,.113*w);machine(z+.021,.69,.06*w,0,false);
 }
 // Interlaced soft square pads. The upper register opens with the final shot.
 for(let [at,chord,len] of [[0,[41.203,82.41,123.47,185,246.94],4.6],[3.16,[55,82.41,130.81,164.81,246.94],4.3],
  [6.4,[49,73.42,123.47,164.81],3.3],[8.34,[32.70,65.41,98,164.81,185],5.3],
  [12.24,[46.25,92.5,138.59,220],2.4],[13.84,[61.735,123.47,185,246.94,369.99],3.1],
  [16.1,[41.203,82.41,123.47,164.81,246.94,293.66,369.99,493.88],4.31]]){
   for(let [i,f] of chord.entries())for(let k of [-1,1]){
     const a=.056/(1+.27*i);
     note(at,len,f*(1+k*.00185),a,k*.57,.49,1.06);
     note(at+.045,len*.85,f*2.997*(1+k*.001),a*.204,k*.69,.77,1.3)
   }
 }
 for(let j=0;j<80;j++){
    const z=j*.25;
    if(z>13.98&&z<16.4||z>19.3)continue;
    const f=[82.41,123.47,164.81,246.94,185,123.47,293.66,164.81][j%8];
    if(j%4!==1)note(z,.426,f,.046,j%2?.31:-.3,.005,5,25);
    if(!(j%2))note(z,.46,43,.113,0,.006,6,87);
    if(j%4===2)latch(z,.032,j%8===2?.46:-.5);
    note(z+.125,.045,4215,.011,j%2?.72:-.72,.001,6,854)
 }
 for(let [j,at]of [.26,.56,.84,1.11,2.4,3.73,4.29,4.92,5.56,6.17,8.68,8.86,9.04,9.22,9.41,9.55,10.67,11.53,14.19,15.025,16.89,17.2,17.54].entries()){
   const f=[987.77,1480,1318.5,1975.53][j%4];
   note(at,.24,f,.036,(j%5-2)*.27,.002,7,53);
   note(at+.149,.41,f*.996,.014,-(j%5-2)*.25,.002,6)
 }
 for(let j of [1,3,5,7,9,11]){
   const d=Score.delays[j],end=13.02+(.5-d)*1.9;
   latch(6.54+d,.061,j%4===1?.48:-.45);
   machine(6.55+d,1.26,.031,j%4===1?.32:-.39,true);
   machine(end-.49,.49,.062,j%4===1?.28:-.28,false);
   latch(end,.124,j%4===1?.5:-.51)
 }
 machine(14,.83,.09,-.27,false);machine(14.79,.89,.098,.29,true);
 for(let [at,f]of [[15.19,493.88],[15.25,739.99],[15.34,987.77],[16.5,329.63],[17,493.88],[17.5,739.99],[18,987.77]]){
   note(at,2.25,f,.069,0,.009,5,52);note(at+.08,2.51,f*1.002,.043,.53,.019,6)
 }
 let max=0;
 for(let i=0;i<n;i++)max=Math.max(max,Math.abs(L[i]),Math.abs(R[i]));
 for(let i=0;i<n;i++){const e=.92*B(i/hz,0,.023,19.28,19.99);L[i]=e*tanh(2.2*L[i]/max);R[i]=e*tanh(2.2*R[i]/max)}
 return {L,R,hz};
}
