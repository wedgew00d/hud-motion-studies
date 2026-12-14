(async function game(){
 const $=id=>document.getElementById(id),stage=$('stage'),cv=$('sky'),act=$('actions'),speak=$('speak'),loader=$('loading');
 const V=Route,key='aster.165.worldline.v1',art={};let store,raw;
 try{store=localStorage;raw=JSON.parse(store.getItem(key))}catch{}
 const s=V.make(raw,matchMedia('(prefers-reduced-motion: reduce)').matches);
 const surface=(w,h)=>{const p=document.createElement('canvas');p.width=w;p.height=h;return p};
 let count=0;
 try{
  await Promise.all(Object.entries(media.art).map(async([k,url])=>{
   const pic=new Image();pic.src=url;await pic.decode();art[k]=pic;
   $('meter').style.width=(++count/Object.keys(media.art).length*100)+'%'
  }));
  await Promise.allSettled(['700 42px Barlow','400 21px "DM Mono"','700 20px Inter'].map(k=>document.fonts.load(k)))
 }catch{ $('status').textContent='画像を取得できませんでした。もう一度開いてください。';return }
 let w,h,scale,raf=0,prev=0,hits=[],revision=s.rev,err=false,music='',ctx,fallback=false;
 const draw=makePainter(cv,art,surface),elms=new Map(),track=new Audio();
 track.loop=true;track.volume=.41;
 function audio(){
   if(s.mute||document.hidden){track.pause();s.fx='';return}
   const name=s.mode==='map'?'voyage':s.active.n.end?'home':'table';
   if(name!==music){track.src=media.audio[name];music=name}
   if(track.paused&&!fallback){fallback=true;track.play().catch(()=>{}).finally(()=>fallback=false)}
   if(s.fx&&ctx&&ctx.state==='running'){
    const o=ctx.createOscillator(),amp=ctx.createGain(),t=ctx.currentTime;
    o.frequency.value={step:529,tap:836,select:659,bell:1318}[s.fx]||835;
    o.connect(amp).connect(ctx.destination);amp.gain.setValueAtTime(.038,t);
    amp.gain.exponentialRampToValueAtTime(.0001,t+(s.fx==='bell'?1.09:.21));o.start();o.stop(t+1.12)
   }
   s.fx=''
 }
 function flush(){
  if(revision===s.rev)return;
  revision=s.rev;
  try{store.setItem(key,V.pack(s))}catch{if(!err){V.info(s,'保存できない環境です。このタブでのみ記録します');err=true}}
 }
 function size(){
   const tall=innerHeight>innerWidth;
   w=tall?900:1600;h=tall?V.clamp(900*innerHeight/innerWidth,1500,2080):900;
   scale=Math.min(innerWidth/w,innerHeight/h);
   const k=Math.min(1.46,devicePixelRatio*scale);
   cv.width=Math.round(w*k);cv.height=Math.round(h*k);
   stage.style.width=w*scale+'px';stage.style.height=h*scale+'px';paint(.02)
 }
 function dom(){
   const used=new Set();
   for(const {id,name,x,y,w:b,h:d} of hits){
    if(used.has(id))continue;
    used.add(id);
    let el=elms.get(id);
    if(!el){
     el=document.createElement('button');act.append(el);elms.set(id,el);
     el.addEventListener('click',e=>{if(e.detail===0){e.preventDefault();perform(id)}});
     el.addEventListener('focus',()=>s.hot=id)
    }
    if(el.getAttribute('aria-label')!==name)el.setAttribute('aria-label',name);
    const pos=[x,y,b,d].map(Math.round).join('|');
    if(el.dataset.pos!==pos){
      el.dataset.pos=pos;el.style.cssText='left:'+x*100/w+'%;top:'+y*100/h+'%;width:'+b*100/w+'%;height:'+d*100/h+'%;z-index:'+(id==='go'?1:2)
    }
   }
   for(const [k,el] of elms)if(!used.has(k)){el.remove();elms.delete(k)}
   const n=s.active?.n;
   const desc=s.confirm?s.confirm.title:s.panel?'記録・設定':n?(V.cast[V.line(s)[0]]?.name||'')+'　'+V.line(s)[1]:V.C[V.N[s.k].ch].title;
   if(speak.textContent!==desc)speak.textContent=desc
 }
 function paint(dt=0){
  hits=draw(s,w,h,dt);dom();flush();audio()
 }
 function animate(now){
   const delta=(now-prev)*.001;
   if(delta>=(s.change<1.2||s.tour||s.age<.75||pointers.size||s.appeared<1.7?.014:.031)){
    const dt=Math.min(.13,delta);
    prev=now;V.tick(s,dt);paint(dt)
   }
   raf=requestAnimationFrame(animate)
 }
 function perform(id){
   if(!id)return;
   if(id==='fs'){
    if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
    else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>V.info(s,'全画面表示を利用できません'));
    else V.info(s,'全画面表示を利用できません');return
   }
   if(id==='mute'&&s.mute){
    try{ctx??=new AudioContext();ctx.resume().catch(()=>{})}catch{}
   }
   V.act(s,id);paint()
 }
 const pointers=new Map();
 const onMap=()=>s.mode==='map'&&!s.panel&&!s.confirm&&!s.tour;
 const inField=p=>onMap()&&s.layer<2&&p.y>(h>w?170:102)&&p.y<(h>w?h-560:708);
 const pos=e=>{const r=stage.getBoundingClientRect();return {x:(e.clientX-r.left)*w/r.width,y:(e.clientY-r.top)*h/r.height}};
 const hit=p=>hits.findLast(a=>p.x>=a.x&&p.x<a.x+a.w&&p.y>=a.y&&p.y<a.y+a.h)?.id;
 function zoom(p,f){
   s.mag=V.clamp(s.mag*f,.82,2.36);s.change=0
 }
 let pin=0;
 stage.addEventListener('pointerdown',e=>{
   if(e.button!==0)return;e.preventDefault();
   const p=pos(e);stage.setPointerCapture(e.pointerId);
   pointers.set(e.pointerId,{p,start:p,id:hit(p),drag:false,field:inField(p)});
   if(pointers.size>1)for(let o of pointers.values())o.drag=true;
   if(document.activeElement instanceof HTMLButtonElement)document.activeElement.blur()
 });
 stage.addEventListener('pointermove',e=>{
  const p=pos(e),o=pointers.get(e.pointerId);s.dx=p.x*2/w-1;
  if(!o){s.hot=hit(p)||'';stage.style.cursor=s.hot?'pointer':inField(p)?'grab':'default';return}
  const dx=p.x-o.p.x,dy=p.y-o.p.y;
  o.p=p;
  if(Math.hypot(p.x-o.start.x,p.y-o.start.y)>13)o.drag=true;
  if(!o.field||!o.drag)return;
  if(pointers.size===2){
    const [a,b]=[...pointers.values()].map(q=>q.p);
    const next=Math.max(10,Math.hypot(a.x-b.x,a.y-b.y));
    if(pin)zoom({x:(a.x+b.x)/2,y:(a.y+b.y)/2},next/pin);
    pin=next
  }else{
   V.rotate(s,dx,dy)
  }
 });
 function end(e){
   const o=pointers.get(e.pointerId);pin=0;pointers.delete(e.pointerId);
   if(!o||o.drag||e.type!=='pointerup')return;
   if(o.id===hit(pos(e))||o.id?.startsWith("ch:")&&elms.has(o.id))perform(o.id)
 }
 for(const k of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(k,end);
 stage.addEventListener('wheel',e=>{
  e.preventDefault();const p=pos(e);
  if(inField(p))zoom(p,Math.exp(V.clamp(-e.deltaY*.002,-.5,.5)))
 },{passive:false});
 stage.addEventListener('contextmenu',e=>{e.preventDefault();perform('back')});
 window.addEventListener('keydown',e=>{
   if(e.metaKey||e.altKey||e.ctrlKey||e.repeat)return;
   const k=e.key;
   if((k==='Enter'||k===' ')&&document.activeElement instanceof HTMLButtonElement)return;
   let id=k==='Escape'?'back':k==='ArrowLeft'?'prev':k==='ArrowRight'?'next':'';
   if(k==='Enter'||k===' ')id=s.confirm?'yes':s.panel?'':s.mode==='story'?'go':s.tour?'pause':'start';
   const letter=k.toLowerCase();
   if(onMap())id=({arrowdown:'in',arrowup:'out',home:'locate',0:'overview',p:s.who===-1?'people':'time',t:'tour'})[letter]||id;
   if(!s.panel&&!s.confirm&&s.mode==='story'){
    if(/^[1-4]$/.test(k)&&!s.hide&&!s.replay&&s.active.n.pick&&V.full(s)&&s.row+1===s.active.n.lines.length){
     const edge=s.active.n.out[Number(k)-1];if(edge&&V.F.allows(edge,s.active))id='answer:'+edge.id
    }
    if(letter==='a'&&!s.hide)id='auto';
    if(letter==='h')id='hide'
   }
   if(!s.panel&&!s.confirm)id=({m:'mute',f:'fs',c:s.tour?'':'menu'})[letter]||id;
   if(id){e.preventDefault();perform(id)}
 });
 addEventListener('resize',size);addEventListener('pagehide',flush);
 document.addEventListener('visibilitychange',()=>{
  cancelAnimationFrame(raf);audio();flush();
  if(!document.hidden){prev=performance.now();raf=requestAnimationFrame(animate)}
 });
 size();loader.hidden=true;prev=performance.now();raf=requestAnimationFrame(animate)
})();
