// The story advances only through these commands. No browser or rendering dependency.
const Player=(()=>{
 const E=typeof Episode!=='undefined'?Episode:require('./episode.js');
 const {nodes,cast,routes,phases}=E;
 const K=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v)),M=(a,b,k)=>a+(b-a)*k;
 const S=(v,l=0,r=1)=>{let u=K((v-l)/(r-l));return u*u*(3-2*u)};
 const node=s=>nodes[s.path.at(-1)],length=n=>[...n.text.replaceAll('\n','')].length;
 const finished=s=>s.seen>=length(node(s)),ready=s=>!!node(s).choice&&finished(s);
 const prefs={rate:24,size:100,glass:78,font:0,auto:2,motion:1,focus:1,face:1,kinetic:1,glow:1,master:72,bgm:54,se:58,unread:0,brightness:100,bloom:54,shade:38,parallax:35,particles:44,theme:0,hud:2,tone:0};
 const ranges={rate:[4,60],size:[80,130],glass:[12,100],auto:[0,3],brightness:[60,130],bloom:[0,100],shade:[0,100],parallax:[0,100],particles:[0,100],theme:[0,4],hud:[0,2],tone:[0,2],master:[0,100],bgm:[0,100],se:[0,100]};
 function clean(raw){
  const q={...prefs};for(const k in prefs)if(Number.isFinite(raw?.[k]))q[k]=K(Math.round(raw[k]),...(ranges[k]||[0,1]));
  return q
 }
 const exits=n=>n.choice?n.choice.map(v=>v[1]):n.next?[n.next]:[];
 function create(raw,system,reduced=false){
  const path=[E.start],read=new Set(),valid=raw?.episode===E.id;
  if(valid){
   if(Array.isArray(raw.read))for(const id of raw.read)if(typeof id==='string'&&Object.hasOwn(nodes,id))read.add(id);
   if(Array.isArray(raw.path)&&raw.path[0]===E.start)for(const id of raw.path.slice(1,Object.keys(nodes).length)){
    if(!exits(nodes[path.at(-1)]).includes(id))break;
    path.push(id)
   }
  }
  const fx=clean(valid?raw.fx:system);
  if(reduced&&!valid&&!system)fx.motion=0;
  const visited=new Set([...path,...read]);
  if(valid&&Array.isArray(raw.visited))for(const id of raw.visited)if(typeof id==='string'&&Object.hasOwn(nodes,id))visited.add(id);
  return {path,read,visited,fx,t:0,age:0,seen:0,wait:0,reveal:0,version:0,revision:0,over:false,overlay:'',hidden:false,
   cursor:0,logPage:0,auto:false,skip:false,muted:true,hot:'',notice:'',ttl:0,px:0,py:0,tx:0,ty:0,justRead:false}
 }
 const dump=s=>JSON.stringify({episode:E.id,version:2,visited:[...s.visited],path:s.path,fx:s.fx,read:[...s.read]});
 function notify(s,str){s.notice=str;s.ttl=1.55}
 function reveal(s){
  const n=node(s);s.seen=length(n);s.wait=0;
  if(!s.read.has(n.id)){s.read.add(n.id);s.justRead=true;s.revision++}
  if(n.choice||n.end)s.skip=false
 }
 function skippable(s){
  const n=node(s);
  return !!(n.next&&!n.choice&&!n.end&&(s.fx.unread||s.read.has(n.id)&&!s.justRead))
 }
 function enter(s){
  s.visited.add(node(s).id);s.version++;s.revision++;s.age=s.seen=s.wait=s.reveal=s.cursor=s.ttl=0;
  s.hidden=s.over=s.justRead=false;s.overlay='';s.hot='';
  const n=node(s);
  if(s.skip&&!skippable(s)){
   s.skip=false;
   if(n.choice||n.end)reveal(s);
   notify(s,n.choice?'選択肢で停止しました':n.end?'結末に到達しました':'既読スキップ終了')
  }
 }
 function back(s,i,show=true){
  if(!Number.isInteger(i)||i<0||i>=s.path.length)return;
  s.auto=s.skip=false;s.path.length=i+1;enter(s);if(show)reveal(s)
 }
 function reset(s){s.auto=s.skip=false;s.path=[E.start];enter(s)}
 function forward(s){
  if(s.overlay)return;
  if(s.hidden){s.hidden=false;return}
  if(s.over)return;
  if(s.skip){s.skip=false;return}
  if(!finished(s)){reveal(s);return}
  const n=node(s);
  if(n.choice)return;
  if(n.end){s.over=true;s.auto=false;s.age=0;s.revision++;return}
  s.path.push(n.next);enter(s)
 }
 function select(s,i){
  const n=node(s);
  if(s.overlay||s.hidden||!ready(s)||!n.choice[i])return;
  s.path.push(n.choice[i][1]);enter(s)
 }
 function toggle(s,what){
  if(s.overlay||s.over)return;
  if(what==='auto'){if(!s.fx.auto)return notify(s,'自動送りは設定でオフになっています');s.auto=!s.auto;s.skip=false;s.wait=0}
  if(what==='skip'){
   if(s.skip){s.skip=false;return}
   if(!skippable(s)){notify(s,node(s).choice||node(s).end?'ここではスキップできません':'既読の台詞だけスキップできます');return}
   s.skip=true;s.auto=false;s.wait=0
  }
 }
 function menu(s,what){
  s.overlay=s.overlay===what?'':what;s.skip=false;s.hot='';s.logPage=0;s.ttl=0;
 }
 function tick(s,dt){
   const n=node(s),fx=s.fx;
   s.ttl=Math.max(0,s.ttl-dt);
   if(!s.overlay){
    s.t+=fx.motion?dt:0;s.age+=dt;
    const a=1-Math.exp(-5*dt);
    s.px=M(s.px,s.tx,a);s.py=M(s.py,s.ty,a)
   }
   if(s.hidden||s.over||s.overlay)return;
   if(s.skip){
    if(!skippable(s)){s.skip=false;return}
    s.wait+=dt;
    if(s.wait>=.14){s.path.push(n.next);enter(s)}
    return
   }
   if(!finished(s)){
    s.reveal+=dt*fx.rate;
    const str=n.text.replaceAll('\n','');
    while(s.seen<str.length&&s.reveal>=1){
      const ch=str[s.seen++];s.reveal-=1+(ch==='…'?.062:/[、。！？]/.test(ch)?.105:0)*fx.rate
    }
    if(finished(s))reveal(s)
   }else{
    s.wait+=dt;
    if(s.auto&&fx.auto&&!n.choice&&s.wait>=[0,4,2.15,1.12][fx.auto]+.021*length(n))forward(s)
   }
 }
 const endings=s=>Object.values(nodes).filter(n=>n.end&&s.read.has(n.id));
 function edit(s,key,val){if(!(key in prefs))return;s.fx=clean({...s.fx,[key]:val});s.revision++}
 return {skippable,E,K,M,S,cast,phases,routes,node,length,exits,create,dump,prefs,clean,finished,ready,notify,edit,reveal,back,reset,forward,select,toggle,menu,tick,endings}
})();
if(typeof module!=='undefined')module.exports=Player;
