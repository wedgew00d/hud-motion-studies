const {test}=require('node:test'),assert=require('node:assert/strict'),M=require('../src/memory');
function step(s,n){for(let i=0;i<n*30;i++)M.tick(s,1/30)}
for(let i=0;i<3;i++){
 const story=M.stories[i];
 test(M.cast[i].id+' • two complete 12-line timelines',()=>{
  assert.equal(story.common.length,6);assert.equal(story.names.length,M.chapters.length);
  assert.equal(story.answers.length,2);
  for(const b of [0,1]){
   assert.equal(story.branches[b].length,6);assert.equal(story.speakers[b].length,6);
   for(let n=0;n<12;n++){
    const {speaker,line}=M.caption({i,time:n*3,route:b});
    assert.equal(typeof speaker,'string');assert.ok(line.length&&line.length<34);
   }
  }
  assert.notEqual(story.ends[0],story.ends[1])
 });
 for(let b=0;b<2;b++)test(M.cast[i].id+' • '+story.ends[b],()=>{
  const s=M.create({i});
  M.start(s);step(s,20);assert.equal(s.screen,'choice');assert.equal(s.time,18);
  step(s,10);assert.equal(s.time,18);assert.equal(s.route,null);
  M.choose(s,b);step(s,1);assert.equal(M.caption(s).line,story.branches[b][0]);
  assert.equal(s.records[i].read,0);step(s,18);
  assert.equal(s.screen,'end');assert.equal(s.time,36);
  assert.equal(s.records[i].read,1<<b);
  M.rewind(s);assert.equal(s.pick,1-b);M.choose(s,1-b);step(s,19);
  assert.equal(s.records[i].read,3);
  assert.equal(s.records[(i+1)%3].read,0);
  M.menu(s);assert.equal(s.screen,'menu');assert.equal(s.route,null);
  const r=M.create(JSON.parse(M.persist(s)));assert.deepEqual(s.records,r.records)
 });
 test(M.cast[i].id+' • chapter starts honor unmade choice',()=>{
  for(let n of M.chapters){
   const s=M.create({i});M.start(s,n);
   if(n<18){assert.equal(s.screen,'play');assert.equal(s.time,n)}
   else{assert.equal(s.screen,'choice');M.choose(s,1);assert.equal(s.time,n);assert.equal(s.route,1)}
   assert.equal(s.records[i].read,0)
  }
 });
 test(M.cast[i].id+' • direct route and rewind',()=>{
  for(let b=0;b<2;b++){
   const s=M.create({i});M.routeStart(s,b);assert.equal(s.time,18);
   assert.equal(M.caption(s).line,story.branches[b][0]);
   M.rewind(s);assert.equal(s.pick,1-b);assert.equal(s.records[i].read,0)
  }
 })
}
test('manual pauses per line without advancing past the gate',()=>{
 const s=M.create({fx:{manual:true,motion:false}});M.start(s);
 for(let n=0;n<12;n++){
  step(s,4);assert.equal(s.paused,true);assert.equal(M.beat(s.time),n);M.skip(s,1);
  if(n===5){assert.equal(s.screen,'choice');M.choose(s,0)}
 }
 assert.equal(s.screen,'end');assert.equal(s.records[s.i].read,1)
});
test('seek clamps, defers crossing the gate and cannot mark read',()=>{
 const s=M.create();M.start(s);M.seek(s,-7);assert.equal(s.time,0);
 M.seek(s,32);assert.equal(s.screen,'choice');M.choose(s,1);assert.equal(s.time,32);
 M.seek(s,90);assert.equal(s.time,35.99);assert.equal(s.records[s.i].read,0);
 M.seek(s,12);assert.equal(s.route,null);step(s,10);assert.equal(s.screen,'choice')
});
test('saved data stays local to replay and validates fields',()=>{
 const s=M.create({i:91,records:[{read:9,last:47}],fx:{sound:'yes'},chapter:3});
 assert.equal(s.i,1);assert.equal(s.records[0].read,1);assert.equal(s.records[0].last,0);
 assert.equal(s.fx.sound,false);assert.equal(M.create(null).screen,'menu');
 assert.deepEqual(Object.keys(JSON.parse(M.persist(s))),['i','picks','records','fx'])
});
test('early exit and aborted rewind do not award endings',()=>{
 const s=M.create();M.start(s,27);M.menu(s);M.start(s);step(s,24);M.choose(s,1);
 assert.equal(s.time,18);M.seek(s,35);M.menu(s);
 assert.equal(s.records[1].read,0);M.select(s,2);M.select(s,0);assert.equal(s.i,0)
});
test('paused key movement and single line stepping',()=>{
 const s=M.create();M.start(s);s.paused=true;step(s,9);assert.equal(s.time,0);
 for(let i=1;i<=6;i++){M.skip(s,1);assert.equal(s.time,i*3)}
 assert.equal(s.screen,'choice');M.choose(s,0);M.skip(s,-1);assert.equal(s.screen,'choice');
 M.choose(s,1);for(let j=0;j<6;j++)M.skip(s,1);assert.equal(s.records[1].read,2)
});
test('manual boundaries remain stable at common and fractional refresh rates',()=>{
 for(let fps of [23.976,24,30,59.94,60,90,120,144]){
  const s=M.create({fx:{manual:true}});M.start(s);
  for(let n=0;n<12;n++){
   for(let f=0;f<fps*4;f++)M.tick(s,1/fps);
   assert.equal(s.time,(n+1)*3-.001);
   assert.equal(s.paused,true);M.skip(s,1);
   if(n===5)M.choose(s,1)
  }
  assert.equal(s.screen,'end')
 }
});
