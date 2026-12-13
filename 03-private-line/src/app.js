/* No remote requests. Start from either a file URL or an HTTP origin. */
window.ready=(async()=>{
 const stage=document.getElementById('stage'),app=document.getElementById('app'),loading=document.getElementById('load');
 const buttons=document.getElementById('buttons'),spoken=document.getElementById('spoken');
 const key='hud.motion.03.private-line.v1',flags=['glow','hud','face'],prefs=['speed',...flags];
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const images={},mixer=lineMixer();
 let s={...Story.scene(),mx:0,over:'',panel:false,film:false,demo:false,sound:false,reduced};
 if(reduced){s.speed=2;s.face=false;s.glow=false}
 let volatile=false;
 try{
   const saved=JSON.parse(localStorage.getItem(key)||'{}');
   if(Array.isArray(saved.known)&&saved.known.length===3)s.known=saved.known.map(x=>x===true);
   if([0,1,2].includes(saved.speed))s.speed=saved.speed;
   for(const k of flags)if(typeof saved[k]==='boolean')s[k]=saved[k]
 }catch(_){volatile=true}
 function write(){
   const a=user||s;
   try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(['known',...prefs].map(k=>[k,a[k]]))))}
   catch(_){volatile=true}
 }
 await Promise.all([...Object.entries(FILES).map(async([name,src])=>{
   const im=new Image();im.src=src;await im.decode();images[name]=im
 }),...Array.from(document.fonts,f=>f.load())]);
 const paint=paintLine(stage,images);
 let hits=[],user=null,W,H,mx=0,last=0,stamp='',spokenText='',paused=false,prevClick=-1000,hot=-1;
 let width=0,height=0,lastFrame=0;
 function resize(){
   const style=getComputedStyle(document.body);
   const aw=document.body.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight),
         ah=document.body.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom);
   const portrait=aw<ah;
   W=portrait?1080:1920;H=portrait?1920:1080;
   const factor=Math.min(aw/W,ah/H);
   width=W*factor;height=H*factor;
   app.style.width=width+'px';app.style.height=height+'px';
   const pixel=Math.min(1,Math.max(.52,factor*(window.devicePixelRatio||1)));
   stage.width=Math.round(W*pixel);stage.height=Math.round(H*pixel);
   stamp='';render()
 }
 function accessible(){
   const inputs=hits.filter(b=>b.id!=='noop'&&!(s.panel&&b.id==='options')&&(!s.demo||['demo','audio','options','pause'].includes(b.id)||s.panel));
   const next=inputs.map(b=>b.id+b.name).join('~');
   if(next!==stamp){
     stamp=next;buttons.replaceChildren();
     for(const item of inputs){
       let el=document.createElement('button');el.type='button';el.textContent=item.name;
       el.onclick=()=>activate(item.id);el.dataset.item=item.id;buttons.append(el)
     }
   }
   for(let j=0;j<inputs.length;j++){
     const {id,x,y,width,height}=inputs[j],btn=buttons.children[j];
     if(flags.includes(id))btn.setAttribute('aria-pressed',String(s[id]));
     if(s.mode!=='select'&&btn.style.left)continue;
     Object.assign(btn.style,{left:x/W*100+'%',top:y/H*100+'%',width:width/W*100+'%',height:height/H*100+'%'});
   }
   let phrase=Story.crew[s.i].jp;
   if(s.cast)phrase='立ち絵　'+(W<H?Story.crew[s.cast.index].jp:'3人')+(s.cast.smile?'　笑顔':'　通常');
   else if(s.mode==='call')phrase+='　'+Story.line(s.i,s.node,s.known[s.i]).text;
   else if(s.mode==='select')phrase+='　'+Story.crew[s.i][s.known[s.i]?'saved':'note'];
   else if(s.mode==='end'&&s.outcome)phrase+='　'+Story.crew[s.i].promise;
   else phrase='';
   if(phrase!==spokenText){spokenText=phrase;spoken.textContent=phrase}
 }
 function render(){s.volatile=volatile;s.paused=paused;hits=paint(s);accessible()}
 function emit(k,i=s.i){mixer.cue(Signal.action(s,k),i,s.speed)}
 function select(i){
   if(s.i!==i&&s.mode==='select'&&!s.demo){Story.select(s,i);emit('select')}
 }
 function panel(show){
   s.panel=show;s.cast=null;s.confirm=false;s.over='';if(!s.demo)hot=s.hovered=-1;last=performance.now();
   mixer.pause(show||paused)
 }
 function demo(){
   mixer.clear();
   if(s.demo){
     s=user;user=null;s.over='';s.mx=mx=0;s.panel=false;paused=false;
     mixer.pause(false);mixer.sync(s.t)
   }else{
     if(s.mode!=='select')return;
     user=s;
     s={...Story.scene(),demo:true,film:false,mx:0,sound:user.sound,over:'',reduced:false};
     mixer.sync(0);paused=false;mx=0
   }
   last=performance.now();hot=-1
 }
 function seek(time){
    if(!s.demo||s.panel)return;
    const overlay={demo:true,sound:s.sound,face:s.face,hud:s.hud,glow:s.glow,over:'',film:false};
    const t=Math.min(Reel.length-1/30,Math.max(0,time));
    s=Object.assign(Reel.at(t),overlay,{mx:Math.sin(t*.67)*.37});
    last=performance.now();mixer.clear();mixer.sync(t);render()
 }
 function activate(id){
   if(!id||id==='noop')return;
   if(id!=='reset')s.confirm=false;
   if(id==='gallery'){
     if(s.cast)panel(false);
     else {panel(true);s.cast={index:s.i,smile:false}}
   }else if(s.cast&&/^cel[01]$/.test(id)){s.cast.smile=id==='cel1'}
   else if(s.cast&&/^cast[012]$/.test(id)){s.cast.index=+id.at(-1)}
   else if(id==='audio'){
     s.sound=mixer.enable(!s.sound,s.t);
     if(user)user.sound=s.sound;
     if(s.sound){emit('tap');if(s.panel||paused)mixer.pause(true)}
   }else if(id==='options'||id==='back')panel(!s.panel);
   else if(s.panel){
     if(id==='full'){
       if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});
       else document.documentElement.requestFullscreen?.().catch(()=>{});
     }else if(id==='reset'){
       if(s.confirm){(user||s).known.fill(false);s.confirm=false;write()}
       else s.confirm=true
     }else if(/^speed[012]$/.test(id)&&!s.demo){
       const next=+id.at(-1),mul=Story.speeds[next][2]/Story.speeds[s.speed][2];
       if(s.mode==='dial')s.u*=mul;
       if(s.mode==='switch')s.age*=mul;
       if(s.mode==='call'&&Story.typing(s)<Story.line(s.i,s.node,s.known[s.i]).text.length){
         const count=Story.typing(s);
         s.age=.095+count/[23,34,90][next];
       }
       s.speed=next;write()
     }else if(flags.includes(id)){
       s[id]=!s[id];if(!s.demo)write()
     }
   }else if(id==='demo')demo();
   else if(s.demo){
     if(id==='pause'){paused=!paused;mixer.pause(paused);last=performance.now()}
   }else if(s.mode==='select'&&(/^p[012]$/.test(id)||id==='dial')){
     if(id!=='dial')Story.select(s,+id.at(-1));
     Story.dial(s);emit('dial');s.over='';mx=0
   }else if(id==='skip'&&(s.mode==='dial'||s.mode==='switch')){
     mixer.clear();const d=Story.speeds[s.speed][2];
     if(s.mode==='dial')s.u=d;else s.age=.46*d;
     const a=Story.step(s,0);if(a)emit(a);
   }else if(id==='exit'&&['call','dial','switch'].includes(s.mode)){
     mixer.clear();Story.stop(s);emit('stop')
   }else if(id==='reveal'&&s.mode==='call')s.skipText=true;
   else if(/^opt[01]$/.test(id)&&s.mode==='call'){
     const index=+id.at(-1);
     if(!Story.line(s.i,s.node,s.known[s.i]).choices[index])return;
     Story.choose(s,index);emit('choose');
     if(s.mode==='end'&&s.outcome)write();
     hot=s.hovered=-1;s.over=''
   }
   render()
 }
 function inside(points,x,y){
   let result=false;
   for(let i=0,j=points.length-1;i<points.length;j=i++){
     let [a,b]=points[i],[c,d]=points[j];
     if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)result=!result;
   }return result
 }
 function pick(event){
   const b=stage.getBoundingClientRect();
   const x=(event.clientX-b.left)*W/b.width,y=(event.clientY-b.top)*H/b.height;
   if(!s.reduced&&event.pointerType!=='touch'&&!s.panel&&!s.demo)mx=x/W*2-1;
   for(let j=hits.length-1;j>=0;j--){
     const h=hits[j];
     if(h.points?inside(h.points,x,y):x>=h.x&&x<=h.x+h.width&&y>=h.y&&y<=h.y+h.height)return h.id;
   }return ''
 }
 let scrubbing=false,wasPaused=false,ignoreClick=false,touch=false;
 function seekTo(e){
   const b=stage.getBoundingClientRect();
   seek(Math.round((e.clientX-b.left)/b.width*Reel.length*30)/30)
 }
 stage.addEventListener('pointerdown',e=>{
   touch=e.pointerType==='touch';ignoreClick=false;
   if(pick(e)!=='scrub')return;
   scrubbing=ignoreClick=true;stage.setPointerCapture(e.pointerId);
   wasPaused=paused;paused=true;mixer.pause(true);seekTo(e)
 });
 function endScrub(e){
   if(!scrubbing)return;
   scrubbing=false;paused=wasPaused;mixer.pause(paused);
   if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId)
 }
 stage.addEventListener('pointerup',endScrub);stage.addEventListener('pointercancel',endScrub);
 stage.addEventListener('pointermove',e=>{
   if(scrubbing){seekTo(e);return}
   if(e.pointerType==='touch')return;
   const id=pick(e);
   if(!s.demo&&!s.panel&&/^p[012]$/.test(id))select(+id[1]);
   s.over=s.demo&&!s.panel&&!['options','demo','audio','pause','scrub'].includes(id)?'':id;
   stage.style.cursor=s.over&&id!=='noop'?'pointer':'default';
   if(!s.demo)hot=s.hovered=-1
 });
 stage.addEventListener('pointerleave',()=>{s.over='';mx=0});
 stage.addEventListener('click',e=>{
   if(ignoreClick){ignoreClick=false;return}
   const id=pick(e);
   if(touch&&/^p[012]$/.test(id)&&!s.demo&&s.i!==+id[1]){select(+id[1]);render();return}
   if(/^opt/.test(id)&&performance.now()-prevClick<225)return;
   if(/^opt/.test(id))prevClick=performance.now();
   activate(id)
 });
 document.addEventListener('keydown',e=>{
   if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
   const k=e.key.toLowerCase(),n=Number(k)-1;
   if(e.target.tagName==='BUTTON'&&(k===' '||k==='enter'))return;
   if(k==='p')activate('gallery');
   else if(s.cast&&[' ','enter'].includes(k))activate(s.cast.smile?'cel0':'cel1');
   else if(s.cast&&n>=0&&n<3)activate('cast'+n);
   else if(s.cast&&k.startsWith('arrow'))activate('cast'+((s.cast.index+(['arrowright','arrowdown'].includes(k)?1:2))%3));
   else if(k==='m')activate('audio');
   else if(k==='c')activate('options');
   else if(k==='escape'){
     if(s.panel)panel(false);else if(s.demo)demo();else activate('exit')
   }else if(s.panel){
     if(n>=0&&n<3)activate('speed'+n);else return
   }else if(k==='g'||k==='h'||k==='f'){
     const attr={g:'glow',h:'hud',f:'face'}[k];s[attr]=!s[attr];if(!s.demo)write()
   }else if(k==='r'&&(s.demo||s.mode==='select')){
     if(s.demo)demo();
     demo()
   }else if(s.demo){
     if(k===' ')activate('pause');
     else if(k==='arrowright'||k==='arrowleft'){
       const delta=(e.shiftKey?30:1)*(k==='arrowright'?1:-1);
       paused=true;mixer.pause(true);seek((Math.round(s.t*30)+delta)/30)
     }else return
   }else if(s.mode==='select'){
     if(n>=0&&n<3)select(n);
     else if(k==='enter'||k===' ')activate('dial');
     else if(k.startsWith('arrow'))select((s.i+(['arrowright','arrowdown'].includes(k)?1:2))%3);
     else return
   }else if(s.mode==='dial'||s.mode==='switch'){
     if(k===' '||k==='enter')activate('skip');else return
   }else if(s.mode==='call'){
     const line=Story.line(s.i,s.node,s.known[s.i]);
     if(n>=0&&n<2)activate('opt'+n);
     else if(k.startsWith('arrow')){
       hot=s.hovered=hot<0?(['arrowleft','arrowup'].includes(k)?line.choices.length-1:0):(hot+1)%line.choices.length;s.over=''
     }else if(k===' '||k==='enter'){
       if(Story.typing(s)<line.text.length)activate('reveal');
       else activate('opt'+Math.max(0,hot))
     }else return
   }else return;
   e.preventDefault();render()
 });
 document.addEventListener('visibilitychange',()=>{
   last=performance.now();mixer.pause(document.hidden||s.panel||paused)
 });
 window.addEventListener('resize',resize);
 function update(time){
   const dt=last?Math.min(.22,Math.max(0,(time-last)/1000)):0;
   last=time;
   if(!s.panel&&!document.hidden&&!paused){
     if(s.demo){
       Reel.tick(s,dt,emit);s.mx=Math.sin(s.t*.67)*.37;
       if(s.t>=Reel.length)demo()
     }else{
       s.mx+=(mx-s.mx)*(1-Math.exp(-dt*7));
       const ans=Story.step(s,dt);
       if(ans){emit(ans);s.over='';hot=-1}
     }
   }
   if((!s.panel&&!paused)||(!s.cast&&time-lastFrame>80)){lastFrame=time;render()}
   requestAnimationFrame(update)
 }
 resize();loading.remove();
 window.privateLine={inspect:()=>({...s,actions:hits.map(b=>({...b})),logical:[W,H]}),version:'0.1.0'};
 requestAnimationFrame(update);return true
})().catch(err=>{
 document.getElementById('load').textContent='読み込みに失敗しました。保存した HTML をブラウザで開き直してください。';
 console.error(err);throw err
})
