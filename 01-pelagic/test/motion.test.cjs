const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),test=require('node:test');
const code=['motion','score','contact','geometry'].map(f=>fs.readFileSync(path.join(__dirname,['motion','contact'].includes(f)?'../../shared':'../src',f+'.js'),'utf8')).join('\n');
const {Motion:M,Score,Geometry,contact2D}=Function(code+';return {Motion,Score,Geometry,contact2D}')();
test('The line travels at constant speed, including across a corner',()=>{
 const points=[[0,0],[3,0],[3,4]];
 assert.deepEqual(M.trim(points,0),[[0,0]]);
 assert.deepEqual(M.trim(points,5/7),[[0,0],[3,0],[3,2]]);
 assert.deepEqual(M.trim(points,1),points);
 assert.deepEqual(M.trim([[1,1],[1,1],[1,2]],.5),[[1,1],[1,1.5]]);
});
test('Rig projects world and screen independently',()=>{
 const r=M.rig([10,20,2],1000);
 assert.deepEqual(r.project([5,5,0]),[20,10,1]);
 assert.deepEqual(r.project([5,5,250]),[30,0,2]);
});
test('No hidden simulation state, including backwards seeks',()=>{
 for(const t of [0,1.12,5.96,6.01,8.52,13,17.85,19.8]){
  const a=Score.sample(t);Score.sample(18);Score.sample(.1);
  assert.deepEqual(Score.sample(t).locked,a.locked);
 }
});
test('480 frame sweep keeps ECHO 07 on screen and within the annotation safe area',()=>{
 const ctx=new Proxy({}, {get:(o,k)=>k==='createLinearGradient'?()=>({addColorStop(){}}):()=>{}});
 let prev=null;
 for(let i=0;i<480;i++){
  const t=i/24,s=Score.sample(t),[x,y]=s.locked,m=M.smooth(t,5.1,6.9);
  assert.equal(s.chapter,t<6?0:t<12.4?1:2);
  assert.ok(x>75&&x<1850&&y>135&&y<951);
  if(prev)assert.ok(Math.hypot(x-prev[0],y-prev[1])<40);
  prev=[x,y];
  const [l,top,r,b]=contact2D(ctx,{point:[x,y],offset:[M.mix(156,82,m),-M.mix(158,115,m)-s.live*40],title:'ECHO 07',status:'TEST'});
  assert.ok(l>=72&&top>=147&&r<=1806&&b<=935);
 }
});
test('Mesh indices and coordinates are valid',()=>{
 for(const mesh of [Geometry.whale(),Geometry.seabed()]){
   assert.ok(mesh.v.every(Number.isFinite));
   assert.ok(mesh.i.every(i=>i<mesh.v.length/6));
 }
});
