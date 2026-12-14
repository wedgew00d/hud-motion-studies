(async()=>{
const $=id=>document.getElementById(id),$$=sel=>Array.from(document.querySelectorAll(sel));
const {items,byId,categories,palette}=Archive,storeKey='hud.motion168.v1';
let raw={};try{raw=JSON.parse(localStorage.getItem(storeKey))}catch{}
const s=Studio.start(raw,matchMedia('(prefers-reduced-motion: reduce)').matches);
const current=()=>s.pair[s.active],item=()=>byId[current().id],A=()=>s.pair[0];
const num=(n,l=2)=>String(Math.floor(n)).padStart(l,'0'),pref=()=>s.saved[current().id];
const canvases=[$('view0'),$('view1')],views=$$('.view'),art={},scopes=[];
let fav=false,page='viewer',more=false,big=false,last=0,raf,cache='',stamp=0,perf=0,toaster,loaded=false;
const ping=msg=>{clearTimeout(toaster);$('notice').textContent=msg;$('notice').hidden=false;toaster=setTimeout(()=>$('notice').hidden=true,2300)};
const save=()=>{try{localStorage.setItem(storeKey,Studio.serialize(s));return true}catch{ping('保存に失敗しました。JSONで書き出せます');return false}};
function make(tag,cls){const el=document.createElement(tag);if(cls)el.className=cls;return el}
function svg(el,n){el.innerHTML=icon(n)}
for(const el of $$('[data-icon]'))svg(el,el.dataset.icon);
const bind=(id,action)=>$(id).addEventListener('click',action);
function pressed(el,on,cl='on'){el.classList.toggle(cl,on);el.setAttribute('aria-pressed',on)}
function gotoPage(target){
 page=target;document.body.dataset.page=page;
 for(let b of $$('#mobile button'))pressed(b,b.dataset.page===page);
 cache=''
}
for(let b of $$('#mobile button'))b.onclick=()=>gotoPage(b.dataset.page);
gotoPage('viewer');
const root='https://wedgew00d.github.io/hud-motion-studies/';
const srcRoot='https://github.com/wedgew00d/hud-motion-studies/blob/2ed8f0a925fb2fddb5df3b3b11c7e9e92235afba/';
for(let [i,cat] of ['すべてのカテゴリ',...categories].entries())$('category').add(new Option(cat,i-1));
let latest=false;
const additions=items.filter(f=>f.recent);
function showNew(on){
 latest=on;
 $('category').value=-1;$('search').value='';fav=false;
 list();$('results').scrollTop=0
}
bind('latest',()=>showNew(!latest));
function newTour(){
 showNew(true);s.compare=false;s.active=0;s.reel=null;startTour()
}
bind('newTour',newTour);
function list(){
 const area=$('results'),a=Studio.find($('search').value,Number($('category').value),fav?s.liked:null).filter(f=>!latest||f.recent);
 pressed($('latest'),latest);
 $('count').textContent=num(a.length);$('tiles').disabled=!a.length;$('tour').disabled=!a.length&&!s.reel;
 area.replaceChildren();pressed($('favOnly'),fav,'marked');
 if(!a.length){
   let d=make('div','empty');d.innerHTML=(fav&&!s.liked.length?'☆ でお気に入りに追加できます':'条件に合う演出はありません')+'<br><button>すべて表示</button>';
   d.querySelector('button').onclick=()=>showNew(false);area.append(d);return
 }
 for(let f of a){
  const b=make('button','entry');b.dataset.id=f.id;
  b.innerHTML='<img alt="" decoding="async"><span><b>'+f.name+'</b><small>'+f.study+' / '+f.title+'</small></span>'+(s.liked.includes(f.id)?'<i class="flag">★</i>':'');
  b.querySelector('img').src=media.thumb[f.id];
  b.title=f.en+' ・ '+categories[f.cat];
  b.onclick=()=>{s.reel=null;Studio.choose(s,f.id);gotoPage('viewer');refresh();if(s.playing&&!s.compare)last=performance.now()};
  area.append(b)
 }
 selected()
}
function selected(){
 for(let el of $$('.entry'))pressed(el,el.dataset.id===current().id,'sel');
 pressed($('pin'),s.liked.includes(current().id),'marked')
}
$('search').oninput=$('category').onchange=()=>{list();$('results').scrollTop=0};
bind('favOnly',()=>{fav=!fav;list()});
bind('pin',()=>{
 let k=current().id;
 if(s.liked.includes(k))s.liked=s.liked.filter(x=>x!==k);else s.liked.push(k);
 save();list();selected()
});
function waveform(f){
 const w=4*Studio.length(s), vals=new Float32Array(w);
 for(const [i,start] of f.cues.entries()){
   const a=peaks[Archive.sample(f,i,current().route)];
   for(let j=0;j<a.length && start*4+j<Math.min(w,4*f.frames);j++)vals[start*4+j]+=a[j]
 }
 const peak=Math.max(1,...vals);
 let d='';
 for(let j=0;j<w;j++){
  const h=Math.pow(vals[j]/peak,.59)*14;
  if(h>.2)d+='M'+j+' '+(15-h).toFixed(1)+'v'+(2*h).toFixed(1)
 }
 return '<svg aria-hidden="true" viewBox="0 0 '+w+' 30"  preserveAspectRatio="none"><path stroke="currentColor" stroke-width="1.05" d="'+d+'"/></svg>'
}
function audioRow(){
 const name=$('cueButton');if(!name)return;
 name.innerHTML=icon(s.muted?'mute':'sound')+(item().score?'原曲':'効果音');pressed(name,!s.muted);$('cueBand').classList.toggle('silent',s.muted)
}
const colors=['#79b9ff','#5bdcc5','#b09aff','#ffaf71'];
function newTrack(f,opt,i){
 if(f.id==='lens')return [
  [0,864,[140,226,327,423,524,634,759]],[0,140,[54,67,80]],
  [0,864,f.chapters.map(v=>v[2])],[0,864,Film.lines.map(v=>Math.round(v[0]*24))]
 ][i];
 if(f.takes){
  const s=actingTiming[f.actor].takes[opt.take],tick=x=>Math.round(x*24);
  if(i===1)return [0,f.frames,[s.start,s.focus,s.end,...s.blinks.map(a=>a[0])].map(tick)];
  if(i===2)return [0,f.frames,[tick(s.start),tick(s.end)]]
 }
 return [0,f.frames,f.chapters.map(v=>v[i%2?2:0]).filter(v=>v>0)]
}
const actingTiming=Acting.defaults().map((d,i)=>Acting.pair(i,d));
function tracks(){
 const f=item(),opt=current(),total=Studio.length(s);
 const steps=$('chapters');steps.hidden=!f.score;steps.replaceChildren();
 steps.style.gridTemplateColumns=f.score?'repeat('+f.chapters.length+',1fr)':'';
 const map=f.id==='theater';
 $('takes').hidden=!f.takes;
 if(f.takes)for(const [i,b] of $$('#takes .branches button').entries()){
  b.textContent=f.takes[i];pressed(b,i===opt.take);b.onclick=()=>{opt.take=i;refresh()}
 }
 document.body.classList.toggle('latestClip',!!f.recent);
 document.body.classList.toggle('cinema',f.id==='lens');
 $('route').hidden=$('danger').parentElement.hidden=!map;
 document.body.classList.toggle('theater',map);
 if(map)for(const [i,b] of $$('#route button').entries()){
  pressed(b,i===opt.route);b.onclick=()=>{if(opt.route!==i){opt.route=i;refresh()}}
 }
 for(const [start,title,still] of f.chapters){
  const b=make('button');b.textContent=title;b.title=title+'  ／  '+still+' F';b.dataset.frame=start;b.onclick=()=>seek(still);steps.append(b)
 }
 document.body.classList.toggle('original',f.score);
 $('glow').closest('label').firstChild.textContent=f.id==='type'?'差し色の明るさ':'発光量';
 $('glow').setAttribute('aria-label',f.id==='type'?'差し色の明るさ':'発光量');
 $('scrub').max=total-1;$('length').textContent='00:'+num(total/24)+':00';
 const marks=$('marks');marks.replaceChildren();
 const seconds=total/24;const plot=$('plot');
 plot.style.setProperty('--second',(100/seconds)+'%');plot.style.setProperty('--step',(100/seconds/8)+'%');
 for(let i=0;i<=seconds;i+=seconds>12?4:1){
  const el=make('span');el.textContent=num(i)+'s';el.style.left=i/seconds*100+'%';marks.append(el)
 }
 $('names').replaceChildren();$('bars').replaceChildren();$('switches').replaceChildren();
 for(let [i,title] of f.tracks.entries()){
   const button=make('button'),name=make('button'),bar=make('div');
   button.innerHTML='<i class="dot"></i>'+title+'<i class="rail"></i>';button.setAttribute('role','switch');
   name.title=title+' の表示切替';name.setAttribute('aria-label',name.title);
   const [start,end,keys]=map?[
    [412,864,[449,469,576,734,758]],[171,864,[219,281,389,648]],[0,864,[97,127,212,348,375,469,547,576,734,758]],[0,864,[122,229,353,470,576,667,774]]
   ][i]:f.recent?newTrack(f,opt,i):f.score?[
    [0,72,[18,36,54]],[0,216,[18,36,54,72,94]],[84,216,[100,122,129]],[0,216,[72,84,111,138]]
   ][i]:[0,f.frames,[[],[36,72,108],f.cues.slice(0,2),f.cues][i]];
   bar.innerHTML='<div class="band" style="left:'+start/total*100+'%;width:'+(end-start)/total*100+'%">'+keys.map(j=>'<i style="left:'+(j-start)/(end-start)*100+'%"></i>').join('')+'</div>';
   for(let el of [button,name,bar])el.style.setProperty('--t',map?['#79b9ff','#ff477e','#ffcb75','#77ffdf'][i]:colors[i]);
   function update(){
    const show=opt.layers[i];
    button.setAttribute('aria-checked',show);name.setAttribute('aria-pressed',show);
    name.innerHTML=icon(show?'eye':'closed')+title;bar.classList.toggle('off',!show);name.classList.toggle('off',!show);
    cache=''
   }
   name.onclick=button.onclick=()=>{opt.layers[i]=!opt.layers[i];update()};update();
   $('switches').append(button);$('bars').append(bar);$('names').append(name)
 }
 const b=make('button'),row=make('div');b.id='cueButton';row.id='cueBand';b.title=(f.score?'原曲':'効果音')+'のオン / オフ';b.style.setProperty('--t','#72ced4');
 b.onclick=()=>$('sound').click();row.innerHTML=waveform(f);row.title='ピーク波形（等速）';
 $('names').append(b);$('bars').append(row);audioRow()
}
const knobs=[['glow','発光量',0,180],['danger','警戒域の強さ',0,150],['scan','走査線',0,85],['zoom','拡大率',80,150]];
for(let [key,name,lo,hi] of knobs){
 const el=make('label');el.innerHTML=name+'<output id="'+key+'Text"></output><input type="range" aria-label="'+name+'" id="'+key+'" min="'+lo+'" max="'+hi+'" step="1">';
 $('knobs').append(el);$(key).oninput=()=>{current()[key]=Number($(key).value);updateKnob(key);cache=''}
}
function updateKnob(k){
 const el=$(k);el.value=current()[k];el.style.setProperty('--x',100*(el.value-el.min)/(el.max-el.min)+'%');$(k+'Text').textContent=el.value+'%'
}
for(let [i,tone] of palette.entries()){
 const b=make('button');b.style.setProperty('--t',tone);b.title=['シアン','アンバー','ローズ','バイオレット','ミント','ホワイト','朱'][i];
 b.setAttribute('aria-label',b.title);b.onclick=()=>{current().color=i;tones();cache=''};$('palette').append(b)
}
function tones(){
 for(let [i,b] of $$('#palette button').entries()){let on=current().color===i;pressed(b,on);b.innerHTML=on?icon('check'):''}
}
function instructions(){
 const f=item(),n=f.files.length;
 const expensive=['split','listen','stratum','theater','lens'].includes(f.id);
 $('implementation').innerHTML='<b>'+f.en+'</b><h3>仕組み</h3><p>'+f.idea+'</p><h3>別作品へ移すには</h3><p>'+f.tip+'</p><h3>描画の目安</h3><p>'+(expensive?'高  ／  '+({split:'投影する稜線の本数',listen:'点群の頂点数',stratum:'海図の解像度と投影方法',lens:'ピントの合成と港湾地形の描画',theater:'地形の解像度、建物の投影、ブルーム'})[f.id]:n>=3?'中  ／  複数画像の重なり':'低〜中  ／  画面解像度と加算描画')+'に依存。下の ms は描画命令の発行時間で、GPUの完了時間は含みません。</p>'+
 '<h3>コマ指定で再生</h3><pre><code></code></pre><p>書き出した HTML の起動後に使用できます。</p><h3>参照元  ／  STUDY '+f.study+'</h3><a href="'+srcRoot+f.folder+'/src/'+f.src+'.js" target="_blank" rel="noopener"><code>src/'+f.src+'.js</code>'+icon('external')+'</a><p>'+(f.id==='theater'?'Study 04 の36秒版。6つの見出しで各段階に移動。24秒からの中継先は調整で切替。WebGL 2 が使えない場合は収録した地形映像を使用。発光量や立体都市などを変更すると簡易描画に移ります。':f.id==='lens'?'原作の36秒を収録。WebGL 2 が使えない環境では地形を簡易描画。':f.takes?'原作の演技データを使用。BGMは共通で、台詞の音声はありません。':f.recent?'原作の一場面を8秒に再構成。画面内の操作は演出です。':f.score?'Study 05 の TYPE 版を原曲と同じ9秒で収録。単語名を押すとその字が揃ったコマに移動します。':'この版は演出を6秒に再構成しています。')+'</p>';
 $('implementation').querySelector('pre code').textContent='MotionClip.seek('+Studio.local(s)+')';
}
function tab(on){
 more=on;pressed($('tune'),!more);pressed($('notes'),more);$('tuning').hidden=more;$('implementation').hidden=!more;
 if(on)instructions();document.querySelector('.scroll').scrollTop=0
}
bind('notes',()=>tab(true));bind('tune',()=>tab(false));
bind('reset',()=>{s.pair[s.active]=Studio.preset(current().id);refresh();ping('初期値に戻しました')});
bind('save',()=>{s.saved[current().id]=Studio.copy(current());if(save())ping(item().en+' の設定を保存しました');$('rec').disabled=false});
bind('rec',()=>{if(pref()){s.pair[s.active]=Studio.copy(pref());refresh();ping('保存した設定を読み込みました')}});
function refresh(){
 quiet();Studio.bound(s);
 const f=item();
 $('title').textContent=f.en;$('source').textContent=(s.compare?(s.active?'B   /   ':'A   /   '):'')+'STUDY '+f.study+'   /   '+(f.id==='theater'?'BLUE HOUR':f.id==='type'?'TYPE   ·   80 BPM':f.takes?f.takes[current().take]:f.title);
 $('ref').textContent='STUDY '+f.study;$('game').href=root+f.folder+'/';
 document.body.classList.toggle('pair',s.compare);pressed($('compare'),s.compare,'active');
 for(let [i,v] of views.entries()){
  v.classList.toggle('sel',i===s.active);$('addr'+i).textContent=(i?'B   /   ':'A   /   ')+byId[s.pair[i].id].en+(byId[s.pair[i].id].takes?'  ·  '+byId[s.pair[i].id].takes[s.pair[i].take]:'')
 }
 selected();tones();tracks();knobs.forEach(([k])=>{if(k in current())updateKnob(k)});$('rec').disabled=!pref();if(more)instructions();cache='';perf=0;
 $('perf').textContent='— ms';buttons();clock()
}
function compare(){Studio.toggle(s);refresh();if(s.compare)ping('B を編集中。映像を押して編集先を切り替えられます')}
function paired(id){
 const f=byId[id];
 s.reel=null;s.active=0;s.compare=false;
 const ref=Studio.preset(id);
 if(f.takes)ref.take=0;
 s.pair[0]=ref;s.compared=false;Studio.toggle(s)
}
bind('actingCompare',()=>{
 const opt=Studio.copy(current());s.reel=null;s.compare=true;s.active=1;s.compared=true;
 s.pair=[{...Studio.copy(opt),take:0},{...opt,take:1}];refresh()
});
bind('compare',compare);
bind('swap',()=>{s.pair.reverse();refresh()});
bind('clone',()=>{s.pair[1]=Studio.copy(A());s.active=1;refresh();ping('A の設定を B に複製しました')});
for(let [i,v] of views.entries())v.onclick=()=>{if(s.compare){s.active=i;refresh()}else togglePlay()};
function bigMode(){
 big=!big;document.body.classList.toggle('big',big);svg($('expand'),big?'shrink':'expand');$('expand').title=big?'元の表示に戻る (Esc)':'プレビューを拡大 (F)';$('expand').setAttribute('aria-label',$('expand').title);cache=''
}
bind('expand',bigMode);
function floorFrame(){return Math.floor(s.frame)}
function clock(){
 const n=floorFrame(),total=Studio.length(s);
 if(item().score){
   let active;
   for(let b of $('chapters').children)if(n>=+b.dataset.frame)active=b;
   for(let b of $('chapters').children)b.classList.toggle('here',b===active)
 }
 $('clock').textContent='00:'+num(n/24)+':'+num(n%24);
 $('frameN').textContent=num(n,3)+' / '+total+' F';
 $('scrub').value=n;$('needle').style.left=(n/(total-1)*100)+'%';
 if(more)$('implementation').querySelector('pre code').textContent='MotionClip.seek('+Studio.local(s)+')'
}
function buttons(){
 audioRow();
 svg($('play'),s.playing?'pause':'play');pressed($('tour'),!!s.reel);
 $('tour').textContent=s.reel?'連続 '+(s.reel.index+1)+' / '+s.reel.ids.length:'連続再生';
 $('tour').title=s.reel?'連続再生を解除':'一覧の先頭から順に再生';
 pressed($('loop'),s.loop&&!s.reel);pressed($('sound'),!s.muted);
 $('sound').querySelector('span').textContent=s.muted?'音声 OFF':'音声 ON';svg($('sound').querySelector('i'),s.muted?'mute':'sound')
}
function seek(n){Studio.seek(s,n);clock();buttons();quiet()}
function togglePlay(){
 if(!s.playing&&s.frame>=Studio.length(s)-1)s.frame=0;
 s.playing=!s.playing;last=performance.now();if(!s.playing)quiet();buttons()
}
bind('play',togglePlay);bind('prev',()=>seek(floorFrame()-1));bind('next',()=>seek(floorFrame()+1));
bind('restart',()=>{seek(0);togglePlay()});bind('loop',()=>{s.loop=s.reel?true:!s.loop;s.reel=null;buttons()});
function startTour(){
 if(s.reel){s.reel=null;buttons();ping('連続再生を解除しました');return}
 if(s.compare){ping('A/B 比較を閉じると連続再生できます');return}
 const ids=$$('#results .entry').map(b=>b.dataset.id);if(!ids.length)return;
 Studio.sequence(s,ids);gotoPage('viewer');$('results').scrollTop=0;refresh();last=performance.now()
}
bind('tour',startTour);
$('scrub').oninput=e=>seek(Number(e.target.value));$('speed').onchange=e=>s.speed=Number(e.target.value);
$('scrub').onpointerdown=()=>seek(floorFrame());

// Use the active preview's sound cues only. Scrubbing never replays skipped audio.
// Join the two lossless transport parts only on demand.
let joined;
async function plateURL(){
 if(typeof media.video.plates==='string')return media.video.plates;
 if(!joined)joined=Promise.all(media.video.plates.map(async path=>{
   const r=await fetch(path);if(!r.ok)throw Error('plate');return r.blob()
 })).then(parts=>URL.createObjectURL(new Blob(parts,{type:'video/mp4'}))).catch(err=>{joined=null;throw err});
 return joined
}
const maps=[0,1].map(()=>({url:typeof media.video.plates==='string'?media.video.plates:null,refresh:()=>{cache=''}}));
function warmMap(run){
 if(run.url)TheaterClip.warm(run,surface);
 else if(!run.started){
  run.started=true;
  if(!TheaterClip.gpu(surface))plateURL().then(url=>{run.url=url;TheaterClip.warm(run,surface);cache=''}).catch(()=>ping('補助動画を開けないため簡易描画を使用します'))
 }
}
const scores=new Map();
let activeScore;
function music(play,frame,speed){
 if(!play||!item().score||waiting||frame>=item().frames){activeScore?.(false);return}
 const name=Archive.sample(item(),0,current().route);
 if(!scores.has(name))scores.set(name,makeScore(media.audio[name],()=>{s.muted=true;buttons();ping('原曲を再生するには音声をオンにしてください')}));
 const next=scores.get(name);
 if(activeScore!==next)activeScore?.(false);
 activeScore=next;next(true,frame,speed)
}
const fxAudio=new Map();
function quiet(){music(false);for(const run of maps)run.film?.pause?.();for(const a of fxAudio.values())a.pause()}
function cue(f,i){
 if(s.muted)return;
 const name=Archive.sample(f,i);
 if(!fxAudio.has(name))fxAudio.set(name,new Audio(media.audio[name]));
 const a=fxAudio.get(name);a.volume=.38;a.playbackRate=Math.max(.5,s.speed);a.currentTime=0;
 a.play().catch(()=>{})
}
bind('sound',()=>{s.muted=!s.muted;buttons();if(s.muted)quiet();else if(item().score)music(s.playing,s.frame,s.speed);else cue(item(),0)});
const dialog=$('dialog'),box=$('dialogBody');
function panel(title){dialog.classList.remove('gallery');dialog.querySelector('h2').textContent=title;box.replaceChildren();dialog.showModal()}
bind('close',()=>dialog.close());dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close()};
function gallery(){
 const entries=$$('#results .entry');if(!entries.length)return;
 panel('演出一覧　'+entries.length);dialog.classList.add('gallery');dialog.scrollTop=0;
 const head=make('div','galleryTop'),start=make('button');
 start.innerHTML=icon('play')+(s.reel?'連続再生を解除':entries.length+'本を連続再生');
 start.onclick=()=>{dialog.close();startTour()};if(!s.compare)head.append(start);
 const group=make('div','tiles');
 for(const b of entries){
  const clone=b.cloneNode(true);clone.onclick=()=>{dialog.close();b.click()};group.append(clone)
 }
 box.append(head,group)
}
bind('tiles',gallery);
function guide(){
 panel('操作ガイド');
 box.innerHTML='<p>22作品36本を24fpsで収録。「新着 10本」でStudy 17〜20を絞り込み、隣の▶で連続再生。PERFORMANCEの調整では2テイクを並べられます。長さが違う場合は短い側の最終コマを保持します。演出を切り替えても、停止中と比較中は同じコマに留まります。音は編集中の側から鳴ります。</p>'+
 [['再生・一時停止','Space'],['先頭から再生','R'],['1コマ送り・戻し','←  →'],['12コマ移動','Shift + ← →'],['A/B 比較','B'],['拡大表示','F'],['ループ ／ 音声','L ／ M'],['タイル一覧','G'],['検索','/'],['閉じる','Esc']].map(a=>'<div class="short">'+a[0]+'<kbd>'+a[1]+'</kbd></div>').join('')+
 '<p>連続再生は選択中の検索条件で先頭から1周。途中で演出を選ぶと解除します。比較中はプレビューを押して編集先を選択。AをBに複製して色やレイヤーを変えると違いを確認できます。保存はこのブラウザ内で演出ごとに1件です。</p><p>タイムライン上をドラッグして移動。左の目で表示を切り替えます。STRATEGIC THEATERでは「磁気嵐」や「港湾」で途中のコマを確認できます。西埠頭・東中継局の切り替えは「調整」から。TYPEでは単語を押して着地を確認できます。ほかの演出では緑のひし形は1.5秒ごとの目印、紫は最初の2音、橙は全効果音の開始点です。最下段は等速時のピーク波形です。</p>'
}
bind('help',guide);
function download(data,type,file){
 const url=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type}));
 const a=make('a');a.href=url;a.download=file;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
