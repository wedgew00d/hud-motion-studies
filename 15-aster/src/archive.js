// CHECKPOINT. Save the route and the story position. The reader owns settings & read flags.
const Vault=(()=>{
 const P=typeof Player==='undefined'?require('./player.js'):Player;
 const {nodes,id:episode,start}=P.E;
 const size=6,pages=5,manual=pages*size;
 const labels=['01','02','03','04','05','AUTO','QUICK','体験用'];
 const shelves=['manual','auto','quick','sample'];
 const row=page=>page<pages?0:page-pages+1;
 const index=(page,i)=>page<pages?page*size+i:i;
 const time=x=>new Date(x);
 const two=x=>String(x).padStart(2,'0');
 const date=x=>{const d=time(x);return d.getFullYear()+'.'+two(d.getMonth()+1)+'.'+two(d.getDate())+'   '+two(d.getHours())+':'+two(d.getMinutes())};
 const idOf=entry=>entry.path.at(-1);
 function check(data){
  if(!data||data.episode!==episode||data.v!==1||!Number.isSafeInteger(data.stamp)||data.stamp<0||data.stamp>8640000000000000)return null;
  const path=data.path;
  if(!Array.isArray(path)||path[0]!==start||path.length>Object.keys(nodes).length)return null;
  for(let j=1;j<path.length;j++)if(!P.exits(nodes[path[j-1]]).includes(path[j]))return null;
  return {episode,v:1,path:path.slice(),stamp:data.stamp,lock:data.lock===true}
 }
 function capture(s,stamp=Date.now()){return check({episode,v:1,path:s.path,stamp})}
 function pathTo(id){
  const queue=[[start]],seen=new Set();
  while(queue.length){
    const path=queue.shift(),k=path.at(-1);if(k===id)return path;
    if(seen.has(k))continue;seen.add(k);
    for(const next of P.exits(nodes[k]))queue.push([...path,next])
  }
  throw Error('Unknown route '+id)
 }
 const demos=['cup','silence','call','r0.ask','r1.ask','r2.ask'].map(id=>({episode,v:1,path:pathTo(id),stamp:0,lock:false}));
 function hydrate(data){
   const items=(k,n)=>Array.from({length:n},(_,i)=>check(data?.[k]?.[i]));
   const pack=k=>items(k,size).filter(Boolean).map(o=>({...o,lock:false}));
   return {manual:items('manual',manual),auto:pack('auto'),quick:pack('quick')}
 }
 const array=(v,p)=>p===7?demos:v.data[shelves[row(p)]];
 const get=(v,p=v.page,i=v.sel)=>array(v,p)[index(p,i)]||null;
 const list=(v,p=v.page)=>Array.from({length:size},(_,i)=>get(v,p,i));
 const current=v=>get(v);
 const slot=(v,i=v.sel)=>['M','A','Q','S'][row(v.page)]+'–'+two(index(v.page,i)+1);
 const occupied=v=>v.data.manual.filter(Boolean).length;
 function fresh(data){
  return {data:hydrate(data),open:false,mode:'load',page:7,sel:4,prev:null,age:0,phase:0,step:0,turn:0,dir:1,glide:1,modal:'',confirm:0,
   toast:'',timer:0,write:0,session:false,flash:0,mark:null,fly:null,clock:0,revision:0}
 }
 function blank(v){
   let j=v.data.manual.findIndex(x=>!x);
   if(j<0)j=0;
   return [Math.floor(j/size),j%size]
 }
 function recent(v){
   let pick=v.story?[0,0]:[7,4],max=-1;
   for(let p=0;p<=6;p++)list(v,p).forEach((a,i)=>{if(a&&a.stamp>max){max=a.stamp;pick=[p,i]}});
   return pick
 }
 function show(v,mode='load',pair){
  const [p,i]=pair||(mode==='save'?blank(v):recent(v));
  Object.assign(v,{open:true,mode,page:p,sel:i,modal:'',timer:0,age:0,phase:0,step:1,turn:1,glide:1,prev:null,flash:0,fly:null,confirm:0});
 }
 function close(v){v.open=false;v.modal='';v.timer=0;v.fly=null}
 function move(v,p,i){
  if(!v.open||v.modal||v.fly||!Number.isInteger(p)||!Number.isInteger(i)||p<0||p>(v.mode==='save'?4:v.story?6:7)||i<0||i>=size)return;
  if(v.page===p&&v.sel===i)return;
  v.prev=current(v);v.glide=0;
  if(v.page!==p){v.turn=0;v.dir=p>v.page?1:-1}
  v.sel=i;v.page=p;v.step=0;v.timer=0
 }
 function switchMode(v,k){
  if(v.modal||v.fly||v.mode===k)return;
  const pair=v.page<pages&&current(v)?[v.page,v.sel]:undefined;
  show(v,k,pair);v.age=1
 }
 function message(v,str){v.toast=str;v.timer=2.3}
 function push(v,s,kind,stamp=Date.now()){
  const snap=capture(s,stamp);if(!snap||!['auto','quick'].includes(kind))return false;
  const a=v.data[kind];
  if(a[0]&&idOf(a[0])===idOf(snap))a.shift();
  a.unshift(snap);a.length=Math.min(a.length,size);v.revision++;return true
 }
 function autosave(v,s,before){
  const n=P.node(s);
  if(!before||before.id===n.id||s.skip||s.path.length<2)return;
  if(before.phase!==n.phase||n.choice||n.end)push(v,s,'auto')
 }
 function write(v,s,stamp=Date.now()){
  if(v.page>=pages||current(v)?.lock)return false;
  const entry=capture(s,stamp);if(!entry)return false;
  v.data.manual[index(v.page,v.sel)]=entry;v.revision++;v.flash=1;v.mark=slot(v);
  message(v,slot(v)+'　保存しました');return true
 }
 function restore(s,entry){
  const copy=check(entry);if(!copy)return false;
  const keep=s.fx,read=s.read;
  s.path=copy.path;for(const id of s.path)s.visited.add(id);P.back(s,s.path.length-1);
  s.fx=keep;s.read=read;
  return true
 }
 function ask(v,op){
  if(!v.open||v.fly||v.modal)return;
  const a=current(v);
  if(op==='load'||op==='quickLoad'){
    if(!a)return message(v,'このスロットは空です')
  }else{
    if(v.page>=pages)return;
    if(op==='lock'&&a){
     a.lock=!a.lock;v.revision++;message(v,a.lock?'記録を保護しました':'保護を解除しました');return
    }
    if(a?.lock)return message(v,'保護を解除してから操作してください');
    if(op==='delete'&&!a)return
  }
  v.modal=op;v.confirm=0;v.timer=0;v.phase=0
 }
 function cancel(v){if(v.modal==='quickLoad')close(v);else v.modal=''}
 function apply(v,s,stamp=Date.now()){
  const op=v.modal,a=current(v);v.modal='';
  if(op==='load'||op==='quickLoad'){
   if(!a)return;
   v.fly={entry:a,elapsed:0}
  }else if(op==='save')write(v,s,stamp);
  else if(op==='delete'&&a&&!a.lock&&v.page<pages){
   v.data.manual[index(v.page,v.sel)]=null;v.revision++;message(v,slot(v)+'　削除しました')
  }
 }
 function tick(v,s,dt){
  const u=s.fx.motion?dt:1;
  v.age+=u;v.phase+=u;v.step+=u;v.glide+=u;v.turn+=u;v.clock+=s.fx.motion?dt:0;
  v.timer=Math.max(0,v.timer-dt);v.flash=Math.max(0,v.flash-u*1.33);
  if(v.fly){
   v.fly.elapsed+=u;
   if(v.fly.elapsed>=.46){
    const ok=restore(s,v.fly.entry);v.fly=null;
    if(ok){close(v);return true}
    message(v,'この記録は復元できません')
   }
  }
  return false
 }
 function info(entry){
  const n=nodes[idOf(entry)],r=P.routes[n.route],ph=P.phases[n.phase];
  const title=n.end||(n.phase===2?r.chapter:ph[0]),voice=P.cast[n.who];
  return {n,title,voice,place:n.phase===2?r.where:ph[2],time:ph[3],col:n.phase===2?P.cast[n.route].color:voice.color,
   line:n.text.split('\n')[0],name:n.choice?'選択肢':voice.name||'航海日誌'}
 }
 return {two,date,size,pages,manual,labels,row,index,shelves,check,capture,idOf,demos,pathTo,hydrate,fresh,get,list,current,slot,occupied,recent,
   show,close,move,switchMode,message,push,autosave,write,restore,ask,cancel,apply,tick,info}
})();
if(typeof module!=='undefined')module.exports=Vault;
