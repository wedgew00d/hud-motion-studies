const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.resolve(__dirname,'..',f));
const {Theater:T,createDeck,towerMesh}=Function(['motion','score','engine','player'].map(n=>read('src/'+n+'.js').toString()).join('\n')+'\nreturn {Theater,createDeck,towerMesh}')();
test('The same A07 point remains in frame during the descent',()=>{
 let last;
 for(let i=0;i<=T.decision*24;i++){
  const s=T.sample(i/24),pos=s.project(0,0);
  assert.deepEqual(pos,T.sample(i/24,1).project(0,0));
  assert(pos[0]>480&&pos[0]<950&&pos[1]>250&&pos[1]<510&&pos[3]>0);
  if(last)assert(Math.hypot(pos[0]-last[0],pos[1]-last[1])<6);
  last=pos
 }
});
test('Camera and projection are finite across both routes and orbit limits',()=>{
 for(let b of [0,1])for(let i=0;i<=36*24;i++){
   for(let m of [null,{yaw:1.3,log:.49,pitch:.74},{yaw:-1.3,log:-.52,pitch:-.58}]){
     const s=T.sample(i/24,b,m);
     assert([...s.cam,...s.rt,...s.up,...s.eye,...s.project(...T.sites[b])].every(Number.isFinite));
     assert(Math.abs(Math.hypot(...s.eye)-1)<1e-9);
     assert(s.d>0&&s.el>0&&s.el<Math.PI*.5)
   }
 }
});
test('Gate survives lag, all speeds, pause and replay',()=>{
 for(let speed of [.25,.5,1]){
  const d=createDeck(); d.p.speed=speed;
  d.advance(1);assert.equal(d.p.t,speed);
  d.toggle();d.advance(1);assert.equal(d.p.t,speed);
  d.toggle();d.advance(250);d.toggle();d.advance(10);
  assert.equal(d.p.mode,'choice');assert.equal(d.p.t,24);
  assert.equal(d.sample().hero,0);assert.equal(d.sample().chapter,2);
  d.choose(5);assert.equal(d.p.mode,'choice');
  for(let b of [0,1]){
   d.choose(b);assert.equal(d.p.mode,'running');assert.equal(d.p.b,b);
   d.advance(5/speed);assert.equal(d.sample().hero,T.branches[b].who);
   d.advance(100);assert.equal(d.p.mode,'finished');assert.equal(d.p.t,36);
   d.toggle();assert.equal(d.p.mode,'running');assert.equal(d.p.t,0);
   d.seek(24);assert.equal(d.p.mode,'choice')
  }
 }
});
test('Seeking and captions agree at all chapter stops',()=>{
 const d=createDeck();
 T.chapters.forEach(([,en,,,t],i)=>{d.seek(t);assert.equal(d.sample().chapter,i,en);assert.equal(d.p.mode,'paused')});
 d.seek(-3);assert.equal(d.p.t,0);d.seek(100);assert.equal(d.p.t,36);
 for(let b of [0,1]){
  assert.equal(T.caption(24,b)[2],T.branches[b].who);
  assert.equal(T.caption(36,b)[2],0)
 }
 assert.notDeepEqual(T.caption(35,1),T.caption(35,0));
});
test('Harbor records contain 2708 building parts and 5 tower parts',()=>{
 const buf=read('data/harbor.bin');assert.equal(buf.length,2713*24);
 assert.equal(towerMesh().length,36*8);
 for(let i=0;i<2713;i++){
  const a=Array.from({length:6},(_,k)=>buf.readFloatLE(24*i+4*k));
  assert(a.every(Number.isFinite));assert(a.slice(2,5).every(x=>x>0));
  assert.equal(a[5]>1,i>=2708)
 }
});
test('Each shelter is inland on the highest-resolution RGB coast field',()=>{
 const map=read('data/local.png'),w=map.readUInt32BE(16),h=map.readUInt32BE(20);
 const offset=map.indexOf('IDAT'),n=map.readUInt32BE(offset-4);
 const rgb=require('node:zlib').inflateSync(map.subarray(offset+4,offset+4+n));
 assert.equal(T.shelters.length,Number(T.branches[1].metric));
 assert.equal(new Set(T.shelters.map(String)).size,12);
 for(const [x,y] of T.shelters){
   const row=Math.floor(h*(y/38.4+.5))*(w*3+1);
   assert.equal(rgb[row],0);
   assert(rgb[row+1+Math.floor(w*(x/38.4+.5))*3]>140,'Land margin at '+[x,y])
 }
});
