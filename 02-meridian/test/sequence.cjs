const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=['motion','score'].map(n=>fs.readFileSync(path.join(__dirname,n==='motion'?'../../shared':'../src',n+'.js'),'utf8')).join('\n');
const {Score}=Function(src+';return {Score}')();
const shots=new Set();
for(let i=0;i<480;i++){
 const t=i/24,s=Score.sample(t);
 shots.add(s.shot);
 assert.equal(s.offsets.length,14);
 assert.deepEqual(s.offsets,Score.sample(t).offsets);
 assert(s.v.every(Number.isFinite)&&s.v[2]>0);
 for(let j=0;j<14;j++){
  assert(s.offsets[j].every(Number.isFinite));
  const pt=s.project([.5,10,.4],j);
  assert(pt.every(Number.isFinite));
 }
 assert.deepEqual(s.project(s.pivot),[s.v[0],s.v[1],1]);
 assert(s.live>=0&&s.live<=1);
}
assert.equal(shots.size,7);
for(let [j,[_,start,key]] of Score.chapters.entries()){
 assert.equal(Score.sample(start).chapter,j);assert.equal(Score.sample(key).chapter,j)
}
const dist=s=>s.offsets.slice(1,13).reduce((a,p)=>a+Math.hypot(...p),0);
assert.equal(dist(Score.sample(6.5)),0);
assert(dist(Score.sample(8.5))>27);
assert.equal(dist(Score.sample(14)),0);
assert.equal(Score.sample(15.34).live,1);
for(let u of [-5,0,.25,.7,1,2]){
 const s=Score.sample(10.2,true,{amount:u,yaw:4});
 assert(Math.abs(dist(s)-dist(Score.sample(10.2))*Math.min(1,Math.max(u,0)))<1e-8);
 assert(s.v[3]<=1.16)
}
console.log('OK. 480 frames / 7 shots / 5 chapters / part limits / visor / manual pose.');
