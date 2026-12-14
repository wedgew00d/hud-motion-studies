(()=>{
 const $=id=>root.getElementById(id),stage=$('stage'),canvas=$('screen'),actions=$('actions');
 const dialog=$('settings'),notice=$('notice'),key='aster.13.memory.v1',M=Memory;
 const get=()=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
 const s=M.create(get()),buttons=new Map(),audio=new Audio(),art={};
 if(!get()&&(!port.settings().motion||matchMedia('(prefers-reduced-motion: reduce)').matches))s.fx.motion=false;
 let W,H,paint,swipe=null,seekHold=false,ctx=null,raf=0,prev=0,alertTimer,lastSave='',dirty=true;
 const save=()=>{const raw=M.persist(s);if(lastSave===raw)return;lastSave=raw;
  try{localStorage.setItem(key,raw)}catch{if(s.t>0)note('この環境では、閉じるまでの記録になります。')}
 };
 function note(str){clearTimeout(alertTimer);notice.textContent=str;notice.hidden=false;alertTimer=setTimeout(()=>notice.hidden=true,1800)}
 function fit(){
  if(!port.on)return;
  const iw=host.clientWidth,ih=host.clientHeight,vertical=ih>iw*1.09;
  W=vertical?900:1600;H=vertical?M.K(900*ih/iw,1500,2050):900;
  const z=Math.min(iw/W,ih/H),d=Math.min(1.4,Math.max(.66,(devicePixelRatio||1)*z));
  stage.style.width=W*z+'px';stage.style.height=H*z+'px';
  canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);dirty=true;
 }
 function sync(list){
  const current=new Set(),page=s.screen==='grid'?M.positions(s,H>W).page:-1;
  for(const {id,name,x,y,w,h} of list){
   let btn=buttons.get(id);current.add(id);
   if(!btn){
    btn=document.createElement(id==='seek'?'input':'button');
    btn.dataset.action=id;
    if(id==='seek'){
     btn.type='range';btn.min=0;btn.max=36;btn.step=.01;
     btn.addEventListener('input',()=>{M.seek(s,+btn.value);dirty=true;render()})
    }
    actions.append(btn);buttons.set(id,btn);
   }
   if(id==='seek'&&!seekHold)btn.value=s.time;
   if(btn.getAttribute('aria-label')!==name){btn.setAttribute('aria-label',name);if(!['restore','advance'].includes(id))btn.title=name}
   const pressed=value=>{if(btn.checkedState!==value){btn.checkedState=value;btn.setAttribute('aria-pressed',value)}};
   if(id==='mark'||id==='gridMark')pressed(M.record(s).star);
   if(id==='oneView'||id==='allView')pressed((s.screen==='grid')===(id==='allView'));
   if(/^page[0-9]+$/.test(id))pressed(Number(id.slice(4))===page);
   if(id.startsWith('card'))pressed(Number(id.slice(4))===M.eid(s));
   if(id.startsWith('filter'))pressed(s.filter===M.filters[+id[6]]);
   if(id.startsWith('hero'))pressed(s.i===+id[4]);
   const layout=[x,y,w,h,W,H].join(',');
   if(btn.layout!==layout){
     btn.layout=layout;
     Object.assign(btn.style,{left:100*x/W+'%',top:100*y/H+'%',width:100*w/W+'%',height:100*h/H+'%'});
     if(id==='advance'||id==='restore')btn.style.cursor='default'
   }
  }
  for(const [id,btn] of buttons)if(!current.has(id)){btn.remove();buttons.delete(id)}
 }
 // Let the compositor move prepared images without waiting for a fresh Canvas scene.
 // Browser-independent rendering remains available for exports and older engines.
 let flight=null,parked=null,composite=typeof stage.animate==='function';
 const duration=M.switchSeconds*1000;
 function discard(layer){
   if(!layer)return;
   for(const a of layer.animations)a.cancel();
   layer.root.remove()
 }
 function clearFlight(){
   discard(flight);flight=null
 }
 function land(){
   // Keep the final pose until the live canvas is ready. Fade out small differences
   // in camera parallax, dust and highlight positions. Keep only one reusable set.
   parked=flight;flight=null;
   Object.assign(parked.root.style,{transition:'opacity 105ms ease-out,visibility 0s 105ms',opacity:0,visibility:'hidden'})
 }
 function mountFlight(parts){
   const {detail,board,tiles,hero,from,to,hue,toggle,off,on,buttons}=parts;
   const forward=s.screen==='grid';
   if(parked){
     const old=parked;parked=null;
     if(old.detail===detail&&old.board===board){
       Object.assign(old.root.style,{transition:'none',opacity:1,visibility:'visible'});
       old.forward=forward;
       try{
         for(const anim of old.animations){
           anim.playbackRate=forward?1:-1;
           anim.currentTime=s.view*duration;
           anim.play()
         }
         return old
       }catch(e){discard(old);throw e}
     }
     discard(old)
   }
   const root=document.createElement('div'),animations=[];
   root.style.cssText='position:absolute;inset:0;pointer-events:none;overflow:hidden;contain:strict';
   root.setAttribute('aria-hidden','true');
   const make=()=>document.createElement('div');
   const put=(el,q={x:0,y:0,w:W,h:H})=>{
     Object.assign(el.style,{position:'absolute',left:100*q.x/W+'%',top:100*q.y/H+'%',width:100*q.w/W+'%',height:100*q.h/H+'%'});
     root.append(el);return el
   };
   const plans=[];
   const move=(el,fn,steps=18)=>plans.push([el,Array.from({length:steps+1},(_,i)=>fn(i/steps))]);
   put(detail);put(board);
   move(board,p=>({opacity:M.S(p,0,.52)}));
   for(const {img,box,distance:d} of tiles){
     put(img,box);
     move(img,p=>{
       const k=d?M.E(p,.07+d*.054,.63+d*.06):M.S(p,.76,.96);
       return {opacity:k,transform:'scale('+(d?.79+.21*k:1)+')'}
     })
   }
   const windowEl=put(make(),from);
   Object.assign(windowEl.style,{overflow:'hidden',transformOrigin:'0 0',boxShadow:'0 0 0 2px '+hue});
   Object.assign(hero.style,{display:'block',width:'100%',height:'100%',transformOrigin:'56% 36%'});
   windowEl.append(hero);
   const sweep=make();
   sweep.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(transparent 45%,'+hue+'44 49.45%,white 50%,'+hue+'55 50.55%,transparent 55%)';
   windowEl.append(sweep);
   const metrics=p=>{
     const k=M.E(p,.018,.955),x=M.M(from.x,to.x,k),y=M.M(from.y,to.y,k);
     const arc=Math.min(44,y*.45)*Math.sin(k*Math.PI);
     return {tx:100*(x-from.x)/from.w,ty:100*(y-from.y-arc)/from.h,sx:M.M(1,to.w/from.w,k),sy:M.M(1,to.h/from.h,k)}
   };
   move(windowEl,p=>{
     const {tx,ty,sx,sy}=metrics(p);
     return {opacity:M.band(p,0,.19,.74,.964),transform:'translate3d('+tx+'%,'+ty+'%,0) scale('+sx+','+sy+')'}
   },42);
   // Cancel the mask's nonuniform scaling, especially on tall phones.
   move(hero,p=>{
     const {sx,sy}=metrics(p),scale=Math.max(sx,sy);
     return {transform:'scale('+scale/sx+','+scale/sy+')'}
   },42);
   move(sweep,p=>({transform:'translateY('+(112*M.S(p,.09,.91)-56)+'%)',opacity:s.fx.glow?1:.38}));
   put(off,toggle);put(on,toggle);
   move(on,p=>({opacity:M.S(p,.18,.74)}));move(off,p=>({opacity:1-M.S(p,.18,.74)}));
   stage.insertBefore(root,actions);
   try{
     for(const [el,keyframes] of plans){
       const anim=el.animate(keyframes,{duration,fill:'both'});
       anim.playbackRate=forward?1:-1;
       anim.currentTime=s.view*duration;
       anim.play();animations.push(anim)
     }
   }catch(e){for(const anim of animations)anim.cancel();root.remove();throw e}
   return {root,animations,buttons,forward,detail,board}
 }
 function composited(){
   if(!composite||!M.moving(s)||s.transition)return false;
   try{
     const forward=s.screen==='grid';
     if(!flight||flight.forward!==forward){
       if(!flight){
         const parts=paint.flightParts(s);
         if(!parts)return false;
         flight=mountFlight(parts)
       }else{
         for(const a of flight.animations)a.reverse();
         flight.forward=forward
       }
       sync(flight.buttons[+forward]);
       $('speak').textContent=forward?indexLabel():M.current(s).name
     }
     dirty=false;return true
   }catch(e){
     clearFlight();composite=false;console.warn('RETRACE: falling back to canvas',e);return false
   }
 }
 // Keep the HUD and tap targets stationary while a wave crosses the cards.
 let turn=null;
 function stopTurn(){
   if(!turn)return;
   discard(turn);turn=null;dirty=true
 }
 function pageSweep(before,active,id){
   const after=M.positions(s,H>W);
   if(!composite||!s.fx.motion||s.transition||M.moving(s)||before.page===after.page)return;
   const dir=['pageNext','navright','navdown'].includes(id)?1:
             ['pageBack','navleft','navup'].includes(id)?-1:Math.sign(after.page-before.page);
   const root=document.createElement('div'),animations=[];
   root.style.cssText='position:absolute;inset:0;pointer-events:none;overflow:hidden;contain:strict';
   root.setAttribute('aria-hidden','true');
   const {outgoing,incoming,cols,color}=paint.pageParts(s,before,active);
   const timing=(col,row)=>M.pageLag(dir,cols,col,row);
   const place=(el,box)=>{
     Object.assign(el.style,{position:'absolute',left:100*box.x/W+'%',top:100*box.y/H+'%',width:100*box.w/W+'%',height:100*box.h/H+'%'});
     root.append(el)
   };
   const animate=(el,frames,delay,duration,easing)=>{
     animations.push(el.animate(frames,{delay,duration,easing,fill:'both'}))
   };
   try{
     stage.insertBefore(root,actions);
     for(const {img,box,col,row} of outgoing){
       place(img,box);
       animate(img,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(-dir*12)+'%) scale(.94)'}],
               timing(col,row),154,'cubic-bezier(.5,0,.75,.55)')
     }
     for(const {img,box,col,row} of incoming){
       const lag=timing(col,row)+74;
       place(img,box);
       animate(img,[{opacity:0,transform:'translateX('+(dir*16)+'%) scale(.955)'},{opacity:1,transform:'none'}],
               lag,244,'cubic-bezier(.18,.74,.22,1)');
       const edge=document.createElement('div');
       place(edge,{...box,y:box.y+box.h-2,h:2});
       edge.style.background='linear-gradient(90deg,transparent,'+color+',#fff,'+color+',transparent)';
       edge.style.transformOrigin=(dir>0?'left':'right')+' center';
       if(s.fx.glow)edge.style.boxShadow='0 0 9px '+color;
       animate(edge,[{opacity:0,transform:'scaleX(.04)'},{opacity:.87,offset:.38},{opacity:0,transform:'scaleX(1)'}],lag,238,'ease-out')
     }
     turn={root,animations}
   }catch(e){discard({root,animations});console.warn('RETRACE page animation unavailable',e)}
 }
 function indexLabel(){
   const g=M.positions(s,H>W);
   return '回想一覧 '+g.rows.length+'件 '+(g.pages>1?(g.page+1)+' / '+g.pages+'ページ ':'')+(g.rows.length?M.current(s).name:'')
 }
 function settle(){
   if(!flight)return;
   s.view=s.screen==='grid'?1:0;clearFlight();dirty=true
 }
 function render(){
  if(!paint)return;
  if(composited())return;
  clearFlight();
  const accent=M.cast[s.i].color;
  if(host.style.getPropertyValue('--accent')!==accent)host.style.setProperty('--accent',accent);
  sync(paint(s,W,H,!!turn));
  const speak=$('speak'),v=M.caption(s);
  const ev=M.current(s),str=s.screen==='play'?v.speaker+' '+v.line:s.screen==='choice'?ev.ask:s.screen==='end'?ev.ends[s.route]:s.screen==='grid'?indexLabel():ev.name;
  if(speak.textContent!==str)speak.textContent=str;
  dirty=false
 }
 audio.preload='none';audio.loop=true;audio.volume=.64;audio.src=FILES.music;
 function sound(){
   audio.volume=port.volume();if(!s.fx.sound||(!port.on||document.hidden)){audio.pause();return}
   if(audio.paused)audio.play().catch(()=>{});
   try{
    if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();
    if(ctx.state==='suspended')ctx.resume()
   }catch{}
 }
 function ping(k){
  if(!port.on||!port.se()||!ctx||!s.fx.sound)return;
  const now=ctx.currentTime;
  const motif=k==='rewind'?[1174.66,880,587.33]:['a','b','start'].includes(k)?[440,659.25,880]:[783.99];
  motif.forEach((hz,j)=>{
   const osc=ctx.createOscillator(),g=ctx.createGain(),t=now+j*.067;
   osc.type='sine';osc.frequency.value=hz;
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.039*port.se(),t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.38);
   osc.connect(g);g.connect(ctx.destination);osc.start(t);osc.stop(t+.4)
  })
 }
 const settings=[['manual','台詞ごとに停止','MANUAL'],['sound','音楽と操作音','AUDIO'],['motion','カメラと画面遷移','MOTION'],['face','表情の変化','FACE'],['glow','光のにじみ','GLOW'],['dust','光の粒子','DUST']];
 for(let [id,title,sub] of settings){
  const row=document.createElement('label');row.className='row';row.append(title);
  const name=document.createElement('span');name.textContent=sub;row.append(name);
  const field=document.createElement('input');field.type='checkbox';field.id='fx-'+id;
  field.onchange=()=>{s.fx[id]=field.checked;
   if(id==='motion'&&!s.fx.motion){s.transition='';s.delay=0;s.from=null;s.px=s.py=0}
   sound();save();render()
  };
  row.append(field);$('options').append(row)
 }
 function refresh(){for(let [id] of settings)$('fx-'+id).checked=s.fx[id]}
 $('resetFx').onclick=()=>{s.fx=M.defaults();refresh();sound();save();render()};
 $('done').onclick=$('close').onclick=()=>dialog.close();
 dialog.onclose=()=>{prev=performance.now();dirty=true};
 async function full(){
   try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else if(document.webkitFullscreenElement)document.webkitExitFullscreen();
    else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
    else if(document.documentElement.webkitRequestFullscreen)document.documentElement.webkitRequestFullscreen();
    else throw new Error();
   }catch{note('このブラウザでは全画面にできません')}
 }
 function act(id){
  if(!paint||dialog.open||!id||id==='seek')return;
  clearTimeout(hoverTimer);
  stopTurn();
  if(parked&&id!=='oneView'&&id!=='allView'&&!id.startsWith('card')){discard(parked);parked=null}
  if(flight&&id!=='oneView'&&id!=='allView')settle();
  const rec=M.record(s);
  const wasMoving=M.moving(s);
  const paging=s.screen==='grid'&&/^(page|nav)/.test(id);
  const before=paging?M.positions(s,H>W):null,active=M.eid(s);
  if(id==='full')full();
  else if(id==='settings'){refresh();dialog.showModal()}
  else if(id==='sound'){s.fx.sound=!s.fx.sound;note(s.fx.sound?'音楽と操作音　ON':'音楽と操作音　OFF')}
  else if(id==='exit'||id==='back')M.menu(s);
  else if(id==='oneView'||id==='allView')M.browse(s,id==='allView');
  else if(s.screen==='grid'){
   const entries=M.visible(s);
   if(id.startsWith('filter'))M.filter(s,M.filters[+id[6]]);
   else if(id==='resetFilter')M.filter(s,'all');
   else if(id==='pageBack'||id==='pageNext')M.navigate(s,id==='pageNext'?'next':'prev',H>W);
   else if(/^page[0-9]+$/.test(id))M.pageTo(s,+id.slice(4),H>W);
   else if(id.startsWith('nav'))M.navigate(s,id.slice(3),H>W);
   else if(id==='gridMark'&&entries.length){M.bookmark(s);note(rec.star?'お気に入りに登録しました':'お気に入りを解除しました')}
   else if(id==='gridPlay'&&entries.length)M.start(s);
   else if(id.startsWith('card')&&M.positions(s,H>W).items.includes(+id.slice(4)))M.browse(s,false,+id.slice(4))
  }else if(s.screen==='menu'){
   if(id==='epPrev'||id==='epNext')M.eventStep(s,id==='epPrev'?-1:1);
   if(id.startsWith('hero'))M.select(s,+id.slice(4));
   if(id==='start')M.start(s);
   if(id.startsWith('route'))M.routeStart(s,+id.slice(5));
   if(id.startsWith('ch'))M.start(s,M.chapters[+id.slice(2)]);
   if(id==='mark'){M.bookmark(s);note(rec.star?'お気に入りに登録しました':'お気に入りを解除しました')}
  }else if(s.screen==='play'){
   if(id==='restore'||id==='hide'){s.clean=!s.clean}
   if(id==='pause'){
    if(s.fx.manual&&s.paused)M.skip(s,1);else s.paused=!s.paused
   }
   if(id==='advance'||id==='next')M.skip(s,1);
   if(id==='prev')M.skip(s,-1);
   if(id==='rewind')M.rewind(s)
  }else if(s.screen==='choice'&&(id==='a'||id==='b'))M.choose(s,id==='a'?0:1);
  else if(s.screen==='end'&&id==='rewind')M.rewind(s);
  if(before)pageSweep(before,active,id);
  sound();ping(id);save();dirty=true;
  if(M.moving(s)){
    // Align new switches to the input rather than to the last idle paint.
    if(!wasMoving)prev=performance.now();
    if(composite)render()
  }else render()
 }
 let ignoreClick=false,hoverTimer;
 const buttonId=e=>e.target.dataset?.action||'';
 actions.addEventListener('click',e=>{if(ignoreClick&&e.detail)return;act(buttonId(e))});
 stage.addEventListener('pointerdown',e=>{
   ignoreClick=false;
   clearTimeout(hoverTimer);
   if(buttonId(e)==='seek'){seekHold=true;return}
   if(e.isPrimary)swipe=[e.clientX,e.clientY,buttonId(e)];
   if(s.fx.sound&&audio.paused)sound()
 });
 function release(e){
  seekHold=false;
  if(!swipe||!e.isPrimary)return;
  const [x,y,id]=swipe;swipe=null;
  if(e.type==='pointercancel'||id==='seek')return;
  const dx=e.clientX-x,dy=e.clientY-y;
  if(Math.abs(dx)>Math.max(35,stage.clientWidth*.065)&&Math.abs(dx)>Math.abs(dy)*1.35){
    ignoreClick=true;
    if(s.screen==='menu')act('hero'+M.wrap(s.i-Math.sign(dx)));
    else if(s.screen==='grid')act(M.positions(s,H>W).pages>1?(dx>0?'pageBack':'pageNext'):(dx>0?'navleft':'navright'));
    else if(s.screen==='play'&&!s.clean)act(dx>0?'prev':'next')
  }
 }
 window.addEventListener('pointerup',e=>{if(port.on)release(e)});window.addEventListener('pointercancel',e=>{if(port.on)release(e)});
 stage.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||(swipe&&s.screen==='grid'))return;
  const id=buttonId(e);
  if(id!==s.hot){
   clearTimeout(hoverTimer);
   if(id.startsWith('card')&&s.screen==='grid'&&s.view===1){
    // Crossing another tile en route to the play button should not change the episode.
    hoverTimer=setTimeout(()=>{
      if(!swipe&&!turn&&s.hot===id&&s.screen==='grid'&&s.view===1&&M.positions(s,H>W).items.includes(+id.slice(4))){
       M.focus(s,+id.slice(4));s.hot=id;dirty=true
      }
    },112)
   }
  }
  s.hot=id;dirty=true;
  if(s.fx.motion){const box=stage.getBoundingClientRect();s.px=(e.clientX-box.left)/box.width-.5;s.py=(e.clientY-box.top)/box.height-.5}
 });
 stage.addEventListener('pointerleave',()=>{s.hot='';s.px=s.py=0;dirty=true});
 actions.addEventListener('focusin',e=>{if((e.composedPath()[0]||e.target).matches(':focus-visible')){
   const id=buttonId(e);if(id.startsWith('card')){stopTurn();M.focus(s,+id.slice(4))}s.hot=id;dirty=true
  }});
 port.keyboard=e=>{
   if(!paint||e.isComposing||dialog.open||e.ctrlKey||e.metaKey||e.altKey)return;
   const k=e.key.toLowerCase();
   if(e.target.type==='range'&&['arrowleft','arrowright','home','end'].includes(k)&&(e.composedPath()[0]||e.target).matches(':focus-visible'))return;
   if(k==='enter'&&(e.composedPath()[0]||e.target).tagName==='BUTTON'&&(e.composedPath()[0]||e.target).matches(':focus-visible'))return;
   const next=k==='arrowright'||k==='arrowdown',prev=k==='arrowleft'||k==='arrowup';
   const ok=k==='enter'||k===' ';
   let id=({m:'sound',f:'full',c:'settings'})[k];
   if(s.screen!=='menu'&&k==='escape')id=s.screen==='grid'?'oneView':s.clean?'restore':'exit';
   if(k==='i'&&['menu','grid'].includes(s.screen))id=s.screen==='grid'?'oneView':'allView';
   if(s.screen==='menu'){
    if(['1','2','3'].includes(k))id='hero'+(Number(k)-1);
    if(next||prev)id='hero'+M.wrap(s.i+(prev?-1:1));
    if(k==='q'||k==='pageup')id='epPrev';
    if(k==='e'||k==='pagedown')id='epNext';
    if(ok)id='start';
    if(k==='a'||k==='b')id=k==='a'?'route0':'route1'
   }else if(s.screen==='grid'){
    if(['0','1','2','3'].includes(k))id='filter'+k;
    if(next||prev)id='nav'+k.slice(5);
    if(k==='pageup'||k==='pagedown')id=k==='pageup'?'pageBack':'pageNext';
    if(ok)id=M.visible(s).length?(k===' '?'gridPlay':'oneView'):'resetFilter'
   }else if(s.screen==='play'){
    if(next||prev)id=next?'next':'prev';
    if(k==='h')id='hide';if(k==='r')id='rewind';if(ok)id=k===' '?'pause':'advance'
   }else{
    if(next||prev){s.pick=1-s.pick;s.hot='';dirty=true;e.preventDefault();return}
    if(s.screen==='choice'){
     if(k==='a'||k==='b')id=k;
     if(ok||['1','2'].includes(k))id='ab'[ok?s.pick:Number(k)-1]
    }else if(k==='r'||ok)id=k==='r'||!s.pick?'rewind':'back'
   }
   if(id){e.preventDefault();if(!e.repeat||next||prev)act(id)}
 };
 let queued=false,warmKey='';
 function prepare(){
  if(queued||turn||!s.fx.motion||M.moving(s)||s.transition||!['menu','grid'].includes(s.screen))return;
  const k=[canvas.width,canvas.height,s.screen,s.filter,s.ev,lastSave].join('/');
  if(k===warmKey)return;
  queued=true;
  const task=()=>{
    queued=false;
    if(turn||(!port.on||document.hidden)||dialog.open||s.transition||M.moving(s)||!['menu','grid'].includes(s.screen))return;
    if(!paint.warm())warmKey=k
  };
  if(window.requestIdleCallback)requestIdleCallback(task,{timeout:120});
  else setTimeout(task,4)
 }
 function frame(now){
  raf=port.frame(frame);
  if(dialog.open||(!port.on||document.hidden)){prev=now;return}
  if(turn){
   if(turn.animations.some(a=>a.playState==='running'||a.pending)){prev=now;return}
   stopTurn()
  }
  if(prev&&!M.needsFrame(s,now-prev,dirty)){prepare();return}
  const dt=prev?M.K((now-prev)/1000,0,.12):0;prev=now;
  if(flight){
   const a=flight.animations[0];
   s.view=M.K((a.currentTime??0)/duration);
   if(a.playState==='finished')s.view=flight.forward?1:0;
   if(!M.moving(s)){s.age=2;s.gridAge=1;land()}
   render();return
  }
  if(!seekHold){
   const screen=s.screen;
   M.tick(s,dt);
   if(screen!==s.screen){save();ping(s.screen==='choice'?'start':'b');dirty=true}
  }
  if(dirty||s.fx.motion||s.transition||s.view>0&&s.view<1||s.screen==='play'&&!s.paused)render();
  prepare()
 }
 document.addEventListener('visibilitychange',()=>{prev=performance.now();sound()});
 function refit(){if(!port.on||!paint)return;stopTurn();discard(parked);parked=null;settle();fit();render()}
 addEventListener('resize',refit);
 port.start=()=>{prev=0;dirty=true;refit();sound()};
 port.end=()=>{save();audio.pause();swipe=null;seekHold=false;clearTimeout(hoverTimer);ctx?.suspend?.().catch(()=>{})};
 function surface(w,h){const el=document.createElement('canvas');el.width=w;el.height=h;return el}
 $('retry').onclick=()=>location.reload();
 async function init(){
   fit();
   const items=Object.entries(FILES).filter(([name])=>name!=='music');
   let done=0;
   await Promise.all(items.map(([name,url])=>new Promise((resolve,reject)=>{
     const img=new Image();
     img.onload=()=>{art[name]=img;$('loadnote').textContent='MEMORY   /   '+(++done)+' · '+items.length;resolve()};
     img.onerror=()=>reject(new Error(name));img.src=url
   })));
   if(document.fonts)await Promise.race([Promise.all(['700 20px Inter','700 20px Barlow','400 14px "DM Mono"'].map(f=>document.fonts.load(f))).catch(()=>{}),new Promise(r=>setTimeout(r,900))]);
   paint=makePainter(canvas,art,surface);if(port.on){fit();render();sound()}$('loading').hidden=true;
   raf=port.frame(frame)
 }
 init().catch(err=>{console.error(err);$('loadnote').textContent='読み込みに失敗しました。再読み込みをお試しください。';$('retry').hidden=false})
})();