async function inline(src){
 if(src.startsWith('data:'))return src;
 const res=await fetch(src);if(!res.ok)throw Error('asset');
 const b=await res.blob();
 return new Promise((ok,no)=>{let r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)})
}
function standalone(){
 const {id,style,images,audio,plates}=config,f=Archive.byId[id],cv=document.querySelector('canvas'),input=document.querySelector('input'),button=document.querySelector('button'),snd=document.getElementById('audio');
 const surface=(w,h)=>{let a=document.createElement('canvas');a.width=w;a.height=h;return a};
 let frame=0,play=!matchMedia('(prefers-reduced-motion: reduce)').matches,last=0,muted=true;
 const music=makeScore(audio[Archive.sample(f,0,style.route)],()=>{muted=true;snd.textContent='音声 OFF'});
 const map={url:plates};
 if(id==='theater')TheaterClip.warm(map,surface);
 const art={},sounds={},mute=()=>{music(false);Object.values(sounds).forEach(a=>a.pause())};
 const fire=i=>{const name=Archive.sample(f,i);
  const a=sounds[name]??=new Audio(audio[name]);a.volume=.38;a.currentTime=0;a.play().catch(()=>{})};
 Promise.all([document.fonts.load('400 100px Bebas'),document.fonts.load('700 42px Barlow'),document.fonts.load('400 17px "DM Mono"'),...Object.entries(images).map(async([k,url])=>{let a=new Image();a.src=url;await a.decode();art[k]=a})]).then(()=>{
  let render=Painter(cv,art,surface);
  map.refresh=()=>{if(!play)paint()};
  function paint(){
   map.play=play;render(f,Math.floor(frame),{...style,run:map});input.value=Math.floor(frame);
   button.textContent=play?'停止':'再生';document.querySelector('output').textContent=String(Math.floor(frame)).padStart(3,'0')+' F'
  }
  function seek(n){play=false;mute();frame=Math.min(f.frames-1,Math.max(0,Math.floor(Number(n)||0)));paint()}
  function toggle(){play=!play;if(!play)mute();last=performance.now();paint()}
  function run(now){
   if(play){
    const old=Math.floor(frame);frame=(frame+Math.max(0,Math.min(130,now-last))*.024)%f.frames;
    const next=Math.floor(frame);if(old!==next){
     if(!muted&&!f.score)f.cues.forEach((x,i)=>{if((old<next?old<x:true)&&x<=next)fire(i)});
     paint()
    }
   }
   if(f.score)music(play&&!muted&&!document.hidden,frame);
   last=now;requestAnimationFrame(run)
  }
  window.MotionClip={seek,toggle,settings:style,render:paint};
  input.oninput=()=>seek(input.value);button.onclick=toggle;snd.onclick=()=>{muted=!muted;if(muted)mute();else if(f.score)music(play,frame);else fire(0);snd.textContent=muted?'音声 OFF':'音声 ON'};
  document.onkeydown=e=>{if(e.target.tagName==='INPUT'||e.target.tagName==='BUTTON')return;
   if(e.key===' ')toggle();if(e.key==='ArrowRight')seek(frame+1);if(e.key==='ArrowLeft')seek(frame-1)};
  document.onvisibilitychange=()=>{if(document.hidden){mute();map.film?.pause?.()}last=performance.now()};paint();last=performance.now();requestAnimationFrame(run)
 })
}
async function clipDoc(opt){
 const f=byId[opt.id],images={},audio={};
 await Promise.all([...f.files.map(async k=>images[k]=await inline(media.art[k])),...Array.from(new Set(f.cues.map((_,i)=>Archive.sample(f,i,opt.route)))).map(async k=>audio[k]=await inline(media.audio[k]))]);
 const core=$('engine').textContent
 .replace(/\/\* STRATEGIC THEATER   04[\s\S]*?(?=\/\/ Single deterministic time input)/,['theater','lens'].includes(opt.id)?'$&':'')
 .replace(/const AT12=.*?;\n/,opt.id==='split'?'$&':'const AT12=[];\n');
 const plates=f.id==='theater'?await inline(typeof media.video.plates==='string'?media.video.plates:await plateURL()):undefined;
 const config=JSON.stringify({id:opt.id,style:opt,images,audio,plates});
 return '<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+f.en+' | MOTION ARCHIVE</title><style>'+$('fonts').textContent+
 'body{color:white;background:#080c14;margin:auto;display:grid;place-content:center;min-height:100dvh;font:14px "DM Mono",monospace}canvas,footer{width:min(100vw,160dvh)}footer{display:flex;align-items:center;gap:10px;padding:10px;box-sizing:border-box}input{flex:1;min-width:45px;accent-color:#ff9855}button{background:#191f2a;color:white;border:1px solid #515765;border-radius:4px;padding:8px 12px;cursor:pointer}output{min-width:48px}</style><canvas width="1600" height="900"></canvas><footer><button>再生</button><input aria-label="再生位置" type="range" min="0" max="'+(f.frames-1)+'" value="0" ><output></output><button id="audio">音声 OFF</button></footer><script>'+core+'\nconst config='+config+';('+standalone.toString()+')();<\/script></html>'
}
function exportMenu(){
 if(!loaded)return;
 const run=maps[s.active];run.film?.pause?.();run.play=false;
 const opt=Studio.copy(current()),f=byId[opt.id],file='MA-'+f.id,fr=Studio.local(s);
 panel('書き出し');
 box.innerHTML='<p>'+f.en+'　／　'+f.name+'　 '+num(fr,3)+' F</p>';
 const option=(key,title,desc,fn)=>{
  const b=make('button','option');b.innerHTML=icon(key)+'<span>'+title+'<small>'+desc+'</small></span>';box.append(b);
  b.onclick=async()=>{b.disabled=true;try{await fn();dialog.close()}catch{dialog.close();ping('書き出せませんでした。ブラウザの設定をご確認ください')}finally{b.disabled=false}}
 };
 option('code','単体 HTML','素材・再生コード・現在の設定を内蔵',async()=>download(await clipDoc(opt),'text/html;charset=utf-8',file+'.html'));
 option('image','静止画 PNG','表示中の演出を 1600 × 900 で保存',()=>{
  const cv=surface(1600,900);Painter(cv,art,surface)(f,fr,{...opt,run});cv.toBlob(b=>{if(b)download(b,'image/png',file+'-'+num(fr,3)+'.png')})
 });
 option('file','プリセット JSON','カラー・レイヤー・調整値を保存',()=>download(JSON.stringify({format:'motion-archive/1',effect:opt},null,2),'application/json',file+'.json'));
 option('download','プリセットを読み込む','以前書き出した JSON を編集中の側に適用',()=>$('loadfile').click())
}
bind('exp',exportMenu);
$('loadfile').onchange=async e=>{
 const file=e.target.files?.[0];e.target.value='';if(!file)return;
 try{if(file.size>65000)throw Error('file');s.pair[s.active]=Studio.unpack(JSON.parse(await file.text()));s.reel=null;refresh();ping('設定を適用しました')}
 catch{ping('MOTION ARCHIVE のプリセットを選んでください')}
};
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||dialog.open)return;
 if(e.target===$('search')){if(e.key==='Escape')e.target.blur();return}
 const k=e.key.toLowerCase();
 if(e.target.tagName==='SELECT' && (k.startsWith('arrow')||k===' ')||e.target.type==='range'&&e.target.id!=='scrub'&&k.startsWith('arrow'))return;
 if(k==='enter'&&e.target.tagName==='BUTTON')return;
 if(e.repeat&&!k.startsWith('arrow'))return;
 const actions={' ':togglePlay,arrowleft:()=>seek(floorFrame()-(e.shiftKey?12:1)),arrowright:()=>seek(floorFrame()+(e.shiftKey?12:1)),r:()=>$('restart').click(),l:()=>$('loop').click(),m:()=>$('sound').click(),b:compare,f:bigMode,g:gallery,'?':guide,'/':()=>{if(big)bigMode();gotoPage('list');$('search').focus()},escape:()=>{if(big)bigMode();else if(page!=='viewer')gotoPage('viewer');else if(s.compare)compare()}};
 if(Object.hasOwn(actions,k)){e.preventDefault();actions[k]()}
});
function surface(w,h){const c=make('canvas');c.width=w;c.height=h;return c}
// Decode the large chart fields only for this title. Pause the timeline during
// loading, including automatic reel transitions. A different selection stays usable.
const pending=new Map(),failed=new Set();
let waiting=false,prefetchId;
function warmNext(){
 const next=s.reel?.ids[s.reel.index+1];
 if(!next||next===prefetchId||!s.playing||s.frame<24||document.hidden)return;
 // Give the active cut priority, then prepare just the next clip during playback.
 prefetchId=next;
 for(const k of byId[next].files)fetchImage(k)
}
function fetchImage(k){
 if(art[k]||pending.has(k)||failed.has(k))return;
 const a=new Image();a.src=media.art[k];
 pending.set(k,a.decode().then(()=>{art[k]=a}).catch(()=>failed.add(k)).finally(()=>pending.delete(k)))
}
function ready(){
 const active=s.pair.slice(0,s.compare?2:1);
 active.forEach((opt,i)=>{if(opt.id==='theater')warmMap(maps[i])});
 const files=[...new Set(active.flatMap(opt=>byId[opt.id].files))];
 const missing=files.filter(k=>!art[k]);
 if(!missing.length){
  if(waiting){waiting=false;cache='';last=performance.now();$('loading').hidden=true;$('exp').disabled=false}
  return true
 }
 if(!waiting){waiting=true;quiet();$('exp').disabled=true;$('loading').hidden=false}
 for(const k of missing)fetchImage(k);
 const error=missing.some(k=>failed.has(k));
 const msg=error?'読み込みに失敗しました。押して再試行':(files.includes('planet')||files.includes('lens-planet'))?'地形・通信データを読み込み中':'読み込み中';
 if($('loadmsg').textContent!==msg)$('loadmsg').textContent=msg;
 $('loadmsg').style.cursor=error?'pointer':'default';
 document.querySelector('.meter i').style.width=(100-100*missing.length/files.length)+'%';
 return false
}
$('loadmsg').onclick=()=>failed.clear();
function render(now){
 const prev=floorFrame(),d=Math.max(0,Math.min((now-last)*.001,.15));last=now;
 const visible=document.querySelector('.work').clientWidth>0;
 let changed=false;
 if(visible&&!waiting&&s.playing&&!dialog.open){
  changed=Studio.tick(s,d);
  if(changed){refresh();if(s.reel)document.querySelector('#results .sel')?.scrollIntoView({block:'nearest'});else ping('連続再生が終了しました')}
  if(!s.playing)buttons()
 }
 const n=floorFrame();
 if(n!==prev){
  if(!changed&&s.playing&&!s.muted&&!item().score)item().cues.forEach((p,i)=>{if(n<prev?(p>prev||p<=n):(p>prev&&p<=n))cue(item(),i)});
  clock()
 }
 if(!ready()){raf=requestAnimationFrame(render);return}
 if(visible&&s.reel&&!dialog.open)warmNext()
 music(visible&&s.playing&&!dialog.open&&!document.hidden&&item().score&&!s.muted,s.frame,s.speed);
 const key=n+'|'+s.compare+'|'+s.active+'|'+big+'|'+s.playing+'|'+dialog.open;
 if(visible&&cache!==key){
  cache=key;
  for(let i=0;i<1+Number(s.compare);i++){
   const cv=canvases[i],v=s.pair[i];
   // 94 + 100n px strip boundaries must be on whole device pixels at default zoom.
   const target=v.id==='type'?(s.compare?800:1600):big&&!s.compare?1600:s.compare?896:1280;
   // A phone can show less than half of the desktop canvas. Keep export resolution independent.
   const size=byId[v.id].recent&&!big&&window.innerWidth<=1000
    ?Math.min(target,Math.max(640,Math.ceil(cv.clientWidth*Math.min(2,devicePixelRatio||1)/16)*16)):target;
   if(cv.width!==size){cv.width=size;cv.height=size*9/16}
   const run=maps[i];run.play=s.playing&&!dialog.open&&n<byId[v.id].frames;run.speed=s.speed;
   const q=performance.now();scopes[i](byId[v.id],Studio.local(s,i),v.id==='theater'?{...v,run}:v);const ms=performance.now()-q;
   if(i===s.active){
    perf=perf?perf*.9+ms*.1:ms;
    if(now-stamp>520||!s.playing||$('perf').textContent==='— ms'){$('perf').textContent='DRAW '+perf.toFixed(1)+' ms';stamp=now}
   }
  }
 }
 raf=requestAnimationFrame(render)
}
document.addEventListener('visibilitychange',()=>{if(!loaded)return;cancelAnimationFrame(raf);quiet();if(!document.hidden){last=performance.now();raf=requestAnimationFrame(render)}});
function openLink(){
 const q=new URLSearchParams(location.search),id=location.hash.slice(1)||q.get('clip');
 if(!location.hash&&q.get('set')==='20'){
  latest=true;s.compare=false;s.active=0;
  if(!id){
   if(q.get('play')==='1'&&s.playing)Studio.sequence(s,additions.map(f=>f.id));
   else{Studio.choose(s,'cast');s.frame=s.playing?0:byId.cast.still}
   return
  }
 }
 if(!Object.hasOwn(byId,id))return;
 if(latest&&!byId[id].recent)showNew(false);
 s.reel=null;s.compare=false;s.active=0;Studio.choose(s,id);
 s.frame=s.playing?0:(id==='theater'?274:id==='type'?146:byId[id].still??50);
 if(!location.hash&&byId[id].recent&&q.get('compare')===(byId[id].takes?'take':id==='lens'?'focus':'layer')){
  paired(id);Studio.seek(s,id==='lens'?50:byId[id].still)
 }
 if(!location.hash&&id==='theater'&&q.get('compare')==='storm'){
  // Independent reference pair. Never overwrite the user's stored look.
  s.pair[0]=Studio.preset(id);s.compared=false;Studio.toggle(s);
  Studio.seek(s,byId[id].chapters[2][2])
 }
 gotoPage('viewer');last=performance.now();
}
window.addEventListener('hashchange',()=>{openLink();refresh()});
window.addEventListener('resize',()=>{cache=''})
async function offlineCopy(){
 panel('オフライン版');
 box.innerHTML='<p>全36本を収録した単体HTMLを作成します。約85 MBの空き容量が必要です。</p><button class="hotkey">HTMLを保存</button>';
 const start=box.querySelector('button');
 start.onclick=async()=>{
  start.disabled=true;start.textContent='素材をまとめています…';
  try{
   const src=await fetch('./index.html').then(r=>r.text());
   const copy=JSON.parse(JSON.stringify(media));copy.video.plates=await plateURL();
   for(const group of Object.values(copy))await Promise.all(Object.keys(group).map(async k=>group[k]=await inline(group[k])));
   const data=src.replace(/<script>const media=.*?;\n/,()=>'<script>const media='+JSON.stringify(copy)+';\n');
   if(data===src)throw Error('media');
   download(data,'text/html;charset=utf-8','Motion-Archive-v020.html');dialog.close()
  }catch{start.disabled=false;start.textContent='もう一度試す';ping('配信ページから開いてください')}
 }
}
if(location.search.includes('offline=1'))offlineCopy();
openLink();list();refresh();tab(false);
if(location.hash||location.search.includes('clip=')||latest)document.querySelector('#results .sel')?.scrollIntoView({block:'nearest'});
$('exp').disabled=true;
try{
 if(item().id==='theater')warmMap(maps[0]);
 for(const k of item().files)fetchImage(k);
 await Promise.all([document.fonts.load('400 100px Bebas'),document.fonts.load('700 30px Barlow'),document.fonts.load('400 20px "DM Mono"')]);
 for(const cv of canvases)scopes.push(Painter(cv,art,surface));
 $('loading').hidden=true;$('exp').disabled=false;
 loaded=true;last=performance.now();render(last)
}catch(err){$('loadmsg').textContent='読み込みに失敗しました。再読み込みしてください。';console.error(err)}
})();
