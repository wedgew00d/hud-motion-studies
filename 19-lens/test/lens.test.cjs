const test=require('node:test'),assert=require('node:assert/strict');
const {Film:F}=require('../tools/core.cjs').load(),doc=F.clean();
const near=(a,b,eps=1e-6)=>assert.ok(Math.abs(a-b)<eps,a+' / '+b);
test('864 frames, all covered exactly once',()=>{
 const count=F.cuts.map(()=>0);
 for(let n=0;n<864;n++){
  const t=n/24;assert.equal(F.frame(t),n);
  const s=F.sample(t,doc);assert.ok(t>=F.cuts[s.shot][1]&&t<F.end(s.shot));
  count[s.shot]++
 }
 assert.deepEqual(count,[140,86,101,96,101,110,125,105]);assert.equal(F.frame(36),863);assert.equal(F.frame(-1),0)
});
for(let [i,[id,start]] of F.cuts.entries())test(id+' / start, end and framing constraints',()=>{
 const opts=F.clean(),from=Math.ceil(start*24),last=Math.ceil(F.end(i)*24)-1;
 assert.equal(F.ix(from/24),i);assert.equal(F.ix(last/24),i);
 if(i>0)assert.equal(F.ix((from-1)/24),i-1);
 for(let k of Object.keys(F.curves)){
  opts[i].curve=k;opts[i].from=[100,-22,10];opts[i].to=[185,24,-18];
  for(let n=from;n<=last;n++){
   const s=F.sample(n/24,opts);
   assert.ok(s.x<=0&&s.y<=0&&s.x+1600*s.k>=1599.999&&s.y+900*s.k>=899.999)
  }
 }
});
test('Projection stays on the same lamp during the cut',()=>{
 for(const t of [17.59,422/24]){
  const g=F.survey(t),[x,y]=g.project(0,0,g.city*1.92);
  const s=F.sample(423/24,doc);
  near(x,s.k*1086+s.x,1);near(y,s.k*214+s.y,1)
 }
});
test('Orbit to coast to port is continuous and actually changes depth',()=>{
 const path=[5.8,9.4,13.6,17.6].map(t=>F.survey(t).d);
 assert.ok(path[0]/path[3]>310);
 for(let t of [9.4,13.6]){
  let a=F.survey(t-.00001),b=F.survey(t);
  near(a.d/b.d,1,.0001);near(a.turn,b.turn,.001)
 }
});
test('Comparison shares frame, line and animation',()=>{
 for(let n=0;n<864;n+=5){
  const t=n/24,s=F.sample(t,doc),raw=F.sample(t,doc,true);
  assert.deepEqual(raw.line,s.line);assert.equal(raw.shot,s.shot);assert.equal(raw.light,0);
  near(raw.k,1);near(raw.x,0);near(raw.y,0);
  if(s.geo)near(s.geo.d,raw.geo.d)
 }
});
test('Actor sampling is independent of playback history',()=>{
 for(let i=0;i<3;i++)for(let t of [.65,4.85,19.4,22.75,25.43]){
  const a=F.actor(i,t);F.actor(i,0);F.actor(i,33.44);
  assert.deepEqual(F.actor(i,t),a);assert.ok(a.mouth>=0&&a.mouth<=1)
 }
});
test('Focus follows the script, and can be retimed independently',()=>{
 const a=F.clean();a[0].focus=85;
 assert.equal(F.sample(3.9,doc).rack,1);assert.equal(F.sample(3.9,a).rack,0);
 assert.deepEqual(F.sample(21,a),F.sample(21,doc))
});
test('Two short and one long pulse, repeated three times',()=>{
 for(let [i,t] of F.flashes.entries()){
  assert.equal(F.flare(t+.05),1);
  assert.equal(F.flare(t+.35),i%3===2?1:0)
 }
});
test('Dialogue is chronological and has no overlaps',()=>{
 let last=0;
 for(let [a,b,i,line,kana] of F.lines){
  assert.ok(a>=last&&b>a&&i>=0&&i<=2&&line.length&&kana.length);last=b
 }
 assert.ok(last<36)
});
test('Camera JSON round trip and id isolation',()=>{
 const a=F.clean();a[5].to[0]=152;a[5].curve='linear';
 assert.deepEqual(F.read(F.json(a)),a);assert.equal(doc[5].to[0],125)
});
test('Reject wrong file, unsupported keyframes, bad types and invalid ranges',()=>{
 for(let mutate of [q=>q.cuts.reverse(),q=>q.version++,q=>q.cuts.pop(),q=>q.cuts[0].focus=110,q=>q.cuts[1].from=[100,1],q=>q.cuts[5].to[0]=0,q=>q.cuts[0].light='7',q=>q.cuts[7].curve='constructor',q=>q.cuts[6].transition='other']){
  const q=JSON.parse(F.json(doc));mutate(q);
  assert.throws(()=>F.read(JSON.stringify(q)))
 }
 assert.deepEqual(F.clean(),doc)
});
