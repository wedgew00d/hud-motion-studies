(async()=>{
 const P=Player,$=id=>document.getElementById(id),stage=$('stage'),canvas=$('screen'),actions=$('actions');
 const V=Vault,slots='aster.15.slots.v1',key='aster.15.progress.v1',meta='aster.15.navigation.v1',read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
 const book=V.fresh(read(slots)||read('aster.14.slots.v1')||read('aster.13.slots.v1')||read('aster.12.slots.v1'));
 const prior=read(key)||read('aster.14.progress.v1')||read('aster.13.progress.v1')||read('aster.12.progress.v1')||read('aster.11.dialogue.v1'),system=read('aster.10.harmonics.v1')?.prefs;
 const s=P.create(prior,system,matchMedia('(prefers-reduced-motion: reduce)').matches);
 const Hubs=Nexus,nav=read(meta)||read('aster.14.navigation.v1')||read('aster.13.navigation.v1'),hub=Hubs.make(nav?.has??(s.path.length>1||s.read.size>0),nav?.plate);
 book.story=true;
 let lib=Keeps.library(s);
 const views=connectViews(()=>s.fx,changeSettings,leaveView,()=>lib.cg,()=>art);
 function changeSettings(prefs){
  s.fx=P.clean({...s.fx,...prefs});s.revision++;dirty=true;
  if(!s.fx.auto)s.auto=false;
  persist();mix()
 }
 function arrive(){
   if(!s.fx.motion||!stage.animate)return;
   stage.getAnimations().forEach(a=>a.cancel());
   stage.animate([{opacity:.48,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:235,easing:'ease-out'})
 }
 function leaveView(toTitle){
  views.close();
  if(toTitle){Hubs.transit(hub,s,'title');hub.cursor=hub.has?1:0}
  else Hubs.navigate(hub,s,'leave',P);
  resize();last=0;persist();mix();arrive();
  requestAnimationFrame(render)
 }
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
 let saved=read(slots)?0:-1,lastNav='';
 function note(str){if(book.open)V.message(book,str);else P.notify(s,str)}
 function persist(){
  const token=hub.plate+':'+hub.has;
  if(token!==lastNav){
   lastNav=token;
   try{localStorage.setItem(meta,JSON.stringify({has:hub.has,plate:hub.plate}))}catch{}
  }
  if(book.revision!==saved){
   saved=book.revision;
   try{localStorage.setItem(slots,JSON.stringify(book.data));book.session=blocked}
   catch{book.session=true;note('この画面を閉じるまで記録します')}
  }
  if(s.revision!==revision){
   revision=s.revision;
   const next=Keeps.library(s);
   if(hub.page==='game'&&!book.open){
    if(next.memory.some((on,i)=>on&&!lib.memory[i])){note(next.complete?'特別回想　'+P.E.afterword.title:'結末を記録　／　回想に追加');sound('bell')}
    else if(next.cg.some((on,i)=>on&&!lib.cg[i])){note('CG ギャラリーに追加しました');sound('select')}
   }
   lib=next;
   try{localStorage.setItem(key,P.dump(s))}catch{
    if(!blocked){note('この画面を閉じるまで記録します');blocked=book.session=true}
   }
  }
 }
 // Synchronized loops keep the musical phrase when the camera cuts.
 let ctx,channels=[],master,fxBus,loading=false;
 function mix(){
   if(!ctx)return;
   const phase=hub.page==='album'?(hub.album.view==='replay'?2:1):hub.page==='chart'?1:hub.page==='title'?0:P.node(s).phase,q=phase===1?1:phase>=2?2:0,t=ctx.currentTime;
   if(Hubs.external(hub)){master.gain.setTargetAtTime(0,t,.01);if(ctx.state==='running')ctx.suspend().catch(()=>{});return}
   if(!s.muted&&!document.hidden&&ctx.state==='suspended')ctx.resume().catch(()=>{});
   master.gain.setTargetAtTime(s.muted||document.hidden?0:s.fx.master*.01,t,.022);
   fxBus.gain.setTargetAtTime(s.fx.se*.01,t,.035);
   channels.forEach((bus,i)=>bus.gain.setTargetAtTime(i===q?s.fx.bgm*((book.open||s.overlay||hub.page==='pause')?.0045:.009):0,t,.23))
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
  if(!ctx||s.muted||s.skip||document.hidden||Hubs.external(hub))return;
  const ring=id==='bell',cut=id==='cut';
  const notes=ring?[880,1318.51]:cut?[132,99]:id==='select'?[659.25,987.77]:[783.99];
  for(let [j,hz] of notes.entries()){
   const t=ctx.currentTime+j*(ring?.46:.068),o=ctx.createOscillator(),g=ctx.createGain();
   o.type=s.fx.tone===1?'triangle':'sine';o.frequency.value=hz*(s.fx.tone===2?.82:1);
   const end=t+(ring?1.67:cut?.34:.14);
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(ring?.19:cut?.21:.06,t+.007);
   g.gain.exponentialRampToValueAtTime(.0001,end);o.connect(g);g.connect(fxBus);o.start(t);o.stop(end+.01)
  }
 }
 function enlarge(){
   const fail=()=>P.notify(s,'全画面表示を利用できません');
   try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(fail)}catch{fail()}
 }
 const menuEnd=['again','route','reset','endTitle','chart','memory'];
 function turn(d){
   const count=book.mode==='save'?5:7;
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
 function menuAction(id){
   if(id.startsWith('plate'))Hubs.slide(hub,Number(id.slice(5)));
   else if(id==='save'||id==='load'){
    V.show(book,id);book.origin=hub.page;s.hot='';s.skip=false;s.ttl=0
   }else{
    Hubs.navigate(hub,s,id==='cfg'?'config':id,P);
    if(Hubs.external(hub)){
     mix();views.open(hub.page,hub.back)
    }
   }
 }
 function act(id){
   if(book.fly||Hubs.external(hub))return;
   const before=P.node(s),depth=s.path.length;
   const writing=id==='accept'&&book.modal==='save';
   if(id==='resume')s.ttl=0;
   dirty=true;
   if(id==='mute'){s.muted=!s.muted;enable()}
   else if(!book.open&&id==='fs')enlarge();
   else if(!book.open&&hub.page==='album'){
    const b=hub.album,old=b.view;if(id==='zoom'){s.tx=s.ty=hub.px=hub.py=0}
    if(id==='extras'&&b.lib.complete){menuAction(b.kind)}
    else{
      Keeps.act(hub,id);s.hot='';
      if(hub.page!=='album'||b.view!==old)arrive()
    }
   }
   else if(!book.open&&!hub.modal&&(id==='cg'||id==='memory')){Keeps.open(hub,s,id);arrive()}
   else if(!book.open&&hub.page==='chart'){
    Chronicle.act(hub,s,book,id);
    if(hub.page!=='chart'){v=-1;arrive()}
   }
   else if(!book.open&&id==='chart'){Chronicle.enter(hub,s);arrive()}
   else if(!book.open&&(hub.page!=='game'||id==='pause'||id==='cfg'))menuAction(id);
   else if(book.open&&book.origin==='title'&&['quick','save','qload'].includes(id))return;
   else if(id==='quick'&&!book.modal){
    if(V.push(book,s,'quick'))note('クイックセーブしました')
   }
   else if(id==='qload'&&!book.modal){
    if(!book.data.quick.length)note('クイックセーブはありません');
    else{
     const open=book.open;if(!open)book.origin=hub.page;
     V.show(book,'load',[6,0]);V.ask(book,open?'load':'quickLoad')
    }
   }
   else if(book.open)shelfCommand(id);
   else if(id==='save'||id==='load'){
     menuAction(id)
   }
   else if(id==='auto'||id==='skip')P.toggle(s,id);
   else if(id==='hide'||id==='show'){s.hidden=!s.hidden;s.skip=false}
   else if(id==='go')P.forward(s);
   else if(id==='log')P.menu(s,id);
   else if(id==='close')P.menu(s,'');
   else if(id==='older'||id==='newer')s.logPage=P.K(s.logPage+(id==='older'?1:-1),0,Math.ceil(s.path.length/5)-1);
   else if(id.startsWith('jump'))P.back(s,Number(id.slice(4)));
   else if(id.startsWith('pick'))P.select(s,Number(id.slice(4)));
   else if(id==='again'||id==='route')P.back(s,s.path.indexOf(id==='again'?'r'+P.node(s).route+'.ask':'call'));
   else if(id==='reset')P.reset(s);
   else if(id==='endTitle')Hubs.transit(hub,s,'title');
   if(id!=='accept')autoCheck(before,depth);
   if(!book.open)book.origin=null;
   if(['new','continue','resumeGame','pause','yes','endTitle','resume'].includes(id)&&!hub.modal)arrive();
   mix();sound(writing||id==='quick'?'bell':id.startsWith('pick')||id==='accept'?'select':'key');persist()
 }
 function moveCursor(id){
  if(hub.page==='chart'||hub.page==='album')return;
  if(!book.open&&hub.page!=='game'){Hubs.choose(hub,id);return}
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
     b.onclick=()=>{
      if(hub.page==='album'&&hub.album.dragEnd>performance.now()-140)return;
      act(id)
     };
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
 stage.addEventListener('pointerdown',e=>{
  if(hub.page==='album'&&hub.album.view==='photo'&&hub.album.zoom&&e.target.id.match(/^cmd-(play|clean)$/)){
   const p=hub.album.drag={x:e.clientX,y:e.clientY,tx:s.tx,ty:s.ty};
   e.target.setPointerCapture?.(e.pointerId)
  }
 });
 for(const type of ['pointercancel','pointerup'])stage.addEventListener(type,e=>{
  const b=hub.album;
  if(b?.drag){
   if(Math.hypot(b.drag.x-e.clientX,b.drag.y-e.clientY)>6)b.dragEnd=performance.now();
   b.drag=null
  }
 });
 stage.addEventListener('pointermove',e=>{
  const p=hub.page==='album'&&hub.album.drag;
  if(p){
   s.tx=P.K(p.tx+(p.x-e.clientX)/canvas.clientWidth,-.5,.5);
   s.ty=P.K(p.ty+(p.y-e.clientY)/canvas.clientHeight,-.5,.5);
   return
  }
  if(e.pointerType==='touch')return;
  const b=stage.getBoundingClientRect();s.tx=(e.clientX-b.left)/b.width-.5;s.ty=(e.clientY-b.top)/b.height-.5
 });
 stage.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch'&&!hub.album?.drag)s.tx=s.ty=0});
 stage.addEventListener('contextmenu',e=>{e.preventDefault();if(book.open)act(book.modal?'cancel':'resume');else if(hub.page==='album')act('return');else if(hub.modal)act('no');else if(hub.page==='chart')act('leaveMap');else if(hub.page==='pause')act('resumeGame');else if(hub.page!=='game')return;else if(s.overlay)act('close');else if(!s.over)act('hide')});
 let lastScroll=-1000;
 stage.addEventListener('wheel',e=>{
  if(!e.deltaY||e.ctrlKey||s.hidden)return;
  e.preventDefault();
  if(e.timeStamp-lastScroll<260)return;lastScroll=e.timeStamp;
  if(hub.page==='chart'||hub.page==='album'){act(e.deltaY>0?'next':'prev');return}
  if(!book.open&&hub.page!=='game'){if(!hub.modal){Hubs.step(hub,e.deltaY>0?1:-1);dirty=true}return}
  if(book.open)act(e.deltaY<0?'prev':'next');else if(!s.overlay&&e.deltaY<0)act('log');else if(s.overlay==='log')act(e.deltaY<0?'older':'newer')
 },{passive:false});
 addEventListener('keydown',e=>{
  if(Hubs.external(hub)){views.key(e);return}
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
  }else if(hub.page==='album'){
   op=advance?'play':({escape:'return',arrowleft:'prev',arrowright:'next',arrowup:'up',arrowdown:'down',g:'layout',h:'clean',z:'zoom',a:'autoPlay',m:'mute',f:'fs'})[k];
   if(op==='autoPlay'&&!s.fx.auto)op='';
   if(op&&e.target.tagName==='BUTTON')e.target.blur()
  }else if(hub.page==='chart'){
   if(hub.map.confirm)op=advance?'accept':k==='escape'?'cancel':'';
   else op=advance?'readHere':({escape:'leaveMap',t:'leaveMap',home:'locate',p:'tour',m:'mute',f:'fs',arrowleft:'left',arrowright:'right',arrowup:'up',arrowdown:'down','1':'node2','2':'node3','3':'node4'})[k];
   if(op&&e.target.tagName==='BUTTON')e.target.blur()
  }else if(hub.page!=='game'){
   if(!hub.modal&&k==='t')op='chart';
   else if(hub.modal)op=k==='escape'?'no':advance?'yes':'';
   else if(k.startsWith('arrow')){
     if(e.target.tagName==='BUTTON')e.target.blur();
     if(k==='arrowup'||k==='arrowdown')Hubs.step(hub,k==='arrowup'?-1:1);
     else Hubs.slide(hub,hub.plate+(k==='arrowright'?1:-1));
     dirty=true;persist();e.preventDefault();return
   }else if(advance)op=Hubs.rows(hub)[hub.cursor];
   else if(k==='escape'&&hub.page==='pause')op='resumeGame';
   else op=({m:'mute',f:'fs',c:'config',r:'load',g:'cg',d:hub.page==='pause'?'save':''})[k]
  }else if(s.overlay){
   if(k==='escape'||k==='l')op='close';
   else if(s.overlay==='log')op=({arrowleft:'older',arrowup:'older',arrowdown:'newer',arrowright:'newer',pageup:'older',pagedown:'newer'})[k]
  }else if(s.hidden){if(advance||k==='escape'||k==='h')op='show'}
  else if(k==='t')op='chart';
  else if(k==='escape')op='pause';
  else if(['f5','f9','d','r'].includes(k))op=({f5:'quick',f9:'qload',d:'save',r:'load'})[k];
  else if(k==='m'||k==='f'||k==='c'||k==='l')op=({m:'mute',f:'fs',c:'cfg',l:'log'})[k];
  else if(s.over||P.ready(s)){
    const list=s.over?menuEnd:P.node(s).choice.map((_,i)=>'pick'+i);
    if(k.startsWith('arrow')){
      s.cursor=(s.cursor+list.length+(['arrowleft','arrowup'].includes(k)?-1:1))%list.length;
      if(e.target.tagName==='BUTTON')e.target.blur();dirty=true;e.preventDefault();return
    }
    if(advance)op=list[s.cursor];else if(/^[1-6]$/.test(k))op=list[Number(k)-1];
    else if(k==='h'&&!s.over)op='hide'
  }else if(advance||k==='arrowright')op='go';
  else op=({h:'hide',a:'auto',s:'skip',arrowleft:'log'})[k];
  if(op){e.preventDefault();act(op)}
 });
 addEventListener('aster:config',e=>{if(e.detail?.prefs)changeSettings(e.detail.prefs)});
 addEventListener('pagehide',persist);
 document.addEventListener('visibilitychange',()=>{last=0;dirty=true;mix();if(document.hidden)persist()});
 function render(now){
  if(Hubs.external(hub))return;
  const dt=last?Math.min(.13,(now-last)/1000):0;
  const pause=!book.open&&hub.page!=='game'?(hub.age<.7||hub.stamp<.25||hub.blend<1?.012:s.fx.motion?.032:.1):book.open?(book.fly||book.glide<.4||book.phase<.65||book.flash>0?.012:s.fx.motion?.032:.096):
   (s.overlay||(!s.fx.motion&&P.finished(s)))?.096:P.finished(s)&&s.age>.7?.032:.012;
  if(!dirty&&last&&dt<pause){
   requestAnimationFrame(render);return
  }
  if(fitting)fit();last=now;
  if(book.open){
   if(V.tick(book,s,dt)){Hubs.transit(hub,s,'game');book.origin=null;mix();sound('bell')}
  }else if(hub.page!=='game'){
    if(hub.page==='chart'){
     const g=hub.map,i=g.index;
     Chronicle.tick(g,dt,s.fx);
     if(g.index!==i)sound('select');
    }
    if(hub.page==='album'){
     const b=hub.album,mode=b.view;
     Keeps.tick(hub,dt,s.fx);
     if(mode!==b.view){s.hot='';mix()}
     const row=b.cards[b.index],line=b.view==='replay'?b.lines[b.line]:null;
     const msg=line?P.cast[line.who].name+'　'+line.text:row.name+'　'+(row.open?row.line:row.hint);
     if($('speak').textContent!==msg)$('speak').textContent=msg
    }
    Hubs.tick(hub,dt,s.fx);const f=1-Math.exp((hub.page==='album'&&hub.album.view==='photo'?-17:-5)*dt);
    hub.px+=(s.tx-hub.px)*f;hub.py+=(s.ty-hub.py)*f
  }else{
    const before=P.node(s),depth=s.path.length;
    P.tick(s,dt);autoCheck(before,depth)
  }
  if(hub.page==='game'&&v!==s.version){
   v=s.version;const n=P.node(s);
   $('speak').textContent=P.cast[n.who].name+'　'+n.text;
   mix();if(n.cue)sound(n.cue)
  }
  if(hub.page==='chart'){
    const k=Chronicle.info(hub.map,s),str='航跡　'+k.time+'　'+k.title+'　'+k.label;
    if($('speak').textContent!==str)$('speak').textContent=str
  }
  sync(paint(s,W,H,book,hub));persist();dirty=false;
  requestAnimationFrame(render)
 }

 render(performance.now());$('loading').hidden=true
})();
