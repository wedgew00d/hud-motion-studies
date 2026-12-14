// Rebuild the editable sample books from the two published studies.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(process.argv[2]||'..');
const b=require(root+'/16-constellation/src/books.js');
const w=require(root+'/16.5-worldline/src/story.js');
const keys=Object.fromEntries(w.cast.map(r=>[r.name,r.id]));
const actor=i=>w.cast[i]?.id|| (i===-2?'me':'log');
function convert(g,title,chapters){
 const nodes={};
 for(const n of Object.values(g.nodes)){
  const land=g.id==='worldline',hero=n.route||'mio';
  const lines=land?n.lines.map(([id,text])=>({actor:actor(id),text})):[{actor:keys[n.speaker]||(n.speaker==='俺'?'me':'log'),text:n.text}];
  const pic=land?n.pic:!n.route?'aster':n.end&&['mio','reika','sera'].includes(hero)?'coffee':hero;
  nodes[n.id]={id:n.id,title:n.title,ch:n.ch??0,route:n.route||'',lines:lines.map((line,i)=>({...line,id:'l'+i})),pic,zoom:100,pan:0,fx:'stars',motion:'push',out:n.out.map((e,i)=>({id:e.id||'e'+i,to:e.to,label:e.label||'',flag:e.flag||'',add:e.add||0,...(e.if?{if:e.if}:{})})),pick:!!n.pick,end:!!n.end}
 }
 return {id:g.id,title,rev:g.rev,start:g.start,nodes,chapters}
}
const stars=convert(b.main,'星を返す夜',b.chapters.map((title,i)=>({title,time:b.clock[i],place:'観測デッキ',x:-467+i*105,y:Math.round(174*Math.cos(i*1.1))})));
const worldline=convert(w.g,'最後の灯台',w.chapters.map(({title,time,place,x,y})=>({title,time,place,x,y})));
fs.writeFileSync(path.join(__dirname,'../scenarios.json'),JSON.stringify({cast:w.cast,stars,worldline},null,1)+'\n');
