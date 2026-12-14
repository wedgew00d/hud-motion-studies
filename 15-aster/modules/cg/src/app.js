(()=>{
 const A=Archive, {K,wrap,zoomAt}=A, $=id=>root.getElementById(id);
 const stage=$('stage'),canvas=$('screen'),actions=$('actions'),dialog=$('settings'),film=$('film'),dock=$('dock');
 const key='aster.15.cg.v1',art={},buttons=new Map();
 const surface=(width,height)=>Object.assign(document.createElement('canvas'),{width,height});
 const paint=makePainter(canvas,art,surface);
 let saved;try{saved=JSON.parse(localStorage.getItem(key))}catch{}
 const p=A.prefs(saved);
 if(location.hash==='#grid'||location.hash==='#focus'){p.grid=location.hash==='#grid';p.blend=+p.grid}
 if(!saved&&(!port.settings().motion||matchMedia('(prefers-reduced-motion: reduce)').matches)){p.fx.motion=false;p.fx.kinetic=false}
 Object.assign(p,{x:p.index,goal:p.index,v:0,t:0,open:0,want:false,mix:p.variant[p.index]||0,tools:1,px:0,py:0,zoom:1,ox:0,oy:0,auto:false,hover:'',sound:false});
 let barHits=[],W=1600,H=900,ready=false,last=0,lastDraw=0,prevScene=-1,dirty=true,card=null,dx=0,dy=0,show=true,until=0,toast,clock=0,speed=1,paused=false,hideTimer,drag=false;
 const active=()=>wrap(Math.round(p.x));
 function store(){
  try{localStorage.setItem(key,JSON.stringify({index:wrap(p.goal),cursor:A.cast[wrap(p.goal)].id,grid:p.grid,read:p.read,mask:p.mask,fx:p.fx,variant:p.variant}))}catch{}
 }
 function note(msg){
  $('notice').textContent=msg;$('notice').hidden=false;clearTimeout(toast);
  toast=setTimeout(()=>$('notice').hidden=true,1650)
 }
 function fit(){
   if(!port.on&&W)return;
  const a=host.clientWidth,b=host.clientHeight;
  const tall=b>a*1.12;
  W=tall?900:1600;H=tall?K(900*b/a,1690,2060):900;
  let scale=Math.min(a/W,b/H);
  stage.style.width=W*scale+'px';stage.style.height=H*scale+'px';
  const ratio=Math.min(W===900?1.45:1.6,scale*(devicePixelRatio||1));
  canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);
  [p.ox,p.oy]=A.pan(W,H,p.zoom,p.ox,p.oy);dirty=true
 }
 window.addEventListener('resize',fit);fit();
 // Native audio starts only on an explicit input. Scrubbing and focus loss don't leave orphan audio.
 const song=new Audio();song.preload='none';song.loop=true;song.volume=.71;song.src=FILES.music;
 let ac;
 function playAudio(sync=false){
  song.volume=port.volume();
  $('mute').textContent=p.sound?'消音':'音をオン';dirty=true;
  if(!p.sound||(!port.on||document.hidden)||dialog.open||p.auto&&paused){song.pause();return}
  song.playbackRate=p.auto?speed:1;
  if(sync&&p.auto)try{song.currentTime=clock%36}catch{}
  if(song.paused)song.play().catch(err=>{
   if(err.name==='AbortError')return;
   p.sound=false;$('mute').textContent='音をオン';note('音をオンにできませんでした。もう一度お試しください。')
  })
 }
 function sound(){
  p.sound=!p.sound;
  if(p.sound)try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume().catch(()=>{})}catch{}
  playAudio(true);if(p.sound)tick(1)
 }
 function tick(strength=0){
  if(!port.on||!port.se()||!p.sound||!ac||ac.state!=='running'||p.auto)return;
  const t=ac.currentTime;
  for(let j=0;j<=strength;j++){
   const n=t+.057*j,o=ac.createOscillator(),g=ac.createGain();
   o.frequency.value=[659.25,987.77,1318.51][j];g.gain.setValueAtTime(0,n);
   g.gain.linearRampToValueAtTime((.044-.009*j)*port.se(),n+.006);g.gain.exponentialRampToValueAtTime(.0001,n+.25+j*.075);
   o.connect(g).connect(ac.destination);o.start(n);o.stop(n+.50)
  }
 }
 const fxRows={space:['パネルの遠近感','DEPTH'],mirror:['床の映り込み','MIRROR'],glass:['ガラスの反射光','GLASS'],glow:['光芒と発光','GLOW'],kinetic:['文字のモーション','TYPE'],motion:['一覧の動きと視差','MOTION'],words:['自動上映の台詞','SUBTITLE']};
 for(const [id,[label,tag]] of Object.entries(fxRows)){
   const el=document.createElement('label');el.className='row';
   el.innerHTML='<b>'+label+'</b><span>'+tag+'</span><input type="checkbox" id="fx-'+id+'">';
   el.lastChild.checked=p.fx[id];
   el.lastChild.onchange=ev=>{p.fx[id]=ev.target.checked;dirty=true;store();tick()};
   $('switches').append(el)
 }
 $('resetFx').onclick=()=>{p.fx=A.defaults();for(const id in fxRows)$('fx-'+id).checked=true;dirty=true;store();tick(1)};
 $('close').onclick=$('done').onclick=()=>dialog.close();
 dialog.onclose=()=>{last=0;playAudio(true);dirty=true};
 dialog.onclick=e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}};
 function settings(){dialog.showModal();playAudio();$('close').focus()}
 function wake(time=2700){show=true;until=performance.now()+time;dirty=true}
 function expose(){
   dock.classList.remove('dim');clearTimeout(hideTimer);
   if(!paused)hideTimer=setTimeout(()=>{if(!dock.matches(':hover')&&!dock.contains(root.activeElement))dock.classList.add('dim')},2300)
 }
 function syncBar(){
  $('pause').textContent=paused?'▶':'Ⅱ';$('pause').setAttribute('aria-label',paused?'再生':'一時停止');
  $('stamp').textContent=clock.toFixed(2).padStart(5,'0')+' / 36';
  $('scrub').value=clock
 }
 function demo(){
  p.auto=!p.auto;clock=0;paused=false;last=0;p.hover='';dirty=true;
  film.hidden=!p.auto;actions.hidden=p.auto;
  if(p.auto){
   p.want=false;p.open=0;p.x=p.goal;p.v=0;p.zoom=1;p.ox=0;p.oy=0;p.mix=p.variant[active()]||0;
   syncBar();expose()
  }else{clearTimeout(hideTimer);wake()}
  playAudio(true)
 }
 function pause(b=!paused){
  paused=b;last=0;dirty=true;expose();playAudio(true);syncBar()
 }
 function seek(n){clock=K(n,0,36);pause(true)}
 $('scrub').oninput=e=>seek(+e.target.value);
 $('pause').onclick=e=>{pause();e.currentTarget.blur()};
 $('mute').onclick=e=>{sound();e.currentTarget.blur();expose()};
 $('stop').onclick=demo;
 $('rate').onchange=e=>{speed=parseFloat(e.target.value);e.target.blur();playAudio(true);expose()};
 film.onpointermove=expose;
 film.onpointerdown=e=>{
   if(e.target!==film){expose();return}
   const [x,y]=point(e);
   const header=barHits.find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h);
   if(header){
    ({demo:()=>pause(),sound,settings,full:fullscreen})[header.id]();return
   }
   if(!dock.classList.contains('dim')&&!paused){clearTimeout(hideTimer);dock.classList.add('dim')}
   else expose()
 };
 dock.onfocusin=expose;dock.onpointerleave=expose;
 function hideTools(){show=false;until=0;dirty=true}
 function zoom(n,x=0,y=0){zoomAt(W,H,p,n,x,y);wake()}
 // Pages share a single cursor with the focused view. Switching never reorders the data.
 function mode(grid,target=wrap(p.goal)){
  if(p.auto||p.open||p.want)return;
  if(grid===p.grid&&target===active())return;
  A.select(p,target);p.flip=1;p.grid=grid;p.hover='';dirty=true;
  tick(2);store();warm()
 }
 function selectCell(n,d=1){
   p.hover='';A.turn(p,n,d);tick();store();dirty=true;warm()
 }
 function page(n){
   if(!p.grid||p.auto)return;
   const old=A.pageOf(p.goal);
   if(wrap(n,A.pages)===old)return;
   selectCell(A.pageIndex(p.goal,n),Math.sign(n-old))
 }
 function change(n){
  tick();p.goal+=n;
  if(p.want||p.open>0){p.goal=Math.round(p.goal);p.x=p.goal;p.v=0;zoom(1);p.mix=p.variant[active()]||0}
  store();dirty=true
 }
 function variation(n){
  const i=active();if(!A.cast[i].event)return;p.variant[i]=n??1-p.variant[i];tick(1);store();dirty=true;if(p.want)wake()
 }
 function toggleView(to=!p.want){
  if(to===p.want||p.grid||p.blend>0)return;
  zoom(1);tick(to?2:0);p.want=to;p.goal=Math.round(p.goal);p.hover='';wake(4100)
 }
 async function fullscreen(){
  try{
   if(document.fullscreenElement)await document.exitFullscreen();
   else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
   else if(document.documentElement.webkitRequestFullscreen)document.webkitFullscreenElement?document.webkitExitFullscreen():document.documentElement.webkitRequestFullscreen();
   else throw Error()
  }catch{note('この表示では全画面にできません。外部ブラウザでお試しください。')}
 }
 function action(id){
  if(!id||dialog.open||p.auto)return;
  dirty=true;
  if(id==='grid'||id==='focus'){mode(id==='grid');return}
  if(id.startsWith('slot')){mode(false,Number(id.slice(4)));return}
  if(id.startsWith('page')){page(Number(id.slice(4)));return}
  if(id.startsWith('side')){
    const to=Number(id.slice(4));
    change(wrap(to-wrap(p.goal)+Math.floor(A.total/2))-Math.floor(A.total/2));return
  }
  const calls={
   enlarge:()=>mode(false),detail:()=>mode(false),backPage:()=>page(A.pageOf(p.goal)-1),nextPage:()=>page(A.pageOf(p.goal)+1),
   prev:()=>change(-1),next:()=>change(1),open:()=>toggleView(true),view:()=>toggleView(true),exit:()=>toggleView(false),
   variant0:()=>variation(0),variant1:()=>variation(1),switch:()=>variation(),full:fullscreen,
   minus:()=>zoom(p.zoom/1.35),plus:()=>zoom(p.zoom*1.35),reset:()=>zoom(1),
   clean:()=>show?hideTools():wake(4800),settings,demo,sound
  };calls[id]?.()
 }
 function syncActions(hits){
   const list=new Set();
   for(const {id,name,x,y,w,h} of hits){
    list.add(id);let el=buttons.get(id);
    if(!el){
      el=document.createElement('button');el.dataset.cmd=id;
      el.onclick=e=>{if(!e.detail)action(id)};
      el.onfocus=()=>{if(el.matches(':focus-visible')){p.hover=id;dirty=true;if(p.want)wake(7000)}};
      actions.append(el);buttons.set(id,el)
    }
    if(el.getAttribute('aria-label')!==name)el.setAttribute('aria-label',name);
    if(id==='grid'||id==='focus')el.setAttribute('aria-pressed',String(p.grid===(id==='grid')));
    if(id.startsWith('slot')||id.startsWith('page'))el.setAttribute('aria-current',String(id==='slot'+active()||id==='page'+A.pageOf(p.goal)));
    el.className=id==='clean'&&p.zoom>1?'panning':'';
    const box='left:'+x/W*100+'%;top:'+y/H*100+'%;width:'+w/W*100+'%;height:'+h/H*100+'%';
    if(el._box!==box){el.style.cssText=box;el._box=box}
   }
   for(const [id,el] of buttons)if(!list.has(id)){el.remove();buttons.delete(id)}
 }
 function paintFrame(now){
   port.frame(paintFrame);if((!port.on||document.hidden))return;
   const elapsed=last?(now-last)*.001:0;last=now;
   const dt=K(elapsed,0,.09);
   if(dialog.open&&!dirty)return;
   if(p.auto){
    if(!paused&&!dialog.open){
      clock=(clock+elapsed*speed)%36;
      if(p.sound&&!song.paused&&song.readyState>=3&&Math.abs(song.currentTime-clock)>.24)try{song.currentTime=clock}catch{}
      syncBar()
    }else if(!dirty)return
   }else{
    if(!dialog.open){
      p.t+=dt;
      const prior=p.open,priorMix=p.mix,priorTools=p.tools,priorGrid=p.blend,priorPage=p.flip;
      A.step(p,dt,drag);
      if(p.open===1&&until&&now>until&&!drag)hideTools();
      p.tools=K(p.tools+(show?dt:-dt)*6);
      if(p.open===1&&p.want&&(p.mix===0||p.mix===1)){
        if(art[A.cast[active()].id]&&A.mark(p,active(),p.mix))store()
      }
      p.px=A.M(p.px,p.fx.motion?dx:0,1-Math.exp(-dt*6));
      p.py=A.M(p.py,p.fx.motion?dy:0,1-Math.exp(-dt*6));
      let stable=priorGrid===p.blend&&priorPage===p.flip&&p.open===prior&&priorMix===p.mix&&priorTools===p.tools&&p.goal===p.x&&!drag;
      if(stable&&!dirty){
       if(p.open===1&&(!p.tools||!p.sound))return;
       if(!p.fx.motion&&!p.sound&&Math.abs(p.px)+Math.abs(p.py)<.0001)return;
       if(now-lastDraw<1000/40)return
      }
    }
   }
   const s=p.auto?{...p,...A.reel(clock),paused}:p, who=A.current(s);
   if(!p.auto)warm();
   if(who!==prevScene){
    host.style.setProperty('--accent',A.cast[who].color);
    canvas.setAttribute('aria-label',A.cast[who].jp+'「'+A.cast[who].name+'」');prevScene=who
   }
   const items=paint(s,W,H);lastDraw=now;dirty=false;
   if(!p.auto)syncActions(items);else barHits=s.open<.12?items:[]
 }
 const points=new Map();let fingers=null;
 function point(e){
   const r=stage.getBoundingClientRect();return [(e.clientX-r.x)*W/r.width,(e.clientY-r.y)*H/r.height]
 }
 function pinch(){
   const [[x,y],[a,b]]=[...points.values()];return {x:(x+a)/2-W/2,y:(y+b)/2-H/2,d:Math.max(1,Math.hypot(x-a,y-b))}
 }
 function moveZoom(x,y){[p.ox,p.oy]=A.pan(W,H,p.zoom,x,y);dirty=true}
 actions.onpointerdown=e=>{
   if(e.button!==0||p.auto||!ready)return;
   const [x,y]=point(e),id=e.target.dataset.cmd;
   if(points.size>=2)return;
   e.preventDefault();actions.setPointerCapture(e.pointerId);points.set(e.pointerId,[x,y]);
   if(points.size>1){
    if(p.open===1){fingers=pinch();card=null;drag=false}
    return
   }
   card={id,x,y,x0:p.x,ox:p.ox,oy:p.oy,moved:false,pointer:e.pointerId,u:x,t:e.timeStamp,v:0}
 };
 actions.onpointermove=e=>{
   const [x,y]=point(e);
   if(!points.has(e.pointerId)){
    const id=e.target.dataset.cmd||'';
    if(p.hover!==id){p.hover=id;dirty=true}
    dx=x/W*2-1;dy=y/H*2-1;
    if(p.open===1&&e.pointerType==='mouse'&&e.movementX**2+e.movementY**2>2)wake();
    return
   }
   points.set(e.pointerId,[x,y]);
   if(fingers&&points.size===2){
     const z=pinch();zoom(p.zoom*z.d/fingers.d,fingers.x,fingers.y);moveZoom(p.ox+z.x-fingers.x,p.oy+z.y-fingers.y);fingers=z;return
   }
   if(!card||card.pointer!==e.pointerId)return;
   const d=x-card.x,b=y-card.y;
   if(!card.moved&&Math.hypot(d,b)<(W===900?16:8))return;
   card.moved=true;
   if(p.open===0&&!p.want&&!p.grid&&!p.blend){
    const dist=W*.525;
    p.x=card.x0-K(d/dist,-1.05,1.05);p.v=0;drag=true;
    const dt=Math.max(5,e.timeStamp-card.t);
    card.v=A.M(card.v,1000*(card.u-x)/dt/dist,.56);card.u=x;card.t=e.timeStamp
   }else if(p.open===1&&card.id==='clean'&&p.zoom>1)moveZoom(card.ox+d,card.oy+b)
 };
 actions.onpointerleave=()=>{p.hover='';dx=dy=0;dirty=true};
 function release(e,cancel=false){
  if(!points.has(e.pointerId))return;
  points.delete(e.pointerId);fingers=null;
  if(!card||card.pointer!==e.pointerId)return;
  const [x,y]=point(e);
  if(drag){
    const a0=Math.round(card.x0),speed=cancel||e.timeStamp-card.t>140?0:K(card.v,-3.4,3.4);
    p.goal=cancel?a0:K(Math.round(p.x+.14*speed),a0-1,a0+1);p.v=speed;drag=false;store();tick()
  }else if(!cancel){
    if(!card.moved)action(card.id);
    else if(p.grid&&Math.abs(x-card.x)>W*.085&&Math.abs(x-card.x)>Math.abs(y-card.y))page(A.pageOf(p.goal)+(x<card.x?1:-1));
    else if(p.open===1&&p.zoom===1&&Math.abs(x-card.x)>W*.1&&Math.abs(x-card.x)>Math.abs(y-card.y))change(x<card.x?1:-1)
  }
  card=null;dirty=true
 }
 actions.onpointerup=e=>release(e);
 actions.onpointercancel=e=>release(e,true);
 actions.onlostpointercapture=e=>release(e,true);
 let wheelTime=-1000;
 actions.addEventListener('wheel',e=>{
  if(p.grid&&!p.auto){
    e.preventDefault();const amount=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
    if(e.timeStamp-wheelTime>360&&Math.abs(amount)>.9){
     page(A.pageOf(p.goal)+Math.sign(amount));wheelTime=e.timeStamp
    }
    return
  }
  if(p.open<1)return;
  e.preventDefault();const [x,y]=point(e);
  zoom(p.zoom*Math.exp(-K(e.deltaY*(e.deltaMode===1?.025:.0017),-.55,.55)),x-W/2,y-H/2)
 },{passive:false});
 port.keyboard=e=>{
  if(!ready||dialog.open||e.metaKey||e.altKey||e.ctrlKey||points.size)return;
  const k=e.key.toLowerCase(),keyName=(e.composedPath()[0]||e.target).tagName;
  if(keyName==='SELECT'&&!['escape','p','m'].includes(k))return;
  if(keyName==='INPUT'&&!['escape','p','m',' ','arrowleft','arrowright'].includes(k))return;
  if((k==='enter'||k===' ')&&keyName==='BUTTON'&&(e.composedPath()[0]||e.target).matches(':focus-visible'))return;
  if(e.repeat&&!['arrowright','arrowleft','arrowup','arrowdown','+','-','='].includes(k))return;
  if(k==='m')sound();
  else if(k==='f')fullscreen();
  else if(k==='p')demo();
  else if(k==='c')settings();
  else if(k==='i'&&!p.auto&&!p.want&&!p.open)mode(!p.grid);
  else if(p.grid&&!p.auto&&['arrowright','arrowleft','arrowup','arrowdown','pageup','pagedown','home','end','1','2','3','4','enter',' ','escape'].includes(k)){
   const d={arrowleft:-1,arrowright:1,arrowup:-5,arrowdown:5}[k];
   if(d){if(keyName==='BUTTON')e.target.blur();selectCell(A.navigate(p.goal,d),Math.sign(d))}
   else if(k==='pageup'||k==='pagedown')page(A.pageOf(p.goal)+(k==='pageup'?-1:1));
   else if(k==='home'||k==='end')selectCell(k==='home'?0:A.total-1,k==='home'?-1:1);
   else if(/^[1-4]$/.test(k))page(Number(k)-1);
   else mode(false)
  }
  else if(k==='escape'){if(p.auto)demo();else if(p.want)toggleView(false);else return}
  else if(k==='arrowleft'||k==='arrowright'){
    const dir=k==='arrowleft'?-1:1;
    if(p.auto){$('scrub').blur();seek(clock+dir*(e.shiftKey?1:1/24))}
    else change(dir)
  }else if(k===' '&&p.auto)pause();
  else if(['g','r','t'].includes(k)){
    const id={g:'glow',r:'mirror',t:'kinetic'}[k];
    $('fx-'+id).click();note(fxRows[id][0]+(p.fx[id]?'　ON':'　OFF'))
  }else if(!p.auto){
   if(k==='v')variation();
   else if(k==='enter'||k===' ')toggleView();
   else if('123'.includes(k)&&k.length===1){
     A.select(p,Number(k)-1);zoom(1);store();tick();dirty=true
   }
   else if(p.open===1&&['+','=','-','0','h'].includes(k))action(({'+':'plus','=':'plus','-':'minus','0':'reset',h:'clean'})[k]);
   else return
  }else return;
  e.preventDefault()
 };
 document.addEventListener('visibilitychange',()=>{last=0;playAudio(true);dirty=true});
 window.addEventListener('pagehide',()=>song.pause());
 window.addEventListener('pageshow',()=>{last=0;if(ready)playAudio(true)});
 // Only keep nearby full-size images. Pending loads share the same priority queue.
 const pending=new Set(),recent=[],retryAfter=new Map();let desired=[],previous='';
 function pump(){
  while(pending.size<3){
   const id=desired.find(k=>!art[k]&&!pending.has(k)&&!(performance.now()<(retryAfter.get(k)||0)));
   if(!id)return;
   pending.add(id);
   picture(id).then(()=>{
    if(!desired.includes(id)){delete art[id];return}
    retryAfter.delete(id);recent.push(id);
    while(recent.length>5){
     const pos=recent.findIndex(k=>!desired.includes(k));if(pos<0)break;
     const [stale]=recent.splice(pos,1);delete art[stale]
    }
    dirty=true
   }).catch(()=>{
    retryAfter.set(id,performance.now()+8000);
    if(A.cast[active()].id===id)note('サムネイルで表示中です。画像の読み込みを再試行します。')
   }).finally(()=>{pending.delete(id);pump()})
  }
 }
 function warm(){
   const i=active(),probe=p.grid&&p.hover.startsWith('slot')?Number(p.hover.slice(4)):i;
   const code=i+'-'+probe;
   if(code===previous&&!retryAfter.size)return;
   previous=code;
   desired=[...new Set([i,probe,wrap(i-1),wrap(i+1)])].filter(n=>n>=A.eventCount&&A.cast[n]).map(n=>A.cast[n].id);
   pump()
 }
 function picture(name){
  return new Promise((ok,bad)=>{
   const im=new Image();im.decoding='async';
   const timeout=setTimeout(()=>bad(Error(name)),18000);
   im.onload=()=>{clearTimeout(timeout);art[name]=im;ok()};
   im.onerror=()=>{clearTimeout(timeout);bad(Error(name))};im.src=FILES[name]
  })
 }
 $('retry').onclick=()=>location.reload();
 async function boot(){
  try{
    const names=Object.keys(FILES).filter(k=>k!=='music'&&!k.startsWith('cut'));
    let n=0;
    await Promise.all([Promise.all(names.map(async name=>{
      try{await picture(name)}catch{await picture(name)}
      $('loadnote').textContent='ASTER   /   '+A.number(++n,2)+'   —   '+names.length
    })),Promise.race([Promise.all(['700 20px Inter','400 20px "DM Mono"','700 42px Barlow'].map(v=>document.fonts?.load(v))).catch(()=>{}),new Promise(r=>setTimeout(r,1200))])]);
    warm();fit();syncActions(paint(p,W,H));ready=true;$('loading').hidden=true;
    port.frame(paintFrame)
  }catch(error){
    console.error(error);$('loadnote').textContent='読み込みに失敗しました。ブラウザで開き直してください。';$('retry').hidden=false
  }
 }
 port.start=()=>{if(p.sound)ac?.resume?.().catch(()=>{});last=0;dirty=true;fit();playAudio(true)};
 port.end=()=>{song.pause();store();points.clear();clearTimeout(hideTimer);ac?.suspend?.().catch(()=>{})};
 boot()
})();
