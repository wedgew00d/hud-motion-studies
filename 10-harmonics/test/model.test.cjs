const test=require('node:test'),a=require('node:assert/strict'),M=require('../src/model');
test('4 categories, 20 stable keys, all choices named',()=>{
 a.equal(M.tabs.length,4);a.equal(M.map.size,20);a.equal(M.schema.length,20);
 for(const f of M.schema){
  a.ok(f.label);a.ok(f.init>=f.min&&f.init<=f.max);
  if(f.options)a.equal(f.options.length,f.max+1);
  a.equal((f.init-f.min)%f.step,0)
 }
});
for(const f of M.schema)test(f.id+' bounds, stepping, comparison, serialization',()=>{
 const s=M.create();M.edit(s,f.id,-999);a.equal(s.draft[f.id],f.min);
 M.edit(s,f.id,999);a.equal(s.draft[f.id],f.max);
 for(let v=f.min;v<=f.max;v+=f.step){
  M.edit(s,f.id,v+.1);a.equal(s.draft[f.id],v);
  a.equal(M.active(s)[f.id],v);s.compare=true;a.equal(M.active(s)[f.id],f.init);
  const t=M.create(JSON.parse(M.serialize(s)));
  a.equal(t.draft[f.id],v);a.equal(t.saved[f.id],v)
 }
 M.save(s);a.equal(s.compare,false);a.equal(M.dirty(s),false)
});
test('bad or missing data and reduced motion',()=>{
 const s=M.create({person:'missing',prefs:{size:NaN,rate:0,track:8,face:'on',evil:1}});
 a.equal(s.i,1);a.equal(s.draft.rate,4);a.equal(s.draft.track,1);
 a.equal(s.draft.size,100);a.equal(s.draft.face,1);a.ok(!('evil' in s.draft));
 const t=M.create(null,true);a.equal(t.draft.motion,0);a.equal(t.draft.auto,0);
 const u=M.create(JSON.parse(M.serialize(s)),true);a.equal(u.draft.motion,1)
});
test('comparison can be exited without loss and reset only affects the current panel',()=>{
 const s=M.create();M.edit(s,'size',120);M.category(s,2);M.edit(s,'theme',4);
 s.compare=true;a.equal(M.color(s),M.people[1].color);s.compare=false;a.equal(M.color(s),M.palette[4]);
 M.reset(s);a.equal(s.draft.size,120);a.equal(s.draft.theme,0);
 M.category(s,-1);a.equal(s.tab,3);M.category(s,4);a.equal(s.tab,0)
});
test('user changes and auto pause never mutate persistent preferences',()=>{
 const s=M.create();M.change(s,0);M.edit(s,'rate',12);s.muted=false;s.full=true;s.paused=true;
 const r=M.create(JSON.parse(M.save(s)));a.equal(r.i,0);a.equal(r.muted,true);a.equal(r.paused,false);
 a.equal(r.full,false);a.equal(r.draft.rate,12);a.equal(r.line,0);a.deepEqual(r.saved,r.draft)
});
test('manual, pause, repeat, comparison and automatic progression',()=>{
 const s=M.create();s.paused=true;M.tick(s,15);a.equal(s.elapsed,0);M.repeat(s);
 M.tick(s,.5);a.equal(M.revealed(s),12);s.compare=true;
 M.tick(s,27);a.equal(s.line,0);a.equal(M.revealed(s),M.length(s));
 s.compare=false;M.repeat(s);M.tick(s,M.interval(s)+.01);a.equal(s.line,1);
 M.edit(s,'auto',0);M.tick(s,900);a.equal(s.line,1);a.equal(M.revealed(s),M.length(s));
 M.next(s,-1);M.next(s,-1);a.equal(s.line,2);M.next(s);a.equal(s.line,0)
});
test('disabled animation stops movement while preserving dialogue',()=>{
 const s=M.create();M.category(s,3);s.tx=1;M.tick(s,.4);a.ok(s.px>0);
 M.edit(s,'motion',0);M.change(s,2);M.tick(s,.6);a.equal(s.px,0);
 a.equal(s.t,.4);a.ok(M.revealed(s)>0);a.ok(s.sceneAge>.52);a.equal(s.focus,0)
});
test('all nine lines are distinct, reachable and fit at high zoom',()=>{
 const lines=new Set();
 for(let i=0;i<3;i++){
  const s=M.create();M.change(s,i);
  for(let j=0;j<3;j++){
   const pair=M.lines(s);a.equal(pair.length,2);
   for(const text of pair)a.ok(text.length*(28*1.3+1.3)<720-109);
   lines.add(pair.join(''));M.next(s)
  }
 }
 a.equal(lines.size,9)
});
