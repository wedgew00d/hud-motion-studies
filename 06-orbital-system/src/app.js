window.ready=(async()=>{
 const art=window.plates=await loadArt();
 if(location.hash==='#capture')return;
 const $=id=>document.getElementById(id),screen=$('screen'),canvas=$('stage'),pop=$('pop'),seek=$('seek'),paint=stage(canvas,art);
 const {K,M,inside,crew,fresh,target,step,pick,enter,reply,back,update,wrap,defaults}=Orbital;
 const mobile=matchMedia('(orientation:portrait)');
 const store='aster.orbital.v010.meet',read=()=>{try{return JSON.parse(localStorage.getItem(store))}catch{return null}};
 const player=fresh(read());let fx=player.fx,log=JSON.stringify(player.marks),active=player;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)fx.camera=false;
 let sound=false,auto=false,plan=false,paused=false,seconds=0,speed=1,pointer=null,px=0,py=0,moved=false;
 let hits=[],hover='',timer,last=0,dirty=true,stamp='',signature='',frames=0,rate=0,start=performance.now(),scrub=false,quality=1,slow=0;
 const tracks=Object.fromEntries(['night','show','turn','enter','choose','home','hover'].map(k=>{
   const v=new Audio(FILES[k]);v.preload='auto';v.volume=.86;v.loop=k==='night';return [k,v]
 }));
 function notice(str,ms=2050){$('notice').hidden=false;$('notice').textContent=str;clearTimeout(timer);timer=setTimeout(()=>$('notice').hidden=true,ms)}
 function effect(id){if(!sound||auto||!pop.hidden)return;let m=tracks[id];m.currentTime=0;m.play().catch(()=>{})}
 function sync(force=false){
   const enabled=sound&&!document.hidden&&pop.hidden&&!paused;
   for(let id of ['show','night']){
    const a=tracks[id];if(!enabled||auto!==(id==='show')){if(!a.paused)a.pause();continue}
    if(auto&&(force||Math.abs(a.currentTime-seconds)>.34))a.currentTime=seconds;
    if(a.playbackRate!==speed)a.playbackRate=speed;
    if(a.paused)a.play().catch(e=>{if(e.name!=='AbortError'){sound=false;notice('音をオンにして再生してください');dirty=true}})
   }
   if(!enabled)for(const el of Object.values(tracks))if(!el.paused)el.pause()
 }
 function settings(yes){
   if(!yes&&pop.contains(document.activeElement))document.activeElement.blur();
   pop.hidden=!yes;
   for(const id of ['controls','mbar','info','transport'])$(id).inert=yes;
   if(yes)$('close').focus({preventScroll:true});
   hover='';dirty=true;pointer=null;player.drag=false;sync(true);last=performance.now()
 }
 const features=[['z','spatial','奥行きとパネルの傾き'],['k','camera','遷移の緩急と視差'],['l','glass','ガラスと屈折'],['r','mirror','床の反射'],['g','glow','発光と光条'],['v','face','表情とまばたき'],['h','hud','計器と装飾'],['d','plan','俯瞰図と描画負荷']];
 const buttons=features.map(([k,prop,label])=>{
   const el=document.createElement('button');el.innerHTML='<span><kbd>'+k.toUpperCase()+'</kbd>'+label+'</span>';el.dataset.toggle=prop;
   el.onclick=()=>{if(prop==='plan')plan=!plan;else fx[prop]=!fx[prop];dirty=true;mark()};$('toggles').append(el);return el
 });
 function mark(){buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===7?plan:fx[features[i][1]])))}
 $('restore').onclick=()=>{Object.assign(fx,defaults());plan=false;quality=1;slow=0;resize();mark();settings(false)};
 $('close').onclick=()=>settings(false);
 function resize(){
   const w=Math.min(1920,Math.max(mobile.matches?960:800,Math.round(screen.clientWidth*Math.min(devicePixelRatio||1,2)*quality/16)*16));
   if(canvas.width!==w){canvas.width=w;canvas.height=w*9/16}
   dirty=true;stamp=''
 }
 function freeze(on){paused=on;dirty=true;sync(true);last=performance.now()}
 function demo(on){
   if(!pop.hidden)settings(false);auto=on;seconds=0;speed=1;player.drag=false;pointer=null;hover='';
   document.querySelector('main').classList.toggle('onair',auto);
   $('transport').hidden=!auto;$('show').textContent=auto?'終了':'自動上映';$('speed').textContent='1×';resize();freeze(false)
 }
 function soundSwitch(){sound=!sound;sync(true);dirty=true;notice(sound?'音  ON':'音  OFF',980)}
 function doAction(id){
   const s=player;
   if(id==='settings'){settings(pop.hidden);return}
   if(id==='sound'){soundSwitch();return}
   if(id==='full'){
    try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>notice('全画面表示には未対応です'))}catch{notice('全画面表示には未対応です')}return
   }
   if(id==='demo'){demo(!auto);return}
   if(auto){if(id==='back')demo(false);else togglePlay();return}
   if(!pop.hidden){settings(false);return}
   if(paused)freeze(false);
   const prev=s.mode;let ok=false;
   if(id==='left'||id==='right'){
    if(s.mode==='link'){s.choice=1-s.choice;effect('hover')}
    else ok=step(s,id==='left'?-1:1)
   }
   if(id.startsWith('card')&&s.mode==='select')ok=pick(s,+id.at(-1));
   if(id==='enter')ok=enter(s);
   if(id.startsWith('choice'))ok=reply(s,+id.at(-1));
   if(id==='back'||id==='home')ok=back(s,id==='home');
   if(ok){
    effect(prev===s.mode?'turn':s.mode==='arrive'?'choose':s.mode==='select'||prev==='arrive'?'home':'enter');
    hover='';dirty=true
   }
 }
 const loc=e=>{const b=screen.getBoundingClientRect();return [(e.clientX-b.left)*1600/b.width,(e.clientY-b.top)*900/b.height]};
 const find=([x,y])=>{for(let i=hits.length-1;i>=0;i--)if(inside(hits[i].pts,x,y))return hits[i].name;return ''};
 screen.onpointerdown=e=>{
   if(pointer||e.button!==0)return;
   const [x,y]=loc(e),key=find([x,y]);
   if(!pop.hidden){settings(false);return}
   if(document.activeElement.tagName==='BUTTON')document.activeElement.blur();
   pointer={id:e.pointerId,key,x,y,base:player.orbit,last:x,time:e.timeStamp,v:0};
   screen.setPointerCapture(e.pointerId);moved=false
 };
 screen.onpointermove=e=>{
   const a=loc(e),[x,y]=a;
   if(!auto&&!pointer&&e.pointerType==='mouse'){px=K((x-800)/800,-1,1);py=K((y-450)/450,-1,1)}
   if(pointer){
    const b=pointer;if(e.pointerId!==b.id)return;
    if(!auto&&player.mode==='select'&&player.open<.04&&(!b.key||b.key.startsWith('card'))&&Math.abs(x-b.x)>16){
      moved=true;player.drag=true;player.speed=0;player.orbit=b.base-(x-b.x)/676;
      player.focus=Math.round(player.orbit);
      b.v=K((b.last-x)/Math.max(1,e.timeStamp-b.time)*1.48,-3.9,3.9);b.last=x;b.time=e.timeStamp;dirty=true
    }return
   }
   const id=find(a);screen.style.cursor=id?'pointer':'grab';
   if(id!==hover){hover=id;dirty=true;if(id.startsWith('choice')&&!auto&&player.mode==='link'){player.choice=+id.at(-1);effect('hover')}}
 };
 function release(e){
   if(!pointer||e.pointerId!==pointer.id)return;
   const b=pointer;pointer=null;player.drag=false;
   if(moved){
    const v=e.timeStamp-b.time<115?b.v:0;
    player.focus=Math.round(player.orbit+v*.093);
    if(Math.abs(b.last-b.x)>102&&player.focus===Math.round(b.base))player.focus+=Math.sign(b.x-b.last);
    player.speed=v;effect('turn');dirty=true
   }else if(e.type!=='pointercancel'&&Math.hypot(loc(e)[0]-b.x,loc(e)[1]-b.y)<47){
     if(b.key)doAction(b.key);else if(auto)togglePlay()
   }
 }
 screen.onpointerup=screen.onpointercancel=release;
 screen.onpointerleave=()=>{px=py=0;hover='';dirty=true};
 function routeClick(e){let el=e.target.closest('[data-go]');if(el)doAction(el.dataset.go)}
 document.addEventListener('click',routeClick);
 function moveTo(t){seconds=K(t,0,Reel.length);dirty=true;sync(true)}
 function togglePlay(){if(seconds>=Reel.length)moveTo(0);freeze(!paused)}
 $('pause').onclick=togglePlay;
 $('speed').onclick=()=>{speed=speed===1?.5:speed===.5?.25:1;$('speed').textContent=speed+'×';sync(true)};
 seek.onpointerdown=()=>{scrub=!paused;freeze(true)};
 seek.oninput=()=>moveTo(+seek.value);
 seek.onpointerup=seek.onpointercancel=seek.onchange=()=>{if(scrub){scrub=false;freeze(false)}};
 document.onkeydown=e=>{
   if(e.altKey||e.ctrlKey||e.metaKey)return;
   const k=e.key.toLowerCase(),n=features.findIndex(v=>v[0]===k);
   if(k==='escape'){if(!pop.hidden)settings(false);else if(auto)demo(false);else doAction('back')}
   else if(k==='c')doAction('settings');
   else if(k==='f')doAction('full');
   else if(k==='m')doAction('sound');
   else if(k==='p')doAction('demo');
   else if(n>=0)buttons[n].click();
   else if(!pop.hidden)return;
   else if(k===' '){togglePlay();if(!auto)notice(paused?'一時停止':'再生',800)}
   else if(k==='arrowleft'||k==='arrowright'||k==='arrowup'||k==='arrowdown'){
     const dir=k==='arrowright'||k==='arrowdown'?1:-1;
     if(auto){freeze(true);moveTo((Math.round(seconds*24)+dir*(e.shiftKey?24:1))/24)}
     else doAction(dir===1?'right':'left')
   }else if(k==='enter'&&document.activeElement.tagName==='BUTTON'&&document.activeElement.offsetWidth&&document.activeElement.matches(':focus-visible'))return;
   else if(k==='enter')doAction('enter');
   else if(!auto&&(k==='a'||k==='b'))doAction('choice'+Number(k==='b'));
   else if(!auto&&/^[1-3]$/.test(k))doAction('card'+(+k-1));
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
    $('pause').textContent=paused?'再生':'停止';
    if(!scrub)seek.value=seconds;
    $('elapsed').textContent=seconds.toFixed(2).padStart(5,'0')
   }
   const i=target(s),h=crew[i],can=s.open>=.92&&s.travel<=.08,done=s.travel===1;
   const lines=s.phase>(s.fx.camera?1.316:.329)+1.5?2:1;
   const key=[i,s.mode,s.marks,can,done,s.choice,lines,s.open<.09,auto,sound].join('/');
   if(stamp===key)return;
   stamp=key;
   document.documentElement.style.setProperty('--tint',h.hue);
   $('msound').textContent=sound?'音 ON':'音 OFF';
   $('mbar').querySelector('[data-go=demo]').textContent=auto?'上映終了':'自動上映';
   $('who').textContent=h.jp;$('code').textContent=h.en+'   /   '+h.id;
   const actions=$('actions');actions.replaceChildren();
   const button=(go,text,style='',disabled=false)=>{
    if(auto)return;
    const el=document.createElement('button');el.textContent=text;el.className=style;el.dataset.go=go;el.disabled=disabled;actions.append(el)
   };
   const saved=s.marks[i]>=0?h.end[s.marks[i]]:'';
   if(s.mode==='select'){
     $('desc').textContent=h.role+'　／　'+h.site+'\n'+(saved?'約束　'+saved:h.contact[0]);
     button('left','◀','',s.open>=.09);button('enter','通信を開く','action',s.open>=.09);button('right','▶','',s.open>=.09)
   }else if(s.mode==='link'){
     $('desc').textContent=Orbital.invitation(i,s.marks[i]).join('\n');
     h.choices.forEach((v,j)=>button('choice'+j,(j?'B':'A')+'　'+v,'reply',!can));
     button('back','‹　相手を選び直す','return')
   }else{
     $('code').textContent=h.site+'   /   '+h.dock;
     $('desc').textContent=done?h.replies[s.choice].slice(0,lines).join('\n'):'移動中……';
     button('home','待ち合わせに戻る','action',!done);button('back','返事に戻る')
   }
 }
 function draw(){
   if(auto){active=Reel.state(seconds);active.fx=fx}else active=player;
   hits=paint(active,{sound,hover,rate,plan,auto,quality,paused});
   if(auto)hits=hits.filter(v=>['sound','full','settings','back'].includes(v.name));
   shortcuts();details(active);dirty=false;
   if(!auto&&log!==JSON.stringify(player.marks)){
    log=JSON.stringify(player.marks);
    try{localStorage.setItem(store,log)}catch{notice('この環境では今回の選択は画面を閉じるまで保持します')}
   }
 }
 function tick(now){
  const dt=Math.max(0,(now-last)/1000);last=now;
  if(!document.hidden&&pop.hidden&&!paused){
   if(auto){
     seconds=Math.min(Reel.length,seconds+dt*speed);
     if(seconds>=Reel.length)freeze(true)
   }else{
     const k=1-Math.exp(-dt*6.4);
     player.px=M(player.px,px,k);player.py=M(player.py,py,k);
     update(player,Math.min(dt,.15))
   }
   dirty=true;frames++;
   if(now-start>=1100){
    rate=Math.round(frames*1000/(now-start));frames=0;start=now;
    if(auto)sync();
    slow=rate<16?slow+1:0;
    if(slow>=2&&quality>.68&&canvas.width>960){quality=Math.max(.68,quality*.84);slow=0;resize()}
   }
  }else{start=now;frames=0}
  if(dirty)draw();
  requestAnimationFrame(tick)
 }
 window.orbital={version:'0.1.0',inspect:()=>({i:target(active),mode:active.mode,phase:active.phase,
  open:active.open,travel:active.travel,orbit:active.orbit,choice:active.choice,marks:[...active.marks],
  saved:[...player.marks],auto,paused,seconds,speed,plan,fx:{...fx},sound,rate,playing:!tracks[auto?'show':'night'].paused})};
 document.onvisibilitychange=()=>{last=performance.now();sync(true)};
 window.addEventListener('resize',resize);
 new ResizeObserver(resize).observe(screen);
 mark();resize();draw();$('loader').hidden=true;start=last=performance.now();requestAnimationFrame(tick)
})().catch(err=>{document.getElementById('status').textContent='読み込みに失敗しました。ファイル一式をご確認ください。';throw err});
