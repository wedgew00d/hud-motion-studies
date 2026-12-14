(async()=>{
 const P=Player,$=id=>document.getElementById(id),stage=$('stage'),canvas=$('screen'),actions=$('actions');
 const V=Vault,slots='aster.12.slots.v1',key='aster.12.progress.v1',read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
 const book=V.fresh(read(slots));V.show(book,'load');
 const prior=read(key)||read('aster.11.dialogue.v1'),system=read('aster.10.harmonics.v1')?.prefs;
 const s=P.create(prior,system,matchMedia('(prefers-reduced-motion: reduce)').matches);
 const surface=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 const art={};
 const load=name=>new Promise((resolve,reject)=>{
  const img=new Image();img.onload=()=>{art[name]=img;resolve()};img.onerror=()=>reject(Error(name));img.src=FILES[name]
 });
 try{
  const names=Object.keys(FILES).filter(k=>!['table','echo','home'].includes(k));
  const fonts=['700 26px Inter','700 32px Barlow','400 15px "DM Mono"'];
  await Promise.all([...names.map(load),Promise.race([new Promise(r=>setTimeout(r,700)),Promise.allSettled(fonts.map(f=>document.fonts?.load(f)))])])
 }catch(err){
  $('loadnote').textContent='画像を読み込めませんでした　'+err.message;
  $('retry').hidden=false;$('retry').onclick=()=>location.reload();return
 }
 const paint=makePainter(canvas,art,surface);
 let W,H,dirty=true,fitting=true,revision=-1,blocked=false,last=0,v=-1;
 const resize=()=>{fitting=dirty=true};
 addEventListener('resize',resize);document.addEventListener('fullscreenchange',resize);
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(resize).observe(stage.parentElement);
 function fit(){
  const w=stage.parentElement.clientWidth,h=stage.parentElement.clientHeight;
  W=h>w*1.05?900:1600;H=W===900?P.K(h*900/w,1500,2080):900;
  const k=Math.min(w/W,h/H),dpr=Math.min(devicePixelRatio||1,2,1.35/k);
  stage.style.width=W*k+'px';stage.style.height=H*k+'px';
  canvas.width=Math.max(1,Math.round(W*k*dpr));canvas.height=Math.max(1,Math.round(H*k*dpr));fitting=false
 }
 let saved=0;
 function note(str){if(book.open)V.message(book,str);else P.notify(s,str)}
 function persist(){
  if(book.revision!==saved){
   saved=book.revision;
   try{localStorage.setItem(slots,JSON.stringify(book.data));book.session=blocked}
   catch{book.session=true;note('この画面を閉じるまで記録します')}
  }
  if(s.revision!==revision){
   revision=s.revision;
   try{localStorage.setItem(key,P.dump(s))}catch{
    if(!blocked){note('この画面を閉じるまで記録します');blocked=book.session=true}
   }
  }
 }
 // Synchronized loops keep the musical phrase when the camera cuts.
 let ctx,channels=[],master,fxBus,loading=false;
 function mix(){
   if(!ctx)return;
   const phase=P.node(s).phase,q=phase===1?1:phase>=2?2:0,t=ctx.currentTime;
   master.gain.setTargetAtTime(s.muted||document.hidden?0:s.fx.master*.01,t,.022);
   fxBus.gain.setTargetAtTime(s.fx.se*.01,t,.035);
   channels.forEach((bus,i)=>bus.gain.setTargetAtTime(i===q?s.fx.bgm*((book.open||s.overlay)?.0045:.009):0,t,.23))
 }
 async function enable(){
  if(s.muted||document.hidden){mix();return}
  try{
   if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    master=ctx.createGain();master.connect(ctx.destination);
    fxBus=ctx.createGain();fxBus.connect(master);mix()
   }
   if(ctx.state==='suspended')await ctx.resume();
   if(channels.length||loading)return;
   loading=true;
   const tracks=await Promise.all(['table','echo','home'].map(async name=>{
    const src=FILES[name];let buffer;
    if(src.startsWith('data:')){
      const raw=atob(src.split(',')[1]),u=new Uint8Array(raw.length);
      for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i);buffer=u.buffer
    }else buffer=await (await fetch(src)).arrayBuffer();
    return ctx.decodeAudioData(buffer)
   }));
   const start=ctx.currentTime+.05;
   channels=tracks.map((buffer,i)=>{
    const src=ctx.createBufferSource(),gain=ctx.createGain();gain.gain.value=0;
    src.buffer=buffer;src.loop=true;src.connect(gain);gain.connect(master);src.start(start);return gain
   });mix()
  }catch{loading=false;s.muted=true;note('音声を読み込めませんでした');mix()}
 }
 function sound(id){
  if(!ctx||s.muted||s.skip||document.hidden)return;
  const ring=id==='bell',cut=id==='cut';
  const notes=ring?[880,1318.51]:cut?[132,99]:id==='select'?[659.25,987.77]:[783.99];
  for(let [j,hz] of notes.entries()){
   const t=ctx.currentTime+j*(ring?.46:.068),o=ctx.createOscillator(),g=ctx.createGain();
   o.frequency.value=hz;
   const end=t+(ring?1.67:cut?.34:.14);
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(ring?.19:cut?.21:.06,t+.007);
   g.gain.exponentialRampToValueAtTime(.0001,end);o.connect(g);g.connect(fxBus);o.start(t);o.stop(end+.01)
  }
 }
 function enlarge(){
   const fail=()=>P.notify(s,'全画面表示を利用できません');
   try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(fail)}catch{fail()}
 }
 const menuEnd=['again','route','reset'];
 function turn(d){
   const count=book.mode==='save'?5:8;
   const p=(book.page+d+count)%count;
   V.move(book,p,0)
 }
 function shelfCommand(id){
   if(book.modal){
    if(id==='cancel')V.cancel(book);
    if(id==='accept')V.apply(book,s);
    return
   }
   if(id==='resume')V.close(book);
   else if(id==='load'||id==='save')V.switchMode(book,id);
   else if(id==='primary')V.ask(book,book.mode);
   else if(id==='delete'||id==='lock')V.ask(book,id);
   else if(id==='next'||id==='prev')turn(id==='next'?1:-1);
   else if(id.startsWith('page'))V.move(book,Number(id.slice(4)),0);
   else if(id.startsWith('slot')){
     const i=Number(id.slice(4));
     if(book.sel===i)V.ask(book,book.mode);
     else V.move(book,book.page,i)
   }
 }
 function autoCheck(before,depth){
   if(s.path.length===depth+1&&s.path[depth-1]===before.id)V.autosave(book,s,before)
 }
 function act(id){
   if(book.fly)return;
   const before=P.node(s),depth=s.path.length;
   const writing=id==='accept'&&book.modal==='save';
   if(id==='resume')s.ttl=0;
   dirty=true;
   if(id==='mute'){s.muted=!s.muted;enable()}
   else if(id==='quick'&&!book.modal){
    if(V.push(book,s,'quick'))note('クイックセーブしました')
   }
   else if(id==='qload'&&!book.modal){
    if(!book.data.quick.length)note('クイックセーブはありません');
    else{
     const open=book.open;
     V.show(book,'load',[6,0]);V.ask(book,open?'load':'quickLoad')
    }
   }
   else if(book.open)shelfCommand(id);
   else if(id==='save'||id==='load'){
     s.skip=false;s.hot='';s.ttl=0;V.show(book,id)
   }
   else if(id==='fs')enlarge();
   else if(id==='auto'||id==='skip')P.toggle(s,id);
   else if(id==='hide'||id==='show'){s.hidden=!s.hidden;s.skip=false}
   else if(id==='go')P.forward(s);
   else if(id==='log'||id==='cfg')P.menu(s,id);
   else if(id==='close'||id==='close2')P.menu(s,'');
   else if(id==='older'||id==='newer')s.logPage=P.K(s.logPage+(id==='older'?1:-1),0,Math.ceil(s.path.length/5)-1);
   else if(id.startsWith('jump'))P.back(s,Number(id.slice(4)));
   else if(id.startsWith('pick'))P.select(s,Number(id.slice(4)));
   else if(id==='again'||id==='route')P.back(s,s.path.indexOf(id==='again'?'r'+P.node(s).route+'.ask':'call'));
   else if(id==='reset')P.reset(s);
   else if(id.includes('-')){
    const [dir,k]=id.split('-'),step=({rate:4,size:5,glass:5,master:10,bgm:10})[k]||1;
    P.edit(s,k,s.fx[k]+(dir==='plus'?step:-step));
    if(k==='master'||k==='bgm'){s.muted=false;enable()}
   }
   autoCheck(before,depth);
   mix();sound(writing||id==='quick'?'bell':id.startsWith('pick')||id==='accept'?'select':'key');persist()
 }
 function moveCursor(id){
  if(id.startsWith('pick'))s.cursor=Number(id.slice(4));
  if(s.over&&menuEnd.includes(id))s.cursor=menuEnd.indexOf(id)
 }
 let controls=new Map(),geometry='';
 function sync(hits){
  const sig=hits.map(h=>[h.id,h.x,h.y,h.w,h.h].join('@')).join('|')+W+'/'+H;
  if(sig!==geometry){
   geometry=sig;
   const ids=new Set(hits.map(h=>h.id));
   for(const [id,b] of controls)if(!ids.has(id)){b.remove();controls.delete(id);if(s.hot===id)s.hot=''}
   for(let [i,h] of hits.entries()){
    const id=h.id;let b=controls.get(id);
    if(!b){
     b=document.createElement('button');b.id='cmd-'+id;b.type='button';
     b.onclick=()=>act(id);
     b.onpointerenter=e=>{s.hot=id;if(e.pointerType!=='touch')moveCursor(id);dirty=true};
     b.onpointerleave=()=>{if(s.hot===id)s.hot='';dirty=true};
     b.onfocus=()=>{moveCursor(id);dirty=true};
     controls.set(id,b)
    }
    if(actions.children[i]!==b)actions.insertBefore(b,actions.children[i]||null);
    Object.assign(b.style,{left:h.x/W*100+'%',top:h.y/H*100+'%',width:h.w/W*100+'%',height:h.h/H*100+'%'})
   }
  }
  for(const {id,name} of hits){
   const a=controls.get(id);
   if(a.getAttribute('aria-label')!==name)a.setAttribute('aria-label',name);
   if(id==='auto'||id==='skip')if(a.getAttribute('aria-pressed')!==String(s[id]))a.setAttribute('aria-pressed',s[id])
  }
 }
 stage.addEventListener('pointermove',e=>{
  const b=stage.getBoundingClientRect();s.tx=(e.clientX-b.left)/b.width-.5;s.ty=(e.clientY-b.top)/b.height-.5
 });
 stage.addEventListener('pointerleave',()=>{s.tx=s.ty=0});
 stage.addEventListener('contextmenu',e=>{e.preventDefault();if(book.open)act(book.modal?'cancel':'resume');else if(s.overlay)act('close');else if(!s.over)act('hide')});
 let lastScroll=-1000;
 stage.addEventListener('wheel',e=>{
  if(!e.deltaY||e.ctrlKey||s.hidden)return;
  e.preventDefault();
  if(e.timeStamp-lastScroll<260)return;lastScroll=e.timeStamp;
  if(book.open)act(e.deltaY<0?'prev':'next');else if(!s.overlay&&e.deltaY<0)act('log');else if(s.overlay==='log')act(e.deltaY<0?'older':'newer')
 },{passive:false});
 addEventListener('keydown',e=>{
  const k=e.key.toLowerCase(),advance=k==='enter'||k===' ';
  if(e.altKey||e.metaKey||e.ctrlKey||e.isComposing)return;
  if(advance&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&e.target.id!=='cmd-go'&&e.target.id!=='cmd-show')return;
  if((k==='f5'||k==='f9')&&!s.overlay&&!s.hidden)e.preventDefault();
  if(e.repeat&&!k.startsWith('arrow'))return;
  let op;
  if(book.open){
   if(book.fly)return;
   if(book.modal){
    if(k==='escape')op='cancel';else if(advance)op='accept'
   }else if(k.startsWith('arrow')||/^[1-6]$/.test(k)){
    const d=({arrowleft:-1,arrowright:1,arrowup:-2,arrowdown:2})[k];
    V.move(book,book.page,d?(book.sel+d+6)%6:Number(k)-1);
    if(e.target.tagName==='BUTTON')e.target.blur();
    dirty=true;e.preventDefault();return
   }else op=advance?'primary':({escape:'resume',d:'save',r:'load',m:'mute',f5:'quick',f9:'qload',pageup:'prev',pagedown:'next'})[k]
  }else if(s.overlay){
   if(k==='escape'||(s.overlay==='log'&&k==='l')||(s.overlay==='cfg'&&k==='c'))op='close';
   else if(s.overlay==='log')op=({arrowleft:'older',arrowup:'older',arrowdown:'newer',arrowright:'newer',pageup:'older',pagedown:'newer'})[k]
  }else if(s.hidden){if(advance||k==='escape'||k==='h')op='show'}
  else if(['f5','f9','d','r'].includes(k))op=({f5:'quick',f9:'qload',d:'save',r:'load'})[k];
  else if(k==='m'||k==='f'||k==='c'||k==='l')op=({m:'mute',f:'fs',c:'cfg',l:'log'})[k];
  else if(s.over||P.ready(s)){
    const list=s.over?menuEnd:P.node(s).choice.map((_,i)=>'pick'+i);
    if(k.startsWith('arrow')){
      s.cursor=(s.cursor+list.length+(['arrowleft','arrowup'].includes(k)?-1:1))%list.length;
      if(e.target.tagName==='BUTTON')e.target.blur();dirty=true;e.preventDefault();return
    }
    if(advance)op=list[s.cursor];else if(/^[1-3]$/.test(k))op=list[Number(k)-1];
    else if(k==='h'&&!s.over)op='hide';else if(k==='escape')op='log'
  }else if(advance||k==='arrowright')op='go';
  else op=({h:'hide',a:'auto',s:'skip',arrowleft:'log',escape:'cfg'})[k];
  if(op){e.preventDefault();act(op)}
 });
 addEventListener('aster:config',e=>{if(e.detail?.prefs){s.fx=P.clean({...s.fx,...e.detail.prefs});s.revision++;dirty=true;mix()}});
 addEventListener('pagehide',persist);
 document.addEventListener('visibilitychange',()=>{last=0;dirty=true;mix();if(document.hidden)persist()});
 function render(now){
  const dt=last?Math.min(.13,(now-last)/1000):0;
  const pause=book.open?(book.fly||book.glide<.4||book.phase<.65||book.flash>0?.012:s.fx.motion?.032:.096):
   (s.overlay||(!s.fx.motion&&P.finished(s)))?.096:P.finished(s)&&s.age>.7?.032:.012;
  if(!dirty&&last&&dt<pause){
   requestAnimationFrame(render);return
  }
  if(fitting)fit();last=now;
  if(book.open){
   if(V.tick(book,s,dt)){mix();sound('bell')}
  }else{
    const before=P.node(s),depth=s.path.length;
    P.tick(s,dt);autoCheck(before,depth)
  }
  if(v!==s.version){
   v=s.version;const n=P.node(s);
   $('speak').textContent=P.cast[n.who].name+'　'+n.text;
   mix();if(n.cue)sound(n.cue)
  }
  sync(paint(s,W,H,book));persist();dirty=false;
  requestAnimationFrame(render)
 }
 if(s.path.length>1)P.notify(s,'前回の続きから再開しました');
 render(performance.now());$('loading').hidden=true
})();
