const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s)),A=Acting,
  {cast,clamp}=A,desk=AudioDesk,root=document.body;
const icons={
 single:'M3 5H21V19H3Z',dual:'M2 5H10V19H2ZM14 5H22V19H14Z',
 mute:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9',
 speaker:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 5Q25 12 19 19',
 expand:'M4 10V4H10M14 4H20V10M20 14V20H14M10 20H4V14',
 reset:'M4 11A8 8 0 1 1 6 17M4 4V11H11',
 pen:'M4 15L16 3L21 8L9 20L3 21ZM13 6L18 11',
 next:'M9 5L16 12L9 19',restart:'M5 5V19M19 5L9 12L19 19Z',
 pause:'M6 4H10V20H6ZM14 4H18V20H14Z',play:'M6 3L20 12L6 21Z',
 loop:'M18 3L22 7L18 11M22 7H7Q3 7 3 11M6 21L2 17L6 13M2 17H17Q21 17 21 13',
 open:'M2 6H9L11 8H22V19H2ZM12 17V10M9 13L12 10L15 13',
 save:'M4 16V21H20V16M12 3V16M7 11L12 16L17 11'
};
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linejoin="round" stroke-width="1.65" fill="'+(['pause','play'].includes(k)?'currentColor':'none')+'"><path d="'+icons[k]+'"/></svg>'}
$$('[data-ic]').forEach(e=>e.innerHTML=icon(e.dataset.ic));
const press=(e,v)=>e.setAttribute('aria-pressed',!!v);
const make=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const storeKey='aster.performance.18.v1';
let docs=A.defaults(),actor=0,take=1,both=false,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,loop=true,
 rate=1,now=0,last=performance.now(),frame=0,timer,views=[],show=A.pair(0,docs[0]),available=false,remember=true;
