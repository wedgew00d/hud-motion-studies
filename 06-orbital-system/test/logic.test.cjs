const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const source=['model','reel'].map(k=>fs.readFileSync(path.join(__dirname,'../src',k+'.js'),'utf8')).join('\n');
const {Orbital:o,Reel}=Function(source+'\nreturn {Orbital,Reel}')();
function open(i){
 const p=o.fresh();if(i!==1)o.pick(p,i);o.update(p,2);
 assert.equal(o.target(p),i);assert(o.enter(p));o.update(p,1.2);return p
}
for(let i=0;i<3;i++)for(let n=0;n<2;n++)test(o.crew[i].name+' '+(n?'B':'A'),()=>{
 const p=open(i);
 assert(o.reply(p,n));assert(!o.step(p,1));o.update(p,1);
 assert.deepEqual(p.marks,[-1,-1,-1]);o.update(p,.5);
 assert.equal(p.marks[i],n);assert.equal(p.travel,1);
 assert(o.crew[i].replies[n].every(Boolean));assert(o.back(p,true));o.update(p,1.7);
 assert.equal(p.mode,'select');assert.equal(p.open,0);assert.equal(p.travel,0);
 assert(o.enter(p));assert.equal(p.choice,n);
 assert.deepEqual(o.invitation(i,p.marks[i]),o.crew[i].again[n]);assert.notDeepEqual(o.invitation(i,n),o.invitation(i,-1))
});
test('reject invalid input or interrupted arrival, allow changing an answer',()=>{
 const p=o.fresh();assert(!o.pick(p,4));assert(!o.reply(p,1));assert(o.enter(p));assert(!o.reply(p,0));o.update(p,2);
 assert(!o.reply(p,2));assert(o.reply(p,1));o.update(p,.9);assert(o.back(p));assert(!o.reply(p,0));o.update(p,1);assert.equal(p.marks[1],-1);
 assert(o.reply(p,0));o.update(p,3);assert(o.back(p));o.update(p,2);assert(o.reply(p,1));o.update(p,2);assert.deepEqual(p.marks,[-1,1,-1])
});
test('validate persisted marks independently',()=>{
 const a=[null,1,'0'];let p=o.fresh(a);assert.deepEqual(p.marks,[-1,1,-1]);a[1]=0;assert.equal(p.marks[1],1);
 assert.deepEqual(o.fresh(null).marks,[-1,-1,-1])
});
test('reversing the spring retains velocity and integrates across frame rates',()=>{
 const turn=n=>{
  const p=o.fresh();o.step(p,1);o.update(p,.1);const v=p.speed;
  o.step(p,-1);assert.equal(p.speed,v);
  for(let i=0;i<n;i++)o.update(p,.6/n);return p
 };
 const a=turn(1),b=turn(72);assert(Math.abs(a.orbit-b.orbit)<1e-8);
 for(let n=0;n<14;n++)o.step(b,-1);o.update(b,3);assert.equal(o.target(b),2);assert.equal(b.orbit,-13)
});
test('draw and picking agree at every angle of the ring',()=>{
 const p=o.fresh();
 for(let i=0;i<240;i++){
  p.orbit=i/80;p.px=Math.cos(i/45);p.py=Math.sin(i/32);
  for(let f of o.camera(p).panels){
   assert(o.inside(f.corners,...f.center));assert(!o.inside(f.corners,-5000,600));
   assert(f.coord(.6,.6,0,true)[1]>f.coord(.6,.6)[1])
  }
 }
});
test('timeline can seek backwards independently of player choices',()=>{
 const a=Reel.state(11);assert.deepEqual(a.marks,[-1,-1,1]);
 const p=Reel.state(46.5);assert.deepEqual(p.marks,[0,0,1]);assert.equal(p.mode,'select');assert.equal(o.target(p),1);
 assert.equal(o.target(Reel.state(26)),0);assert.equal(o.target(Reel.state(41)),1);
 assert.deepEqual(Reel.state(11),a);assert.deepEqual(Reel.state(0),{...o.fresh(),py:.31})
});
test('reduced motion preserves the result',()=>{
 const p=o.fresh();p.fx.camera=false;o.enter(p);o.update(p,.3);assert(o.reply(p,0));o.update(p,.35);assert.equal(p.marks[1],0)
});
