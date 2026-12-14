const $=q=>document.querySelector(q),$$=q=>Array.from(document.querySelectorAll(q)),F=Film,body=document.body;
const make=(width,height)=>Object.assign(document.createElement('canvas'),{width,height});
const icons={
 screen:'M2 4H22V18H2ZM9 21H15',dual:'M2 5H22V19H2ZM12 2V22',
 tune:'M3 6H8M13 6H21M3 12H14M19 12H21M3 18H5M10 18H21M8 4H13V8H8ZM14 10H19V14H14ZM5 16H10V20H5Z',
 mute:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9',sound:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 5Q25 12 19 19',
 full:'M4 10V4H10M14 4H20V10M20 14V20H14M10 20H4V14',
 prev:'M4 5V19M19 5L8 12L19 19Z',next:'M20 5V19M5 5L16 12L5 19Z',
 pause:'M6 4H10V20H6ZM14 4H18V20H14Z',play:'M6 3L20 12L6 21Z',
 loop:'M18 3L22 7L18 11M22 7H7Q3 7 3 11M6 21L2 17L6 13M2 17H17Q21 17 21 13',
 sub:'M2 4H22V20H2ZM5 12H10M13 12H19M5 16H19',
 reset:'M4 11A8 8 0 1 1 6 17M4 4V11H11',open:'M2 6H9L11 8H22V19H2ZM12 17V10M9 13L12 10L15 13',save:'M4 16V21H20V16M12 3V16M7 11L12 16L17 11'
};
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-linejoin="round" stroke-width="1.7" fill="'+(['pause','play'].includes(k)?'currentColor':'none')+'"><path d="'+icons[k]+'"/></svg>'}
$('#iris').innerHTML=Array.from({length:6},(_,i)=>'<path transform="rotate('+60*i+')" d="M-2 -18 A18 18 0 0 1 13 -12 L1 -10 L-10 -2Z"/>').join('');
$$('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
const set=(q,key)=>$(q).setAttribute('aria-pressed',!!key);
const num=n=>String(n).padStart(2,'0'),tc=n=>'00:'+num(Math.floor(n/24))+':'+num(n%24);
const key='aster.lens.v1',audio=new Audio(media.audio.lens),total=F.duration*F.fps;
audio.preload='auto';audio.volume=.78;
let doc=F.clean(),active=-1,mode='film',at=0,speed=1,running=false,sub=true,sound=false,loop=true,alone=-1,side='from',
 prevMS=0,frameId=0,lastDraw=-1,painter,tag='CPU',message,quiet,pending,lastSpoken,ready=false,saved=true;
const notes=['礼華から澪へ。ピントを送る時刻を変えて、返事との間を見比べます。','窓の向こうの地球を観測図に切り替え、アステル灯台を追います。','赤い磁気嵐が迫る海峡へ。前後を「直結」にすると、地球から港まで一息で降下します。','地図の金色の点を、次のカットの灯台と同じ場所に運びます。','閃光を挟み、地図から実景へ。ズームを戻すと波と船が見えてきます。','澪が目を伏せる一瞬。寄り始めと視線が戻る瞬間を合わせます。','差し出されたイヤホンへ視線を誘導。光のリズムを音に引き継ぎます。','遠景に戻り、三つの光と余韻を残します。'];
const isSmall=()=>matchMedia('(max-width:680px) and (orientation:portrait), (max-width:630px) and (min-height:551px)').matches;
function toast(msg){
 $('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(message);
 message=setTimeout(()=>$('#toast').classList.remove('show'),2450)
}
try{let raw=localStorage.getItem(key);if(raw)doc=F.read(raw)}catch{saved=false}
function persist(){
 try{localStorage.setItem(key,F.json(doc))}catch{saved=false}
 if(!saved)toast('この環境では「台本を保存」で持ち出せます')
}
function loadPicture(url){const img=new Image();img.src=url;return img.decode().then(()=>img)}
function size(){
 const view=$('#viewer');
 const free=view.clientHeight-(isSmall()?$('#mobileSub').offsetHeight:0);
 view.style.setProperty('--vw',Math.max(1,Math.floor(free*16/9))+'px');
 const w=Math.min(1760,Math.ceil($('.frame').clientWidth*Math.min(1.75,devicePixelRatio||1)/16)*16);
 for(let e of [$('#final'),$('#base')]){
  if(w&&w!==e.width){e.width=w;e.height=w*9/16}
 }
 draw(true)
}
function draw(force=false){
 if(!ready)return;
 const n=F.frame(at);if(!force&&n===lastDraw)return;
 lastDraw=n;
 const time=n/24,k=F.ix(time);
 if(active!==k){
  active=k;
  const [,start,name,setup]=F.cuts[k],ord=num(k+1);
  $('#shotNo').textContent=ord;$('#place').textContent=name;
  $('#bug span').textContent='CUT '+ord+'    /    '+setup;
  $('#now span').textContent=ord+'　'+name;$('#now em').textContent=setup;
  $$('#strip button').forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
  $('#editCut').textContent='CUT '+ord+'    /    '+setup;
  $('aside h2').textContent=name;$('#hint').textContent=notes[k];
  side='from';panel();
 $('#takeName').textContent=name;$('#method').textContent=setup;
  $('#brief').textContent=notes[k];
 }
 const cmp=mode==='compare',width=cmp?768:($('#final').width>1130?1152:832);
 const small=isSmall(),opts={width,sub:sub&&!small,inspect:mode==='edit'&&!running};
 const s=painter.draw($('#final'),time,doc,opts);
 if(cmp)painter.draw($('#base'),time,doc,{...opts,raw:true});
 const line=s.line;
 if(lastSpoken!==line||force){
  lastSpoken=line;
  const zone=$('#mobileSub');zone.replaceChildren();
  if(line&&small&&sub){
   const who=Acting.cast[line[2]],el=document.createElement('b');
   el.textContent=who.name+'　/　'+who.en;el.style.color=who.color;
   zone.append(el,document.createTextNode(line[3]))
  }
 }
 $('#metric').textContent=$('#ratio').textContent=Math.round(s.k*100)+'%';
 $('#render').textContent=s.geo?tag:'2D';
 $('#tag').textContent=s.geo?'ATLAS    /    A07':'ASTER    /    16:9';
 $('#meter').style.setProperty('--pct',100*n/(total-1)+'%');
 $('#time').value=n;$('#clock b').textContent=tc(n)
}
function sync(force=false){
 if(!running||!sound||document.hidden){audio.pause();return}
 audio.playbackRate=speed;
 if(Number.isFinite(audio.duration)&&(force||Math.abs(audio.currentTime-at)>.155))audio.currentTime=at;
 if(audio.paused)audio.play().catch(e=>{
  if(e.name!=='AbortError'&&sound){sound=false;audioLook();toast('音を開始できません。サウンドをもう一度押してください。')}
 })
}
function state(){
 const k=running?'pause':'play';
 $('#audition').innerHTML='<i data-icon="button">'+icon(alone>=0&&running?'pause':'play')+'</i>'+(alone>=0&&running?'カット停止':'カット再生');
 $('#play').innerHTML=$('#tplay').innerHTML='<i data-icon="button">'+icon(k)+'</i>';
 $('#play').setAttribute('aria-label',running?'一時停止':'再生');
 $('#play').title=(running?'一時停止':'再生')+'（Space）';
 body.classList.toggle('pause',!running);$('#audition').classList.toggle('lit',alone!==-1&&running)
}
function tick(ms){
 if(!running||document.hidden)return;
 const dt=Math.max(0,ms-prevMS)/1000*speed;prevMS=ms;
 at+=dt;
 const stop=alone===-1?36:F.end(alone),from=alone===-1?0:F.cuts[alone][1];
 if(at>=stop){
  if(loop||alone>=0){at=Math.max(Math.ceil(from*24)/24,from+(at-stop)%(stop-from));sync(true)}
  else{at=35+23/24;play(false);return}
 }
 draw();if(sound)sync();frameId=requestAnimationFrame(tick)
}
function play(on,which=-1){
 cancelAnimationFrame(frameId);
 alone=which;running=on;
 if(on&&F.frame(at)===total-1&&which<0)at=0;
 prevMS=performance.now();state();draw(true);sync(true);
 if(on&&!document.hidden)frameId=requestAnimationFrame(tick)
}
function go(t,run=false,which=-1){
 at=Motion.clamp(t,0,(total-1)/24);
 play(run,which)
}
function shot(i,run=mode!=='edit'){
 i=(i+8)%8;go(Math.ceil(F.cuts[i][1]*24)/24,run)
}
function shift(d){go((F.frame(at)+d)/24)}
function audioLook(){
 set('#audio',sound);$('#audio i').innerHTML=icon(sound?'sound':'mute');$('#audio span').textContent=sound?'ON':'OFF'
}
function view(target){
 const before=mode;mode=target;
 for(const k of ['compare','edit','film'])set('#'+k,k===mode);
 body.classList.toggle('edit',mode==='edit');
 $('#adjust').hidden=mode!=='edit';$('.scope').hidden=mode==='compare';
 $('#divider').hidden=$('#base').hidden=mode!=='compare';
 if(mode==='edit')play(false);
 else if(before==='edit')alone=-1;
 size()
}
function wake(){
 body.classList.remove('quiet');clearTimeout(quiet);
 if(body.classList.contains('cine')&&running)quiet=setTimeout(()=>body.classList.add('quiet'),2400)
}
let oldMode;
function theatre(enable){
 if(enable){oldMode=mode;view('film')}
 body.classList.toggle('cine',enable);
 if(!enable)view(oldMode||'film');
 wake();size();window.scrollTo(0,0)
}
function tracks(){
 for(const [i,[,t,jp,en]] of F.cuts.entries()){
  const b=document.createElement('button');b.type='button';
  b.innerHTML='<img alt="" src="'+media.thumb[i]+'"><span>'+num(i+1)+'</span><b>'+jp+'</b>';
  b.title=jp+'　/　'+en;b.onclick=()=>shot(i);$('#strip').append(b);
  if(i){const tick=document.createElement('strong');tick.style.left=t/36*100+'%';$('#meter').append(tick)}
 }
 const split=$('#split');
 split.oninput=()=>$('.frame').style.setProperty('--split',split.value+'%');
 $('#time').onpointerdown=()=>play(false);
 $('#time').oninput=e=>go(+e.target.value/24);
 for(const k of ['compare','edit','film'])$('#'+k).onclick=()=>view(mode===k?'film':k);
 $('#play').onclick=$('#tplay').onclick=()=>{play(!running);wake()};
 $('#next').onclick=()=>shot(active+1);$('#prev').onclick=()=>shot(active-1);
 $('#speed').onchange=e=>{speed=+e.target.value;sync(true)};
 $('#audio').onclick=()=>{sound=!sound;audioLook();sync(true);toast(sound?'BGM ＋ 効果音　ON':'サウンド OFF')};
 $('#loop').onclick=()=>{loop=!loop;set('#loop',loop);if(alone>=0){alone=-1;state()}toast(loop?'全編ループ':'最後のカットで停止')};
 $('#sub').onclick=$('#tsub').onclick=()=>{sub=!sub;set('#sub',sub);set('#tsub',sub);draw(true)};
 $('#cinema').onclick=()=>theatre(true);$('#exit').onclick=()=>theatre(false);
 $('#viewer').onpointermove=wake;$('#viewer').onpointerdown=wake;
 $('#viewer').onclick=e=>{
  if(body.classList.contains('cine')&&e.target.tagName==='CANVAS'){play(!running);wake()}
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){cancelAnimationFrame(frameId);audio.pause()}
  else if(running)play(true,alone)
 });
 document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||$('#confirm').open)return;
  if(e.target.matches('select,input')&&e.key!=='Escape'&&e.key!==' ')return;
  if(e.key===' '&&e.target.matches('button:focus-visible')&&e.target.id!=='play')return;
  switch(e.key.toLowerCase()){
   case ' ':play(!running);wake();break;
   case 's':$('#sub').click();break;
   case 'm':$('#audio').click();break;
   case 'f':theatre(!body.classList.contains('cine'));break;
   case 'c':if(!body.classList.contains('cine'))$('#compare').click();break;
   case 'arrowright':e.shiftKey?shot(active+1):shift(1);break;
   case 'arrowleft':e.shiftKey?shot(active-1):shift(-1);break;
   case 'escape':if(body.classList.contains('cine'))theatre(false);else view('film');break;
   default:if(/^[1-8]$/.test(e.key))shot(Number(e.key)-1);else return
  }
  e.preventDefault()
 })
}
const fields=['ズーム','横位置','縦位置','光量','ピント送り'];
function panel(){
 if(active<0)return;
 const q=doc[active],vals=[...q[side],q.light,q.focus];
 set('#from',side==='from');set('#to',side==='to');
 $$('#bars input').forEach((e,i)=>{
  e.parentNode.hidden=i===4&&active!==0;
  e.value=vals[i];e.nextElementSibling.value=vals[i]+'%'
 });
 for(const k of ['curve','transition'])$('#'+k).value=q[k];
 $('#transition').disabled=active===0
}
function mark(k){
 const i=active,t=k==='from'?Math.ceil(F.cuts[i][1]*24):Math.ceil(F.end(i)*24)-1;
 go(t/24);side=k;panel()
}
function settings(){
 $('#close').onclick=()=>view('film');
 for(const k of ['from','to'])$('#'+k).onclick=()=>mark(k);
 fields.forEach((label,i)=>{
  const wr=document.createElement('label'),[lo,hi]=[...F.bounds,[0,150],[0,100]][i];
  wr.innerHTML=label+'<input aria-label="'+label+'" type="range" min="'+lo+'" max="'+hi+'" step="1"><output></output>';
  $('#bars').append(wr);
  const el=wr.firstElementChild;
  el.oninput=()=>{
   const v=+el.value;
   if(i<3){const n=side==='from'?Math.ceil(F.cuts[active][1]*24):Math.ceil(F.end(active)*24)-1;if(F.frame(at)!==n||running)mark(side)}else if(running)play(false);
   const q=doc[active];
   if(i<3)q[side][i]=v;else q[i===3?'light':'focus']=v;
   panel();draw(true)
  };
  el.onchange=persist
 });
 for(const [k,dict] of Object.entries({curve:F.curves,transition:F.styles})){
  for(const [v,t] of Object.entries(dict))$('#'+k).add(new Option(t,v));
  $('#'+k).onchange=e=>{doc[active][k]=e.target.value;persist();draw(true)}
 }
 $('#reset').onclick=()=>{doc[active]=F.clean()[active];persist();panel();draw(true);toast('このカットの初期値に戻しました')};
 $('#audition').onclick=()=>{
  if(running&&alone>=0){play(false);return}
  go(Math.ceil(F.cuts[active][1]*24)/24,true,active);toast('選択カットをループ再生')
 };
 $('#export').onclick=()=>{
  const url=URL.createObjectURL(new Blob([F.json(doc)],{type:'application/json'})),a=document.createElement('a');
  a.download='ASTER-Lens-v1.json';a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),4200)
 };
 $('#import').onclick=()=>{play(false);$('#file').value='';$('#file').click()};
 $('#file').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  try{
   if(file.size>65536)throw Error();pending=F.read(await file.text());$('#confirm').showModal()
  }catch{toast('読込失敗。LENS v1 の撮影台本を指定してください')}
 };
 $('#replace').onclick=()=>{doc=pending;$('#confirm').close();panel();persist();draw(true);toast('撮影台本を読み込みました')};
 $('#cancel').onclick=()=>$('#confirm').close()
}
async function init(){
 const art={};await Promise.all(Object.entries({...media.art,...media.atlas}).map(async([id,url])=>art[id]=await loadPicture(url)));
 const map=atlasRenderer(art,make,on=>{tag=on?'GL 2':'CPU'});
 painter=Lens(make,art,map);tracks();settings();ready=true;
 new ResizeObserver(size).observe($('#viewer'));
 window.addEventListener('resize',size);
 size();panel();$('#wait').hidden=true;document.fonts.ready.then(()=>draw(true));
 play(!matchMedia('(prefers-reduced-motion: reduce)').matches)
}
init().catch(e=>{$('#wait').hidden=false;$('#wait').textContent='素材の読み込みに失敗しました。再読み込みしてください。';console.error(e)});
