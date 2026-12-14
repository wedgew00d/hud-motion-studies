// ASTER, FIRST LIGHT / original score and interface earcons. Node + FFmpeg.
const fs=require('fs'),{spawnSync}=require('child_process'),sr=44100,T=Math.PI*2;
const {min,max,cos,sin,exp,tanh,pow}=Math;
let seed=9268;const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)*2-1;
const cues=['voyage','turn','enter','hover','choose','home','wait'];
const durations=[63.5,.73,1.74,.38,2.87,1.42,16];
let stems={};
for(let k=0;k<cues.length;k++){
 const dur=durations[k],N=Math.round(dur*sr),l=new Float32Array(N),r=new Float32Array(N);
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
 if(!k){
  // A falling fifth is the lighthouse. Its answer changes from a bright ping into a chord.
  const d=[38,45,53,60,64,69],b=[34,41,50,57,60,65],g=[31,38,46,53,57,62],f=[29,36,48,55,57,64],a=[33,40,48,55,59,64],c=[36,43,52,57,62,67];
  const sequence=[[0,d],[5.5,b],[9.5,g],[15,a],[19,d],[23,b],[27,f],[31,c],[35,g],[39,b],[43,d],[47,c],[51,a],[55,f],[59,b],[61.5,f]];
  for(let [j,[u,ch]] of sequence.entries()){
    const length=(sequence[j+1]?.[0]||63.5)-u,urgent=u>=19&&u<55;
    pad(u-.84,length+2.38,ch,.032);
    if(u>=43)pad(u-.17,length+1.2,ch.slice(3).map(n=>n+12),.013);
    tone(u-.65,length+1.52,0,.052,'air',.44*cos(u));
    tone(u,4.3,ch[0]+12,.103,'key');
    for(let i=0;i<8;i++){
      const z=u+i*length/8,n=ch[[3,2,4,5,3,2,4,2][i]];
      tone(z,2.39,n,(urgent?.052:.038)-(i%2)*.021,'key',.58*sin(2*i+u));
      if(urgent){
        tone(z,1.14,ch[0]+(i%3===2?19:12),.059,'pulse');
        if(j>=7&&i%2===0)tone(z+.25,.13,93,.022,'click',i%4?.48:-.48)
      }
    }
    if([0,4,8,10,13].includes(j)){
     for(let [z,m] of [[.12,81],[1.16,74],[1.91,77],[2.52,76],[3.75,72]])tone(u+z,2.91,m,.053,'key',.33*cos(z+j));
    }
  }
  for(let z of [1.42,5.84,9.55,18.99,24.35,33.85,43,47.1,54.83])thump(z,z===19?.186:.126);
  for(let z of [5.5,9.46,18.57,23.7,34.05,42.87,54.44])tone(z-.32,1.6,0,.175,'air',-.4);
  for(let z of [1.35,7.18,10,16.77,19.33,28.53,35.33,47.28,55.5,60.37]){
    bell(z,86,.052,-.32);bell(z+.72,81,.043,.36)
  }
  for(let i=0;i<3;i++)tone(38.78+.32*i,.32,83,.063,'pulse',-.34);
  for(let i=0;i<4;i++)tone(46.88+i*.165,1.93,[74,81,89,93][i],.052,'bell',sin(i*1.71)*.43);
  for(let i=0;i<5;i++)tone(55.55+i*.57,3.18,[81,79,76,72,69][i],.075,'key',sin(i)*.28)
 }else if(k===6){
  for(let n of [0,7.5]){pad(n-.85,10,[38,45,53,60,64,69],.031);tone(n,8.9,0,.051,'air');bell(n+2,81,.019,-.5);bell(n+2.72,74,.017,.6)}
 }else if(k===1){
  tone(.01,.42,0,.23,'air');tone(.02,.27,44,.146,'pulse');
  tone(.053,.084,74,.1,'click',-.46);tone(.22,.123,83,.066,'click',.46);
  bell(.31,83,.045,.05,.38);
 }else if(k===2){
  tone(.015,.58,38,.176,'hit');tone(.02,1.1,0,.19,'air');
  relay(.077,.049);bell(.48,69,.09,-.31,1.1);bell(.621,81,.063,.35,.94);
  tone(.92,.094,88,.076,'click');
 }else if(k===3){
  tone(.024,.08,74,.068,'click',-.14);bell(.045,83,.047,.29,.31)
 }else if(k===4){
  bell(.01,86,.079,.18,.84);tone(.025,1.27,0,.21,'air',.3);
  tone(.65,1.71,38,.26,'hit');pad(.3,2.51,[50,57,64,69],.044);
  bell(.71,74,.07,-.33,1.72);bell(.88,81,.071,.42,1.56);bell(1.07,86,.064,.22,1.54)
 }else{
  tone(.005,.29,69,.081,'pulse');bell(.07,79,.039,.1,.56);bell(.18,72,.053,-.06,.66);
  tone(.02,.82,0,.142,'air')
 }
 for(let i=0;i<N;i++){
   if(i>17320){
    l[i]+=.27*r[i-14303]+.187*l[i-6177]+.209*r[i-11948];
    r[i]+=.285*l[i-11219]+.162*r[i-8523]+.192*l[i-17311]
   }
   const g=min(1,i/(k===0?12320:174),(N-1-i)/(sr*(k===0?1.32:.158)));
   l[i]*=g;r[i]*=g
 }
 stems[cues[k]]=[l,r];save(cues[k],l,r)
}
function save(name,l,r){
 const pcm=Buffer.alloc(l.length*4);
 for(let i=0;i<l.length;i++){
  pcm.writeInt16LE(Math.round(tanh(l[i]*2.26)*24300),i*4);pcm.writeInt16LE(Math.round(tanh(r[i]*2.26)*24300),i*4+2)
 }
 const ff=spawnSync('ffmpeg',['-y','-v','error','-f','s16le','-ac','2','-ar','44100','-i','pipe:0','-b:a','160k','audio/'+name+'.mp3'],{input:pcm,stdio:['pipe','ignore','inherit']});
 if(ff.status!==0)throw Error('ffmpeg');if(name==='show')fs.writeFileSync('movie.pcm',pcm)
}
const [l,r]=stems.voyage;
for(let [t,key] of [[5.5,'home'],[7.18,'turn'],[9.5,'enter'],[13.7,'hover'],[15,'hover'],[18.32,'choose'],[39.4,'hover'],[43,'choose'],[54.5,'home']]){
 const [a,b]=stems[key];
 for(let j=0,n=Math.round(t*sr);j<a.length&&n<l.length;j++,n++){l[n]+=.83*a[j];r[n]+=.83*b[j]}
}
save('show',l,r)
