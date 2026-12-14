/* All times in seconds. A single clock drives the face, sound and the editor. */
const Acting=(()=>{
'use strict';
const cast=[
 {id:'mio',name:'水瀬 澪',en:'MIO',last:'MINASE',color:'#82eeff',role:'通信技師',loc:'第七観測窓',bg:'deck',scene:'片耳の星空',
  line:'はい。……ちゃんと、聞こえてますよ。',kana:'はい。……ちゃんと、きこえてますよ。',
  takes:[
   ['受信テスト。聞こえるか？','応答','相手をまっすぐ見て、即答。最後に小さく頷く。',.30,0.16,0.2,1.12],
   ['もう少し、澪の声を聴いてたい。','照れ','一度、目を伏せる。「ちゃんと」で見つめ返し、微笑む。',1.45,.96,.87,.94]]},
 {id:'reika',name:'星宮 礼華',en:'REIKA',last:'HOSHIMIYA',color:'#ff9db8',role:'艦隊指揮官',loc:'艦長私室',bg:'lounge',scene:'肩章を外すまで',
  line:'ええ。……今夜だけ、特別よ。',kana:'ええ。……こんやだけ、とくべつよ。',
  takes:[
   ['艦長、消灯を延期しますか？','威厳','一拍置いて、短く頷く。視線は窓の向こうへ。',.72,.43,.08,1.04],
   ['礼華って呼んでもいいか？','素顔','目を閉じて肩の力を抜く。「特別よ」で距離を詰める。',1.8,.78,.72,.88]]},
 {id:'sera',name:'セラ・ヴァレン',en:'SERA',last:'VALEN',color:'#ffc381',role:'テストパイロット',loc:'格納庫',bg:'hangar',scene:'紙の翼',
  line:'うん。……絶対、帰ってくるよ。',kana:'うん。……ぜったい、かえってくるよ。',
  takes:[
   ['明日の着陸、見せてくれよ。','自信','短く頷き、屈託なく笑う。語尾は弾ませる。',.22,.32,.75,1.23],
   ['ここで、ずっと待ってるから。','約束','笑いかけて、ためらう。まっすぐ見つめて言い切る。',1.25,1,.36,.9]]}
];
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const smooth=(x,a,b)=>{let p=clamp((x-a)/(b-a));return p*p*(3-2*p)};
const pulse=(x,a,b,r=.12,f=r)=>smooth(x,a-r,a)*(1-smooth(x,b,b+f));
const limits={wait:[0,2.5],look:[0,1],smile:[0,1],pace:[.65,1.45]};
const defaults=()=>cast.map(c=>({line:c.line,kana:c.kana,takes:c.takes.map(([, , ,wait,look,smile,pace])=>({wait,look,smile,pace}))}));
const toHira=s=>s.replace(/[ァ-ヶ]/g,x=>String.fromCharCode(x.charCodeAt(0)-96));
const vowels=['あかさたなはまやらわがざだばぱぁゃ','いきしちにひみりゐぎじぢびぴぃ','うくすつぬふむゆるぐずづぶぷぅゅゔ','えけせてねへめれゑげぜでべぺぇ','おこそとのほもよろをごぞどぼぽぉょ'];
function parse(kana){
 const words=[];
 for(const k of toHira(kana.trim())){
  if(/[ゃゅょぁぃぅぇぉ]/.test(k)&&words.length&&/[ぁ-ゖ]/.test(words.at(-1)))words[words.length-1]+=k;
  else words.push(k)
 }
 let prev=0;
 return words.map(word=>{
  const k=word.slice(-1);
  const pause=/[、。…・！？!?.,「」\s]/.test(k);
  const v=k==='ー'?prev:vowels.findIndex(chars=>chars.includes(k));
  if(v>=0)prev=v;
  return {word,pause,v,units:pause?(/[、,]/.test(k)?1.75:/[。「」]/.test(k)?2.15:1.2):k==='っ'?.68:1}
 })
}
function validLine(line,kana){
 if(!line?.trim()||[...line].length>56||/[\n\r]/.test(line))return '台詞は1〜56文字で、一行にしてください。';
 if(!/^[ぁ-ゖァ-ヶー、。…・！？!?.,「」 　]+$/.test(kana)||kana.length>86||!parse(kana).some(q=>q.v>=0))return '読みには、かなと句読点を使ってください（86文字まで）。';
 return ''
}
function pack(docs){return JSON.stringify({format:'aster-performance',version:1,scenes:docs.map((d,i)=>({...d,actor:cast[i].id}))},null,2)}
function unpack(data){
 const a=JSON.parse(data);
 const fail=()=>{throw Error('PERFORMANCE v1 の演技データを指定してください。')};
 if(a?.format!=='aster-performance'||a.version!==1||!Array.isArray(a.scenes)||a.scenes.length!==cast.length)fail();
 return cast.map((c,i)=>{
  const d=a.scenes[i];
  if(d?.actor!==c.id||typeof d.line!=='string'||typeof d.kana!=='string'||validLine(d.line,d.kana)||!Array.isArray(d.takes)||d.takes.length!==2)fail();
  return {line:d.line,kana:d.kana,takes:d.takes.map(q=>{
   const out={};for(const [key,[lo,hi]] of Object.entries(limits)){
    if(!Number.isFinite(q?.[key])||q[key]<lo||q[key]>hi)fail();
    out[key]=q[key]
   }
   return out
  })}
 })
}
// Punctuation keeps a kanji phrase on the same beat as its kana reading.
// If the author used different stops, distribute glyphs over speaking morae only.
function lettering(line,seq,start){
 const text=[...line],times=[];
 const groups=line.match(/[^、。…・！？!?.,「」\s]+[、。…・！？!?.,「」\s]*/gu)||[];
 const spans=[];
 for(let q of seq){
  if(q.pause)continue;
  const last=spans.at(-1);
  if(last&&last.at(-1).out===q.in)last.push(q);else spans.push([q])
 }
 function assign(chars,cues){
  for(let i=0;i<chars.length;i++){
   const idx=Math.floor(i/Math.max(1,chars.length)*cues.length);
   times.push(cues[idx]?.in??start)
  }
 }
 if(groups.length===spans.length&&groups.join('')===line){
  groups.forEach((group,n)=>{
   const chars=[...group],main=chars.filter(v=>!/[、。…・！？!?.,「」\s]/.test(v)),syll=spans[n];
   assign(main,syll);
   for(let i=main.length;i<chars.length;i++)times.push(syll.at(-1).out)
  })
 }else assign(text,seq.filter(q=>!q.pause));
 return times
}
function revealed(s,t){
 const pending=s.letters.findIndex(x=>x>t+.015);
 return pending<0?s.letters.length:pending
}
function compile(i,j,doc){
 const {wait,look,smile,pace}=doc.takes[j],start=.5+wait;
 const k=parse(doc.kana);
 while(k.length&&k.at(-1).pause)k.pop();
 const seq=[];let t=start;
 for(const part of k){
  const dt=part.units*.15/pace*(part.pause?(j?1.16:.66):1);
  seq.push({...part,in:t,out:t+dt});t+=dt
 }
 const end=t,first=seq.findIndex(q=>q.pause);
 const back=seq.find((q,n)=>n>first&&!q.pause)?.in??(start+.35*(end-start));
 const focus=clamp(back,start+.15,Math.max(start+.15,end-.15));
 const glance=i===1?1:-1;
 const off=j?(i===2?-.86:1):-.7;
 const blinks=[[.36,.43],[focus-.16,focus-.10],[end+1.52,end+1.59]];
 if(j&&wait>.52)blinks.push([start-.5,start-(i===1?.07:.39)]);
 if(i===2&&j&&wait>.42)blinks.push([.66,.74]);
 for(let t=focus+2.45;t<end-.7;t+=3.02)blinks.push([t,t+.07]);
 let smiles=i===2?(j?[[.69,1.15],[end+.56,end+.91]]:[[start+.18,focus+.06],[end+.25,end+1.04]]):
   (j?(i===0?[[end-.39,end+.83]]:[[start-.51,start-.1],[end+.3,end+1.08]]):[[end+.37,end+.63]]);
 const looks=j?[[.64,focus-.14,glance*off,1],[end+1.14,end+1.72,-glance*.33,.28]]:
   [[.62,start+.05,-glance*.55,0],[end-.15,end+1,glance,.13]];
 const sounds=[{t:.09,kind:'link'},{t:Math.max(.31,start-.22),kind:'cloth'}, {t:end+.25,kind:'ring'}];
 if(j)sounds.push({t:end+.58,kind:'echo'});
 return {i,j,letters:lettering(doc.line,seq,start),line:doc.line,kana:doc.kana,start,end,focus,blinks,smiles,looks,sounds,seq,wait,look,smile,pace}
}
function pair(i,doc){
 const takes=[compile(i,0,doc),compile(i,1,doc)];
 const length=Math.max(8,Math.ceil(Math.max(...takes.map(s=>s.end))+2.25));
 return {takes,length}
}
const peak=(list,t,r,d)=>list.reduce((p,[a,b])=>Math.max(p,pulse(t,a,b,r,d)),0);
function pose(s,t,length){
 const {i,j,focus,start,end,look,smile}=s;
 const dec=1-smooth(t,length-.71,length-.12);
 let gx=0,gy=0;
 for(const [a,b,x,y] of s.looks){
  const w=pulse(t,a,b,.09,.135)*look;
  gx+=x*w;gy+=y*w
 }
 const nod=pulse(t,start+.06,start+.13,.16,.3)+.55*pulse(t,end+.08,end+.2,.22,.4);
 const shy=j?pulse(t,Math.max(.6,start-.46),focus-.29,.37,.58):0;
 const smileBeat=peak(s.smiles,t,.14,.26);
 const closed=Math.max(peak(s.blinks,t,.067,.106),smile>=.62?peak(s.smiles,t,.095,.14):0);
 const light=smile*Math.max(.42*shy,smileBeat,.55*pulse(t,focus,end+.95,.62,.61));
 let mouth=0,v=-1,word='';
 for(const q of s.seq){
  if(t>=q.in&&t<q.out)word=q.pause?'':q.word;
  if(q.v<0||t<q.in-.04||t>q.out+.04)continue;
  const env=pulse(t,q.in+.3*(q.out-q.in),q.out-.31*(q.out-q.in),.04+(q.out-q.in)*.30,.04+(q.out-q.in)*.31);
  const val=env*[1,.46,.58,.8,.84][q.v];
  if(val>mouth){mouth=val;v=q.v}
 }
 const lean=(j?1:.28)*pulse(t,focus+.52,end+.8,.9,.92);
 const cycle=Math.sin(Math.PI*4*t/length),tilt=(i===1?1:-1);
 return {gx:dec*(gx*5.8+Math.sin(8*t)*.34),gy:dec*(gy*2.3+nod*.45),closed:dec*closed,light:light*dec,
   mouth,v,word,tilt:dec*tilt*(.029*shy+.021*lean+.008*cycle-.016*nod+.025*smileBeat*smile),
   x:dec*tilt*(10*shy-7*lean+4*cycle),y:dec*(8*nod+16*shy+3*cycle-4*smileBeat),
   push:dec*(.047*lean+.022*shy+.004*cycle),
   state:t<.48?'受信':t<start?'間':t<end?(word?'発話':'息継ぎ'):'余韻'}
}
return {cast,clamp,smooth,pulse,defaults,limits,pack,unpack,validLine,parse,pair,pose,revealed};
})();
if(typeof module!=='undefined')module.exports=Acting;
