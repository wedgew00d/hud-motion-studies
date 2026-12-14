// Choice IDs are scoped to the question. A save never relies on display order.
const Flight=(()=>{
 function compile(book){
  const {nodes,start,id,rev}=book;
  const order=[],active=new Set(),seen=new Set(),prev=new Map();
  const valid=x=>typeof x==='string'&&/^[a-z0-9_.-]+$/i.test(x);
  if(!valid(id)||!Number.isInteger(rev)||rev<1)throw Error('Invalid book');
  function visit(key){
   if(!valid(key)||!Object.hasOwn(nodes,key))throw Error('Missing scene '+key);
   if(active.has(key))throw Error('Cycle at '+key);
   if(seen.has(key))return;
   const n=nodes[key];active.add(key);seen.add(key);
   if(key!==n.id||!n.text||!n.title||!Array.isArray(n.out)||(!n.end===!n.out.length))throw Error('Invalid scene '+key);
   if(n.out.length&&!n.out.some(e=>!e.if))throw Error('Missing fallback '+key);
   const labels=new Set();
   for(let i=0;i<n.out.length;i++){
    const edge=n.out[i];
    if(n.pick){
     if(!valid(edge.id)||labels.has(edge.id)||!edge.label)throw Error('Choice key at '+key);
     labels.add(edge.id)
    }else if(!edge.if&&i!==n.out.length-1)throw Error('Unreachable exit '+key);
    if(!prev.has(edge.to))prev.set(edge.to,[]);
    prev.get(edge.to).push(key);
    visit(edge.to)
   }
   active.delete(key);order.push(key)
  }
  visit(start);order.reverse();
  for(const k of Object.keys(nodes))if(!seen.has(k))throw Error('Unreachable '+k);
  return {...book,order,prev,ends:order.filter(k=>nodes[k].end)}
 }
 const allows=(edge,st)=>!edge.if||((edge.if.min||0)<=st.bond&&(!edge.if.has||st.flags.has(edge.if.has)));
 const init=g=>({g,n:g.nodes[g.start],trail:[],answers:[],flags:new Set(),bond:0});
 function advance(st,id){
   const n=st.n,e=n.pick?n.out.find(v=>v.id===id):n.out.find(v=>allows(v,st));
   if(!e||!allows(e,st))return false;
   st.trail.push({n,e});
   if(n.pick)st.answers.push([n.id,e.id]);
   if(e.flag)st.flags.add(e.flag);
   st.bond+=e.add||0;
   st.n=st.g.nodes[e.to];return true
 }
 const save=st=>({version:2,book:st.g.id,rev:st.g.rev,at:st.n.id,answers:st.answers.map(pair=>[...pair])});
 function restore(g,record){
  if(!record||record.book!==g.id||record.version!==2||!Number.isInteger(record.rev)||record.rev<1||record.rev>g.rev||!Array.isArray(record.answers)||record.answers.length>g.order.length)return null;
  let at=record.at;
  if(record.rev!==g.rev&&Object.hasOwn(g.alias||{},at))at=g.alias[at];
  if(typeof at!=='string'||!Object.hasOwn(g.nodes,at))return null;
  const st=init(g);let cursor=0;
  while(st.n.id!==at){
   let id;
   if(st.n.pick){
    const answer=record.answers[cursor++];
    if(!Array.isArray(answer)||answer.length!==2||answer[0]!==st.n.id||typeof answer[1]!=='string')return null;
    id=answer[1]
   }
   if(!advance(st,id))return null
  }
  return cursor===record.answers.length?st:null
 }
 function prefix(st,target){
  if(st.n.id===target)return save(st);
  const q=init(st.g);
  for(const {n,e} of st.trail){
   if(n.id===target)return save(q);
   if(!advance(q,e.id))break
  }
  return null
 }
 // Re-rank a selected chapter or an arbitrary subgraph. Merged nodes occupy just one slot.
 function layout(g,keys){
  const chosen=new Set(keys),rank=new Map(),columns=[];
  for(const k of g.order)if(chosen.has(k)){
   const r=Math.max(-1,...(g.prev.get(k)||[]).map(p=>rank.get(p)??-1))+1;
   rank.set(k,r);(columns[r]??=[]).push(k)
  }
  const pos=new Map();
  columns.forEach((col,x)=>{
   col.sort((a,b)=>g.nodes[a].sort-g.nodes[b].sort||keys.indexOf(a)-keys.indexOf(b));
   col.forEach((k,i)=>pos.set(k,{x,y:i-(col.length-1)/2}))
  });
  return {columns,pos}
 }
 // ASTER v1 stored the entire traversal. Validate it against the unmodified old graph
 // before extracting decisions. Refuse impossible paths rather than guessing their answers.
 function migrate(old,g,r){
  if(!r||r.episode!==old.id||r.v!==1||!Array.isArray(r.path)||r.path[0]!==old.start||r.path.length>Object.keys(old.nodes).length)return null;
  const answers=[];
  for(let i=1;i<r.path.length;i++){
   const n=old.nodes[r.path[i-1]],to=r.path[i];
   if(typeof to!=='string'||!Object.hasOwn(old.nodes,to))return null;
   if(n.choice){
    if(!n.choice.some(([,k])=>k===to))return null;
    answers.push([n.id,to])
   }else if(n.next!==to)return null
  }
  const st=restore(g,{version:2,book:g.id,rev:1,at:r.path.at(-1),answers});
  return st?save(st):null
 }
 // Reached points retain more than one valid history after a merge.
 function mark(log,st){
  const key=st.n.id,list=log[key]??=[],record=save(st);
  const keyOf=r=>JSON.stringify(r.answers);
  const i=list.findIndex(r=>keyOf(r)===keyOf(record));
  if(i>=0)list.splice(i,1);
  list.unshift(record)
 }
 function journeys(g){
  // Authoring test only. The player resolves just the active history.
  const results=[],stack=[init(g)];
  while(stack.length){
   const st=stack.pop();
   while(!st.n.end&&!st.n.pick)if(!advance(st))throw Error('No valid exit');
   if(st.n.end){results.push(st);continue}
   for(const e of st.n.out)if(allows(e,st)){
    const fresh=restore(g,save(st));advance(fresh,e.id);stack.push(fresh)
   }
  }
  return results
 }
 return {compile,init,advance,save,restore,prefix,migrate,layout,allows,mark,journeys}
})();
if(typeof module!=='undefined')module.exports=Flight;
