const test=require('node:test'),a=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{createCanvas,loadImage}=require('@napi-rs/canvas');
const {P,paint}=Function(['episode','player','scene','panel'].map(k=>fs.readFileSync(path.join(__dirname,'../src',k+'.js'),'utf8')).join('\n')+'\nreturn {P:Player,paint:makePainter}')();
const art={};
test.before(async()=>{for(const f of fs.readdirSync(path.join(__dirname,'../art')))art[f.split('.')[0]]=await loadImage(path.join(__dirname,'../art',f))});
function check(hits,w,h){
 const ids=new Set(hits.map(x=>x.id));a.equal(ids.size,hits.length);
 for(let [i,b] of hits.entries()){
  a.ok(b.name&&b.w>24&&b.h>24&&b.x>=0&&b.y>=0&&b.x+b.w<=w+.001&&b.y+b.h<=h+.001,b.id);
  for(let v of hits.slice(0,i))a.ok(v.x+v.w<=b.x+.01||v.y+v.h<=b.y+.01||b.x+b.w<=v.x+.01||b.y+b.h<=v.y+.01,b.id+' overlaps '+v.id)
 }
 return ids
}
for(const [w,h] of [[1600,900],[900,1500],[900,1890],[900,2080]]){
 const draw=s=>paint(createCanvas(Math.ceil(w/5),Math.ceil(h/5)),art,createCanvas);
 for(const zoom of [80,130])test('stage, all shots / '+w+'×'+h+' / '+zoom+'%',()=>{
  const s=P.create(),frame=draw();s.fx.size=zoom;
  for(const n of Object.values(P.E.nodes)){
   s.path=[n.id];s.version++;s.seen=0;s.age=.22;s.t+=.14;P.reveal(s);s.wait=.32;
   const ids=check(frame(s,w,h),w,h);
   a.ok(ids.has('go')!==!!n.choice);a.ok(ids.has('cfg'));a.ok(ids.has('log'));
   if(n.choice)n.choice.forEach((v,i)=>a.ok(ids.has('pick'+i)))
  }
 });
 test('overlays, hidden and epilogue / '+w+'×'+h,()=>{
   const s=P.create(),frame=draw();while(!s.over){P.reveal(s);if(P.ready(s))P.select(s,0);else P.forward(s)}
   a.ok(check(frame(s,w,h),w,h).has('route'));
   P.menu(s,'log');for(let i=0;i<5;i++){
    s.logPage=i;const ids=check(frame(s,w,h),w,h);a.ok(ids.has('close'));a.equal(ids.has('newer'),i>0);a.equal(ids.has('older'),i<4)
   }
   P.menu(s,'cfg');a.ok(check(frame(s,w,h),w,h).has('plus-motion'));
   P.back(s,1);s.hidden=true;a.deepEqual([...check(frame(s,w,h),w,h)],['show'])
 })
}