const resources=[];
const msg=t=>{clearTimeout(timer);$('#toast').textContent=t;$('#toast').classList.add('on');timer=setTimeout(()=>$('#toast').classList.remove('on'),2400)};
try{const saved=localStorage.getItem(storeKey);if(saved)docs=A.unpack(saved)}
catch{remember=false}
function save(){
 try{localStorage.setItem(storeKey,A.pack(docs))}catch{remember=false}
 if(!remember)msg('一時保存のみです。JSONで保存できます。')
}
const letter=j=>j?'B':'A';
const stamp=n=>n.toFixed(2).padStart(5,'0');
function button(q,label,fn){const el=document.createElement('button');el.innerHTML=label;el.onclick=fn;$(q).append(el);return el}
const controls=[
 ['wait','返事の間',.01,v=>v.toFixed(2)+' s'],
 ['look','視線移動',.01,v=>Math.round(v*100)+'%'],
 ['smile','微笑み',.01,v=>Math.round(v*100)+'%'],
 ['pace','話す速さ',.01,v=>v.toFixed(2)+'×']
];
function setBars(){
 const q=docs[actor].takes[take];
 for(const [key,,,format] of controls){
  const input=$('#'+key),v=q[key];input.value=v;input.nextElementSibling.value=format(v);
  input.style.setProperty('--pct',100*(v-input.min)/(input.max-input.min)+'%')
 }
}
function initControls(){
 cast.forEach((c,i)=>{
  const b=button('#cast','<canvas width="240" height="254"></canvas><b>'+c.en+'</b>',()=>{actor=i;build();start()});
  b.setAttribute('aria-label',c.name);b.title=c.name+'　'+c.role;
  const {portrait,r}=resources[i],w=492;
  const ctx=b.firstChild.getContext('2d');
  ctx.drawImage(portrait,r.x-w/2,r.y-236,w,520,0,0,240,254)
 });
 for(let j=0;j<2;j++)button('#choices','',()=>{take=j;build();if(playing||!both)start()});
 for(const [key,label,step] of controls){
  const [lo,hi]=A.limits[key],l=document.createElement('label');
  l.innerHTML=label+'<input aria-label="'+label+'" type="range" min="'+lo+'" max="'+hi+'" step="'+step+'" id="'+key+'"><output></output>';
  $('#sliders').append(l);
  l.firstElementChild.oninput=e=>{
   docs[actor].takes[take][key]=+e.target.value;setBars();recalc();desk.hush();draw()
  };
  l.firstElementChild.onchange=save
 }
 for(const n of [.25,.5,1,1.5]){
  const e=button('.speed',n+'×',()=>{rate=n;$$('.speed button').forEach(b=>press(b,b===e))});
  press(e,n===rate)
 }
 $('#reset').onclick=()=>{docs[actor].takes[take]=A.defaults()[actor].takes[take];setBars();recalc();save();start();msg('TAKE '+letter(take)+' の演技を初期値に戻しました')};
}
function recalc(){
 show=A.pair(actor,docs[actor]);now=Math.min(show.length,now);
 $('#time').max=show.length;$('#clock small').textContent='/ '+show.length.toFixed(2);
 plot()
}
function view(j){
 const a=$('#plate').content.firstElementChild.cloneNode(true),q=s=>a.querySelector(s),c=cast[actor];
 a.dataset.j=j;a.setAttribute('aria-label',c.name+'　テイク'+letter(j));
 q('.bug b').textContent='TAKE '+letter(j);q('.bug span').textContent=c.takes[j][1];
 q('.topright span').textContent='CH. 0'+(actor+1)+' / 23:59';
 q('.ident b').textContent='CAST 0'+(actor+1);
 q('h2').textContent=c.en;q('.surname').textContent=c.last;
 q('.station').textContent=c.role+'　/　'+c.loc;
 q('.speaker b').textContent=c.name;q('.speaker small').textContent=c.en+' '+c.last;
 q('.spectrum').innerHTML='<i></i>'.repeat(19);
 const p=q('p');if([...docs[actor].line].length>21)a.classList.add('extended');p.classList.toggle('long',docs[actor].line.length>21);
 const chars=[...docs[actor].line].map(l=>{const e=document.createElement('span');e.textContent=l;p.append(e);return e});
 p.setAttribute('aria-label',docs[actor].line);
 $('#monitor').insertBefore(a,$('#cineBar'));
 return {a,j,q,chars,canvas:q('canvas'),ctx:q('canvas').getContext('2d',{alpha:false}),wave:Array.from(q('.spectrum').children),state:q('.readout b'),vowel:q('.readout small'),lit:-1}
}
function build(){
 const c=cast[actor];
 root.style.setProperty('--a',c.color);root.style.setProperty('--act',take?'var(--b)':'var(--warm)');
 $('#scene').textContent=c.scene;
 $('#monitor').classList.toggle('split',both);press($('#solo'),!both);press($('#compare'),both);
 $$('#cast button').forEach((e,i)=>press(e,i===actor));
 $$('#choices button').forEach((e,j)=>{
  const [line,label,tip]=c.takes[j];e.innerHTML='<b>'+letter(j)+'</b><span><small>'+label+'</small>'+line+'</span>';e.title=tip;press(e,j===take)
 });
 $('#laneId').textContent='TAKE '+letter(take);$('#which').textContent='TAKE '+letter(take);
 views.forEach(v=>v.a.remove());views=(both?[0,1]:[take]).map(view);
 setBars();recalc();size();intro()
}
function intro(){
 for(const {a} of views){a.classList.remove('flash');void a.offsetWidth;a.classList.add('flash')}
}
function size(){
 for(const v of views){
  const {width,height}=v.a.getBoundingClientRect();
  const dpr=Math.min(window.devicePixelRatio||1,2,1860/width,1300/height);
  v.canvas.width=Math.max(1,Math.round(width*dpr));v.canvas.height=Math.max(1,Math.round(height*dpr))
 }
 plot();draw()
}
function plot(){
 const canvas=$('#timeline'),w=canvas.clientWidth,h=canvas.clientHeight;
 if(!w||!h)return;
 const d=Math.min(2,window.devicePixelRatio||1.5),g=canvas.getContext('2d');
 canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);g.scale(d,d);
 const L=show.length,s=show.takes[take],u=w/L,row=h/6,x=t=>t*u;
 g.font='10px "DM Mono", monospace';g.textBaseline='middle';
 const skip=Math.max(1,Math.ceil(L*33/w));
 for(let k=1;k<=5;k++){
  g.fillStyle=k%2?'#16253c72':'#0f1c3277';g.fillRect(0,k*row+1,w,row-2);
  g.fillStyle='#22324879';g.fillRect(0,(k+1)*row-1,w,1)
 }
 for(let k=0;k<=L*5;k++){
  const major=k%5===0,f=x(k/5);
  g.fillStyle=major?'#607b995a':'#465e7b78';g.fillRect(Math.round(f),row*(major?.77:.86),1,major?h:.16*row);
  if(k%(skip*5)===0&&(f<w-21||k===L*5)){
   g.fillStyle='#98b1ce';g.textAlign=k===L*5?'right':'left';g.fillText(String(k/5).padStart(2,'0')+'s',f,.39*row)
  }
 }
 function block(a,b,lane,col,label,amp=1){
  const xx=x(a),ww=Math.max(2,x(b-a)),yy=row*(lane+.5),hh=Math.max(3,(row-5)*(.45+.55*amp));
  g.globalAlpha=.23+.77*amp;
  g.fillStyle=col+'42';g.fillRect(xx,yy-hh/2,ww,hh);
  g.fillStyle=col;g.fillRect(xx,yy-hh/2,2,hh);g.fillRect(xx+ww-1,yy-hh/2,1,hh);
  if(ww>56&&row>18){g.font='10px sans-serif';g.textAlign='left';g.fillText(label,xx+7,yy)}
  g.globalAlpha=1
 }
 const diamond=(t,l,col,size=3.3)=>{
  g.fillStyle=col;g.save();g.translate(x(t),row*(l+.5));g.rotate(.7854);g.fillRect(-size,-size,size*2,size*2);g.restore()
 };
 s.looks.forEach(([a,b,dir,down])=>block(a,b,1,'#7edfff',down>.5?'伏し目':dir<0?'左へ':'右へ',s.look));
 s.blinks.forEach(([a,b])=>{block(a-.05,b+.07,2,'#b8a4fe','閉眼');diamond((a+b)*.5,2,'#cbb8ff',2.4)});
 s.smiles.forEach(([a,b])=>{block(a,b,3,'#ff9fba','微笑み',s.smile);if(s.smile>=.62)block(a,b,2,'#b8a4fe','閉眼')});
 if(s.wait>.01)block(.5,s.start,4,'#8196b1','間');
 for(const q of s.seq)if(q.v>=0){
  const p=x(q.in),v=x(q.out-q.in),n=Math.max(1,Math.floor(v/3));
  for(let k=0;k<n;k++){
   const hh=(row-3)*[1,.46,.58,.8,.84][q.v]*(.33+.67*Math.sin((k+.5)*Math.PI/n));
   g.fillStyle='#62edc9';g.fillRect(p+k*v/n,row*4.5-hh/2,Math.min(2,v/n),hh)
  }
 }
 s.sounds.forEach(q=>diamond(q.t,5,'#ffd48b'));
 g.fillStyle=take?'#80edff35':'#ffcf9035';g.fillRect(x(s.start),row,1,h-row);
 if(both){
  const other=show.takes[1-take];g.fillStyle=take?'#ffd28c':'#80edff';
  g.fillRect(x(other.start),row*5-2,x(other.end-other.start),1.6)
 }
}
function draw(){
 if(!available)return;
 for(const v of views){
  const s=show.takes[v.j],p=A.pose(s,now,show.length);
  Theatre.render(v.ctx,resources[actor],cast[actor].color,p,now,show.length,{split:both,clean:root.classList.contains('clean')});
  const lit=A.revealed(s,now);
  if(lit!==v.lit){
   v.lit=lit;
   v.chars.forEach((e,i)=>e.classList.toggle('lit',i<lit))
  }
  if(v.state.textContent!==p.state)v.state.textContent=p.state;
  const tone=p.v<0?'—':'AIUEO'[p.v];if(v.vowel.textContent!=='LIP / '+tone)v.vowel.textContent='LIP / '+tone;
  v.wave.forEach((e,i)=>e.style.transform='scaleY('+(.10+(.09+p.mouth)*Math.abs(Math.sin(.75*i+now*10)*Math.sin(i*2.4-now*7)))+')')
 }
 $('#clock span').textContent=stamp(now);$('#needle').style.left=(100*now/show.length)+'%';$('#time').value=now
}
function setPlay(flag){
 if(flag&&now>=show.length)now=0;
 playing=flag;last=performance.now();desk.play(flag&&!document.hidden);
 $('#play').innerHTML=$('#cinePlay').innerHTML='<i data-ic="transport">'+icon(playing?'pause':'play')+'</i>';
 $('#play').setAttribute('aria-label',playing?'一時停止':'再生');
 cancelAnimationFrame(frame);if(flag&&!document.hidden)frame=requestAnimationFrame(tick);
 draw()
}
function tick(t){
 const before=now,dt=Math.max(0,(t-last)/1000)*rate;last=t;
 now+=dt;
 if(now>=show.length){
  if(!loop){now=show.length;setPlay(false);return}
  now%=show.length;intro()
 }
 if(dt<.25)for(const cue of show.takes[take].sounds){
  if((before<=now?cue.t>before&&cue.t<=now:cue.t>before||cue.t<=now))desk.cue(cue.kind,actor,take)
 }
 draw();frame=requestAnimationFrame(tick)
}
function start(){desk.hush();now=0;setPlay(true)}
function switchView(b){both=b;build()}
function cine(next){
 root.classList.toggle('cine',next);root.classList.remove('clean');press($('#clear'),false);$('#clear').textContent='表示を隠す';
 size()
}
let prior,pending;
function edit(){
 prior=playing;setPlay(false);
 $('#editing').textContent=cast[actor].name+'　/　テイク A・B 共通';
 $('#line').value=docs[actor].line;$('#kana').value=docs[actor].kana;
 $('#error').textContent='';pending=null;$('#confirm').hidden=true;$('#dialog').showModal()
}
function applyEdit(){
 save();prior=true;now=0;build();$('#dialog').close()
}
function connect(){
 $('#play').onclick=$('#cinePlay').onclick=()=>setPlay(!playing);
 $('#loop').onclick=()=>{loop=!loop;press($('#loop'),loop)};
 $('#restart').onclick=()=>{start();intro()};
 $('#compare').onclick=()=>switchView(true);$('#solo').onclick=()=>switchView(false);
 $('#time').oninput=e=>{now=+e.target.value;setPlay(false)};
 $('#time').onpointerdown=()=>setPlay(false);
 $('#audio').onclick=async()=>{
  try{
   const v=await desk.toggle(playing);
   press($('#audio'),v);$('#audio i').innerHTML=icon(v?'speaker':'mute');$('#audio span').textContent=v?'ON':'OFF';
   msg(v?'BGM ＋ 効果音　/　TAKE '+letter(take):'サウンド OFF')
  }catch{msg('この環境では音を再生できません')}
 };
 $('#cine').onclick=()=>cine(true);$('#exit').onclick=()=>cine(false);
 $('#clear').onclick=()=>{let v=root.classList.toggle('clean');press($('#clear'),v);$('#clear').textContent=v?'表示を戻す':'表示を隠す';draw()};
 $('#editor').onclick=edit;
 $('#dialog').onclose=()=>setPlay(prior);
 $('#close').onclick=()=>$('#dialog').close();
 $('#original').onclick=()=>{$('#line').value=cast[actor].line;$('#kana').value=cast[actor].kana;$('#error').textContent=''};
 $('#form').onsubmit=e=>{
  e.preventDefault();
  const line=$('#line').value.trim(),kana=$('#kana').value.trim();
  const err=A.validLine(line,kana);
  if(err){$('#error').textContent=err;return}
  Object.assign(docs[actor],{line,kana});applyEdit()
 };
 $('#export').onclick=()=>{
  const link=document.createElement('a');
  const line=$('#line').value.trim(),kana=$('#kana').value.trim();
  const err=A.validLine(line,kana);if(err){$('#error').textContent=err;return}
  const data=A.pack(docs.map((d,i)=>i===actor?{...d,line,kana}:d));
  const url=URL.createObjectURL(new Blob([data],{type:'application/json'}));
  link.href=url;link.download='ASTER-Performance-v1.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),4000)
 };
 $('#import').onclick=()=>{$('#file').value='';$('#file').click()};
 $('#file').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  pending=null;$('#confirm').hidden=true;$('#error').textContent='';
  try{
   if(file.size>65536)throw Error();
   pending=A.unpack(await file.text());$('#confirm').hidden=false;
   $('#replace').focus()
  }catch{$('#error').textContent='読み込めませんでした。PERFORMANCE v1 のJSONを指定してください。'}
 };
 $('#replace').onclick=()=>{if(pending){docs=pending;applyEdit();msg('3人分の演技データを読み込みました')}};
 document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing||$('#dialog').open)return;
  if(e.target.matches('input')&&e.key.startsWith('Arrow'))return;
  if(e.key===' '&&e.target.matches('button:focus-visible')&&e.target.id!=='play')return;
  switch(e.key.toLowerCase()){
   case ' ':setPlay(!playing);break;
   case 'r':start();intro();break;
   case 'c':switchView(!both);break;
   case 'f':cine(!root.classList.contains('cine'));break;
   case 'm':$('#audio').click();break;
   case 'escape':cine(false);break;
   case 'arrowleft':case 'arrowright':now=clamp(now+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?.5:1/60),0,show.length);setPlay(false);break;
   default:return
  }
  e.preventDefault()
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);desk.play(false)}else if(playing)setPlay(true)});
 new ResizeObserver(size).observe($('#monitor'));
 new ResizeObserver(plot).observe($('.plot'));
 document.fonts.ready.then(plot)
}
async function boot(){
 async function load(name){
  const im=new Image();im.src=media.art[name];await im.decode();return im
 }
 resources.push(...await Promise.all(cast.map(async(c,i)=>Theatre.prep(make,...await Promise.all([c.id+'-portrait',c.id+'-smile',c.bg].map(load)),i))));
 initControls();available=true;build();connect();setPlay(playing);$('.load').remove()
}
boot().catch(e=>{$('.load').textContent='素材を読み込めませんでした。ページを再読み込みしてください。';console.error(e)});
