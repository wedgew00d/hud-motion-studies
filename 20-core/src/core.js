// ASTER CORE 0.1 • the story runner has no reference to the UI or the two story IDs.
const Core=(()=>{
'use strict';
const F=typeof Flight==='undefined'?require('./graph'):Flight;
const D=typeof Director==='undefined'?require('./logic'):Director;
const prefix='aster:core:1:';
function compile(book){
 const report=D.inspect(book);
 if(report.errors.length)throw Error(report.errors[0].msg);
 const g=report.g;
 g.chapters=book.chapters;
 g.title=book.title;
 const order=Object.keys(g.nodes).filter(id=>report.paths.has(id));
 g.scenes=order.sort((a,b)=>g.nodes[a].ch-g.nodes[b].ch||g.order.indexOf(a)-g.order.indexOf(b));
 g.album=[...new Set(g.scenes.map(id=>g.nodes[id].pic))];
 g.finals=g.scenes.filter(id=>g.nodes[id].end);
 return g
}
function restore(g,r){
 const st=F.restore(g,r);
 if(!st)return null;
 const i=r.line===undefined?0:st.n.lines.findIndex(l=>l.id===r.line);
 if(i<0)return null;
 return {st,i}
}
const snap=({st,i})=>({...F.save(st),line:st.n.lines[i].id});
function history({st,i}){
 const rows=[];
 function add(n,last,e){
  for(let j=0;j<=last;j++)rows.push({n,i:j,line:n.lines[j],reply:j===last&&n.pick?e?.label:null})
 }
 st.trail.forEach(({n,e})=>add(n,n.lines.length-1,e));add(st.n,i);
 return rows
}
function open(g,storage,preview=false,warn=()=>{}){
 const key=prefix+g.id,empty=()=>({v:1,book:g.id,slots:{},seen:{},read:{},ends:{}});
 let data=empty(),persist=!preview,cursor=null;
 const issue=()=>{persist=false;warn('ブラウザに保存できません。この画面を閉じるまでの記録です')};
 if(persist)try{
  const raw=storage.getItem(key);
  if(raw!==null){
   const d=JSON.parse(raw);
   if(d?.v!==1||d.book!==g.id||!['slots','seen','read','ends'].every(k=>d[k]&&typeof d[k]==='object'&&!Array.isArray(d[k])))throw Error();
   data=d
  }
 }catch{issue()}
 function flush(){if(persist)try{storage.setItem(key,JSON.stringify(data))}catch{issue()}}
 function save(slot='auto'){
  const r=snap(cursor);
  data.slots[slot]={...r,time:Date.now()};
  if(slot==='auto')data.seen[r.at]=r;
  flush();return r
 }
 function load(r){
  const next=restore(g,r);if(!next)return false;
  cursor=next;save();return true
 }
 function start(){cursor={st:F.init(g),i:0};save()}
 function choices(){
  const {st,i}=cursor;
  return st.n.pick&&i===st.n.lines.length-1?st.n.out.filter(e=>F.allows(e,st)):[]
 }
 const readID=()=>cursor.st.n.id+'/'+cursor.st.n.lines[cursor.i].id;
 function read(){if(!hasRead()){data.read[readID()]=1;flush()}}
 function hasRead(){return !!data.read[readID()]}
 function next(id){
  const {st,i}=cursor;read();
  if(i+1<st.n.lines.length)cursor.i++;
  else if(st.n.end){
   data.ends[st.n.id]=snap(cursor);flush();return 'end'
  }else if(!F.advance(st,id))return 'blocked';
  else cursor.i=0;
  save();return 'line'
 }
 function replay(id){
  const c=restore(g,data.ends[id]);return c?.st.n.end?history(c):[]
 }
 function seen(id){return Object.hasOwn(data.seen,id)}
 function unlocked(pic){return g.scenes.some(id=>seen(id)&&g.nodes[id].pic===pic)}
 function revisit(id){return seen(id)&&load({...data.seen[id],line:g.nodes[id].lines[0].id})}
 return {key,g,data,get cursor(){return cursor},get local(){return persist},save,load,start,next,choices,hasRead,read,replay,seen,unlocked,revisit}
}
return {open,compile,restore,snap,history,prefix}
})();
if(typeof module!=='undefined')module.exports=Core;
