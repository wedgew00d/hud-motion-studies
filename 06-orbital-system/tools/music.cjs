// ORBITAL SYSTEM / original score and interface earcons. Node + FFmpeg.
const fs=require('fs'),{spawnSync}=require('child_process'),sr=44100,T=Math.PI*2;
const {min,max,cos,sin,exp,tanh,pow}=Math;
let seed=9268;const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)*2-1;
const {Reel}=Function(fs.readFileSync('src/reel.js','utf8')+'\nreturn {Reel}')();
const cues=['night','turn','enter','hover','choose','home'];
let stems={};
for(let k=0;k<6;k++){
 const dur=[Reel.length,.73,1.74,.38,2.87,1.42][k],N=Math.round(dur*sr),l=new Float32Array(N),r=new Float32Array(N);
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
  const changes=[
   [38,45,53,60,64,69],[34,41,50,57,60,65],[29,36,48,55,57,64],[36,43,52,57,62,67],
   [31,38,46,53,57,62],[34,41,48,53,60,65],[38,45,53,60,64,69],[33,40,48,55,62,64]
  ];
  for(let [j,ch] of changes.entries()){
    const u=j*5.625;
    pad(u-1.38,8.79,ch,.038);
    tone(u-1.1,7.71,0,.063,'air',.36*cos(j*2.9));
    tone(u,5.43,ch[0]+12,.092,'key',.07);
    for(let i=0;i<8;i++){
      const note=ch[[3,2,4,5,3,2,4,2][i]];
      tone(u+i*.703125,2.48,note,.052-(i%2)*.025,'key',sin(i*.91)*.56);
      if(i%2===0&&j>0)tone(u+i*.703125,1.4,note+12,.014,'bell',sin(i*.41)*.41)
    }
    if(j%2===0)for(let [t,m] of [[.1,74],[1.5,69],[2.19,76],[4.32,77],[5.7,74],[8.41,69]])tone(u+t,3.22,m,.063,'key',cos(j+t)*.28);
    else pad(u-.16,5.94,[ch[3],ch[4]+12],.021)
  }
  bell(32.8,83,.044,-.61);bell(33.52,88,.039,.58);
  bell(39.2,86,.05,.35);bell(40.02,86,.05,-.31)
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
 if(ff.status!==0)throw Error('ffmpeg');if(name==='show')fs.writeFileSync('reel.pcm',pcm)
}
const [l,r]=stems.night;
for(let [t,key] of Reel.events){
 const [a,b]=stems[key];
 for(let i=0,j=Math.round(t*sr);i<a.length&&j<l.length;i++,j++){l[j]+=a[i];r[j]+=b[i]}
}
save('show',l,r)
