/* AFTERIMAGE / ASTER 08. One continuous rail for swipes, keys and the reel. */
const Archive=(()=>{
 const TAU=Math.PI*2,{abs,round,min,max,exp}=Math;
 const K=(x,a=0,b=1)=>min(b,max(x,a)),M=(a,b,t)=>a+(b-a)*t;
 const S=(x,a=0,b=1)=>{const t=K((x-a)/(b-a));return t*t*(3-2*t)};
 const E=(x,a=0,b=1)=>{const t=K((x-a)/(b-a));return t*t*t*(10+t*(6*t-15))};
 const band=(x,a,b,c,d)=>S(x,a,b)*(1-S(x,c,d)),wrap=(i,n=cast.length)=>(i%n+n)%n;
 const cast=[
  {id:'reika',short:'REIKA',en:'REIKA HOSHIMIYA',jp:'星宮 礼華',color:'#ff88b5',light:[255,113,163],
   name:'最後の乾杯',room:'艦長私室',place:"CAPTAIN’S CABIN",time:'23:48:09',eye:[.606,.236],spark:[.343,.165],
   caption:['今夜はもう、階級で呼ぶのはおしまい。','……ええ。その呼び方、好きよ。']},
  {id:'mio',short:'MIO',en:'MIO MINASE',jp:'水瀬 澪',color:'#7cefff',light:[91,223,255],
   name:'片耳ずつの夜',room:'第七通信室',place:'SIGNALS 07',time:'02:17:36',eye:[.56,.256],spark:[.255,.417],
   caption:['あの、片方、使いますか？','曲が終わっても、もう少しだけ。']},
  {id:'sera',short:'SERA',en:'SERA VALEN',jp:'セラ・ヴァレン',color:'#ffc17a',light:[255,168,77],
   name:'夕映えの特等席',room:'第十二格納庫',place:'HANGAR 12',time:'17:52:41',eye:[.4,.214],spark:[.477,.239],
   caption:['迎えに来てくれたんだ。','一番に見せたかったんだ、この空。']}
 ];
 const films=typeof RECORDS!=='undefined'?RECORDS:[...require('../plates.json'),...require('../films.json')];
 const chapter=['','PELAGIC','MERIDIAN','PRIVATE LINE','STRATEGIC THEATER','FIRST CONTACT','ORBITAL SYSTEM','INTEGRATION','AFTERIMAGE'];
 const title=['','深海の残響','機体照合','個人回線','戦略投影','初めての接触','軌道上の約束','薄明の航路','残像'];
 const tint=['','#77fddb','#8ecfff','#fda8d2','#84d7ff','#ffd9a7','#91f4ff','#c0aeff','#96dfff'];
 const locations={coffee:'展望ラウンジ',bay:'アステル湾',sun:'アステル湾',deck:'展望室',hangar:'第十二格納庫',hall:'記録室',lounge:'展望ラウンジ'};
 const number=(v,n=3)=>String(v).padStart(n,'0');
 const eventCount=cast.length;
 for(const entry of cast){entry.event=true;entry.kind='EVENT CG';entry.origin='AFTERIMAGE'}
 for(const data of films){
  const {source:k,actors:names,bg,second}=data;
  const actor=names?.length===1?cast.find(h=>h.id===names[0]):null;
  const label='STUDY '+number(k,2),place=chapter[k],kind=bg?'SCENE':'STILL';
  const jp=actor?.jp||(!bg?title[k]:locations[bg]);
  cast.push({...data,kind,origin:place,short:actor?.short??(bg?'SCENE':'LOG '+number(k,2)),room:bg?'シーン':'記録映像',jp,
   en:actor?.en??place,color:actor?.color||tint[k],spark:[.50,.33],eye:[.50,.38],place,
   time:bg?label:'00:'+number(Math.floor(second/60),2)+':'+number(Math.floor(second%60),2)})
 }
 const size=25,total=cast.length,pages=Math.ceil(total/size),pageOf=i=>Math.floor(wrap(i)/size);
 const pageIndex=(i,p)=>min(total-1,wrap(p,pages)*size+wrap(i)%size);
 const navigate=(i,delta)=>wrap(i+delta);
 const current=(q)=>q.auto?wrap(round(q.x),eventCount):wrap(round(q.x));
 function viewed(q,i){
  return i<eventCount?!!(q.mask&(3<<(i*2))):q.read?.includes(cast[i].id)
 }
 function mark(q,i,variant){
  if(i<eventCount){const old=q.mask;q.mask=inspect(q.mask,i,variant);return old!==q.mask}
  if(viewed(q,i))return false;
  q.read.push(cast[i].id);return true
 }
 function seen(q){return q.read.length+cast.slice(0,eventCount).filter((_,i)=>viewed(q,i)).length}
 function state(q){
  const id=q?.cursor, n=cast.findIndex(x=>x.id===id);
  const index=n>=0?n:Number.isInteger(q?.index)&&q.index>=0&&q.index<total?q.index:1;
  const read=Array.isArray(q?.read)?cast.slice(eventCount).filter(h=>q.read.includes(h.id)).map(h=>h.id):[];
  const grid=q?.grid===true;
  return {index,read,grid,blend:grid?1:0,flip:1,oldPage:pageOf(index),dir:1}
 }
 function select(q,i){
   q.x=q.goal=wrap(i);q.v=0;q.mix=q.variant[q.goal]||0;q.mixIndex=q.goal
 }
 function turn(q,target,dir){
  const i=wrap(q.goal),old=pageOf(i);
  q.oldPage=old;q.dir=dir||1;
  select(q,target);
  q.flip=old===pageOf(q.goal)||!q.fx.motion?1:0;
 }
 const defaults=()=>({mirror:true,space:true,glow:true,glass:true,kinetic:true,motion:true,words:true});
 function prefs(raw){
   const fx=defaults();
   for(const k of Object.keys(fx))if(typeof raw?.fx?.[k]==='boolean')fx[k]=raw.fx[k];
   return {fx,...state(raw),mask:Number.isInteger(raw?.mask)?raw.mask&63:0,
      variant:cast.slice(0,eventCount).map((_,i)=>raw?.variant?.[i]===1?1:0)}
 }
 function inspect(mask,i,v){return (mask|1<<(i*2+v))&63}
 function count(mask){return (mask&63).toString(2).split('1').length-1}
 function step(p,dt,drag=false){
   const speed=p.fx.motion?1.38:12;
   p.blend=K(p.blend+(p.grid?1:-1)*speed*dt);
   p.flip=K(p.flip+dt*(p.fx.motion?2.85:15));
   if(!drag){
    const w=p.fx.motion?11.3:54,d=p.x-p.goal,v=p.v+w*d,z=exp(-w*dt);
    p.x=p.goal+(d+v*dt)*z;p.v=(p.v-w*v*dt)*z;
    if(abs(p.x-p.goal)<.00025&&abs(p.v)<.012){p.x=p.goal;p.v=0}
   }
   const i=wrap(round(p.x));
   if(!p.want||abs(p.goal-p.x)<.045)p.open=K(p.open+(p.want?1:-1)*dt*(p.fx.motion?(p.want?1:1.48):6));
   const face=p.variant[i]||0;
   if(p.mixIndex!==undefined&&p.mixIndex!==i)p.mix=face;
   p.mixIndex=i;p.mix=K(M(p.mix,face,1-exp(-dt*19)));
   if(abs(p.mix-face)<.004)p.mix=face
 }
 // A 36 s seamless loop. Every 12 s, a different prop sends off the light pulse.
 const duration=36;
 function reel(t){
   t=K(t,0,duration);
   const n=Math.floor(t/12),q=t-n*12;
   const x=1+n+E(q,10.54,11.84);
   const open=K(min(q-2.07,(10.36-q)*1.25));
   const mix=S(q,6.48,6.82)*(1-S(q,9.75,10.33));
   return {t,x,open,mix,grid:false,blend:0,flip:1,zoom:1,ox:0,oy:0,quote:band(q,3.54,3.93,5.94,6.28)+band(q,6.93,7.28,9.04,9.46),
    signal:K((q-10.54)/1.3),px:Math.sin(t*.68)*.32,py:Math.sin(t*1.2)*.25,auto:true}
 }
 function fitted(w,h,z=1){const k=min(w/16,h/9)*z;return [k*16,k*9]}
 function pan(w,h,z,x,y){
   let [a,b]=fitted(w,h,z);const mx=max(0,(a-w)*.5),my=max(0,(b-h)*.5);
   return [K(x,-mx,mx),K(y,-my,my)]
 }
 function zoomAt(w,h,p,n,u=0,v=0){
   n=K(n,1,5);const m=n/p.zoom;
   [p.ox,p.oy]=pan(w,h,n,u+(p.ox-u)*m,v+(p.oy-v)*m);p.zoom=n
 }
 return {cast,number,current,pageOf,pageIndex,pages,total,size,eventCount,navigate,viewed,seen,mark,select,turn,K,M,S,E,band,TAU,wrap,step,prefs,inspect,count,defaults,duration,reel,fitted,pan,zoomAt}
})();
if(typeof module!=='undefined')module.exports=Archive;
