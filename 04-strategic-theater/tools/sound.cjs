/* Original procedural score at 80 BPM. node tools/sound.cjs <work-dir> */
const fs=require('fs'),path=require('path'),{spawnSync}=require('child_process');
const folder=process.argv[2]||'.',rate=44100,N=36*rate,tau=Math.PI*2;
for(const route of ['a','b']){
 let seed=59;
 const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 const L=new Float32Array(N),R=new Float32Array(N);
 const {sin,cos,pow,min,max,exp,tanh}=Math;
 function note(t,len,n,gain,kind='key',pan=0,detune=0){
  const f=n>120?n:440*2**((n-69)/12),p=tau*f/rate,m=Math.floor(t*rate),count=Math.ceil(len*rate);
  let a=0,low=0,med=0;
  for(let i=0;i<count&&i+m<N;i++){
    const x=i/rate,u=x/len;let e=min(x*140,1)*exp(-4*u)*min(1,(1-u)*13);
    a+=p*(1+detune*u);let v=sin(a);
    switch(kind){
     case 'bed':v+=.34*sin(a*1.0023)+.25*sin(a*2.006)+.127*sin(a*2.994);e=sin(u*Math.PI)**1.46;break;
     case 'string':v=sin(a+.065*sin(x*25))+.385*sin(a*1.997)+.25*sin(a*3.005)+.13*sin(a*4.997);e=sin(u*Math.PI)**1.2;break;
     case 'ping':v+=.62*sin(a*1.004)+.29*sin(2.001*a);e*=.67;break;
     case 'pulse':v=sin(a+4.8*(1-exp(-x*53)))+.37*sin(a*2.03);e*=1.25;break;
     case 'air':case 'tick':{
       const r=random()*2-1;low+=(r-low)*(.016+u*.04);med+=(r-med)*.23;
       if(kind==='air'){v=low+.13*med;e=sin(Math.PI*u)**3}
       else v=(r-med)*.57;
      }break;
     default:v+=.48*sin(a*2.002)*exp(-7*x)+.26*sin(a*3.01)*exp(-16*x)
    }
    if(i+m<0)continue;
    v*=gain*e;L[i+m]+=v*(1-pan)*.72;R[i+m]+=v*(1+pan)*.72;
  }
 }
 const chords=[[26,45,53,57,64],[26,50,53,60,64],[22,46,53,57,62],[24,48,55,58,62],[21,45,52,58,61],[26,45,53,57,64],[22,46,53,57,62],[24,48,55,58,62],[26,50,53,57,64],[29,48,53,57,60],[22,46,53,57,62],[26,45,52,57,62]];
 if(route==='b')chords.splice(8,4,[24,48,52,55,62],[29,48,53,57,64],[31,50,55,58,62],[26,50,53,57,64]);
 chords.forEach(([bass,...triad],bar)=>{
   const start=bar*3;
   note(start-.62,4.36,bass,.137,'bed',-.02);
   note(start,2.49,bass+12,.086,'key',.08);
   triad.forEach((m,j)=>{
     note(start-1.13+j*.15,4.86,m,.044,'bed',j%2?.46:-.46,.001*sin(m));
     if(bar>=4)note(start-.45,3.96,m+12,.019+(bar>=8?.009:0),'string',cos(j*5)*.51);
   });
   for(let j=0;j<8;j++){
    const t=start+j*.375;
    if(j%2===0||bar>1&&bar<10)note(t,.94,triad[[1,2,3,0,1,2,0,3][j]]+12,.036*(j%2?.55:1),'key',sin(t*2.1)*.5);
    if(bar>=2&&bar<11){
     if(j%4===0||j===3&&bar>3)note(t,.55,j===3?43:33,.094,'pulse');
     note(t,.07,72,j%2?.028:.02,'tick',.58*sin(t*2.6));
     if(j===6){note(t,.29,52,.069,'air');note(t,.126,59,.051,'tick',.07)}
    }
   }
 });
 for(let t of [0,5.29,9.53,14.68,15.89,19.58,24,27.9,32.25]){
  note(t,.137,1250,.04,'ping',-.42,-.31);note(t+.087,.102,1710,.037,'ping',.31);note(t,.08,80,.046,'tick');
 }
 for(let t of [0,5.28,8.83,15.61,19.2,24,28.13,32.35]){
   note(t,1.49,36,.17,'pulse',0,-.6);note(t,1.03,45,.059,'ping',0,-.9)
 }
 for(let t of [3.91,14.43,23.07,31.78]){
  note(t-.55,3.54,60,.25,'air',.046);note(t,2.9,44,.036,'bed',.09,1.38);
  note(t+.98,2.4,54,.043,'bed',-.11,-.56)
 }
 for(const t of [.28,1.47,6.12,7.13,9.02,12.32,16.9,18.83,20.3,21.12,22.8]){
   note(t,1.32,81,.062,'ping',.56*sin(t));note(t+.1,.96,88,.053,'ping',.37*cos(t))
 }
 for(let i=0;i<3;i++)note(10.12+i*.7,.53,69,.07,'ping',-.5+i*.5,-.042);
 const motif=route==='a'?[74,81,77,76]:[69,76,79,81];
 motif.forEach((n,j)=>{note(24+j*.19,.9,n,.083,'ping',j*.31-.54);note(28+j*.27,2.29,n,.106,'key',j*.35-.61);note(33+j*.375,1.9,n,.069,'ping',j*.34-.35)});
 const b=Buffer.alloc(N*4);
 for(let i=0;i<N;i++){
  if(i>16614){L[i]+=.26*R[i-12865]+.168*L[i-16613];R[i]+=.3*L[i-15474]+.13*R[i-14655]}
  const g=.96*min(1,i/850,(N-1-i)/(rate*1.18));
  b.writeInt16LE(Math.round(tanh(L[i]*1.51)*32767*g),i*4);b.writeInt16LE(Math.round(tanh(R[i]*1.51)*32767*g),i*4+2)
 }
 fs.writeFileSync(path.join(folder,route+'04.pcm'),b);
 const ff=spawnSync('ffmpeg',['-v','error','-y','-f','s16le','-ar','44100','-ac','2','-i','pipe:0','-b:a','160k',path.join(__dirname,'../audio/'+route+'.mp3')],{input:b,stdio:['pipe','ignore','inherit']});if(ff.status)process.exit(ff.status);
}
