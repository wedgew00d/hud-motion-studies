// Build the junction graph directly from the episode, retaining each authored path.
const Chronicle=(()=>{
 const P=typeof Player==='undefined'?require('./player'):Player;
 const V=typeof Vault==='undefined'?require('./archive'):Vault;
 const {nodes,start}=P.E;
 function stop(id){
  let n=nodes[id];while(n.next&&!n.choice)n=nodes[n.next];
  return n.id
 }
 const split=stop(start),asks=P.exits(nodes[split]).map(stop);
 const ids=[start,split,...asks,...asks.flatMap(id=>P.exits(nodes[id]).map(stop))];
 const routes=ids.map(id=>V.pathTo(id));
 const branch=i=>i<2?-1:i<5?i-2:Math.floor((i-5)/2);
 const up=i=>i<1?-1:i<2?0:i<5?1:2+branch(i);
 const branchIndex=(i,k)=>5+2*i+k;
 function current(s){
   const n=P.node(s);
   if(n.end&&s.read.has(n.id))return ids.indexOf(n.id);
   if(n.route!==undefined)return n.route+2;
   return n.phase===1?1:0
 }
 function history(s){
   const reached=new Set([start,...s.read,...s.path,...s.visited]);
   return ids.map((id,i)=>i>=5?s.read.has(id):reached.has(id))
 }
 function enter(h,s,back=h.page){
  const i=current(s);
  h.map={back,old:h.cursor,index:i,prev:i,now:i,seen:history(s),age:0,t:0,confirm:false,play:null};
  h.page='chart';h.age=h.stamp=0;s.hot='';s.skip=false
 }
 function select(g,i){
   if(g.confirm||!Number.isInteger(i)||!ids[i])return;
   if(g.index!==i){g.prev=g.index;g.index=i;g.age=0}
 }
 function step(g,k){
   if(g.confirm)return;
   g.play=null;
   const i=g.index,r=branch(i),b=i>=5;
   const row=b?6:3,beg=b?5:2;
   if(k==='left')select(g,Math.max(0,up(i)));
   if(k==='right')select(g,i<2?i+1:b?i:branchIndex(r,0));
   if(k==='up'||k==='down')select(g,i<2?i===0?1:0:beg+(i-beg+(k==='down'?1:-1)+row)%row);
   if(k==='prev'||k==='next')select(g,(i+ids.length+(k==='prev'?-1:1))%ids.length)
 }
 function info(g,s,i=g.index){
  const r=branch(i),j=i>=5?(i-5)%2:-1,seen=g.seen[i],end=j>=0,who=P.cast[r];
  const route=r<0?null:P.routes[r],id=ids[i],node=nodes[id];
  const time=i===0?'04:52':i===1?'04:56':end?'05:00':'04:59';
  const title=i===0?P.E.title:i===1?'通話相手の選択':!end?(seen?route.chapter:who.name):seen?node.end:'未到達の結末';
  const line=i===0?P.E.lead||'四つのカップと、三人分の声。\n夜明けまで、あと八分。':
   i===1?(s.read.has(id)?node.text:'誰に最初の一言を届けるか。\nここで航跡が三つに分かれる。'):
   end?(seen?route.replies[j][0]:'この結末は、まだ記録されていません。'):
   (s.read.has(id)?node.text:who.role+'　／　'+who.en.split(' ')[0]+'\n返事を選ぶと、次の航跡が灯ります。');
  let dest=i;
  while(dest>0&&!g.seen[dest])dest=up(dest);
  const started=s.path.length>1||s.read.size>0;
  // The clock can be in the middle of a leg. Preserve that line when choosing the marker.
  const resume=i===g.now||(!seen&&(dest===g.now||!started||!g.seen[g.now]&&routes[g.now].includes(ids[dest])));
  const label=resume?(!started?'物語を始める':s.over?'結末に戻る':'続きを読む'):dest===0?'冒頭から読む':dest===1?'相手を選び直す':dest<5?'返事を選び直す':'結末を読み返す';
  return {i,id,r,j,seen,time,title,line,dest,resume,label}
 }
 function back(h,s){
   const g=h.map;h.page=g.back;h.cursor=g.old;h.age=h.stamp=0;h.map=null;s.hot=''
 }
 function resume(h,s){
  h.page='game';h.has=true;h.map=null;h.age=h.stamp=0;s.hot='';s.skip=false
 }
 function act(h,s,v,k){
  const g=h.map;
  if(g.confirm){
   if(k==='accept'){
    const d=info(g,s).dest;
    if(!g.seen[d])return;
    if(h.has)V.push(v,s,'auto');
    s.path=routes[d].slice();
    P.back(s,s.path.length-1,s.read.has(ids[d]));
    s.auto=false;resume(h,s)
   }else if(k==='cancel'||k==='leaveMap')g.confirm=false;
   return
  }
  if(k==='tour'){
   if(g.play){g.play=null;return}
   const set=g.seen.map((v,i)=>v?i:-1).filter(i=>i!==-1);
   const demo=set.length<3;
   const list=demo?[0,1,2,3,4]:set.sort((a,b)=>routes[a].join('/').localeCompare(routes[b].join('/')));
   g.play={list,at:0,time:0,demo,origin:g.index};select(g,list[0]);return
  }
  g.play=null;
  if(k.startsWith('node'))select(g,Number(k.slice(4)));
  else if(k==='leaveMap')back(h,s);
  else if(k==='locate')select(g,g.now);
  else if(k==='readHere'){
    if(info(g,s).resume)resume(h,s);
    else g.confirm=true
  }
  else step(g,k)
 }
 function tick(g,dt,fx){
  g.t+=fx.motion?dt:0;g.age+=fx.motion?dt:1;
  if(!g.play)return;
  const p=g.play;p.time+=dt;
  if(p.time>=1.95){
   p.at++;p.time=0;
   if(p.at>=p.list.length){g.play=null;select(g,p.origin)}
   else select(g,p.list[p.at])
  }
 }
 return {ids,routes,branch,up,current,history,enter,back,select,step,info,act,tick}
})();
if(typeof module!=='undefined')module.exports=Chronicle;
