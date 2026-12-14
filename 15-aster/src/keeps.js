// A single library index for the title, map and both shelves. No second save of unlocks.
const Keeps=(()=>{
 const P=typeof Player==='undefined'?require('./player'):Player;
 const C=typeof Chronicle==='undefined'?require('./chronicle'):Chronicle;
 const {nodes,cast,routes,afterword}=P.E;
 const routesToEnd=C.routes.slice(5);
 function library(s){
  const shown=new Set([...s.visited,...s.path,...s.read]);
  const cg=[false,false,false,false];
  for(const id of shown){
   const n=nodes[id];
   if(n?.view==='cg')cg[n.route]=true;
   if(n?.view==='coffee')cg[3]=cg[n.route]=true
  }
  const memory=C.history(s).slice(5);
  return {cg,memory,complete:memory.every(Boolean)}
 }
 function rows(l,kind){
   if(kind==='cg')return l.cg.map((open,i)=>({
    open,person:i,art:i===3?'coffee':cast[i].id,
    name:open?(i===3?P.phases[3][0]:routes[i].chapter):i===3?'四人の記録':cast[i].name,
    hint:i===3?'誰かと朝を迎える':routes[i].request,
    line:i===3?P.phases[3][2]:routes[i].where
   }));
   const cards=l.memory.map((open,i)=>{
     const r=Math.floor(i/2),k=i%2;
     return {open,person:r,art:cast[r].id,name:open?nodes[routesToEnd[i].at(-1)].end:cast[r].name,
      hint:(k?'二番目':'一番目')+'の返事を選んで結末まで読む',line:routes[r].replies[k][0]}
   });
   cards.push({open:l.complete,person:3,art:'aster',name:l.complete?afterword.title:'未受信の伝言',hint:'六つの結末を読み終える',line:afterword.subtitle||'四人からのメッセージ'});
   return cards
 }
 function open(h,s,kind){
  const lib=library(s),cards=rows(lib,kind);
  const cur=P.node(s),last=cur.route===undefined?-1:kind==='cg'?(cur.phase===3?3:cur.route):2*cur.route+(cur.ending||0);
  const index=lib.complete&&kind==='memory'?6:cards[last]?.open?last:Math.max(0,cards.findIndex(c=>c.open));
  h.album={back:h.page,old:h.cursor,lib,cards,kind,index,view:'detail',layout:'detail',age:0,auto:false};
  h.page='album';h.age=0;s.hot='';s.skip=false
 }
 // Replay renders copies of the original lines and the actual answer. It never enters Player.
 function script(i){
  if(i===6)return afterword.lines.map(([who,text,focus,view='solo'])=>({who,text,view,focus,route:focus,phase:view==='coffee'?3:2}));
  const list=routesToEnd[i].map(k=>nodes[k]).filter(n=>n.phase>=2);
  return list.flatMap((n,j)=>{
   if(!n.choice)return [{...n}];
   const {choice,...prompt}=n;
   const text=choice.find(([,id])=>id===list[j+1].id)[0];
   return [prompt,{...prompt,id:undefined,who:3,text}]
  })
 }
 function act(h,k){
  const b=h.album,all=b.cards,N=all.length,old=b.view;
  const reading=old==='replay',photo=old==='photo';
  const go=i=>{b.index=(i+N)%N;b.age=0;b.hidden=false;b.zoom=0};
  const select=i=>{
   if(!all[i])return;
   go(i);
   if(old==='grid'){b.layout=b.view='detail';return}
   if(!all[i].open)return;
   if(b.kind==='cg')b.view='photo';
   else {b.view='replay';b.lines=script(i);b.line=0;b.auto=false;b.wait=0}
  };
  if(k==='return'){
   if(photo||reading){b.view=b.layout;b.auto=b.hidden=false;b.age=0}
   else {h.page=b.back;h.cursor=b.old;h.age=h.stamp=0;h.album=null}
  }else if(reading){
    if(k==='autoPlay'){b.auto=!b.auto;b.wait=0}
    if(k==='play'||k==='next'||k==='prev'){
      if(k==='prev')b.auto=false;
      if(k!=='prev'&&b.line===b.lines.length-1){b.view=b.layout;b.auto=false}
      else b.line=Math.max(0,b.line+(k==='prev'?-1:1));
      b.wait=b.age=0
    }
  }else if(photo&&['play','clean'].includes(k))b.hidden=!b.hidden;
  else if(photo&&k==='zoom')b.zoom=(b.zoom+1)%3;
  else if(k==='prev'||k==='next'||k==='up'||k==='down'){
    const d=k==='prev'?-1:k==='next'?1:(k==='up'?-1:1)*(old==='grid'?(b.cols||2):1);
    do go(b.index+d);while(photo&&!all[b.index].open)
  }else if(!photo){
   if(k==='layout'){b.view=b.layout=old==='grid'?'detail':'grid';b.age=0}
   else if(k==='play')select(b.index);
   else if(/^item\d$/.test(k)){
    const i=Number(k.slice(4));
    if(i===b.index||old==='grid')select(i);else if(all[i])go(i)
   }
  }
 }
 function tick(h,dt,fx){
   const b=h.album;b.age+=fx.motion?dt:1;
   if(b.view!=='replay'||!b.auto)return;
   b.wait+=dt;
   if(b.wait>[0,4,2.15,1.12][fx.auto]+.048*P.length(b.lines[b.line]))act(h,'next')
 }
 return {library,rows,open,act,tick,script}
})();
if(typeof module!=='undefined')module.exports=Keeps;
