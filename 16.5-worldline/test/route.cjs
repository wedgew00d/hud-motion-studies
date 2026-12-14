const {test}=require('node:test'),assert=require('node:assert/strict');
const V=require('../src/navigation'),{F,B,g,paths,N}=V;
const send=(s,...ids)=>ids.forEach(k=>V.act(s,k));
const fresh=()=>V.make({v:1,instant:true});
function through(s,p,stop=p.n.id){
 for(const {n,e} of p.trail){
  assert.equal(s.active.n,n);
  if(n.id===stop)return;
  while(s.row+1<n.lines.length)send(s,'go');
  assert(V.read(s,n.id));send(s,n.pick?'answer:'+e.id:'go')
 }
 assert.equal(s.active.n,p.n);
 while(s.row+1<s.active.n.lines.length)send(s,'go')
}
test('8 chapters, all scenes and endings reached through 14 legal journeys',()=>{
 const reached=new Set(),ends=new Set();
 for(const p of paths){
  const s=fresh();send(s,'start');through(s,p);
  assert.equal(V.read(s,p.n.id),true);
  assert.deepEqual(s.current.r,F.save(p));ends.add(p.n.id);
  Object.keys(s.log).forEach(k=>reached.add(k));
  const u=V.make(JSON.parse(V.pack(s)));assert.deepEqual(u.current,s.current);
  for(const {n} of p.trail)assert.deepEqual(u.log[n.id][0],F.prefix(p,n.id));
  send(s,'finish');assert.equal(s.k,p.n.id);assert.equal(s.mode,'map');
  const before=V.pack(s);send(s,'replay');
  for(let i=0;i<100&&s.mode==='story';i++)send(s,'go');
  assert.equal(s.mode,'map');assert.equal(V.pack(s),before)
 }
 assert.deepEqual([V.C.length,paths.length,reached.size,ends.size],[8,14,22,4])
});
test('Choice in ch.2 controls ch.5 despite the intervening merge',()=>{
 for(const p of paths){
  const ids=p.trail.map(t=>t.n.id);
  assert(ids.includes('address')&&ids.includes('interval')&&ids.includes('return'));
  const key={sound:'ear',wing:'hand',log:'margin'}[p.answers[0][1]];
  assert.deepEqual(ids.filter(k=>N[k].private),[key])
 }
});
test('Conditional last replies reject fabricated requirements',()=>{
 const s=fresh();send(s,'start');through(s,paths.at(-1),'final');const before=V.pack(s);
 send(s,'answer:family','answer:street','answer:invalid');
 assert.equal(V.pack(s),before);assert.equal(s.active.n.id,'final');
 send(s,'answer:me');assert.equal(s.active.n.id,'end.home')
});
test('Maps project the same scenes and save into six filtered views',()=>{
 const s=fresh();send(s,'start');through(s,paths[0]);send(s,'map');
 const before=V.pack(s);
 for(let i=0;i<6;i++){
   send(s,'who:'+i);
   const visible=V.chs(s).flatMap(j=>V.visible(s,j));assert(visible.length);
   assert.deepEqual(visible,Object.keys(N).filter(k=>N[k].people.includes(i)));
   send(s,'in','next');assert.equal(s.who,i);assert(N[s.k].people.includes(i))
 }
 send(s,'time');assert.equal(V.pack(s),before);assert.equal(V.chs(s).length,8)
});
test('Chart tour, pause, abort, actual trace are non-writing',()=>{
 const s=fresh();send(s,'start');through(s,paths[3]);send(s,'map','in');const before=V.pack(s);
 send(s,'tour','pause');V.tick(s,4);assert.equal(s.tour.elapsed,0);
 send(s,'pause');V.tick(s,3.21);assert.equal(s.tour.index,1);
 send(s,'stop');assert.equal(s.k,paths[3].n.id);assert.equal(s.layer,2);
 send(s,'trace');assert.deepEqual(s.tour.order,[...paths[3].trail.map(q=>q.n.id),paths[3].n.id]);
 for(let j=0;j<220;j++)V.tick(s,.1);
 assert(!s.tour);assert.equal(s.k,paths[3].n.id);assert.equal(V.pack(s),before)
});
test('Exact line, manual slot, confirmation and previous record',()=>{
 const s=fresh();send(s,'start','go','menu','save','yes');
 assert.equal(s.slot.line,1);send(s,'go','go','map','menu','slot','no');
 assert.equal(s.current.r.at,'watch');send(s,'slot','yes');
 assert.equal(s.active.n.id,'lamp');assert.equal(s.row,1);assert.equal(s.prev.r.at,'watch');
 send(s,'menu','prevSave','yes');assert.equal(s.active.n.id,'watch');
 const u=V.make(JSON.parse(V.pack(s)));send(u,'start');assert.equal(u.active.n.id,'watch')
});
test('Two answers survive merging and can be played back independently',()=>{
 const s=fresh();send(s,'start');through(s,paths[0]);send(s,'map','event:choose','start','yes');
 through(s,{...paths[6],trail:paths[6].trail.slice(2)});
 send(s,'map','ch:2','in','event:address');
 assert.equal(s.log.address.length,2);assert.equal(V.record(s,'address').answers[0][1],'wing');
 send(s,'variant');assert.equal(V.record(s,'address').answers[0][1],'log');
 const before=V.pack(s);send(s,'replay');assert.equal(s.replay[2].e.id,'log');
 send(s,'map');assert.equal(V.pack(s),before)
});
test('Unseen destinations never grant direct access',()=>{
 const s=fresh();send(s,'ch:7','in');assert.equal(V.dest(s)[0].r.at,'lamp');
 send(s,'start');through(s,paths[0]);send(s,'map','event:hand');
 assert.equal(V.dest(s)[0].r.at,'choose');send(s,'start');assert(s.confirm);
 send(s,'no');assert.equal(s.current.r.at,paths[0].n.id)
});
test('Invalid record, book, line and history are ignored',()=>{
 const s=fresh();send(s,'start');through(s,paths[0]);const u=JSON.parse(V.pack(s));
 u.current.line=999;u.slot={r:{...s.current.r,book:'other'},line:0};
 u.log.lamp=[s.current.r];u.log.invalid=[s.current.r];
 const q=V.make(u);assert(!q.current&&!q.slot&&!q.log.lamp&&!q.log.invalid)
});
test('Auto stops on a choice. Hiding the UI and opening settings do not advance.',()=>{
 const s=V.make();send(s,'start','auto','hide');V.tick(s,3);assert.equal(s.seen,0);
 send(s,'back','menu');V.tick(s,2);assert.equal(s.seen,0);
 send(s,'back','auto');for(let i=0;i<600;i++)V.tick(s,.1);
 assert.equal(s.active.n.id,'choose');assert(!s.auto)
});
test('Both drag directions are independent, persistent and preserve framing',()=>{
 for(const x of [false,true])for(const y of [false,true]){
  const s=fresh();send(s,'start','go','map');
  const pos=s.current;
  s.mag=1.8;V.rotate(s,10,-20);const pose=[s.drag,s.tilt,s.mag],rev=s.rev;
  send(s,'menu');if(x)send(s,'invertX');if(y)send(s,'invertY');send(s,'back');
  assert.deepEqual([s.drag,s.tilt,s.mag],pose);assert.equal(s.rev,rev+Number(x)+Number(y));
  V.rotate(s,25,40);
  assert.equal(s.drag,pose[0]+(x?-25:25)*.0032);
  assert.equal(s.tilt,pose[1]-(y?-40:40)*.0023);assert.equal(s.mag,1.8);
  send(s,'overview');
  const u=V.make(JSON.parse(V.pack(s)));assert.deepEqual([u.invertX,u.invertY],[x,y]);
  assert.deepEqual(u.current,pos);
  V.rotate(u,50,0);assert.equal(u.drag,(x?-50:50)*.0032);assert.equal(u.tilt,0);
  V.rotate(u,0,-50);assert.equal(u.tilt,(y?-50:50)*.0023);
  V.rotate(u,2000,2000);assert.deepEqual([u.drag,u.tilt],[x?-1.55:1.55,y?.69:-.31])
 }
});
test('Legacy saves keep the original controls, logs, position and manual slot',()=>{
 const s=fresh();send(s,'start','go','go','menu','save','yes');
 const old=JSON.parse(V.pack(s));delete old.invertX;delete old.invertY;
 const u=V.make(old);assert.deepEqual([u.invertX,u.invertY],[false,false]);
 V.rotate(u,40,-60);assert.deepEqual([u.drag,u.tilt],[40*.0032,60*.0023]);
 send(u,'menu','invertY','invertX','resetView');
 assert.deepEqual([u.drag,u.tilt,u.invertX,u.invertY],[0,0,true,true]);
 const {invertX,invertY,...other}=JSON.parse(V.pack(u));assert.deepEqual(other,old)
});
