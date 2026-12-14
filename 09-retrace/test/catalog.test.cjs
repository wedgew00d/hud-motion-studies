const {test}=require('node:test'),assert=require('node:assert/strict'),M=require('../src/memory');
const make=()=>{const s=M.create();M.browse(s,true);M.tick(s,.9);return s};
test('catalog uses distinct IDs, scripts and per-character memory numbers',()=>{
 const all=M.events;
 assert.equal(new Set(all.map(e=>e.id)).size,36);
 assert.equal(new Set(all.map(e=>e.name)).size,36);
 assert.deepEqual(M.groups.map(g=>g.length),[12,12,12]);
 for(const group of M.groups)assert.deepEqual(group.map(M.number),Array.from({length:12},(_,j)=>j+1))
});
for(const [j,e] of M.events.entries()){
 test(e.id+' • card → individual → reply A/B → branch-specific completion',()=>{
  const s=make();
  M.browse(s,false,j);assert.equal(M.current(s).name,e.name);M.tick(s,1);
  assert.equal(s.screen,'menu');assert.equal(s.view,0);
  assert.equal(e.names.length,5);assert.notEqual(e.ends[0],e.ends[1]);
  for(let b=0;b<2;b++){
   M.start(s);
   assert.equal(e.common.length,6);assert.equal(e.branches[b].length,6);
   assert.match(e.speakers[b],/^[012]{6}$/);
   for(let n=0;n<12;n++){
    if(n===6){assert.equal(s.screen,'choice');M.choose(s,b)}
    const row=M.caption(s);
    assert.equal(row.line,n<6?e.common[n]:e.branches[b][n-6]);
    assert.ok(row.line.length>0&&row.line.length<=33);
    M.skip(s,1)
   }
   assert.equal(s.screen,'end');assert.equal(M.record(s).read,b?3:1);
   assert.equal(s.records.filter(r=>r.read).length,1);
   M.menu(s);assert.equal(s.screen,'menu')
  }
  M.bookmark(s);
  const copy=M.create(JSON.parse(M.persist(s)));
  assert.equal(M.eid(copy),j);assert.equal(M.record(copy).read,3);
  assert.ok(M.record(copy).star);assert.equal(copy.records.filter(r=>r.star).length,1)
 })
}
test('migrate v0.1 character-based state without leaking into the other events',()=>{
 const s=M.create({i:2,records:[{star:true,last:1,read:3},{read:2},{read:1}],fx:{motion:false}});
 assert.deepEqual(s.records.map(r=>r.read),[3,2,1,...Array(33).fill(0)]);
 assert.equal(s.records[0].last,1);assert.equal(s.records[0].star,true);
 assert.equal(s.fx.motion,false);assert.equal(M.current(s).id,'sunset');
 const data=JSON.parse(M.persist(s));assert.equal(data.records.toast.read,3);
 data.records={unknown:{read:3},...Object.fromEntries(Object.entries(data.records).reverse())};
 data.picks=['earpiece','no-such-item','sunset'];
 const reloaded=M.create(data);assert.deepEqual(reloaded.records,s.records);assert.deepEqual(reloaded.picks,[0,1,2])
});
test('individual <-> grid supports reversal at arbitrary progress',()=>{
 for(const j of M.order){
  const s=M.create();M.browse(s,false,j);M.browse(s,true);
  M.tick(s,.27);const mid=s.view;assert.ok(mid>0&&mid<1);
  M.browse(s,false);assert.equal(s.view,mid);M.tick(s,.14);
  assert.ok(s.view<mid);M.browse(s,true);M.tick(s,.14);
  assert.ok(Math.abs(s.view-mid)<.00001);M.tick(s,1);
  assert.equal(M.eid(s),j);assert.ok(M.positions(s,true).items.includes(j))
 }
});
test('each heroine remembers her last choice when switching tabs or filters',()=>{
 const s=M.create();M.eventStep(s,-1);assert.equal(M.eid(s),31);
 M.select(s,0);M.eventStep(s,1);assert.equal(M.eid(s),3);
 M.select(s,1);assert.equal(M.eid(s),31);M.browse(s,true);
 M.filter(s,'hero0');assert.equal(M.eid(s),3);
 M.filter(s,'hero1');assert.equal(M.eid(s),31);
 M.filter(s,'hero2');assert.deepEqual(M.visible(s),[2,5,8,11,20,21,22,23,32,33,34,35]);
 M.browse(s,false,5);M.browse(s,true);assert.equal(s.filter,'hero2');assert.equal(M.eid(s),5)
});
test('empty favorites, deletion, empty unfinished list and recovery',()=>{
 const s=make();
 M.filter(s,'star');assert.deepEqual(M.visible(s),[]);M.navigate(s,'left');M.filter(s,'all');
 for(let j of [1,3,9])M.bookmark(s,j);
 M.filter(s,'star');assert.deepEqual(M.visible(s),[3,9,1]);
 for(let n=2;n>=0;n--){M.bookmark(s);assert.equal(M.visible(s).length,n)}
 M.filter(s,'unread');for(let r of s.records)r.read=3;
 assert.deepEqual(M.visible(s),[]);M.filter(s,'all');assert.equal(M.visible(s).length,36)
});
test('direct playback returns to filtered grid and updates the unfinished filter',()=>{
 const s=make();M.filter(s,'unread');M.focus(s,7);s.records[7].read=1;
 M.start(s);M.rewind(s);M.choose(s,1);M.finish(s);M.menu(s);
 assert.equal(s.screen,'grid');assert.equal(s.view,1);assert.equal(s.filter,'unread');
 assert.ok(!M.visible(s).includes(7));assert.equal(M.visible(s).length,35);assert.notEqual(M.eid(s),7)
});
test('portrait paging preserves the selected slot and desktop selection',()=>{
 const s=make();
 for(const j of M.order){
   M.focus(s,j);const p=M.positions(s,true);
   M.navigate(s,'next',true);assert.equal(M.positions(s,true).page,(p.page+1)%6);
   M.navigate(s,'prev',true);assert.equal(M.eid(s),j);
   assert.equal(M.positions(s,false).page,Math.floor(p.page/2));assert.ok(M.positions(s,false).items.includes(j))
 }
});
test('motion disabled switches immediately; directional navigation wraps',()=>{
 const s=M.create({fx:{motion:false},i:0});M.browse(s,true);
 assert.equal(s.view,1);M.navigate(s,'left');assert.equal(M.eid(s),35);
 M.navigate(s,'down');assert.equal(M.eid(s),9);M.browse(s,false);assert.equal(s.view,0)
});
test('v0.2.1 saves and exact first-page ordering are preserved',()=>{
 const s=M.create({i:2,picks:['fourth','orbit','horizon'],records:{horizon:{star:true,read:3}}});
 M.browse(s,true);
 assert.equal(M.eid(s),11);
 assert.deepEqual(M.positions(s,false).items,[0,3,6,9,1,4,7,10,2,5,8,11]);
 assert.deepEqual(s.records.slice(12).filter(r=>r.read||r.star),[]);
 assert.equal(M.record(s).read,3);assert.ok(M.record(s).star);
});
for(const mobile of [false,true]){
 test('all, filtered, and partial pages retain slots on '+(mobile?'portrait':'landscape'),()=>{
   const s=make();
   for(const f of ['all','hero0','hero1','hero2','unread','star']){
     if(f==='star')for(const j of M.order.slice(0,25))M.bookmark(s,j);
     M.filter(s,f);
     const rows=M.visible(s),size=f.startsWith('hero')?4:mobile?6:12,total=Math.ceil(rows.length/size);
     const seen=[];
     for(let i=0;i<total;i++){
       M.pageTo(s,i,mobile);
       const p=M.positions(s,mobile);
       assert.equal(p.pages,total);assert.equal(p.page,i);
       assert.ok(p.items.includes(M.eid(s)));seen.push(...p.items)
     }
     assert.deepEqual(seen,rows);
     for(const j of rows){
       M.focus(s,j);
       M.navigate(s,'next',mobile);
       M.navigate(s,'prev',mobile);assert.equal(M.eid(s),j)
     }
     const before=M.eid(s);
     for(const n of [-1,total,1.5,NaN])assert.equal(M.pageTo(s,n,mobile),false);
     assert.equal(M.eid(s),before)
   }
 });
 test('page survives grid → detail → grid, replay and reload • '+mobile,()=>{
   const s=make();
   for(const j of M.order){
     M.focus(s,j);
     const p=M.positions(s,mobile).page;
     M.browse(s,false);M.tick(s,1);M.browse(s,true);M.tick(s,1);
     M.start(s);M.tick(s,1);M.menu(s);M.tick(s,1);
     const saved=M.create(JSON.parse(M.persist(s)));
     for(const x of [s,saved]){
       assert.equal(M.eid(x),j);
       assert.equal(M.positions(x,mobile).page,p)
     }
   }
 });
}
test('removing the last favorite or finishing both routes on a partial page selects the closest remaining card',()=>{
 for(const f of ['star','unread']){
   const s=make();
   for(const j of M.order.slice(0,13))M.bookmark(s,j);
   for(const j of M.order.slice(13))s.records[j].read=3;
   M.filter(s,f);M.pageTo(s,1);assert.equal(M.eid(s),12);
   if(f==='star')M.bookmark(s);
   else{M.record(s).read=1;M.start(s);M.rewind(s);M.choose(s,1);M.finish(s);M.menu(s)}
   assert.equal(M.eid(s),11);assert.equal(M.positions(s).pages,1);
   assert.equal(M.visible(s).length,12)
 }
});
