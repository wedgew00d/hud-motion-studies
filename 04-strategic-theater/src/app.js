window.ready=(async()=>{
 const $=k=>document.getElementById(k),stage=$('view'),can=$('terrain'),ink=$('panels'),asset={},deck=createDeck(),p=deck.p;
 const mobile=matchMedia('(orientation:portrait)');
 const cam={yaw:0,pitch:0,log:0};const {clamp:K}=Motion;
 const layers=[['h','hud','計器と見出し'],['v','comm','通信ウィンドウ'],['l','labels','地名と注釈'],['g','glow','発光と光条'],['e','echo','軌道線と投影の重なり'],['w','weather','磁気嵐'],['t','grid','グリッドと目盛り'],['d','relief','等高線と立体都市'],['bokeh','lens','被写界深度・周辺減光'],['s','sub','画面内字幕'],['i','mapOnly','地図だけ表示']];
 const flags=Object.fromEntries(layers.map(([_,a])=>[a,a!=='mapOnly']));
 let vis=0,dirty=true,quality=1,perfSum=0,sampleCount=0,last=0,sound=false,track=0;
 let tooltipTimer,wasPlaying=false,scrubbing=false,dragging=false,known='',prevKey='',lastState=null;
 const tunes=[new Audio(FILES.a),new Audio(FILES.b)];
 tunes.forEach(a=>{a.preload='auto';a.volume=.87});
 const info=$('progress');const gl=can.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});
 const get=async(name)=>{let im=new Image();im.src=FILES[name];await im.decode();asset[name]=im;vis++;info.textContent='LOADING  /  '+String(vis).padStart(2,'0')+' OF 09'};
 const keys=['reika','reika-smile','mio','mio-smile','sera','sera-smile'];
 async function loadStill(){
    await Promise.all(['0066','0264','0530'].map(get));
    $('fallback').hidden=false;$('fallback').textContent='簡易表示　／　この環境では3枚の固定地図を使用します。通信と選択はそのまま進められます。';
    $('orbit').hidden=true;can.hidden=true
 }
 let engine=null;
 await Promise.all([...keys.map(get), ...Array.from(document.fonts,f=>f.load())]);
 if(gl)try{
    await Promise.all(['planet','region','local'].map(get));
    const data=await (await fetch(FILES.harbor)).arrayBuffer();
    asset.towers=new Float32Array(data);
    engine=Hologram(can,asset)
 }catch(e){console.warn('3D',e.message)}
 if(!engine)await loadStill();
 const paint=Overlay(ink,asset);
 const play=$('play'),scrub=$('scrub'),panel=$('panel');
 const svg=q=>'<svg viewBox="0 0 24 24">'+q+'</svg>';
 const ch=Theater.chapters.map(([n,en,jp,a,v],i)=>{
   const btn=document.createElement('button');btn.innerHTML='<b>'+n+'</b><i>'+en+'</i><span>'+jp+'</span>';
   btn.title=n+'　'+jp;btn.onclick=()=>jump(v,false);$('chapters').append(btn);
   if(i){let mark=document.createElement('i');mark.style.left=a/36*100+'%';$('track').append(mark)}
   return btn
 });
 const toggles=layers.map(([k,key,name])=>{
    let b=document.createElement('button');b.innerHTML='<span><kbd>'+(k==='bokeh'?'·':k.toUpperCase())+'</kbd>'+name+'</span>';
    b.onclick=()=>toggleFX(key);b.dataset.effect=key;
    if(!engine&&['relief','lens','weather','grid','glow','echo'].includes(key))b.hidden=true;
    $('toggles').append(b);return b
 });
 function toggleFX(key){
    if(flags.mapOnly&&key!=='mapOnly')flags.mapOnly=false;
    flags[key]=!flags[key];dirty=true;updatePanel()
 }
 function updatePanel(){toggles.forEach((el,i)=>el.setAttribute('aria-pressed',String(flags[layers[i][1]])))}
 function tip(label,ms=1850){
   clearTimeout(tooltipTimer);$('tip').textContent=label;$('tip').hidden=false;
   tooltipTimer=setTimeout(()=>$('tip').hidden=true,ms)
 }
 function sync(reset=false){
   if(track!==p.b){tunes[track].pause();track=p.b;reset=true}
   const a=tunes[track];a.playbackRate=p.speed;
   const on=sound&&p.mode==='running'&&panel.hidden&&!document.hidden;
   if(!on){a.pause();return}
   if(reset||Math.abs(a.currentTime-p.t)>.35)a.currentTime=p.t;
   if(a.paused)a.play().catch(e=>{if(e.name!=='AbortError'){sound=false;dirty=true;tip('音の再生にはスピーカーをタップしてください')}})
 }
 function resize(){
   const ratio=Math.min(1.8,devicePixelRatio||1);
   const w=Math.min(1920,Math.max(960,Math.round(stage.clientWidth*ratio/16)*16));
   if(ink.width!==w){ink.width=w;ink.height=w*9/16}
   const base=Math.min(1600,Math.max(512,Math.round(w*quality/16)*16));
   if(can.width!==base){can.width=base;can.height=base*9/16}
   dirty=true;prevKey=''
 }
 function home(){Object.assign(cam,{yaw:0,pitch:0,log:0});prevKey='';dirty=true}
 function changed(){
    dirty=true;last=performance.now();sync(true);draw()
 }
 function jump(t,run){home();deck.seek(t,run);changed()}
 function choose(n){
    if(p.t<20||p.t>24)return;
    panel.hidden=true;home();deck.choose(n);changed()
 }
 function toggle(){
   if(!panel.hidden){setPanel(false);return}
   if(p.mode==='choice'){tip('A または B の中継先を選んでください');return}
   if(p.mode!=='running')home();
   deck.toggle();changed()
 }
 function setPanel(show){
   panel.hidden=!show;$('layers').setAttribute('aria-expanded',String(show));last=performance.now();dirty=true;sync(true)
 }
 function hud(s){
   const isChoice=p.t>=20.18&&p.t<=24;
   const q=Theater.cast[s.hero];
   const stamp=[s.line[0],p.mode,s.chapter,p.b,sound,p.speed,mobile.matches,isChoice,flags.mapOnly].join('/');
   if(known!==stamp){
     known=stamp;
     $('select').hidden=!isChoice||mobile.matches||(flags.mapOnly&&p.mode!=='choice');
     $('phoneOptions').hidden=!isChoice;
     $('speaker').textContent=q[0]+'  /  '+Theater.chapters[s.chapter][1];
     $('who').textContent=q[2]+'　'+q[3];
     $('words').textContent=s.line.slice(3).join('\n');
     $('readout').textContent=q[2]+'　'+s.line.slice(3).join('　');
     $('retry').hidden=p.t<=24;
     $('retry').textContent=p.mode==='finished'?'別の航路を試す':'分岐に戻る';
     $('rate').textContent=p.speed+'×';
     ch.forEach((btn,i)=>{btn.classList.toggle('active',s.chapter===i);btn.setAttribute('aria-current',s.chapter===i?'step':'false')});
     const speaker='<path d="M3 9h4l6-5v16l-6-5H3Z"/>';
     $('sound').innerHTML=svg(speaker+(sound?'<path d="M17 8q5 4 0 8m3-11q7 7 0 14"/>':'<path d="m17 9 5 6m-5 0 5-6"/>'))+'<span>音 '+(sound?'ON':'OFF')+'</span>';
     $('sound').setAttribute('aria-pressed',String(sound));
     play.innerHTML=svg(p.mode==='running'?'<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>':p.mode==='choice'?'<path d="M12 3v18M4 11l8-8 8 8" style="fill:none"/>':'<path d="M6 4l13 8-13 8Z"/>');
     play.setAttribute('aria-label',p.mode==='choice'?'中継先を選択':p.mode==='running'?'一時停止':p.mode==='finished'?'もう一度再生':'再生')
   }
   $('time').innerHTML=p.t.toFixed(2).padStart(5,'0')+'<small> / 36.00</small>';
   if(!scrubbing)scrub.value=p.t;
   $('track').style.setProperty('--pos',(p.t/36*100)+'%')
 }
 function draw(){
   const s=deck.sample(cam),pose=[s.t,p.b,can.width,cam.yaw,cam.pitch,cam.log,flags.grid,flags.relief,flags.echo,flags.weather,flags.lens,flags.glow].join(',');
   const fx={...flags,preview:p.preview,choice:!mobile.matches,sub:flags.sub&&!mobile.matches};
   fx.awaiting=p.mode==='choice';
   if(engine){
     if(pose!==prevKey)engine.render(s,fx);
     paint(s,fx)
   }else{
     const i=Math.min(2,s.chapter),still=Theater.sample([66,264,530][i]/24,p.b);
     paint({...s,d:still.d,cam:still.cam,project:still.project,eye:still.eye,px:still.px,py:still.py,city:still.city,front:still.front,el:still.el,turn:still.turn},fx,asset[['0066','0264','0530'][i]])
   }
   prevKey=pose;hud(s);lastState=s;dirty=false
 }
 function frame(now){
   let dt=last?Math.min(.85,Math.max(0,(now-last)/1000)):0;
   if(!document.hidden&&panel.hidden&&p.mode==='running'&&dt>=.015){
     if(dt>.001&&p.t>1.2&&p.t<34){
       perfSum+=dt;sampleCount++;
       if(sampleCount>=14){
         if(perfSum/sampleCount>.063&&quality>.40){quality=Math.max(.38,quality*.73);resize()}
         perfSum=sampleCount=0
       }
     }
     last=now;deck.advance(dt);
     if(p.mode!=='running'||(sound&&Math.abs(tunes[p.b].currentTime-p.t)>.52))sync();
     dirty=true
   }
   if(dirty)draw();requestAnimationFrame(frame)
 }
 const actions={
   reset:()=>{p.b=0;jump(0,true)},play:toggle,orbit:()=>{home();tip('視点を復帰しました')},
   rate:()=>{p.speed=p.speed===1?.5:p.speed===.5?.25:1;changed()},
   sound:()=>{sound=!sound;changed()},retry:()=>jump(24,false),layers:()=>setPanel(panel.hidden),close:()=>setPanel(false),
   clear:()=>{layers.forEach(([_,k])=>flags[k]=k!=='mapOnly');home();updatePanel();setPanel(false)},
   fs:async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch(_){tip('全画面表示には対応していません')}}
 };
 for(let k of Object.keys(actions))$(k).onclick=actions[k];
 if(!document.fullscreenEnabled)$('fs').hidden=true;
 for(let btn of document.querySelectorAll('[data-route]')){
    const n=Number(btn.dataset.route);btn.onclick=()=>choose(n);
    for(let e of ['pointerenter','focus'])btn.addEventListener(e,()=>{p.preview=n;dirty=true});
    for(let e of ['pointerleave','blur'])btn.addEventListener(e,()=>{p.preview=-1;dirty=true})
 }
 scrub.onpointerdown=()=>{wasPlaying=p.mode==='running';scrubbing=true};
 scrub.oninput=()=>{jump(+scrub.value,false)};
 function endScrub(){if(scrubbing){scrubbing=false;jump(+scrub.value,wasPlaying)}}
 scrub.onchange=endScrub;scrub.onpointerup=endScrub;scrub.onpointercancel=endScrub;
 const active=new Map();let pinch=0;
 function hold(){
   if(p.mode==='running'){deck.seek(p.t,false);sync();dirty=true}
 }
 stage.onpointerdown=e=>{
    if(!engine||e.target.closest('button')||!panel.hidden)return;
    stage.setPointerCapture(e.pointerId);active.set(e.pointerId,[e.clientX,e.clientY]);pinch=0;dragging=false
 };
 stage.onpointermove=e=>{
   if(!active.has(e.pointerId)||!engine)return;
   const [x,y]=active.get(e.pointerId),dx=e.clientX-x,dy=e.clientY-y,w=stage.clientWidth;
   if(!dragging&&Math.abs(dx)+Math.abs(dy)<2)return;
   hold();dragging=true;active.set(e.pointerId,[e.clientX,e.clientY]);
   if(active.size===1){
    cam.yaw=K(cam.yaw+dx/w*3.2,-1.3,1.3);cam.pitch=K(cam.pitch+dy/w*2.5,-.58,.74)
   }else{
    const [a,b]=Array.from(active.values()),d=Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]));
    if(pinch>0)cam.log=K(cam.log+Math.log(pinch/d),-.52,.49);pinch=d
   }
   dirty=true
 };
 stage.onpointerup=stage.onpointercancel=e=>{
   if(active.has(e.pointerId)&&!dragging&&e.type==='pointerup'&&e.pointerType==='mouse')toggle();
   active.delete(e.pointerId);pinch=0
 };
 stage.addEventListener('wheel',e=>{
   if(!engine||!panel.hidden||e.ctrlKey)return;e.preventDefault();hold();cam.log=K(cam.log+e.deltaY*.0011,-.52,.49);dirty=true
 },{passive:false});
 document.addEventListener('keydown',e=>{
   if(e.altKey||e.metaKey||e.ctrlKey)return;
   const k=e.key.toLowerCase(),idx=layers.findIndex(a=>a[0]===k);
   if(k==='escape'){if(!panel.hidden)setPanel(false);else home()}
   else if(k==='c')actions.layers();
   else if(k==='m')actions.sound();
   else if(k==='f')actions.fs();
   else if(idx>=0)toggleFX(layers[idx][1]);
   else if(!panel.hidden)return;
   else if(k==='0')actions.orbit();
   else if(k==='r')actions.reset();
   else if(k==='a'||k==='b')choose(+(k==='b'));
   else if(k===' '||k==='k')toggle();
   else if(k==='arrowright'||k==='arrowleft'){
     const dir=k==='arrowright'?1:-1;
     jump((Math.round(p.t*24)+dir*(e.shiftKey?24:1))/24,false)
   }else if(['1','2','3','4'].includes(k))jump(Theater.chapters[+k-1][4],false);
   else return;e.preventDefault()
 });
 window.addEventListener('resize',resize);
 document.addEventListener('visibilitychange',()=>{last=performance.now();sync(true)});
 updatePanel();resize();draw();$('load').hidden=true;last=performance.now();requestAnimationFrame(frame);
 window.theater={version:'0.1.0',inspect:()=>({...p,...cam,quality,sound,playingAudio:!tunes[track].paused&&tunes[track].readyState>=2,audioTrack:track,fx:{...flags},gl:!!engine,error:engine?engine.g.getError():0})};return true
})().catch(e=>{console.error(e);document.getElementById('progress').textContent='読み込みに失敗しました。ブラウザで開き直してください。';throw e})
