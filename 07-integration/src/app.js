window.ready=(async()=>{
 const $=id=>document.getElementById(id),screen=$('screen'),canvas=$('stage'),pop=$('pop'),seek=$('seek');
 const {K,M,inside,crew,rotate,wrap}=Orbital,{end,locks,scene}=Voyage;
 const cache='aster.firstlight.07.v010',load=()=>{try{return JSON.parse(localStorage.getItem(cache))}catch{return null}};
 const memory=Voyage.load(load());let run=Voyage.initial(),orb=Aster.pose(),fx=Aster.features();
 const mobile=matchMedia('(orientation:portrait)');
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)fx.camera=false;
 const art=await Aster.load(FILES,(n,total)=>$('status').textContent='LINK    '+n+' / '+total);
 let paint=stage(canvas,art),mapState='loading',epoch=0;
 const world=document.createElement('canvas');
 let engine=null,cacheMap='',manual=null,quality=1,low=0;
 const resetcam=()=>{manual=null;cacheMap='';dirty=true};
 const fallback=()=>{epoch++;engine=null;mapState='flat';resetcam();stamp='';notice('簡易地図で再生中　／　カメラ操作は WebGL 2 で有効です',3500)};
 let pointer=null,hover='',px=0,py=0,hits=[],focus=0,auto=false,paused=false,seconds=0,speed=1,clock=0,sound=false;
 let dirty=true,stamp='',signature='',timer,start=performance.now(),frames=0,rate=0,last=0,scrub=false,readout=false;
 let active=run,failed=false;
 const take={i:2,a:0,r:0};
 function compare(key,value){
   if(!auto)return;
   take[key]=value;resetcam();stamp='';
 }
 $('partner').onclick=()=>compare('i',(take.i+1)%3);
 $('answer').onclick=()=>compare('a',1-take.a);
 $('route').onclick=()=>compare('r',1-take.r);
 function notice(str,ms=1550){$('notice').hidden=false;$('notice').textContent=str;clearTimeout(timer);timer=setTimeout(()=>$('notice').hidden=true,ms)}
 async function warmMap(){
   const seq=++epoch;
   try{
     if(location.search.includes('flat=1')||!world.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true})){fallback();return}
     if(!art.towers){
       const map=await Aster.loadMap(FILES);
       if(seq!==epoch)return;
       Object.assign(art,map)
     }
     engine=Hologram(world,art);
     if(!engine){fallback();return}
     mapState='ready';resetcam();stamp=''
   }catch(err){if(seq===epoch)fallback()}
 }
 world.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()});
 world.addEventListener('webglcontextrestored',warmMap);
 function terrain(m){
   if(!engine)return null;
   const w=Math.min(1440,Math.max(640,Math.round(canvas.width*.8/16)*16));
   const key=[m.t,m.b,m.turn,m.el,m.d,w,fx.grid,fx.relief,fx.glow,fx.weather,fx.lens,fx.echo].join('/');
   if(key!==cacheMap){
    if(w!==world.width){world.width=w;world.height=w*9/16}
    try{engine.render(m,fx);cacheMap=key}catch{fallback();return null}
   }
   return world
 }
 function persist(){
   if(auto||!run.gate)return;
   memory.run={...run};
   if(run.t>=55&&!memory.ends.includes(Voyage.key(run)))memory.ends.push(Voyage.key(run));
   try{localStorage.setItem(cache,JSON.stringify(memory))}catch{if(!failed)notice('この環境では終了時に記録が消えます');failed=true}
 }
 const tracks=Object.fromEntries(['turn','enter','choose','hover','home','wait','show','voyage'].map(k=>{
   let el=document.createElement('audio');el.preload='none';el.src=FILES[k];el.volume=.83;el.loop=k==='wait';return [k,el]
 }));
 const held=()=>!auto&&run.t>=locks[run.gate];
 const music=()=>auto?'show':held()?'wait':'voyage';
 function play(el){el.play().catch(e=>{if(e.name!=='AbortError'&&sound){sound=false;notice('音ボタンで再開してください');sync();dirty=true}})}
 function effect(id){if(sound&&!auto&&!paused){const m=tracks[id];m.currentTime=0;m.play().catch(()=>{})}}
 function sync(force=false){
  const audible=sound&&pop.hidden&&!document.hidden&&!paused;
  for(const [id,m] of Object.entries(tracks)){
   if(!audible){if(!m.paused)m.pause();continue}
   if(!['wait','voyage','show'].includes(id))continue;
   if(id!==music()){m.pause();continue}
   const at=auto?seconds:run.t;
   if(id!=='wait'&&(force||Math.abs(at-m.currentTime)>.4))m.currentTime=at;
   m.playbackRate=auto?speed:1;if(m.paused)play(m)
  }
 }
 function resize(){
  const w=Math.min(1920,Math.max(mobile.matches?960:800,Math.round(screen.clientWidth*Math.min(2,devicePixelRatio||1)*quality/16)*16));
  if(canvas.width!==w){canvas.width=w;canvas.height=w*9/16}
  dirty=true;stamp=''
 }
 function settings(yes){
   if(!yes&&pop.contains(document.activeElement))document.activeElement.blur();
   pop.hidden=!yes;for(const k of ['mbar','controls','info','transport'])$(k).inert=yes;
   if(yes){$('close').focus({preventScroll:true});$('shortcuts').querySelector('[data-go=hold]').textContent=paused?'再開':'一時停止'}
   hover='';pointer=null;orb.drag=false;sync(true);dirty=true;last=performance.now()
 }
 const features=[['z','spatial','パネルの奥行き'],['l','glass','ガラスの屈折'],['r','mirror','床面反射'],['k','camera','視差と場面転換'],['v','face','まばたきと表情'],['g','glow','光条と発光'],['h','hud','計器と装飾'],['w','weather','磁気嵐'],['d','relief','立体都市'],['t','grid','地図グリッド'],['bokeh','lens','地図の被写界深度'],['u','comm','通信ウィンドウ'],['s','sub','画面内字幕'],['i','readout','描画情報']];
 const buttons=features.map(([k,prop,label])=>{
   const el=document.createElement('button');el.innerHTML='<span><kbd>'+(k==='bokeh'?'·':k.toUpperCase())+'</kbd>'+label+'</span>';el.dataset.toggle=prop;
   el.onclick=()=>{if(prop==='readout')readout=!readout;else fx[prop]=!fx[prop];dirty=true;mark()};$('toggles').append(el);return el
 });
 function mark(){buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(features[i][1]==='readout'?readout:fx[features[i][1]])))}
 $('restore').onclick=()=>{Object.assign(fx,Aster.features());quality=1;low=0;readout=false;resetcam();resize();mark();settings(false)};
 $('close').onclick=()=>settings(false);
 function freeze(on){paused=on;dirty=true;sync(true);last=performance.now()}
 function demo(on){
   if(!pop.hidden)settings(false);
   auto=on;Object.assign(take,{i:2,a:0,r:0});seconds=0;speed=1;pointer=null;orb.drag=false;hover='';scrub=false;resetcam();
   $('transport').hidden=!on;document.querySelector('main').classList.toggle('onair',on);
   $('show').textContent=on?'上映終了':'自動上映';$('speed').textContent='1×';resize();freeze(false)
 }
 function moveTo(t){seconds=K(t,0,end);resetcam();sync(true)}
 function playback(){if(auto&&seconds>=end)moveTo(0);freeze(!paused);if(!auto)notice(paused?'一時停止':'再開',820)}
 function resume(run0){run={...run0};orb=Aster.pose(run.i);clock=run.t;focus=run.gate===2?run.a:run.gate===3?run.r:0;resetcam();freeze(false)}
 function returnToTitle(){if(auto)demo(false);persist();resume({...Voyage.initial(),t:5.5})}
 function choose(n){
  const prior=run.gate;
  if(!Voyage.pick(run,n))return;
  effect(['home','enter','hover','choose'][prior]);
  if(prior===1)orb.focus+=wrap(n-wrap(orb.focus))===2?-1:wrap(n-wrap(orb.focus));
  focus=0;resetcam();persist();sync(true);hover='';stamp=''
 }
 function turn(dir){
   orb.focus+=dir;run.i=wrap(orb.focus);orb.drag=false;effect('turn');stamp='';dirty=true
 }
 function skip(){
   const k=run.gate;
   if(k===3&&run.t<19)run.t=19.1;
   else if(k===4&&run.t<55)run.t=55.02;
   else run.t=locks[k];
   persist();resetcam();sync(true)
 }
 function go(id){
   dirty=true;
   if(id==='settings'){settings(pop.hidden);return}
   if(id==='sound'){sound=!sound;sync(true);notice(sound?'音 ON':'音 OFF',850);return}
   if(id==='full'){try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>notice('全画面はこの環境では使えません'))}catch{notice('全画面はこの環境では使えません')}return}
   if(id==='demo'){demo(!auto);return}
   if(!pop.hidden)settings(false);
   if(id==='resetcam'){resetcam();return}
   if(id==='title'||id==='home'){returnToTitle();return}
   if(id==='hold'){playback();return}
   if(auto){playback();return}
   if(paused)freeze(false);
   const gate=run.gate;
   if(id==='again'||id==='back'){
    if(gate<=1){returnToTitle();return}
    const prev=gate===4?3:gate-1;
    Voyage.revisit(run,prev);resume(run);effect('home');persist();return
   }
   if(gate===0&&id==='new'){run.t=locks[0];choose(0);return}
   if(gate===0&&id==='go'&&(mobile.matches||run.t>3.42)){
    if(memory.run.gate>0){resume(memory.run);return}run.t=locks[0]
   }
   const dir=id==='left'?-1:id==='right'?1:0;
   if(gate===1&&(dir||id.startsWith('card'))){
     if(dir){turn(dir);return}
     const i=Number(id.at(-1)),d=wrap(i-run.i);
     if(d){turn(d===1?1:-1);return}
     id='go'
   }
   if((gate===2||gate===3&&run.t>=39.4)&&dir){focus=1-focus;effect('hover');return}
   if(gate===1&&id==='go'||gate===2&&run.t>10.55&&id.startsWith('pick')||gate===3&&run.t>=39.5&&id.startsWith('route'))run.t=locks[gate];
   if(!held()){if(id==='go')skip();return}
   if(id==='go'){
    if(!gate&&memory.run.gate){resume(memory.run);return}
    if(gate===4){returnToTitle();return}
    choose(gate===1?run.i:focus);return
   }
   if((gate===2&&id.startsWith('pick'))||(gate===3&&id.startsWith('route')))choose(Number(id.at(-1)))
 }
 const loc=e=>{const b=screen.getBoundingClientRect();return [(e.clientX-b.left)*1600/b.width,(e.clientY-b.top)*900/b.height]};
 const find=([x,y])=>{for(let i=hits.length-1;i>=0;i--)if(inside(hits[i].pts,x,y))return hits[i].name;return ''};
 const onMap=()=>scene(active.t)==='chart'&&!!engine;
 function moveCam(){if(!manual)manual={yaw:0,pitch:0,log:0};dirty=true}
 screen.onpointerdown=e=>{
   if(pointer||e.button!==0)return;
   if(!pop.hidden){settings(false);return}
   if(document.activeElement.tagName==='BUTTON')document.activeElement.blur();
   const [x,y]=loc(e),key=find([x,y]);
   pointer={id:e.pointerId,key,x,y,base:orb.orbit,last:x,time:e.timeStamp,v:0,dx:x,dy:y,moved:false};
   screen.setPointerCapture(e.pointerId)
 };
 screen.onpointermove=e=>{
   const a=loc(e),[x,y]=a;
   if(!auto&&!pointer&&e.pointerType==='mouse'){px=K((x-800)/800,-1,1);py=K((y-450)/450,-1,1)}
   if(pointer){
    const b=pointer;if(e.pointerId!==b.id)return;
    if(!auto&&run.gate===1&&(!b.key||b.key.startsWith('card'))&&Math.abs(x-b.x)>16){
      b.moved=true;orb.drag=true;orb.speed=0;orb.orbit=b.base-(x-b.x)/670;
      orb.focus=Math.round(orb.orbit);run.i=wrap(orb.focus);
      b.v=K((b.last-x)/Math.max(1,e.timeStamp-b.time)*1.49,-3.9,3.9);b.last=x;b.time=e.timeStamp;dirty=true
    }else if(!b.key&&onMap()&&Math.hypot(x-b.x,y-b.y)>12){
      moveCam();manual.yaw+=(x-b.dx)*.0038;manual.pitch=K(manual.pitch+(y-b.dy)*.003,-1,1);b.moved=true;b.dx=x;b.dy=y
    }return
   }
   const id=find(a);screen.style.cursor=id?'pointer':onMap()||run.gate===1?'grab':'default';
   if(id!==hover){hover=id;dirty=true;if(/^(pick|route)/.test(id)&&!auto){focus=+id.at(-1);effect('hover')}}
 };
 screen.onwheel=e=>{if(onMap()&&pop.hidden){e.preventDefault();moveCam();manual.log=K(manual.log+e.deltaY*.001,-.44,.39)}};
 screen.onpointerup=screen.onpointercancel=e=>{
   if(!pointer||e.pointerId!==pointer.id)return;
   const b=pointer;pointer=null;
   if(orb.drag){
    orb.drag=false;
    const v=e.timeStamp-b.time<110?b.v:0;
    orb.focus=Math.round(orb.orbit+v*.09);
    if(Math.abs(b.last-b.x)>98&&orb.focus===Math.round(b.base))orb.focus+=Math.sign(b.x-b.last);
    turn(0);orb.speed=v;return
   }
   if(!b.moved&&e.type!=='pointercancel'&&Math.hypot(loc(e)[0]-b.x,loc(e)[1]-b.y)<50){
    if(b.key)go(b.key);else if(auto)playback();else if(paused)freeze(false);else if(!held())skip()
   }
 };
 screen.onpointerleave=()=>{px=py=0;hover='';dirty=true};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});
 $('pause').onclick=playback;
 $('speed').onclick=()=>{speed=speed===1?.5:speed===.5?.25:1;$('speed').textContent=speed+'×';sync(true)};
 seek.onpointerdown=()=>{scrub=!paused;freeze(true)};
 seek.oninput=()=>moveTo(+seek.value);
 seek.onpointerup=seek.onpointercancel=seek.onchange=()=>{if(scrub){scrub=false;freeze(false)}};
 document.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  const k=e.key.toLowerCase(),n=features.findIndex(a=>a[0]===k);
  if(e.repeat&&!k.startsWith('arrow'))return;
  if(k==='escape'){if(!pop.hidden)settings(false);else if(auto)demo(false);else go('back')}
  else if(k==='c')go('settings');
  else if(k==='m')go('sound');
  else if(k==='p')go('demo');
  else if(k==='f')go('full');
  else if(k==='0')resetcam();
  else if(n>=0)buttons[n].click();
  else if(!pop.hidden)return;
  else if(k===' ')playback();
  else if(k.startsWith('arrow')){
   const dir=k==='arrowright'||k==='arrowdown'?1:-1;
   if(auto){freeze(true);moveTo((Math.round(seconds*24)+dir*(e.shiftKey?24:1))/24)}
   else go(dir===1?'right':'left')
  }else if(k==='enter'&&document.activeElement.tagName==='BUTTON'&&document.activeElement.offsetWidth&&document.activeElement.matches(':focus-visible'))return;
  else if(k==='enter')go('go');
  else if(auto&&/^[1-3]$/.test(k))compare('i',Number(k)-1);
  else if(auto&&k==='q')compare('a',1-take.a);
  else if(auto&&(k==='a'||k==='b'))compare('r',Number(k==='b'));
  else if(!auto&&(k==='a'||k==='b'))go((run.gate===2?'pick':'route')+Number(k==='b'));
  else if(!auto&&/^[1-3]$/.test(k))go('card'+(+k-1));
  else return;e.preventDefault()
 };
 function shortcuts(){
  const layer=$('controls');
  const ids=hits.map(h=>h.name).sort().join(',');
  if(signature!==ids){
   signature=ids;
   layer.replaceChildren(...hits.map(h=>{
    const b=document.createElement('button');b.dataset.go=h.name;b.setAttribute('aria-label',h.caption);return b
   }))
  }
  for(const b of layer.children){
   const poly=hits.find(h=>h.name===b.dataset.go).pts,x=poly.map(x=>x[0]),y=poly.map(x=>x[1]);
   const l=Math.min(...x),t=Math.min(...y);
   Object.assign(b.style,{left:l/16+'%',top:t/9+'%',width:(Math.max(...x)-l)/16+'%',height:(Math.max(...y)-t)/9+'%'})
  }
 }
 function details(s){
  if(auto){
   const fields={partner:['礼華','澪','セラ'][take.i],answer:'返事 '+('AB'[take.a]),route:take.r?'東中継局':'西埠頭'};
   for(const [id,v] of Object.entries(fields))if($(id).textContent!==v)$(id).textContent=v;
   $('pause').textContent=paused?'再生':'停止';
   if(!scrub)seek.value=seconds;$('elapsed').textContent=seconds.toFixed(2).padStart(5,'0')
  }
  $('inspection').hidden=!readout;
  if(readout)$('inspection').textContent=(engine?'GL2':'STILL')+'  /  '+rate+' FPS  /  '+canvas.width+' × '+canvas.height+'   '+s.t.toFixed(2);
  const h=crew[s.i],phase=scene(s.t),[who,...desc]=Voyage.content(s);
  const resume=memory.run.gate>0;
  const key=[phase,desc,s.i,held(),auto,sound,paused,memory.ends.length,resume,s.gate,s.t>10.55,s.t>=39.5,s.t>=60.5].join('|');
  if(stamp===key)return;stamp=key;
  document.documentElement.style.setProperty('--tint',phase==='title'?'#ffcd8b':h.hue);
  $('msound').textContent=sound?'音 ON':'音 OFF';$('mbar').querySelector('[data-go=demo]').textContent=auto?'上映終了':'自動上映';
  $('who').textContent=who;$('desc').textContent=desc.join('\n');
  $('code').textContent=({title:'07   /   FIRST LIGHT',select:'01   /   ORBITAL RELAY',call:'02   /   PRIVATE LINE',chart:'03   /   STRATEGIC THEATER',coffee:'04   /   FIRST LIGHT'})[phase];
  const actions=$('actions');actions.replaceChildren();
  function button(go,text,css=''){
   if(auto)return;const el=document.createElement('button');el.textContent=text;el.className=css;el.dataset.go=go;actions.append(el)
  }
  if(phase==='title'){
    button('go',resume?'続きから':'通信を開始','action');if(resume)button('new','はじめから')
  }else if(phase==='select'){
    button('left','◀');button('go',h.jp.split(' ').at(-1).split('・')[0]+'に発信','action');button('right','▶')
  }else if(s.gate===2&&s.t>=10.55||s.gate===3&&s.t>=39.5){
    const call=s.gate===2;
    (call?Voyage.cast[s.i].options:Voyage.routes).forEach((v,j)=>button((call?'pick':'route')+j,'AB'[j]+'　'+v,'reply'))
  }else if(s.t>=60.5){button('again','別の中継先');button('home','タイトルへ','action')}
  else button('go',s.t<=19?'地図へ進む':s.t<43?'中継先の選択へ':s.t<55?'帰還へ進む':'最後の台詞へ','action');
  if(phase!=='title')button('back','戻る','return');
  $('resume').textContent=auto?'自動上映中　／　記録は保持されます':phase==='title'?'航海記録　'+memory.ends.length+' / 12':phase==='chart'&&!engine?'簡易地図で表示中':''
 }
 function draw(){
  const movie=auto?Aster.shot(seconds,take.i,take.a,take.r):null;active=auto?movie.s:run;
  const marks=crew.map((_,i)=>memory.ends.some(n=>Math.floor(n/4)===i)?1:-1);
  hits=paint(active,{auto,paused,hover,sound,manual,quality,clock:auto?seconds:clock,terrain,fx,orbit:auto?movie.orbit:orb,
    focus:auto?movie.focus:focus,resume:memory.run.gate>0,count:memory.ends.length,marks:auto?[-1,-1,-1]:marks});
  hits=hits.filter(h=>['settings','sound','full'].includes(h.name)||(!auto&&
   (!h.name.startsWith('route')||run.gate===3)&&(!h.name.startsWith('pick')||run.gate===2)));
  shortcuts();details(active);dirty=false
 }
 function tick(now){
  const dt=Math.max(0,(now-last)/1000);last=now;
  if(!document.hidden&&pop.hidden&&!paused){
   if(auto){
    seconds=Math.min(end,seconds+dt*speed);if(seconds===end)freeze(true)
   }else{
    const k=1-Math.exp(-dt*6);orb.px=M(orb.px,px,k);orb.py=M(orb.py,py,k);orb.fx=fx;Orbital.rotate(orb,dt);
    const before=run.t,was=held();clock+=dt;
    Voyage.tick(run,dt);
    if(!was&&held()){persist();sync(true)}
    if(before<55&&run.t>=55){persist();effect('home')}
    if(before<19&&run.t>=19)effect('choose')
   }
   dirty=true;frames++;
   if(now-start>=1100){
     rate=Math.round(frames*1000/(now-start));frames=0;start=now;
     if(!held()||auto)sync();
     low=rate<16?low+1:0;
     if(low>=2&&quality>.62&&canvas.width>960){quality=Math.max(.62,quality*.82);low=0;resize()}
   }
  }else{start=now;frames=0}
  if(dirty)draw();requestAnimationFrame(tick)
 }
 window.aster={version:'0.1.1',inspect:()=>({...active,phase:scene(active.t),manual:manual&&{...manual},webgl:!!engine,mapState,paused,auto,sound,playing:!tracks[music()].paused,speed,rate,fx:{...fx},saved:Voyage.load(memory),held:held()})};
 window.onpagehide=persist;document.onvisibilitychange=()=>{if(document.hidden)persist();last=performance.now();sync(true)};
 window.addEventListener('resize',resize);if(window.ResizeObserver)new ResizeObserver(resize).observe(screen);
 mark();resize();draw();$('loader').hidden=true;start=last=performance.now();requestAnimationFrame(tick);
 requestAnimationFrame(()=>{
   Aster.faces(FILES,art).then(()=>{paint=stage(canvas,art);dirty=true});
   warmMap()
 })
})().catch(e=>{
 document.getElementById('status').textContent='画像を読み込めませんでした。';
 document.getElementById('retry').hidden=false;
 document.getElementById('retry').onclick=()=>location.reload();
 console.error(e)
});
