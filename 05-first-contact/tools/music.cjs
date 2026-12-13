// Original score, 80 bpm, twelve beats per variation.
const fs=require('fs'),{spawnSync}=require('child_process'),sr=44100,T=Math.PI*2;
const {min,max,cos,sin,exp,tanh,pow}=Math;
let seed=9268;const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)*2-1;
let seq=[];
for(let k=0;k<6;k++){
 const dur=[9,9,9,9,6.5,18][k],N=dur*sr,l=new Float32Array(N),r=new Float32Array(N);
 function tone(start,dur,n,vol,voice='key',pan=0){
  const hz=440*Math.pow(2,(n-69)/12),end=Math.min(N,Math.ceil((start+dur)*sr));
  let p=0;
  for(let j=Math.round(sr*start);j<end;j++){
    const t=j/sr-start,u=t/dur,a=T*hz*t,b=rnd();let env=min(1,t*140,(dur-t)*12),s;
    if(voice==='str'){
      env=sin(Math.PI*u)**1.2;s=sin(a)+.39*sin(a*2.002+.12*cos(7*t))+.23*sin(a*3.004)+.54*sin(a*.9954+.17*sin(t*3.4))+.19*sin(a*4.996)
    }else if(voice==='bell'){
      s=(sin(a)+.48*sin(2.001*a)+.21*sin(3.013*a)*exp(-3*t)+.1*sin(6.08*a)*exp(-9*t))*exp(-3.9*u)
    }else if(voice==='air'){
      p+=(b-p)*(.016+.032*u);s=p*3*sin(Math.PI*u)**2
    }else if(voice==='hit'){
      s=(sin(a+18*(1-exp(-t*48)))+.37*sin(2.003*a)+.23*b*exp(-t*42))*exp(-5.4*u);
    }else if(voice==='click'){
      s=(b*.42+.8*sin(a+.8*sin(a*3.2)))*exp(-4*u)
    }else if(voice==='pulse'){
      s=.86*sin(a+sin(a*2.01)*exp(-u*4))+.34*sin(a*1.007)+.21*sin(3*a);env*=exp(-5.5*u)
    }else s=(sin(a)+.19*sin(a*2.002)+.1*sin(a*3.005)+.08*sin(a*4.05)*exp(-t*8))*exp(-3*u);
    if(j>=0){l[j]+=s*vol*env*(1-pan);r[j]+=s*vol*env*(1+pan)}
  }
 }
 function pad(t,d,ch,v){ch.forEach((a,i)=>tone(t+i*.038,d,a,v*(1-.085*i),'str',sin(i*4+.59)*.53))}
 function thump(t,v){tone(t,1.5,29,v,'hit');tone(t,.42,41,v*.55,'hit');tone(t-.24,.41,0,v*.36,'air')}
 function bell(t,n,g,pan=0,d=2.4){tone(t,d,n,g,'bell',pan)}
 function relay(t,v){[86,81,88].forEach((n,j)=>bell(t+j*.143,n,v,[.14,-.32,.21][j],.62))}
 if(k<4){
   pad(-1,7,[38,45,53,60,64],k===2?.017:.051);
   pad(3.35,6.45,[34,41,50,57,62,65],k===2?.029:.058);
   tone(1.78,3.2,0,.065,'air',.27);
   tone(3.54,1.88,0,.157,'air',-.25);
   bell(4.774,88,.052,-.42);bell(4.795,81,.038,.48);
   [74,69,76].forEach((n,i)=>tone(5.25+i*.75,2.53,n,.10,'key',i*.31-.3));
   relay(5.71,.025)
 }
 if(k===0){
   tone(-2,7.1,0,.12,'air',-.31);tone(.26,3.9,62,.113);
   bell(1.48,81,.064,.41);bell(2.23,76,.049,-.33);tone(3,3,57,.14);tone(3.75,2.85,65,.12);tone(4.51,3.3,41,.11)
 }else if(k===1){
   thump(.04,.16);tone(.41,1.3,0,.232,'air');thump(1.43,.18);
   pad(1.01,3.89,[45,52,61,64,69],.047);
   tone(1.41,2.13,0,.18,'air',-.48);bell(1.59,88,.09,-.42);
   thump(2.8,.427);pad(2.71,5.98,[29,41,48,57,64,69,72],.066);
   [62,65,69,72,76,77,81,86].forEach((a,i)=>tone(2.8+i*.375,1.7,a,.054,'key',.6*sin(i*4)));
   thump(5.21,.21)
 }else if(k===2){
   for(let j=0;j<12;j++){
     let s=.75*j;
     if(j<8)tone(s,.58,[38,38,41,36,34,38,41,45][j],.21,'pulse');
     if(j<6)thump(s,.266);
     if(j<4){
       tone(s,.072,80-j*2,.15,'click',-.23);
       tone(s+.265,.086,73,.075,'click',.47);
       tone(s+.454,.32,44,.168,'hit');tone(s+.54,.28,0,.14,'air',j%2?.5:-.5)
     }
     for(let i=0;i<4;i++)tone(s+i*.1875,.047,87,.03,'click',rnd()*.76)
   }
   for(let i=0;i<9;i++)tone(3+i*.094,.13,63+i*3,.073,'click',-.7+i*.165);
   pad(3.74,4.15,[41,53,57,65],.06)
 }else if(k===3){
   relay(.08,.092);
   for(let j=0;j<24;j++){
     const t=.1875*j;
     tone(t,.078,76+(j%3)*4,.064,'click',cos(t*3)*.64);
     if(j%2===0)tone(t,.77,[38,45,50,53,57,60][(j/2)%6],.124,'pulse');
     if(j%6===0)thump(t,.189);
   }
   [1.68,2.76,3.84].forEach((s,i)=>{bell(s,[81,84,86][i],.078,.2,.67);tone(s+.03,.17,95,.041,'click')});
   tone(3.65,1.84,0,.142,'air');thump(4.52,.26);
 }else if(k===4){
   relay(.025,.104);tone(.23,.83,0,.166,'air');
   pad(.36,6.13,[38,45,53,60,64],.07);
   [62,69,76,74,69,62].forEach((n,i)=>tone(.764+i*.76,3,n,.11,'key',.48*sin(i*2)));
   pad(3.41,3.43,[34,41,57,62,65],.047);bell(5.21,81,.061,.23)
 }else{
   for(let i=0;i<3;i++){pad(i*6-1,7,[38,45,53,64],.036);tone(i*5.8,6.3,0,.081,'air',i%2?.25:-.26)}
   [69,76,74,65].forEach((n,i)=>bell(1.6+i*3.75,n,.033,rnd()*.55,3.6))
 }
 let pcm=Buffer.alloc(N*4);
 for(let i=0;i<N;i++){
    if(i>13703){l[i]+=.285*r[i-13702]+.184*l[i-7821]+.18*r[i-4951];r[i]+=.31*l[i-13333]+.191*r[i-7331]+.167*l[i-4547]}
    let g=.69*min(1,i/328,(N-i-1)/(sr*(k===5?1.23:.62)));
    pcm.writeInt16LE(Math.round(tanh(l[i]*1.64)*g*32767),i*4);pcm.writeInt16LE(Math.round(tanh(r[i]*1.64)*g*32767),i*4+2)
 }
 if(k<5)seq.push(pcm);
 let name=['quiet','cinema','type','boot','answer','wait'][k];
 const ff=spawnSync('ffmpeg',['-y','-v','error','-f','s16le','-ac','2','-ar','44100','-i','pipe:0','-b:a','160k','audio/'+name+'.mp3'],{input:pcm,stdio:['pipe','ignore','inherit']});if(ff.status!==0)throw Error('ffmpeg');
}
fs.writeFileSync('reel.pcm',Buffer.concat(seq));
