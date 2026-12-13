window.ready=(async()=>{
 const art=window.plates=await loadArt();
 if(location.hash==='#capture')return;
 const $=id=>document.getElementById(id),main=document.querySelector('main'),frame=$('frame'),view=$('view'),ctx=view.getContext('2d',{alpha:false}),bar=$('bar'),panel=$('pop'),scrub=$('progress');
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const {names,clamp:K,mark,duration,arrival,fps}=Director,deck=Director.deck(reduce),p=deck.p;
 const paint=makeScene(view,art),small=document.createElement('canvas'),tile=makeScene(small,art);
 const colors=['#9edfff','#ffcb95','#ff917c','#80f6d5'];
 const fxNames=[['g','glow','発光と光条'],['v','particles','星と反射の動き'],['h','detail','装飾と計器'],['t','motion','タイトルの組み立て'],['b','prompt','スタート表示']];
 let fx=Object.fromEntries(fxNames.map(k=>[k[1],true])),dirty=true,stamp='',last=0,sound=false,prev=-1,drag=false,resume=false,noteTimeout;
 const tracks=['quiet','cinema','type','boot','answer','wait'].map((n,i)=>{let a=new Audio(FILES[n]);a.preload='auto';a.loop=i===5;a.volume=.88;return a});
 const icon=(d,txt='')=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'+(txt?'<span>'+txt+'</span>':'');
 $('reset').innerHTML=icon('M4 10A8 8 0 1 1 4 15M4 4V10H10');
 $('all').innerHTML=icon('M3 5L12 12L3 19ZM13 5L22 12L13 19Z','連続再生');
 $('config').innerHTML=icon('M3 6H9M13 6H21M3 12H14M18 12H21M3 18H6M10 18H21 M9 4H13V8H9ZM14 10H18V14H14ZM6 16H10V20H6Z','演出設定');
 $('hide').innerHTML=icon('M3 8H21V17H3ZM8 12H16');
 $('full').innerHTML=icon('M4 9V4H9M15 4H20V9M20 15V20H15M4 15V20H9');
 if(!document.fullscreenEnabled)$('full').hidden=true;
 function message(msg){
  clearTimeout(noteTimeout);$('notice').hidden=false;$('notice').textContent=msg;
  noteTimeout=setTimeout(()=>$('notice').hidden=true,1750)
 }
 function audio(force=false){
  const id=p.signal>=0?4:p.t>=duration?5:p.i;
  if(prev!==id){if(prev>=0)tracks[prev].pause();prev=id;force=true}
  const a=tracks[id];
  if(!sound||document.hidden||!panel.hidden||p.mode==='pause'){if(!a.paused)a.pause();return}
  const at=id===4?p.signal:id===5?(p.t-9)%18:p.t;
  if(a.playbackRate!==p.speed)a.playbackRate=p.speed;
  if(force||Math.abs(at-a.currentTime)>.42)a.currentTime=at;
  if(a.paused)a.play().catch(e=>{if(e.name!=='AbortError'){sound=false;dirty=true;message('音をオンにして再生してください')}})
 }
 function change(){
  last=performance.now();dirty=true;audio(true);draw()
 }
 function size(){
  const w=Math.max(640,Math.min(1920,Math.round(frame.clientWidth*Math.min(devicePixelRatio||1,2)/32)*32));
  if(view.width!==w){view.width=w;view.height=w*9/16}
  small.width=w/2;small.height=w*9/32;dirty=true
 }
 const tabs=names.map(([n,en,ja],i)=>{
   let b=document.createElement('button');b.style.setProperty('--col',colors[i]);b.dataset.style=i;
   b.innerHTML='<b>'+n+'</b><i>'+en+'</i><span>'+ja+'</span>';b.title=n+'　'+ja;
   b.onclick=()=>{deck.select(i);change()};$('strip').insertBefore(b,$('quad'));return b
 });
 const toggles=fxNames.map(([k,name,label])=>{
   let b=document.createElement('button');b.innerHTML='<span><kbd>'+k.toUpperCase()+'</kbd>'+label+'</span>';b.dataset.fx=name;
   b.onclick=()=>{fx[name]=!fx[name];updateFX();dirty=true};$('switch').append(b);return b
 });
 function updateFX(){toggles.forEach((el,i)=>el.setAttribute('aria-pressed',String(fx[fxNames[i][1]])))}
 function hud(){
   const sentence=Director.words.filter(([,when])=>p.signal>=when).map(([line])=>line).join('\n');
   if($('dialogue').textContent!==sentence)$('dialogue').textContent=sentence;
   $('dialogue').hidden=p.signal<0;

   const code=[p.mode,p.i,p.speed,p.quad,p.roll,sound,p.t>=mark,fx.motion,p.signal>=0,p.signal===arrival].join('|');
   if(stamp!==code){
    stamp=code;
    main.style.setProperty('--tint',colors[p.i]);
    tabs.forEach((e,i)=>e.setAttribute('aria-pressed',String(p.i===i)));
    for(let k of ['quad','all','sound'])$(k).setAttribute('aria-pressed',String(k==='quad'?p.quad:k==='all'?p.roll:sound));
    $('sound').innerHTML=icon('M3 9H7L13 4V20L7 15H3Z'+(sound?'M17 8Q21 12 17 16M20 5Q27 12 20 19':'M17 9L23 15M23 9L17 15'),sound?'音 ON':'音 OFF');
    $('play').innerHTML=icon(p.mode==='pause'?'M6 4L19 12L6 20Z':'M6 5H10V19H6ZM14 5H18V19H14Z');
    $('play').setAttribute('aria-label',p.mode==='pause'?'再生':'一時停止');$('speed').textContent=p.speed+'×';
    $('begin').textContent=p.quad?'1画面に戻る':p.signal>=0?'タイトルに戻る':p.t<mark&&fx.motion?'演出をスキップ':'スタート';
    const desc=p.quad?'各案をタップして拡大':p.signal>=0?'セラからの通信。タップでタイトルに戻る':names[p.i][2]+'　'+$('begin').textContent;
    frame.setAttribute('aria-label',desc);
    $('now').querySelector('small').textContent=p.signal>=0?'/ 06.50':'/ 09.00';
    scrub.max=p.signal>=0?arrival:duration
   }
   const sec=p.signal>=0?p.signal:Math.min(p.t,duration);
   if(!drag)scrub.value=sec;
   $('time').textContent=sec.toFixed(2).padStart(5,'0');
   $('rangeWrap').style.setProperty('--p',100*sec/(+scrub.max)+'%')
 }
 function draw(){
  if(p.quad){
   ctx.setTransform(1,0,0,1,0,0);let w=small.width,h=small.height;
   for(let i=0;i<4;i++){
    const x=i%2*w,y=Math.floor(i/2)*h;
    tile(i,p.t,fx);ctx.drawImage(small,x,y);
    ctx.lineWidth=2;ctx.strokeStyle='#101825';ctx.strokeRect(x,y,w,h);
    if(i===p.i){ctx.strokeStyle=colors[i];ctx.strokeRect(x+1,y+1,w-2,h-2)}
   }
  }else paint(p.i,p.t,{...fx,signal:p.signal});
  hud();dirty=false
 }
 function tick(now){
   if(!document.hidden){
    const dt=K((now-last)/1000,0,.54);
    if(p.mode!=='pause'&&panel.hidden&&dt>=(p.quad||p.mode==='idle'?.032:.015)){
     deck.advance(dt);last=now;audio();dirty=true
    }
    if(dirty)draw()
   }
   requestAnimationFrame(tick)
 }
 function settings(show){panel.hidden=!show;$('config').setAttribute('aria-expanded',String(show));change()}
 function clean(on){bar.hidden=on;main.classList.toggle('clean',on);size();change()}
 function reset(){p.roll=false;deck.seek(0,true);change()}
 function compare(){deck.compare();change()}
 function start(){if(!panel.hidden){settings(false);return}if(p.quad)compare();else{if(!fx.motion&&p.t<mark&&p.signal<0)deck.seek(mark);deck.start();change()}}
 const actions={
  play:()=>{if(!panel.hidden){settings(false);return}deck.toggle();change()},
  sound:()=>{sound=!sound;change()},reset,quad:compare,begin:start,
  all:()=>{deck.reel();change()},config:()=>settings(panel.hidden),close:()=>settings(false),
  speed:()=>{p.speed=p.speed===1?.5:p.speed===.5?.25:1;change()},
  hide:()=>clean(!bar.hidden),
  restore:()=>{for(let k of Object.keys(fx))fx[k]=true;updateFX();settings(false)},
  full:async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch(e){message('全画面に対応していません')}}
 };
 for(let [k,a] of Object.entries(actions))$(k).onclick=a;
 frame.onclick=e=>{
   if(bar.hidden){clean(false);return}
   if(!panel.hidden){settings(false);return}
   if(p.quad){
     const b=frame.getBoundingClientRect(),i=+(e.clientX>b.x+b.width/2)+2*(e.clientY>b.y+b.height/2);
     deck.select(i,p.mode!=='pause',true);change();return
   }
   start()
 };
 function seek(t,run=false){
   p.roll=false;
   if(p.signal>=0){p.signal=K(t,0,arrival);p.mode=run&&t<arrival?'play':'pause'}
   else deck.seek(t,run);
   change()
 }
 scrub.onpointerdown=()=>{drag=true;resume=p.mode!=='pause'};
 scrub.oninput=()=>seek(+scrub.value);
 function release(){if(!drag)return;drag=false;seek(+scrub.value,resume)}
 scrub.onpointerup=scrub.onchange=scrub.onpointercancel=release;
 document.addEventListener('keydown',e=>{
   if(e.altKey||e.metaKey||e.ctrlKey)return;
   let k=e.key.toLowerCase(),fxi=fxNames.findIndex(a=>a[0]===k);
   if(k==='escape'){if(!panel.hidden)settings(false);else if(bar.hidden)clean(false);else if(p.signal>=0)start();else if(p.quad)compare();else return}
   else if(k==='c')actions.config();
   else if(k==='m')actions.sound();
   else if(k==='f')actions.full();
   else if(fxi>=0)toggles[fxi].click();
   else if(!panel.hidden)return;
   else if(k==='u')actions.hide();
   else if(k==='q')compare();
   else if(k===' '||k==='k')actions.play();
   else if(k==='p')actions.all();
   else if(k==='r')reset();
   else if(k==='enter')start();
   else if(/^[1-4]$/.test(k))tabs[+k-1].click();
   else if(['arrowleft','arrowright'].includes(k)){
    let t=p.signal>=0?p.signal:Math.min(p.t,duration);
    seek((Math.round(t*fps)+(k==='arrowright'?1:-1)*(e.shiftKey?fps:1))/fps)
   }else return;e.preventDefault()
 });
 window.addEventListener('resize',size);document.addEventListener('visibilitychange',()=>{last=performance.now();audio(true)});
 window.firstContact={version:'0.1.0',inspect:()=>({...p,fx:{...fx},sound,track:prev,playing:prev>=0&&!tracks[prev].paused&&tracks[prev].readyState>=2})};
 updateFX();size();draw();$('wait').hidden=true;last=performance.now();requestAnimationFrame(tick)
})().catch(e=>{document.getElementById('loading').textContent='ブラウザで開き直してください';throw e})
