(async()=>{
 const $=id=>root.getElementById(id),canvas=$('screen'),stage=$('stage'),actions=$('actions');
 const {people,tabs,map,active}=Tune;
 if(port.episode?.id==='radio-01')people.forEach((p,i)=>{
   const r=port.episode.routes[i];
   Object.assign(p,port.episode.cast[i],{lines:[[r.first,''],[r.scene,''],[r.ask,'']].map(([str])=>[str.slice(0,14),str.slice(14)])})
 });
 const prefKey='aster.15.config.v1';
 let saved;
 try{saved=JSON.parse(localStorage.getItem(prefKey))}catch{}
 saved={...saved,prefs:{...saved?.prefs,...port.settings()}};
 const s=Tune.create(saved,matchMedia('(prefers-reduced-motion: reduce)').matches);
 function say(msg){$('speak').textContent=msg}
 function flash(msg){s.notice=msg;s.noticeAge=0;say(msg)}
 const surface=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 const art={};
 function load(name){
  return new Promise((resolve,reject)=>{
    const pic=new Image();
    pic.onload=()=>{art[name]=pic;resolve()};pic.onerror=()=>reject(new Error(name));pic.src=FILES[name]
  })
 }
 try{
  await Promise.all(people.flatMap(({id})=>[load(id),load(id+'-b').catch(()=>{})]));
 }catch{
  $('loadnote').textContent='プレビュー画像を読み込めませんでした';
  $('retry').hidden=false;$('retry').onclick=()=>location.reload();return
 }
 for(const [i,person] of people.entries()){
   const id=person.id,img=art[id],parts=port.art(),x=img.width*person.eye[0],y=img.height*person.eye[1];
   let cached,smile;
   function compose(face){
     const q=surface(img.width,img.height),c=q.getContext('2d');
     const pic=parts[id+(face?'-smile':'-portrait')],z=.92;
     c.drawImage(parts[['lounge','deck','hangar'][i]],0,0,q.width,q.height);
     c.drawImage(pic,x-z*[537,508,463][i],y-z*[330,369,350][i],pic.width*z,pic.height*z);
     return q
   }
   Object.defineProperty(art,id,{get(){return port.unlocked()[i]?img:cached??=compose(false)}});
   Object.defineProperty(art,id+'-smile',{get(){return smile??=compose(true)}})
  }
  art.locked=i=>!port.unlocked()[i];
  const fonts=['700 18px Inter','700 92px Barlow','400 16px "DM Mono"'];
 if(document.fonts)await Promise.race([Promise.allSettled(fonts.map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,650))]);
 const draw=makeScene(canvas,art,surface);
 let W,H,resizeNeeded=true;
 function fit(){
  if(!port.on)return;
  const w=stage.parentElement.clientWidth,h=stage.parentElement.clientHeight;
  const tall=h>w*1.05;
  W=tall?900:1600;H=tall?Tune.K(900*h/w,1700,2080):900;
  const k=Math.min(w/W,h/H),dpr=Math.min(devicePixelRatio||1,2,1.45/k);
  stage.style.width=W*k+'px';stage.style.height=H*k+'px';
  stage.style.setProperty('--thumb',20*k+'px');
  canvas.width=Math.max(1,Math.round(W*k*dpr));canvas.height=Math.max(1,Math.round(H*k*dpr));
  resizeNeeded=false
 }
 const queueResize=()=>{resizeNeeded=true};
 addEventListener('resize',queueResize);
 document.addEventListener('fullscreenchange',queueResize);
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(queueResize).observe(stage.parentElement);
 function expand(){
  try{
   const r=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
   r?.catch(()=>flash('全画面表示を利用できません'))
  }catch{flash('全画面表示を利用できません')}
 }
 // Route music through a gain node where possible, including mobile Safari.
 let ctx,bus,current=-1,lastTone=-1;
 const songs=['reply','night'].map(k=>{
  const a=new Audio();a.preload='none';a.loop=true;a.src=FILES[k];return a
 });
 function audio(){
  const p=active(s);
  if(s.muted||(!port.on||document.hidden)){
   songs.forEach(a=>a.pause());return
  }
  if(!ctx){
   try{
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    bus=ctx.createGain();bus.connect(ctx.destination);
    for(const song of songs)ctx.createMediaElementSource(song).connect(bus)
   }catch{bus=null}
  }
  if(ctx?.state==='suspended')ctx.resume().catch(()=>{});
  const v=p.master*p.bgm*.0001;
  if(current!==p.track){songs[current]?.pause();current=p.track}
  const track=songs[current];
  if(bus)bus.gain.setTargetAtTime(v,ctx.currentTime,.025);else track.volume=v;
  if(track.paused)track.play().catch(e=>{
   if(current===p.track&&e.name!=='AbortError'&&!s.muted&&!(!port.on||document.hidden)){
    s.muted=true;flash('試聴するには音をオンにしてください')
   }
  })
 }
 function tone(ok=false,soft=false){
  if(!ctx||s.muted||(!port.on||document.hidden))return;
  const t=ctx.currentTime,p=active(s);
  if(soft&&t-lastTone<.075)return;
  lastTone=t;
  const [type,hz,duration]=[['sine',1108,.14],['triangle',554,.1],['sine',739,.47]][p.tone];
  const vol=.12*p.master*p.se*.0001*(soft?.55:1);
  if(!vol)return;
  const notes=ok?[1,1.25,1.5]:[1];
  for(const [i,n] of notes.entries())for(const f of (p.tone===2?[1,2.52]:[1])){
   const a=ctx.createOscillator(),g=ctx.createGain(),b=t+i*.054;
   a.type=type;a.frequency.setValueAtTime(hz*f*n,b);
   if(p.tone===1)a.frequency.linearRampToValueAtTime(hz*1.5*n,b+.05);
   g.gain.setValueAtTime(.00001,b);g.gain.linearRampToValueAtTime(vol/f,b+.005);
   g.gain.exponentialRampToValueAtTime(.00001,b+duration);
   a.connect(g).connect(ctx.destination);a.start(b);a.stop(b+duration+.01)
  }
 }
 function apply(key,value,soft=false){
  Tune.edit(s,key,value);s.noticeAge=5;
  if(s.tab===1)s.muted=false;
  audio();tone(false,soft);changed=true
 }
 function save(){
   let msg='設定を保存しました';
   const value=Tune.save(s);
   try{localStorage.setItem(prefKey,value)}catch{msg='この画面を閉じるまで保持します'}
   flash(msg);port.apply(JSON.parse(value).prefs)
 }
 function act(id){
  changed=true;
  if(id==='save')save();
  else if(id==='reset'){Tune.reset(s);flash('このタブを初期値に戻しました')}
  else if(id==='compare'){s.compare=!s.compare;s.noticeAge=5;say(s.compare?'保存値と比較中':'調整中の値に戻りました')}
  else if(id==='mute')s.muted=!s.muted;
  else if(id==='fs')expand();
  else if(id==='replay')Tune.repeat(s);
  else if(id==='pause')s.paused=!s.paused;
  else if(id==='prev'||id==='next')Tune.next(s,id==='prev'?-1:1);
  else if(id==='view')s.full=!s.full;
  else if(id==='line'||id==='advance'){
   if(Tune.revealed(s)<Tune.length(s))s.elapsed=(Tune.length(s)+.001)/active(s).rate;
   else Tune.next(s)
  }
  else if(id.startsWith('tab')){Tune.category(s,Number(id.slice(3)));s.noticeAge=5}
  else if(id.startsWith('person'))Tune.change(s,Number(id.slice(6)));
  audio();tone(id==='save')
 }
 let changed=true,layout='',elements=new Map(),lastSpoken='';
 function select(f){
  const i=tabs[s.tab].rows.indexOf(f);
  if(i>=0&&s.focus!==i){s.focus=i;changed=true}
 }
 function control(h){
  const f=map.get(h.key),slider=f&&!f.options;
  const a=document.createElement(slider?'input':'button');
  if(slider){
   Object.assign(a,{type:'range',min:f.min,max:f.max,step:f.step});
   a.oninput=()=>apply(h.key,a.valueAsNumber,true);
  }else a.onclick=()=>f?apply(h.key,h.choice):act(h.id);
  a.onpointerenter=()=>{s.hot=h.id;changed=true};
  a.onpointerleave=()=>{if(s.hot===h.id)s.hot='';changed=true};
  if(f)a.onfocus=()=>select(f);
  a.id='ui-'+h.id;
  return a
 }
 function sync(hits){
  const sig=[W,H,s.tab,s.full,s.tab===3&&active(s).motion].join('/');
  if(layout!==sig){
   layout=sig;
   const keep=new Set(hits.map(v=>v.id));
   for(let [id,a] of elements)if(!keep.has(id)){a.remove();elements.delete(id)}
   for(let [n,h] of hits.entries()){
    let a=elements.get(h.id);
    if(!a){a=control(h);elements.set(h.id,a)}
    if(actions.children[n]!==a)actions.insertBefore(a,actions.children[n]||null);
    Object.assign(a.style,{left:h.x/W*100+'%',top:h.y/H*100+'%',width:h.w/W*100+'%',height:h.h/H*100+'%'})
   }
  }
  const pref=active(s);
  for(const h of hits){
   const a=elements.get(h.id);
   if(a.getAttribute('aria-label')!==h.label)a.setAttribute('aria-label',h.label);
   const f=map.get(h.key);
   if(f&&!f.options){
    if(a.valueAsNumber!==pref[h.key])a.value=pref[h.key];
    const v=pref[h.key]+f.unit;
    if(a.getAttribute('aria-valuetext')!==v)a.setAttribute('aria-valuetext',v)
   }
   const on=f&&f.options?pref[h.key]===h.choice:h.id.startsWith('tab')?'tab'+s.tab===h.id:
     h.id.startsWith('person')?'person'+s.i===h.id:({compare:s.compare,pause:s.paused,mute:s.muted,view:s.full})[h.id];
   if(on!==undefined&&a.getAttribute('aria-pressed')!==String(on))a.setAttribute('aria-pressed',on)
  }
  const line=people[s.i].name+'　'+Tune.lines(s).join('');
  if(lastSpoken!==line){lastSpoken=line;say(line)}
 }
 stage.addEventListener('pointermove',e=>{
  const b=stage.getBoundingClientRect();
  s.tx=(e.clientX-b.left)/b.width-.5;s.ty=(e.clientY-b.top)/b.height-.5
 });
 stage.addEventListener('pointerleave',()=>{s.tx=s.ty=0});
 port.keyboard=e=>{
  const k=e.key.toLowerCase();
  if(e.altKey||e.isComposing||((e.ctrlKey||e.metaKey)&&k!=='s'))return;
  if((k===' '||k==='enter')&&(e.composedPath()[0]||e.target).tagName==='BUTTON'&&(e.composedPath()[0]||e.target).matches(':focus-visible'))return;
  const dir=k==='arrowleft'||k==='arrowup'||k==='q'?-1:1;
  if(/^arrow/.test(k)){
    if(s.full)act(dir<0?'prev':'next');
    else{
     const list=tabs[s.tab].rows,n=s.tab===3&&!active(s).motion?1:list.length;
     if(s.focus>=n)s.focus=0;
     if(k==='arrowup'||k==='arrowdown'){
      s.focus=Tune.wrap(s.focus+dir,n);changed=true
     }else{
      const f=list[s.focus];
      apply(f.id,active(s)[f.id]+dir*f.step,true)
     }
     const f=list[s.focus];elements.get(f.options?f.id+'-'+active(s)[f.id]:f.id)?.focus({preventScroll:true})
    }
  }else if(!s.full&&(k==='e'||k==='q'))act('tab'+Tune.wrap(s.tab+dir,4));
  else if(/^[1-3]$/.test(k))act('person'+(Number(k)-1));
  else if(k==='escape'){
   if(s.full)act('view');else if(s.compare)act('compare');else return
  }else{
   const op=({' ': 'pause',enter:'line',h:'view',c:'view',r:'replay',m:'mute',f:'fs',v:'compare',s:'save'})[k];
   if(!op||s.full&&op==='save')return;
   if(!e.repeat)act(op)
  }
  e.preventDefault()
 };
 let last=0;
 document.addEventListener('visibilitychange',()=>{last=0;audio();changed=true});
 function render(now){
  const dt=last?Math.min(.12,(now-last)/1000):0;
  const quiet=s.age>.46&&s.sceneAge>.54&&Tune.revealed(s)===Tune.length(s);
  if(last&&quiet&&!changed&&!resizeNeeded&&dt<.032){port.frame(render);return}
  if(resizeNeeded)fit();
  last=now;Tune.tick(s,dt);
  sync(draw(s,W,H,!!document.fullscreenElement));
  changed=false;port.frame(render)
 }
 port.end=()=>{songs.forEach(track=>track.pause());s.full=s.compare=false;ctx?.suspend?.().catch(()=>{})};
 port.exit=()=>{if(Tune.dirty(s))save()};
 port.start=()=>{last=0;layout='';resizeNeeded=changed=true;audio()};
 render(performance.now());$('loading').hidden=true;
})();
