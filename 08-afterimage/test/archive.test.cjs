const test=require('node:test'),assert=require('node:assert/strict'),A=require('../src/archive.js');
function state(){return {...A.prefs(),x:1,goal:1,v:0,open:0,want:false,mix:0,ox:0,oy:0,zoom:1}}
test('corrupt persisted values cannot smuggle in flags or out-of-range indices',()=>{
 const q=A.prefs({mask:127,fx:{glow:false,glass:'no',new:true},index:104,variant:[-1,1,2]});
 assert.deepEqual(q,{...A.prefs(),index:1,mask:63,fx:{...A.defaults(),glow:false},variant:[0,1,0]});
 assert.deepEqual(A.prefs(null),A.prefs())
});
test('six independent viewed flags are idempotent',()=>{
 let m=0;for(let i=0;i<6;i++){
  const set=()=>A.inspect(m,i>>1,i%2);m=set();assert.equal(A.count(m),i+1);assert.equal(m,set())
 }
 assert.equal(m,63)
});
test('rail wraps on both sides with a critically damped release',()=>{
 for(let g=-4;g<=4;g++){
  const s={...state(),goal:g};
  for(let i=0;i<165;i++)A.step(s,1/60);
  assert.equal(s.x,g);assert.equal(s.v,0);assert.equal(A.wrap(g),A.wrap(g+2*A.total))
 }
});
test('drag freezes rail integration and spring respects time steps',()=>{
 const q={...state(),goal:2};A.step(q,.03,true);assert.equal(q.x,1);
 const r={...q};A.step(q,.15);for(let i=0;i<9;i++)A.step(r,1/60);
 assert.ok(Math.abs(q.x-r.x)<1e-9)
});
test('delayed reveal, face change and return to gallery',()=>{
 const q={...state(),goal:2,want:true};A.step(q,.09);assert.equal(q.open,0);
 for(let i=0;i<120;i++)A.step(q,1/60);assert.equal(q.open,1);
 q.variant[2]=1;A.step(q,.05);assert.ok(q.mix>0&&q.mix<1);A.step(q,.4);assert.equal(q.mix,1);
 q.want=false;for(let i=0;i<60;i++)A.step(q,1/60);assert.equal(q.open,0)
});
test('switching heroines never inherits the previous face',()=>{
 const q=state();q.variant[1]=1;A.step(q,.4);assert.equal(q.mix,1);q.x=q.goal=2;A.step(q,.01);assert.equal(q.mix,0)
});
test('timeline has three full reveals, silent gaps around each face change and a clean index loop',()=>{
 for(let j=0;j<3;j++){
  let q=A.reel(12*j+4),b=A.reel(12*j+8);
  assert.equal(q.open,1);assert.equal(b.open,1);assert.equal(q.mix,0);assert.equal(b.mix,1);
  assert.equal(q.quote,1);assert.equal(b.quote,1);assert.equal(A.reel(12*j+6.6).quote,0);
  assert.equal(A.current(b),[1,2,0][j])
 }
 assert.equal(A.current(A.reel(0)),A.current(A.reel(36)));
 for(let i=0;i<=864;i++)for(let k of ['open','quote','mix'])assert.ok(A.reel(i/24)[k]>=0&&A.reel(i/24)[k]<=1)
});
test('zoom preserves the point under the cursor and clamps all four edges',()=>{
 const q=state();A.zoomAt(1600,900,q,2,240,-120);assert.deepEqual([q.ox,q.oy],[-240,120]);
 A.zoomAt(1600,900,q,10);assert.equal(q.zoom,5);
 assert.deepEqual(A.pan(1600,900,2,-1000,3000),[-800,450]);
 A.zoomAt(1600,900,q,.1);assert.equal(q.zoom,1);assert.ok(q.ox===0&&q.oy===0);
 const near=A.pan(900,1947,2,1000,1800);assert.ok(near[0]===450&&near[1]===0)
});
test('four complete sheets, every card maps to a distinct full image',()=>{
 const fs=require('node:fs'),path=require('node:path'),hash=require('node:crypto'),ids=new Set(),digests=new Set();
 assert.equal(A.total,100);assert.equal(A.pages,4);assert.equal(A.size,25);
 for(let page=0;page<A.pages;page++){
  assert.ok(fs.existsSync(path.resolve(__dirname,'../thumbs/sheet'+page+'.webp')));
  for(let i=0;i<A.size;i++){
   const cursor=A.pageIndex(i,page),item=A.cast[cursor];
   assert.equal(cursor,page*A.size+i);assert.equal(A.pageOf(cursor),page);ids.add(item.id);
   const raw=fs.readFileSync(path.resolve(__dirname,'..',item.event?'art':'cuts',item.id+'.webp'));
   digests.add(hash.createHash('sha256').update(raw).digest('hex'))
  }
 }
 assert.equal(ids.size,100);assert.equal(digests.size,100)
});
test('each page preserves row and column, including crossing the first and last pages',()=>{
 for(let i=0;i<100;i++)for(let d of [-1,1]){
   const p=state();A.select(p,i);const page=A.pageOf(i)+d;
   A.turn(p,A.pageIndex(i,page),d);
   assert.equal(p.goal%25,i%25);assert.equal(p.x,p.goal);
   assert.equal(A.pageOf(p.x),A.wrap(page,A.pages));assert.equal(p.flip,0);
   A.step(p,.4);assert.equal(p.flip,1);assert.equal(p.mix,0)
 }
});
test('a rapid switch may reverse in place with no change of cursor',()=>{
 for(let i=0;i<100;i++){
  let p=state();A.select(p,i);p.grid=true;
  A.step(p,.31);assert.ok(p.blend>.3&&p.blend<.6);
  p.grid=false;A.step(p,.31);assert.equal(p.blend,0);assert.equal(p.goal,i);
  p.grid=true;A.step(p,1);assert.equal(p.blend,1);assert.equal(p.x,i)
 }
});
test('horizontal and vertical navigation wrap without reordering',()=>{
 assert.equal(A.navigate(24,1),25);assert.equal(A.navigate(0,-5),95);
 assert.equal(A.navigate(99,1),0);assert.equal(A.navigate(95,5),0);
 assert.equal(A.navigate(99,-1),98)
});
test('previous saves carry over, faces stay grouped and new records use stable IDs',()=>{
 const q=A.prefs({mask:7,variant:[1,0,1],index:1});
 assert.equal(A.seen(q),2);assert.equal(q.grid,false);assert.equal(A.mark(q,1,1),true);
 assert.equal(A.seen(q),2);assert.equal(A.mark(q,99,0),true);
 assert.equal(A.mark(q,99,0),false);assert.equal(A.seen(q),3);
 const saved=A.prefs({...q,grid:true,cursor:'cut100',read:['cut100','cut100','removed']});
 assert.equal(saved.blend,1);assert.equal(saved.index,99);assert.equal(A.seen(saved),3);
 for(let i=0;i<100;i++)A.mark(saved,i,0);assert.equal(A.seen(saved),100);
 assert.equal(A.prefs(saved).read.length,97)
});
test('each 24fps reel frame uses one of the original three events',()=>{
 for(let i=0;i<864;i++){
  const frame=A.reel(i/24);assert.ok(A.cast[A.current(frame)].event);
  assert.equal(frame.grid,false);assert.equal(frame.blend,0)
 }
});
