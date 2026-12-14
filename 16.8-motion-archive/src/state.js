const Studio=(()=>{
 const {byId,items}=Archive;
 const length=s=>Math.max(byId[s.pair[0].id].frames,s.compare?byId[s.pair[1].id].frames:0);
 const bound=s=>{if(s.frame>=length(s))s.frame=length(s)-1};
 const local=(s,i=s.active)=>Math.min(byId[s.pair[i].id].frames-1,Math.floor(s.frame));
 const text=a=>String(a).normalize('NFKC').toLowerCase().replace(/[・_　-]/g,' ');
 function find(q='',cat=-1,faves=null){
  const tokens=text(q).trim().split(/\s+/);
  return items.filter(a=>(cat===-1||cat===a.cat)&&(!faves||faves.includes(a.id))&&tokens.every(t=>text(a.tags).includes(t)))
 }
 const range=(n,lo,hi,init)=>Number.isFinite(n)?Math.round(Math.min(hi,Math.max(lo,n))):init;
 function preset(id,raw={}){
   if(!Object.hasOwn(byId,id))throw Error('unknown effect');
   const special=byId[id].takes?{take:range(raw.take,0,1,byId[id].take)}:id==='theater'?{route:range(raw.route,0,1,0),danger:range(raw.danger,0,150,100)}:{};
   return {id,...special,color:range(raw.color,0,Archive.palette.length-1,byId[id].tone),glow:range(raw.glow,0,180,byId[id].score?100:90),scan:range(raw.scan,0,85,byId[id].score?0:12),zoom:range(raw.zoom,80,150,100),layers:Array.from({length:4},(_,i)=>raw.layers?.[i]!==false)}
 }
 const copy=p=>preset(p.id,p);
 function start(raw={},quiet=false){
   const a=preset('link'),b=preset('link',{color:2,scan:53,glow:119});
   const liked=items.filter(x=>Array.isArray(raw?.liked)&&raw.liked.includes(x.id)).map(x=>x.id);
   const saved={};for(let k of items)if(raw?.saved?.[k.id]?.id===k.id)saved[k.id]=copy(raw.saved[k.id]);
   return {pair:[saved.link?copy(saved.link):a,b],active:0,compare:false,frame:50,playing:!quiet,loop:true,speed:1,liked,saved,muted:true}
 }
 function seek(s,n){s.frame=range(n,0,length(s)-1,0);s.playing=false}
 function sequence(s,ids){
  if(!ids.length||s.compare)return;
  s.reel={ids:[...ids],index:0};s.playing=true;choose(s,ids[0])
 }
 function tick(s,delta){
  if(!s.playing)return;
  const frames=length(s),limit=frames-1;
  s.frame+=delta*24*s.speed;
  if(s.frame>=frames){
   if(s.reel){
    const r=s.reel;
    if(++r.index<r.ids.length){const over=s.frame%frames;choose(s,r.ids[r.index]);s.frame=over;return true}
    s.reel=null;seek(s,limit);return true
   }
   if(!s.loop){seek(s,limit);return}
   s.frame%=frames
  }
 }
 function choose(s,id){
  s.pair[s.active]=s.saved[id]?copy(s.saved[id]):preset(id);
  if(!s.compare&&s.playing)s.frame=0;else bound(s)
 }
 function toggle(s){
   s.reel=null;s.compare=!s.compare;s.active=s.compare?1:0;
   if(s.compare&&!s.compared){
    const a=s.pair[0],f=byId[a.id];
    s.pair[1]=f.takes?preset(a.id,{...a,take:1-a.take}):a.id==='theater'||f.recent
      ?preset(a.id,{...a,layers:a.layers.map((on,i)=>i===(f.omit??1)?!on:on)})
      :preset(a.id,{...a,color:a.color===2?0:2,scan:a.scan>42?10:53,glow:a.glow>125?74:119});
    s.compared=true
   }
   bound(s)
 }
 function serialize(s){return JSON.stringify({version:1,liked:s.liked,saved:s.saved})}
 function unpack(raw){
  if(raw?.format!=='motion-archive/1'||!Object.hasOwn(byId,raw.effect?.id))throw Error('format');
  return copy(raw.effect)
 }
 return {length,bound,local,start,preset,copy,find,seek,sequence,tick,choose,toggle,serialize,unpack}
})();
