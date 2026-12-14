const {test}=require('node:test');
const a=require('node:assert/strict');
const D=require('../src/logic'),F=require('../src/graph'),C=require('../src/core');
const {stars,worldline}=require('../scenarios.json');
const state=()=>{const s=new Map();return {getItem:k=>s.get(k)??null,setItem:(k,v)=>s.set(k,v)}};
function exercise(book,expected,ends){
 const report=D.inspect(book),g=C.compile(book),game=C.open(g,null,true);
 a.equal(report.ends.length,expected);a.equal(g.finals.length,ends);
 for(const final of report.ends){
  game.start();let pos=0;
  for(let limit=300;limit>0;limit--){
   const before=C.snap(game.cursor);
   a.deepEqual(C.snap(C.restore(g,before)),before);
   const choice=game.choices().length?final.answers[pos++][1]:undefined;
   const result=game.next(choice);
   a.notEqual(result,'blocked');
   if(result==='end')break
  }
  a.deepEqual(F.save(game.cursor.st),final);
  const beforeReplay=JSON.stringify(game.data);
  const rows=game.replay(final.at);
  a.deepEqual(rows.map(r=>r.reply).filter(Boolean),game.cursor.st.trail.filter(x=>x.n.pick).map(x=>x.e.label));
  a.equal(rows.at(-1).n.id,final.at);a.equal(JSON.stringify(game.data),beforeReplay)
 }
 a.equal(Object.keys(game.data.ends).length,ends);
 a.ok(g.album.every(pic=>game.unlocked(pic)))
}
test('all 192 character routes and their 24 endings, including read-only replays',()=>exercise(stars,192,24));
test('all 14 shared story routes and their 4 endings',()=>exercise(worldline,14,4));
test('two games, same save numbers and images, separate progress across reloads',()=>{
 const store=state(),g=C.compile(stars),h=C.compile(worldline),s=C.open(g,store),w=C.open(h,store);
 s.start();s.next('mio');s.save('1');s.save('quick');
 a.equal(w.data.slots['1'],undefined);a.ok(!w.unlocked('mio'));
 w.start();w.next();w.save('1');a.ok(!s.load(w.data.slots['1']));
 const other=C.open(h,store);a.ok(other.load(other.data.slots['1']));a.equal(other.cursor.i,1);
 const back=C.open(g,store);a.ok(back.load(back.data.slots['1']));a.equal(back.cursor.st.n.id,'mio.start');a.deepEqual(back.data.slots.quick, s.data.slots.quick);
 a.notDeepEqual(back.data.read,w.data.read)
});
test('original replies survive a branch merge and a map revisit',()=>{
 const g=C.compile(stars),s=C.open(g,state());s.start();s.next('mio');s.next();a.notEqual(s.next('keep'),'blocked');s.next();
 const id=s.cursor.st.n.id,r=s.save('2');s.next();
 a.ok(s.revisit(id));a.deepEqual(C.snap(s.cursor),r);a.ok(!s.revisit('noa.start'))
});
test('new script in preview storage cannot write to published slots',()=>{
 const store=state(),g=C.compile(stars),s=C.open(g,store);
 s.start();s.next('reika');const before=store.getItem(s.key);
 const trial=C.open(g,store,true);trial.start();trial.next('mio');trial.save('1');a.equal(store.getItem(s.key),before)
});
test('import REVIEW current draft and restore by line ID across insertions',()=>{
 const s=C.open(C.compile(worldline),state());s.start();s.next();const r=C.snap(s.cursor);
 const input=JSON.stringify({format:'aster-director/1',book:worldline,refs:[null,null]});
 const b=D.importData(input).book;
 b.nodes.lamp.lines.unshift({id:'added',actor:'log',text:'新しい一行'});b.rev++;
 a.equal(C.restore(C.compile(b),r).i,2);b.nodes.lamp.lines.splice(2,1);a.equal(C.restore(C.compile(b),r),null)
});
test('damaged draft, bad flags, cycles and unreachable choices fail safely',()=>{
 a.throws(()=>D.importData('{"constructor":{}}'));a.throws(()=>D.importData('{"format":"wrong"}'));
 const b=D.clone(stars);b.nodes.night.out[0].to=b.start;a.throws(()=>C.compile(b));
 const g=C.compile(stars),s=C.open(g,state());s.start();
 a.equal(s.next('missing'),'blocked');a.equal(s.cursor.st.n.id,'night');
 a.ok(!s.load({...C.snap(s.cursor),answers:[['night','tamaki']]}));
 const blocked=D.inspect(stars).ends.find(r=>r.at==='mio.ending.secret');
 const bad=D.clone(blocked);bad.answers[1][1]='stay';bad.answers[2][1]='look';
 a.equal(C.restore(g,bad),null)
});
test('unavailable or damaged storage is preserved, game remains playable',()=>{
 for(const store of [null,{getItem:()=>'{',setItem:()=>a.fail()},{getItem:()=>null,setItem:()=>{throw Error('quota')}}]){
  let notices=0;const s=C.open(C.compile(stars),store,false,()=>notices++);
  s.start();s.next('mio');a.ok(s.load(s.data.slots.auto));a.equal(notices,1);a.equal(s.local,false)
 }
});
test('older v2 scene saves open on their first line',()=>{
 const g=C.compile(worldline);a.equal(C.restore(g,F.save(F.init(g))).i,0)
});
test('configuration and storage are independent from array order',()=>{
 const g=C.compile(stars),s=C.open(g,state());s.start();s.next('sera');const r=C.snap(s.cursor);
 const b=D.clone(stars);b.nodes.night.out.reverse();
 a.equal(C.restore(C.compile(b),r).st.n.id,'sera.start')
});
