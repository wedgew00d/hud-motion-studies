(()=>{
 const $=id=>document.getElementById(id),app=$('app'),cv=$('film'),c=cv.getContext('2d',{alpha:false}),D=Director;
 const {works,books}=media,cast=Object.fromEntries(books.cast.map(a=>[a.id,a])),cache=new Map();
 const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 const pad=i=>String(i).padStart(2,'0'),now=()=>performance.now(),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const svg='<svg viewBox="0 0 56 56" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="28" cy="28" r="17"/><path d="M7 28H49M28 1V55M11 11L45 45M45 11L11 45" opacity=".66"/><path fill="currentColor" stroke="none" d="M28 1L31 24L50 28L31 31L28 55L25 31L6 28L25 24Z"/><circle cx="28" cy="28" r="3" fill="#0c1831"/><ellipse cx="28" cy="28" rx="27" ry="10" transform="rotate(-32 28 28)"/></svg>';
 function btn(id,label,cls='',attr=''){return '<button type="button" data-do="'+id+'" class="'+cls+'" '+attr+'>'+label+'</button>'}
 let nt;
 function note(msg){$('note').textContent=msg;$('note').className='on';clearTimeout(nt);nt=setTimeout(()=>$('note').className='',3200)}
 const settings={sound:false,volume:42,delay:1.9,speed:34,skip:false,motion:!matchMedia('(prefers-reduced-motion:reduce)').matches};
 let storage=null,last=0;
 try{storage=localStorage;Object.assign(settings,JSON.parse(storage.getItem(Core.prefix+'options')||'{}'));last=+storage.getItem(Core.prefix+'last')||0}catch{}
 const keep=()=>{try{storage.setItem(Core.prefix+'options',JSON.stringify(settings))}catch{note('設定の保持はこの画面を閉じるまでです')}};
 const music=new Audio();music.loop=true;
 let audioId='',soundCtx;
 function audio(){
  music.volume=Math.min(1,Math.max(0,settings.volume/100));
  if(audioId!==work.music){audioId=work.music;music.src=media.audio[audioId]}
  if(!settings.sound||document.hidden)music.pause();
  else music.play().catch(()=>{});
  if($('sound'))$('sound').innerHTML='<i class="bars">▮▏▮</i> '+(settings.sound?'ON':'OFF')
 }
 function chime(big=false){
  if(!settings.sound)return;
  try{
   const a=soundCtx??=new AudioContext();
   if(a.state==='suspended')a.resume();
   [big?554:880,...(big?[830,1108]:[])].forEach((f,i)=>{
    const n=a.createOscillator(),v=a.createGain(),t=a.currentTime+i*.068;n.type='sine';n.frequency.value=f;
    v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.00085*settings.volume+.0001,t+.008);
    v.gain.exponentialRampToValueAtTime(.0001,t+(big?.46:.12));n.connect(v);v.connect(a.destination);n.start(t);n.stop(t+.49)
   })
  }catch{}
 }
 let db,work,g,game,bookIndex=0,draft=false,screen='title',panel='',mode='',page=0,idx=0,individual=false,route='',replay=[],ri=0,sceneTime=0,lastTime=0,elapsed=0,age=0,complete=false,hidden=false,zoom=1,px=0,py=0,mx=0,my=0,rows=[],backPanel='';
 function select(i,book){
  const w=works[i],graph=Core.compile(book||books[w.id]);
  work=w;g=graph;draft=!!book;bookIndex=i;
  if(!draft&&!cache.has(w.id))cache.set(w.id,Core.open(g,storage,false,note));
  game=draft?Core.open(g,null,true):cache.get(w.id);
  if(!draft)try{storage.setItem(Core.prefix+'last',i)}catch{}
  document.documentElement.style.setProperty('--a',w.accent);
  document.title=g.title+'　｜　ASTER CORE';audio();title()
 }
 function title(){
  screen='title';panel=mode='';hidden=false;sceneTime=0;route='';
  const auto=game.data.slots.auto,has=!!Core.restore(g,auto);
  const menu=[['start','はじめから','NEW GAME'],['resume','つづきから','CONTINUE'],['load','ロード','LOAD'],['map','ルートマップ','ROUTE MAP'],['cg','CGギャラリー','GALLERY'],['memory','回想モード','REPLAY'],['config','設定','CONFIG']];
  const jp=[...g.title].map((x,i)=>'<span style="--i:'+i+'">'+esc(x)+'</span>').join('');
  app.innerHTML='<main class="title"><div class="mast"><div class="brand">'+svg+' ASTER <i>/</i> CORE</div><div class="toptools">'+
  btn('import','台本を試す','mini')+btn('sound','','mini','id="sound" aria-label="サウンド切替"')+btn('full','⛶','mini full','aria-label="全画面"')+'</div></div>'+
  '<div class="intro"><div class="kicker"><em></em> '+work.en+'　 /　'+(draft?'台本試遊':'VOL. '+pad(bookIndex+1))+'</div>'+
  '<h1 style="--len:'+Math.max(5,[...g.title].length)+'">'+jp+'</h1><div class="subtitle">◇　'+work.sub+'　◇</div></div>'+
  '<nav class="menu">'+menu.map(([id,ja,en],i)=>btn(id,'<small>'+pad(i+1)+'</small><strong>'+ja+'</strong><b>'+en+'</b>',id===(has?'resume':'start')?'primary':'',id==='resume'&&!has?'disabled':'')).join('')+'</nav>'+
  '<aside class="selector"><div class="selectlabel">作品切替 <i></i> <b>SELECT STORY</b></div><div class="books">'+works.map((w,i)=>btn('book-'+i,'<small>'+pad(i+1)+'</small><strong>'+esc(books[w.id].title)+'</strong>',!draft&&i===bookIndex?'active':'','style="--poster:url('+media.art[w.cover]+')"')).join('')+'</div></aside>'+
  '<footer>STUDY　20　　/　　VER 0.1.0　　'+(draft?'試遊中 ・ 本編には保存しません':game.local?'':'一時記録')+'</footer></main>';
  audio()
 }
 const current=()=>screen==='replay'?replay[ri]:{n:game.cursor.st.n,i:game.cursor.i,line:game.cursor.st.n.lines[game.cursor.i]};
 function line(reset=true){
  const {n,i,line:l}=current(),ch=g.chapters[n.ch],who=cast[l.actor],rp=screen==='replay';
  if(reset){age=0;complete=false;elapsed=0;hidden=false}
  if(mode==='skip'&&!settings.skip&&!game.hasRead())mode='';
  const tools=rp?[['prev','前へ'],['auto','AUTO'],['hide','非表示'],['exit','回想を閉じる']]:
   [['auto','AUTO'],['skip','SKIP'],['log','ログ'],['save','セーブ'],['load','ロード'],['map','航跡'],['hide','非表示'],['config','設定'],['menu','メニュー']];
  app.innerHTML='<main class="play'+(hidden?' hide':'')+'"><div class="loc"><b>'+(rp?'REPLAY　'+pad(ri+1)+' / '+pad(replay.length):draft?'台本試遊':'CH. '+pad(n.ch+1)+'　 /　'+ch.time)+'</b> '+esc(ch.place)+'</div>'+
   '<div class="scene">'+esc(n.title)+'</div><div id="choices"></div><section class="dialog" style="--who:'+(who?.color||work.accent)+'"><div class="speaker">'+(who?who.name:D.names[l.actor])+' <b>'+(who?.en|| (l.actor==='me'?'CAPTAIN':'LOG'))+'</b><i></i><small>'+(!rp&&game.hasRead()?'既読　':'')+pad(i+1)+' / '+pad(n.lines.length)+'</small></div><div id="words"></div><span id="turn">◆</span></section>'+
   '<nav class="rail">'+tools.map(([id,t])=>btn(id,t,id===mode?'on':'')).join('')+'</nav></main>';
  reveal()
 }
 function setMode(value){mode=mode===value?'':value;elapsed=0;line(false);if(value==='skip'&&!mode&&!settings.skip&&!game.hasRead())note('未読で停止しました')}
 function reveal(){
  const {n,line:l,reply}=current(),rp=screen==='replay',chars=[...l.text],k=complete||!settings.speed||mode==='skip'?chars.length:Math.floor(age*settings.speed);
  const s=chars.slice(0,k).join('');
  if($('words').textContent!==s){$('words').textContent=s;$('words').scrollTop=$('words').scrollHeight}
  if(k<chars.length)return;
  complete=true;$('turn').className='ready';
  if(rp){if(reply)$('choices').innerHTML='<p class="reply">選んだ返事　◆　'+esc(reply)+'</p>';return}
  const opts=game.choices();if(!opts.length)return;
  mode='';app.querySelectorAll('.rail .on').forEach(b=>b.classList.remove('on'));
  $('turn').className='';
  const pick=n.id===work.cue.heroineSelect&&opts.length<=6&&opts.every(e=>Object.hasOwn(cast,e.id)&&e.label.length<12);
  $('choices').className=pick?'faces':'answers';
  $('choices').innerHTML=opts.map((e,i)=>{
   const a=pick&&cast[e.id];
   return btn('choose-'+i,'<small>'+pad(i+1)+'</small>'+(a?'<img alt="" src="'+face(e.id)+'"><b>'+a.en+'</b>':'')+'<strong>'+esc(e.label)+'</strong>','',a?'style="--who:'+a.color+';--slot:'+i+'"':'')
  }).join('')
 }
 function run(newScene=true){screen='play';panel='';if(newScene)sceneTime=0;line()}
 function next(id){
  if(panel)return;
  if(hidden){hidden=false;line(false);return}
  if(!complete){complete=true;reveal();return}
  if(screen==='replay'){
   if(ri===replay.length-1){exitReplay();return}
   if(replay[ri+1].n!==replay[ri].n)sceneTime=0;
   ri++;line();return
  }
  if(screen!=='play'||game.choices().length&&!id)return;
  const before=current().n,action=game.next(id);
  if(action==='end'){mode='';screen='end';ending()}
  else if(action==='line')run(before!==current().n)
 }
 function ending(){
  const {n}=current();
  app.innerHTML='<main class="end"><div class="kicker">END　'+pad(g.finals.indexOf(n.id)+1)+'　 /　'+pad(g.finals.length)+'</div><h2>'+esc(n.title)+'</h2><p>回想に記録しました</p><div>'+btn('again','最後の選択へ')+btn('reminisce','回想を見る')+btn('title','タイトルに戻る')+'</div></main>'
 }
 let previous='';
 function playReplay(id){
  const list=game.replay(id);if(!list.length)return;
  previous=screen;screen='replay';backPanel=panel;panel='';ri=0;sceneTime=0;mode='';replay=list;line()
 }
 function exitReplay(){
  mode='';screen=previous;sceneTime=0;
  const restore=backPanel;
  if(screen==='title')title();else if(screen==='end')ending();else line();
  if(restore){panel=restore;renderPanel()}
 }
 const thumbs={},portraits={};
 function face(id){
  if(!portraits[id]){
   const tile=canvas(320,704);
   Lens.portrait(tile.getContext('2d'),db,cast[id],320,704);
   portraits[id]=tile.toDataURL('image/jpeg',.95)
  }
  return portraits[id]
 }
 function thumb(pic){
  if(thumbs[pic])return thumbs[pic];
  const image=canvas(352,198),a=cast[pic],ctx=image.getContext('2d');
  Lens.cover(ctx,db.art[pic],352,198,a?.eye[0]||.5,a?.i>=3?.12:.18,a&&a.i<3?1.56:1);
  return thumbs[pic]=image.toDataURL('image/jpeg',.9)
 }

 const labels={menu:['SYSTEM','メニュー'],config:['CONFIG','設定'],save:['SAVE','セーブ'],load:['LOAD','ロード'],cg:['GALLERY','CGギャラリー'],memory:['REPLAY','回想モード'],map:['ROUTES','ルートマップ'],log:['HISTORY','バックログ']};
 const count=()=>panel==='cg'?25:panel==='memory'?8:6;
 function modal(p){
  mode='';hidden=false;panel=p;page=idx=0;individual=false;route='';
  if(screen==='play')line(false);renderPanel()
 }
 function closePanel(){
  if(panel==='image'){panel='cg';renderPanel();return}
  panel='';$('overlay')?.remove();app.querySelector('main').inert=false
 }
 function progress(list,fn){return '<small>'+pad(list.filter(fn).length)+' / '+pad(list.length)+'</small>'}
 function pager(n){const total=Math.ceil(n/count());return total>1?'<div class="pager">'+btn('left','‹　前頁')+'<b>'+pad(page+1)+' / '+pad(total)+'</b>'+btn('right','次頁　›')+'</div>':''}
 function library(){
  const cg=panel==='cg',list=cg?g.album:g.finals,unlocked=id=>cg?game.unlocked(id):!!game.data.ends[id];
  const head='<div class="controls">'+progress(list,unlocked)+btn('view',individual?'▦　一覧表示':'◇　個別表示')+'</div>';
  function card(id,i){
   const known=unlocked(id),n=cg?null:g.nodes[id],pic=cg?id:n.pic;
   const title=cg?D.pictures[id]:n.title,a=cast[n?.route];
   return btn('open-'+i,'<div class="still" '+(known?'style="background-image:url('+thumb(pic)+')"':'')+'><small>'+pad(i+1)+'</small>'+(known?'':'◇')+'</div><strong>'+esc(known?title:'未解放')+'</strong>'+(cg?'':'<b>'+(known?(a?.en||work.en):'LOCKED')+'</b>'),'card '+(known?'':'locked'),known?'':'disabled')
  }
  if(individual)return head+'<section class="solo">'+btn('prevItem','‹','arrow','aria-label="前の項目"')+card(list[idx],idx)+btn('nextItem','›','arrow','aria-label="次の項目"')+'</section><p class="hint">'+(unlocked(list[idx])?cg?'画像を選択して原画を表示':'画像を選択して選んだ返事を再生':cg?'本編でこの絵を見ると解放されます':'結末まで読むと解放されます')+'</p>';
  return head+'<div class="cards '+panel+'">'+list.slice(page*count(),(page+1)*count()).map((id,i)=>card(id,page*count()+i)).join('')+'</div>'+pager(list.length)+'<p class="hint">'+(cg?'本編で見た絵を原寸比で鑑賞できます':'結末ごとに最後に選んだ返事を記録します')+'</p>'
 }
 function slots(){
  rows=['auto','quick',...Array.from({length:30},(_,i)=>String(i+1))];
  let row=(key,i)=>{
   const r=game.data.slots[key],st=Core.restore(g,r),name=i<2?key.toUpperCase():'FILE '+pad(i-1),n=st?.st.n;
   return btn('slot-'+i,'<div class="snap" '+(n?'style="background-image:url('+thumb(n.pic)+')"':'')+'></div><div><b>'+name+'</b><strong>'+esc(n?n.title:r?'復元できない記録':'空きスロット')+'</strong><small>'+(n?new Date(r.time).toLocaleString('ja-JP'):'—')+'</small></div>','slot',(panel==='save'?i===0:!st)?'disabled':'')
  };
  return '<div class="slots">'+rows.slice(0,2).map(row)+rows.slice(2+page*6,8+page*6).map((k,i)=>row(k,i+page*6+2)).join('')+'</div>'+pager(30)
 }
 function config(){
  const slider=(id,name,min,max,step,unit)=>'<label>'+name+'<input type="range" data-range="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+settings[id]+'"><output>'+settings[id]+unit+'</output></label>';
  const toggle=(id,name)=>'<div>'+name+btn(id,settings[id]?'ON':'OFF',settings[id]?'on':'','aria-label="'+name+'" aria-pressed="'+settings[id]+'"')+'</div>';
  return '<section class="options">'+toggle('sound','サウンド')+slider('volume','音量',0,100,1,'%')+slider('speed','文字送り（0で一括）',0,75,1,' 字/秒')+slider('delay','自動送りの間隔',.5,5,.1,' 秒')+toggle('skip','未読スキップ')+toggle('motion','カメラ・演技・光粒')+'<p class="hint">設定は全作品共通です。スキップは選択肢と結末で停止します。</p>'+btn('title','タイトルに戻る')+'</section>'
 }
 function chart(){
  const available=books.cast.filter(a=>g.scenes.some(k=>g.nodes[k].route===a.id));
  const nav=available.length?'<div class="tabs">'+[['','全員'],...available.map(a=>[a.id,a.name.split(' ').pop()])].map(([key,t])=>btn('route-'+key,t,route===key?'on':'')).join('')+'</div>':'';
  rows=g.scenes.filter(id=>!route||!g.nodes[id].route||g.nodes[id].route===route);
  return '<div class="controls">'+progress(rows,game.seen)+nav+'</div><p class="hint">記録のある地点を選ぶと、そのときの返事を引き継いで再開します。</p><section class="chart">'+g.chapters.map((ch,i)=>{
   let list=rows.filter(k=>g.nodes[k].ch===i);if(!list.length)return '';
   return '<div class="chapter"><h3><b>'+pad(i+1)+'　'+esc(ch.time)+'</b>'+esc(ch.title)+'</h3><div>'+list.map(id=>{
    const n=g.nodes[id],read=game.seen(id);
    return btn('visit-'+rows.indexOf(id),(game.data.slots.auto?.at===id?'▶ ':n.end?'✧ ':n.pick?'◇ ':'· ')+esc(read?n.title:'未到達'),'point',read?'':'disabled')
   }).join('')+'</div></div>'
  }).join('')+'</section>'
 }
 function log(){
  return Core.history(game.cursor).map(v=>'<article><b>'+D.names[v.line.actor]+'</b><p>'+esc(v.line.text)+'</p>'+(v.reply?'<small>◇ '+esc(v.reply)+'</small>':'')+'</article>').join('')
 }
 function renderPanel(){
  $('overlay')?.remove();if(!panel)return;
  app.querySelector('main').inert=true;const el=document.createElement('section');el.id='overlay';app.appendChild(el);
  if(panel==='image'){
   const pic=g.album[idx];el.className='image';el.innerHTML='<img id="original" alt="'+D.pictures[pic]+'" draggable="false" src="'+(media.art[pic]||db.art[pic].toDataURL())+'"><nav>'+btn('zoom','拡大 / 縮小')+btn('close','戻る　×')+'</nav>';transform();return
  }
  let inner='';
  switch(panel){
   case 'menu':inner='<div class="options">'+['save','load','map','cg','memory','config','log','title'].map(p=>btn(p,labels[p]?.[1]||'タイトルに戻る')).join('')+'</div>';break;
   case 'config':inner=config();break;
   case 'map':inner=chart();break;
   case 'log':inner=log();break;
   case 'load':case 'save':inner=slots();break;
   default:inner=library()
  }
  el.innerHTML='<section class="sheet"><header><h2>'+labels[panel][0]+'</h2><span>'+labels[panel][1]+'</span><b>'+esc(g.title)+'</b>'+btn('close','戻る　×')+'</header><div class="body">'+inner+'</div></section>';
  const box=el.querySelector('.body');if(panel==='log')box.scrollTop=box.scrollHeight
 }
 function transform(){
  const im=$('original');if(!im)return;
  px=Math.max(-innerWidth*(zoom-1)/2,Math.min(innerWidth*(zoom-1)/2,px));
  py=Math.max(-innerHeight*(zoom-1)/2,Math.min(innerHeight*(zoom-1)/2,py));
  im.style.transform='translate('+px+'px,'+py+'px) scale('+zoom+')'
 }
 function load(r){if(!game.load(r)){note('この記録は読み込めません');return}mode='';run()}
 function write(key){
  if(game.data.slots[key]&&!confirm('この記録を上書きしますか？'))return;
  game.save(key);if(panel)renderPanel();note(game.local?'セーブしました':'この画面に一時保存しました')
 }
 function act(cmd){
  const [id,num]=cmd.split('-'),i=Number(num);chime(['start','book','choose','resume'].includes(id));
  if(id==='sound'||panel==='config'&&['motion','skip'].includes(id)){
   settings[id]=!settings[id];keep();audio();motion();if(panel)renderPanel();return
  }
  if(Object.hasOwn(labels,id)){modal(id);return}
  switch(id){
   case 'book':if(draft&& !confirm('台本の試遊を終えますか？　試遊中の記録は破棄されます。'))return;select(i);break;
   case 'import':$('file').click();break;
   case 'title':title();break;
   case 'start':if(game.data.slots.auto&&!confirm('はじめから読みますか？　「つづきから」の位置が変わります。手動セーブは残ります。'))return;game.start();run();break;
   case 'resume':load(game.data.slots.auto);break;
   case 'choose':{const e=game.choices()[i];if(e)next(e.id);break}
   case 'auto':case 'skip':setMode(id);break;
   case 'hide':hidden=!hidden;mode='';line(false);break;
   case 'prev':if(ri){ri--;sceneTime=0;line()}break;
   case 'exit':exitReplay();break;
   case 'close':closePanel();break;
   case 'slot':if(panel==='load')load(game.data.slots[rows[i]]);else write(rows[i]);break;
   case 'view':individual=!individual;page=Math.floor(idx/count());renderPanel();break;
   case 'prevItem':case 'nextItem':case 'left':case 'right':{
    let n=panel==='cg'?g.album.length:panel==='memory'?g.finals.length:30,sign=['left','prevItem'].includes(id)?-1:1;
    const total=Math.ceil(n/count());
    if(individual){idx=(idx+sign+n)%n;page=Math.floor(idx/count())}
    else{page=(page+total+sign)%total;idx=page*count()}
    renderPanel();break
   }
   case 'open':idx=i;if(panel==='cg'){panel='image';zoom=1;px=py=0;renderPanel()}else playReplay(g.finals[idx]);break;
   case 'zoom':zoom=zoom===1?1.75:zoom===1.75?2.75:1;px=py=0;transform();break;
   case 'visit':if(game.revisit(rows[i]))run();break;
   case 'route':route=num;renderPanel();break;
   case 'again':{const n=game.cursor.st.trail.slice().reverse().find(a=>a.n.pick);if(n)load(Flight.prefix(game.cursor.st,n.n.id));else title();break}
   case 'reminisce':playReplay(current().n.id);break;
   case 'full':if(document.fullscreenElement)document.exitFullscreen();else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>note('この環境では全画面にできません'));else note('端末の全画面機能をお使いください');break
  }
 }
 app.addEventListener('click',e=>{
  if(settings.sound&&music.paused)audio();
  const b=e.target.closest('button');
  if(b){if(!b.disabled)act(b.dataset.do);return}
  if(panel){if(e.target.id==='overlay')closePanel();return}
  if(screen==='play'||screen==='replay'){if(mode){mode='';line(false)}else next()}
 });
 app.addEventListener('input',e=>{
  const k=e.target.dataset.range;if(!k)return;settings[k]=+e.target.value;keep();
  e.target.nextElementSibling.value=settings[k]+({volume:'%',speed:' 字/秒',delay:' 秒'})[k];audio()
 });
 $('file').onchange=async e=>{
  const f=e.target.files[0];if(!f)return;e.target.value='';
  try{
   if(f.size>1800000)throw Error('1.8MB以下の台本を選んでください');
   const {book}=D.importData(await f.text()),i=works.findIndex(a=>a.id===book.id);
   if(i<0)throw Error('対応する作品が見つかりません');
   Core.compile(book);
   if(confirm('『'+book.title+'』を試遊しますか？\n本編の記録は変更されません。試遊中のセーブは作品を切り替えるかページを閉じると消えます。'))select(i,book)
  }catch(ex){note('読込エラー　'+(ex instanceof SyntaxError?'JSON形式を確認してください':ex.message))}
 };
 function motion(){document.body.classList.toggle('still',!settings.motion)}
 let drag;
 addEventListener('pointerdown',e=>{if(e.target.id==='original')drag=[e.clientX-px,e.clientY-py]});
 addEventListener('pointermove',e=>{
  if(drag){px=e.clientX-drag[0];py=e.clientY-drag[1];transform()}
  mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5
 });
 for(const e of ['pointerup','pointercancel','blur'])addEventListener(e,()=>drag=null);
 addEventListener('keydown',e=>{
  if(!work||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
  const k=e.key.toLowerCase(),a=cmd=>{e.preventDefault();act(cmd)};
  if(k==='escape'){
   if(panel)return a('close');
   if(hidden)return a('hide');
   if(screen==='play')return a('menu');
   if(screen==='replay')return a('exit');
   if(screen==='end')return a('title');return
  }
  if(e.target.tagName==='INPUT')return;
  if(k==='m')return a('sound');if(k==='f')return a('full');
  if(panel){
   if(['cg','memory'].includes(panel)&&k==='g')return a('view');
   if(panel==='image'&&k==='z')return a('zoom');
   if(['cg','memory','save','load'].includes(panel)&&['arrowleft','arrowright'].includes(k))return a(k==='arrowleft'?'left':'right');
   return
  }
  if((k===' '||k==='enter')&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible'))return;
  if(k==='c'&&['title','play'].includes(screen))return a('config');
  if(!['play','replay'].includes(screen))return;
  if([' ','enter','arrowright'].includes(k)){e.preventDefault();next();return}
  if(k==='a')return a('auto');if(k==='h')return a('hide');
  if(screen==='replay'){if(k==='arrowleft')a('prev');return}
  if(k==='f5'){e.preventDefault();write('quick');return}
  if(k==='f9'){e.preventDefault();load(game.data.slots.quick);return}
  if(+k>=1&&complete&&game.choices()[+k-1])return a('choose-'+(+k-1));
  const cmd={s:'skip',t:'map',l:'log',d:'save',r:'load'}[k];if(cmd)a(cmd)
 });
 document.addEventListener('visibilitychange',()=>{lastTime=now();if(work)audio()});
 function size(){
  const d=Math.min(devicePixelRatio,2,2048/Math.max(innerWidth,innerHeight));cv.width=innerWidth*d;cv.height=innerHeight*d
 }
 addEventListener('resize',size);
 let lastDraw=-1;
 function loop(t){
  const dt=Math.min(.1,(t-lastTime)/1000);lastTime=t;
  if(!panel){
   sceneTime+=dt;
   if(screen==='play'||screen==='replay'){
    if(!complete){age+=dt;reveal()}
    else if(mode&&!hidden){
     elapsed+=dt;
     if(elapsed>(mode==='skip'?.085:settings.delay)){
      if(screen==='play'&&current().n.end&&current().i===current().n.lines.length-1){mode='';line(false)}
      else next()
     }
    }
   }
  }
  if(t-lastDraw>=(panel?165:settings.motion?16:60)){
   const time=settings.motion?sceneTime:2.1,w=cv.width,h=cv.height;
   if(screen==='title')Lens.title(c,db,w,h,work,time,settings.motion?mx:0,settings.motion?my:0);
   else{
    const {n,line:l}=current();
    Lens.shot(c,db,w,h,work,n,l,time,settings.motion&&!complete&&!panel);
    if(sceneTime<.42&&settings.motion){
     c.fillStyle='rgba(10,20,38,'+.46*(1-Lens.ease(sceneTime/.42))+')';c.fillRect(0,0,w,h)
    }
   }
   lastDraw=t
  }
  requestAnimationFrame(loop)
 }
 async function init(){
  motion();size();
  const art={};
  await Promise.all(Object.entries(media.art).map(async([id,url])=>{const a=new Image();a.src=url;await a.decode();art[id]=a}));
  db=Lens.setup(art,canvas);select(works[last]?last:0);lastTime=now();requestAnimationFrame(loop)
 }
 init().catch(e=>{app.textContent='読み込みに失敗しました。再読み込みをお試しください。 '+e.message})
})();
