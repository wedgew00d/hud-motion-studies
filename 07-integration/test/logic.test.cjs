const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path');
const code=['motion','score','orbit','story','runtime'].map(k=>fs.readFileSync(path.join(__dirname,'../src',k+'.js'),'utf8')).join('\n');
const {Voyage:V,Aster:A,Orbital:O,Theater:T}=Function(code+'\nreturn {Voyage,Aster,Orbital,Theater}')();
function step(s,n){
 V.tick(s,120);assert.equal(s.t,V.locks[s.gate]);
 assert(V.pick(s,n));assert(!V.pick(s,n));assert(V.load({run:s}).run.t===s.t)
}
for(let i=0;i<3;i++)for(let a=0;a<2;a++)for(let r=0;r<2;r++)test(O.crew[i].name+' '+('AB'[a])+' / '+('WEST EAST'.split(' ')[r]),()=>{
 const s=V.initial();step(s,0);step(s,i);
 V.tick(s,10);assert.deepEqual(V.content(s).slice(1),V.cast[i].call);
 step(s,a);assert.deepEqual(V.content(s).slice(1),V.cast[i].response[a]);
 V.tick(s,19);assert.equal(V.scene(s.t),'chart');assert.deepEqual(V.content(s).slice(1),V.cast[i].map[a]);
 step(s,r);assert.equal(s.r,r);assert.equal(V.key(s),4*i+2*a+r);
 V.tick(s,5);assert(V.content(s).join().includes(r?'十二':'四十八'));
 V.tick(s,60);assert.equal(s.t,63.5);assert.equal(V.content(s)[1],V.cast[i].ending[a]);
 const saved=V.load({run:s,ends:[V.key(s),V.key(s)]});
 assert.deepEqual(saved.ends,[V.key(s)]);assert.deepEqual(saved.run,s);
 assert(V.revisit(s,3));assert.equal(s.t,43);step(s,1-r);assert.equal(s.r,1-r);assert.equal(s.a,a);assert.equal(saved.run.r,r)
});
test('all 12 paths have distinct records',()=>{
 const ids=[];for(let i=0;i<3;i++)for(let a=0;a<2;a++)for(let r=0;r<2;r++)ids.push(V.key({i,a,r}));
 assert.deepEqual(ids,Array.from({length:12},(_,i)=>i));
 assert.deepEqual(V.load({run:{gate:2,t:66,i:0,a:1,r:0},ends:[-1,3,2,18,2,'4']}),{run:V.initial(),ends:[3,2]})
});
test('gates do not time out or accept invalid decisions',()=>{
 const s=V.initial();assert(!V.pick(s,0));assert(!V.revisit(s,2));V.tick(s,3e7);
 assert.equal(s.t,5.5);assert(!V.pick(s,7));step(s,0);V.tick(s,500);assert.equal(s.t,9.5);assert(!V.pick(s,3))
});
test('preview seeks and camera sampling never mutate a session',()=>{
 const s=V.initial(),a=A.shot(42.8);for(let f=0;f<1524;f++){
  const p=A.shot(f/24);assert(V.content(p.s).every(Boolean));assert.equal(O.target(p.orbit),p.s.i);
  if(p.s.t>19&&p.s.t<55){
   const map=T.sample(p.s.t-19,p.s.r);
   for(const v of T.sites)assert(map.project(...v).every(Number.isFinite))
  }
 }
 assert.deepEqual(s,V.initial());assert.deepEqual(a,A.shot(42.8));assert.equal(A.shot(62).s.i,2)
});
test('all 3 people remain selectable while the deck rotates',()=>{
 const orb={...A.pose(),fx:A.features(),t:7,travel:0,open:0};for(let i=0;i<120;i++){
  orb.orbit=i/40;for(const p of O.camera(orb).panels)assert(O.inside(p.corners,...p.center))
 }
});
