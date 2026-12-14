const {test}=require('node:test'),assert=require('node:assert/strict');
const V=require('../src/session'),{F,B,g}=V;
const send=(s,...ids)=>ids.forEach(k=>V.act(s,k));
const fresh=()=>V.boot({format:1,instant:true});
const trips=F.journeys(g);
test('Every permitted path can be played, saved, restored, and projected',()=>{
 const seen=new Set(),ends=new Set();
 assert.equal(trips.length,192);
 for(const trip of trips){
  const s=fresh();
  for(const {n,e} of trip.trail){
   seen.add(n.id);
   if(n.id===g.start){V.pick(s,V.hero(e.id),0);send(s,'start')}
   else{
    assert.equal(s.live.n.id,n.id);
    const state=V.read(s.current);
    assert.deepEqual(state.answers,s.live.answers);assert.equal(state.bond,s.live.bond);
    assert.deepEqual(state.flags,s.live.flags);assert.equal(state.n,n);
    send(s,n.pick?'answer:'+e.id:'go')
   }
  }
  seen.add(s.live.n.id);ends.add(s.live.n.id);
  assert.equal(s.live.n,trip.n);assert.equal(V.read(s.current).n,trip.n);
  assert.equal(s.live.n.end,true);
  const saved=V.pack(s);
  send(s,'map','events','replay');
  assert.equal(s.replay.lines.length,trip.trail.length);
  while(s.replay)send(s,'go');
  assert.equal(V.pack(s),saved)
 }
 assert.equal(seen.size,127);assert.equal(ends.size,24);
 for(let route of B.routes){
  const {pos}=F.layout(g,route.flat());
  assert.equal(pos.size,21);
  assert.equal(new Set([...pos.values()].map(v=>v.x+':'+v.y)).size,21);
  for(let k of route.flat())for(let e of g.nodes[k].out)assert.ok(pos.get(e.to).x>pos.get(k).x)
 }
});
test('Two choices converge. A recorded replay keeps the correct answer after reload',()=>{
 let s=fresh();
 send(s,'start','go','answer:keep','go');const key='mio.dark';
 assert.equal(s.live.n.id,key);
 send(s,'book','save:0','yes','back','retry','answer:stay','go');
 assert.equal(s.log[key].length,2);
 s=V.boot(JSON.parse(V.pack(s)));
 assert.equal(V.read(s.slots[0]).n.id,key);assert.equal(V.read(s.slots[0]).bond,1);
 assert.equal(V.read(s.current).bond,0);
 send(s,'events');
 for(let j of ['stay','keep']){
  const prior=V.pack(s);send(s,'replay');
  assert.equal(s.replay.lines[1].e.id,j);send(s,'go','back');assert.equal(V.pack(s),prior);send(s,'variant')
 }
 send(s,'book','row:2','yes');assert.equal(s.live.bond,1);
 assert.equal(V.read(s.backup).bond,0);
});
test('Old ASTER records at every story position migrate. Old keys are never written',()=>{
 let tally=0,final=0;
 function walk(path){
  const end=path.at(-1),n=B.old.nodes[end],r=F.migrate(B.old,B.dawn,{episode:B.old.id,v:1,path});
  assert.ok(r,end);assert.equal(r.at,B.dawn.alias[end]||end);tally++;
  if(n.end){final++;assert.ok(V.read(r).trail.some(l=>l.n.id==='cup.add'));return}
  for(let to of n.choice?n.choice.map(e=>e[1]):[n.next])walk([...path,to])
 }
 walk([B.old.start]);assert.equal(final,6);assert.ok(tally>=50);
 const data={'aster.15.progress.v1':B.proof(0),'aster.15.slots.v1':{manual:[B.proof(1),{}],quick:[B.proof(0)],auto:[B.proof(1)]}};
 const s=V.boot({format:1,instant:true},{getItem:k=>JSON.stringify(data[k]),setItem:()=>assert.fail()});
 assert.equal(s.legacy.length,6);send(s,'carry','row:0','yes');assert.equal(s.live.n.id,'r1.join');
 send(s,'go');const text=s.live.n.text;
 send(s,'swap');assert.equal(s.live.n.id,'r1.join');send(s,'go');assert.notEqual(text,s.live.n.text);
 console.log('legacy prefixes',tally);
});
test('New linear line and reordered choices preserve saves with stable IDs',()=>{
 const s=fresh();send(s,'start','go','answer:keep','go');
 const nodes=structuredClone(g.nodes);
 nodes['mio.gift'].out.reverse();
 nodes.extra={...nodes['mio.start'],id:'extra',text:'テスト',out:[{to:'mio.gift'}]};
 nodes['mio.start'].out=[{to:'extra'}];
 const next=F.compile({id:g.id,rev:2,start:g.start,nodes});
 const st=F.restore(next,s.current);assert.equal(st.n.id,'mio.dark');
 assert.equal(st.bond,1);assert.equal(st.trail[1].n.id,'mio.start');assert.equal(st.trail[2].n.id,'extra');
 assert.equal(F.restore(g,{...s.current,rev:2}),null)
});
test('Locked exits cannot be forced. Bad records do not erase valid slots',()=>{
 const s=fresh();
 send(s,'start','go','answer:stay','go','go','answer:look','go','go');
 assert.equal(s.live.n.id,'mio.wait');
 send(s,'go','answer:later','go','go','answer:secret','answer:vow','answer:near');
 assert.equal(s.live.n.id,'mio.last');
 const fake={...s.current,at:'mio.ending.secret',answers:s.current.answers.concat([['mio.last','secret']])};
 assert.equal(V.read(fake),null);
 assert.equal(F.migrate(B.old,B.dawn,{...B.proof(0),path:['cup','call']}),null);
 const bad=V.boot({format:1,current:fake,slots:[fake,s.current],log:{bad:'?'}},{getItem(){throw Error('disabled')}});
 assert.equal(bad.current,null);assert.equal(bad.slots[0],null);assert.equal(bad.slots[1],s.current);
 assert.equal(bad.legacy.length,2)
});
test('Skip stops at unread lines by default, and at a choice even with override',()=>{
 let s=V.boot();send(s,'start','skip');assert.equal(s.skip,false);
 send(s,'prefs','unread','back','skip');assert.equal(s.skip,true);V.tick(s,.2);
 assert.equal(s.skip,false);assert.ok(s.live.n.pick);
 send(s,'auto');assert.equal(s.auto,false);V.tick(s,9);
 assert.equal(s.live.n.id,'mio.gift');
 send(s,'answer:keep','skip');
 for(let j=0;j<36;j++)V.tick(s,.1);assert.equal(s.live.n.id,'mio.ask');assert.equal(s.skip,false)
});
test('Tour, unvisited filter, paging, old slot and manual slot boundaries',()=>{
 const s=fresh();send(s,'tour');V.tick(s,2.5);assert.equal(s.r,2);send(s,'tour');assert.equal(s.tour,false);
 send(s,'start','book','next','save:5','yes');assert.equal(s.slots[5].at,'sera.start');
 send(s,'back','map','events','filter');assert.equal(s.k,'sera.gift');
 send(s,'ends','prev');assert.equal(s.page,3);send(s,'next');assert.equal(s.page,0);
 send(s,'row:1');assert.ok(!s.confirm)
});
test('Validation rejects dangling, cyclic, unreachable scenes and duplicate reply keys',()=>{
 function invalid(change,match){
   const ns=structuredClone(g.nodes);change(ns);assert.throws(()=>F.compile({id:g.id,start:g.start,rev:1,nodes:ns}),match)
 }
 invalid(ns=>ns['reika.gift'].out[0].to='absent',/Missing/);
 invalid(ns=>ns['reika.gift'].out[0].to='night',/Cycle/);
 invalid(ns=>ns.extra={...ns['mio.start'],id:'extra'},/Unreachable/);
 invalid(ns=>ns['reika.gift'].out[0].id='stay',/Choice/)
});
test('Large cast stress test without changing the reader or the layout engine',()=>{
 const squad=Array.from({length:48},(_,i)=>({...B.cast[i%6],id:'r'+i}));
 const big=B.write(squad),{pos}=F.layout(big,big.order);
 assert.equal(pos.size,1009);assert.equal(big.ends.length,192);
 const st=F.init(big);F.advance(st,'r47');F.advance(st);F.advance(st,'stay');F.advance(st);
 assert.equal(F.restore(big,F.save(st)).n.id,'r47.dark');
 console.log('synthetic graph',pos.size,'nodes',big.ends.length,'endings')
});
test('Legacy A/B comparisons preserve the original backup and normal slots cannot swap',()=>{
 const store={getItem:key=>key.includes('slots')?JSON.stringify({manual:[B.proof(0)]}):null};
 const s=V.boot({format:1,instant:true},store);
 send(s,'start','go');const source=s.current;
 send(s,'map','carry','row:0','yes','go','swap','go');
 assert.deepEqual(s.backup,source);
 send(s,'map','carry','row:2','yes');assert.equal(s.compare,-1);
 const restored=s.current;send(s,'swap');assert.equal(restored,s.current);
 send(s,'map','locate');assert.equal(s.confirm.record,restored)
});
test('Unopened branch navigation cannot select a forbidden ending or bypass an unseen question',()=>{
 const s=fresh();
 send(s,'events','point:mio.gift.keep');assert.equal(V.target(s).record.at,'mio.start');
 send(s,'start','go','answer:stay','go','go','answer:listen','go','go','go','answer:later','go','go','answer:light','map','events','point:mio.ending.secret');
 const target=V.read(V.target(s).record);
 assert.ok(target.n.pick);assert.notEqual(target.n.id,'mio.last');assert.ok(!V.visited(s,'mio.ending.secret'))
});
test('Every history retained at once can be packed and reloaded',()=>{
 const s=fresh();
 for(const st of trips){
   for(const {n} of st.trail.slice(1))F.mark(s.log,V.read(F.prefix(st,n.id)));
   F.mark(s.log,st)
 }
 const data=V.pack(s),reloaded=V.boot(JSON.parse(data));assert.equal(V.pack(reloaded),data);
 assert.equal(Object.keys(reloaded.log).length,126);
 console.log('all histories',Object.values(s.log).flat().length,'records,',Buffer.byteLength(data),'bytes')
});
