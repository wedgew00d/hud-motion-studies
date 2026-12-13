/* Player, separate from the content. A paused seek redraws exactly one time sample. */
window.ready=(async()=>{
 const $=id=>document.getElementById(id),stage=$('stage'),dock=$('dock'),sea=$('sea'),overlay=$('overlay');
 const track=$('track'),scrub=$('scrub'),nav=[...document.querySelectorAll('[data-ch]')];
 const params=new URLSearchParams(location.search),capture=params.has('capture');
 const defaults={staged:true,captions:true,labels:true,lines:true,glow:true,hud:true,isolate:false};
 const flags={...defaults},keys=Object.keys(flags);
 let inspect=null,drag=null,blockClick=false;
 let time=0,speed=1,run=false,sonic=false,mark=0,origin=0,dirty=true,frame=0,previous=null;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const pressed=(id,v)=>$(id).setAttribute('aria-pressed',v);
 const watch=()=>performance.now()*.001;
 function size(){
   const main=stage.parentElement;
   const width=Math.min(main.clientWidth,(main.clientHeight-(dock.hidden?0:dock.offsetHeight))*16/9);
   stage.style.width=Math.max(1,width)+'px';
   let hi=Math.min(2240,Math.max(960,Math.round(width*devicePixelRatio/16)*16));
   let low=Math.min(hi,matchMedia('(pointer:coarse)').matches?1056:1920);
   if(capture)hi=low=Math.round(width/16)*16;
   for(const [canvas,w] of [[overlay,hi],[sea,low]]){
     if(canvas.width!==w||canvas.height!==w*9/16){canvas.width=w;canvas.height=w*9/16;previous=null}
   }
   dirty=true;schedule();
 }
 function controls(open){
   dock.hidden=!open;panel(false);size();
 }
 function panel(open){
   $('panel').hidden=!open;$('compare').setAttribute('aria-expanded',open);
 }
 function update(){
   keys.forEach(k=>$(k).checked=flags[k]);$('captions').disabled=!flags.hud;$('labels').disabled=!flags.hud;
   $('isolate').disabled=!flags.hud;
   if(!flags.hud){flags.isolate=false;$('isolate').checked=false}
   dirty=true;schedule();
 }
 const paint=await createEngine(sea),hud=createOverlay(overlay,await loadStills());
 function sample(){
   // Projection and skin offsets are sampled at the same absolute time.
   const state=Score.sample(time,flags.staged,inspect);
   const code=[time,inspect?.yaw,inspect?.amount,flags.lines,flags.glow,flags.staged].join('/');
   if(!flags.isolate&&previous!==code){paint({...state,staged:flags.staged},flags);previous=code}
   hud({...state,staged:flags.staged},flags);
   stage.style.touchAction=!run&&state.shot===3?'none':'manipulation';
   stage.style.cursor=!run&&state.shot===3?'grab':'pointer';
   $('clock').textContent=time.toFixed(2).padStart(5,'0');
   scrub.value=time;$('range').style.setProperty('--p',time*5+'%');
   nav.forEach((b,i)=>b.setAttribute('aria-current',state.chapter===i));
   const note=inspect?['INSPECT  /  AT–12','左右で回転、上下で外装を開閉','再生ボタンで映像に戻ります']:Score.scenes[state.chapter];
   for(const [i,id] of ['subject','caption','details'].entries()){
     const text=flags.hud?note[i]:['MERIDIAN   /   AT–12','HUD オフ','「比較」で表示を切り替えられます'][i];
     if($(id).textContent!==text)$(id).textContent=text;
   }
   dirty=false;
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 function draw(){
   frame=0;
   if(run){
     const next=sonic&&!track.paused?track.currentTime:origin+(watch()-mark)*speed;
     time=next%Score.length;
   }
   if(run||dirty)sample();
   if(run)schedule();
 }
 function sync(){
   origin=time;mark=watch();pressed('play',run);pressed('sound',sonic);
   if(sonic){
     track.playbackRate=speed;
     if(track.readyState>=1)track.currentTime=time;
     if(run){
       track.play().catch(e=>{
         if(e.name==='AbortError'||!sonic)return;
         sonic=false;pressed('sound',false);$('sound').title='このブラウザで音を再生できません';mark=watch();origin=time;
       });
     }else track.pause();
   }else track.pause();
   dirty=true;schedule();
 }
 function seek(t,play=false){
   inspect=null;time=Motion.clamp(Number.isFinite(t)?t:0,0,Score.length-.001);
   run=play;sync();
   if(!run)sample();
 }
 function toggle(){inspect=null;if(!run&&time>19.97)time=0;run=!run;sync()}
 function chapter(i,key=false){seek(Score.chapters[i][key||!run?2:1]+(run&&!key ? .015 : 0),key?false:run)}
 function step(dir){seek((Math.round(time*24)+dir)/24)}
 function full(){
   if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
   else if(document.fullscreenEnabled)document.documentElement.requestFullscreen().catch(()=>controls(false));
   else controls(!dock.hidden?false:true);
 }
 function change(k,v){flags[k]=v;update()}
 function sound(){sonic=!sonic;sync()}
 function playStart(){seek(0,true)}
 $('sound').onclick=sound;$('play').onclick=toggle;$('restart').onclick=playStart;
 $('speed').onclick=()=>{speed=speed===1 ? .5 : speed===.5 ? .25 : 1;$('speed').textContent=speed+'×';sync()};
 $('compare').onclick=()=>panel($('panel').hidden);
 $('close').onclick=$('simple').onclick=()=>panel(false);
 $('reset').onclick=()=>{inspect=null;Object.assign(flags,defaults);update()};
 $('focus').onclick=()=>controls(false);
 $('full').onclick=full;if(!document.fullscreenEnabled)$('full').hidden=true;
 function inspectPose(yaw,amount){
   inspect={yaw:Motion.clamp(yaw,-1.16,1.16),amount:Motion.clamp(amount)};
   run=false;time=10.2;sync();
 }
 $('inspect').onclick=()=>{
   panel(false);flags.hud=true;flags.isolate=false;update();
   inspectPose(Score.sample(10.2).v[3],1);
 };
 // Dragging a held exploded view never edits the authored timeline.
 stage.addEventListener('pointerdown',e=>{
   blockClick=false;
   if(run||time<8.5||time>=12.5||!e.isPrimary||e.button!==0)return;
   const base=inspect||{yaw:Score.sample(time).v[3],amount:1};
   drag={x:e.clientX,y:e.clientY,id:e.pointerId,...base};
   stage.setPointerCapture(e.pointerId);
 });
 stage.addEventListener('pointermove',e=>{
   if(!drag||drag.id!==e.pointerId||run)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!blockClick&&Math.hypot(dx,dy)<5)return;
   blockClick=true;
   inspectPose(drag.yaw+dx*3.1/stage.clientWidth,drag.amount-dy*2.35/stage.clientHeight)
 });
 for(const name of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(name,()=>drag=null);
 stage.onclick=()=>{if(blockClick){blockClick=false;return}if(!$('panel').hidden)panel(false);else controls(dock.hidden)};
 keys.forEach(k=>$(k).onchange=()=>change(k,$(k).checked));
 nav.forEach((b,i)=>b.onclick=()=>chapter(i));
 let resume=false;
 scrub.onpointerdown=()=>{inspect=null;resume=run;run=false;sync()};
 scrub.oninput=()=>{inspect=null;time=Math.min(19.999,+scrub.value);run=false;sync()};
 scrub.onchange=()=>{if(resume){run=true;resume=false;sync()}};
 const release=()=>{if(resume){resume=false;run=true;sync()}};
 scrub.addEventListener('pointerup',release);scrub.addEventListener('pointercancel',release);
 window.addEventListener('keydown',e=>{
   if(e.ctrlKey||e.altKey||e.metaKey)return;
   const k=e.key.toLowerCase();
   if(k===' '&&e.target.type==='checkbox')return;
   const commands={' ':toggle,'r':playStart,'m':sound,'h':()=>change('hud',!flags.hud),'l':()=>change('labels',!flags.labels),
    'g':()=>change('glow',!flags.glow),'w':()=>change('lines',!flags.lines),'a':()=>change('staged',!flags.staged),
    'i':()=>{flags.hud=true;change('isolate',!flags.isolate)},'c':()=>{if(dock.hidden)controls(true);panel($('panel').hidden)},
    'f':full,'escape':()=>{if(dock.hidden)controls(true);panel(false)},'tab':()=>{if(dock.hidden)controls(true)},
    'arrowleft':()=>step(-1),'arrowright':()=>step(1),'1':()=>chapter(0,true),'2':()=>chapter(1,true),'3':()=>chapter(2,true),'4':()=>chapter(3,true),'5':()=>chapter(4,true),'j':()=>change('captions',!flags.captions)};
   if(commands[k]){if(k!=='tab')e.preventDefault();commands[k]()}
 });
 let hiddenRun=false;
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden){hiddenRun=run;run=false;sync()}else if(hiddenRun){hiddenRun=false;run=true;sync()}
 });
 sea.addEventListener('webglcontextlost',e=>{e.preventDefault();run=false;sync();$('error').hidden=false;$('error').textContent='描画を中断しました。再読み込みしてください。'});
 window.addEventListener('resize',size);
 await Promise.all(Array.from(document.fonts,f=>f.load().catch(()=>null)));
 controls(!capture);update();
 time=capture||reduced?Score.chapters[2][2]:.13;sample();
 $('loading').hidden=true;size();
 window.studio={seek,flags,sample:()=>Score.sample(time,flags.staged,inspect),isPlaying:()=>run,change};
 if(!reduced&&!capture){run=true;sync()}
})().catch(e=>{document.getElementById('loading').hidden=true;const err=document.getElementById('error');err.textContent=e.message;err.hidden=false;console.error(e);throw e});
