const test=require('node:test'),a=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{createCanvas,loadImage}=require('@napi-rs/canvas');
const {P,V,C,paint}=Function(['episode','player','archive','hub','chronicle','keeps','scene','shelf','title','chart','album','panel'].map(k=>fs.readFileSync(path.join(__dirname,'../src',k+'.js'),'utf8')).join('\n')+'\nreturn {P:Player,V:Vault,C:Chronicle,paint:makePainter}')();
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
   P.menu(s,'');a.ok(check(frame(s,w,h),w,h).has('endTitle'));
   P.back(s,1);s.hidden=true;a.deepEqual([...check(frame(s,w,h),w,h)],['show'])
 })
}
for(const [w,h] of [[1600,900],[900,1500],[900,1890],[900,2080]]){
 test('checkpoint shelf, tabs, protection, confirm, fly and hitboxes / '+w+'×'+h,()=>{
  const frame=paint(createCanvas(w/5,h/5),art,createCanvas),s=P.create(),v=V.fresh();
  const view=()=>check(frame(s,w,h,v),w,h);
  V.show(v);V.tick(v,s,.7);
  for(let j=0;j<6;j++){
    V.move(v,7,j);V.tick(v,s,.43);a.ok(view().has('primary'));a.ok(V.restore(s,V.current(v)));
    V.push(v,s,'auto');V.push(v,s,'quick')
  }
  V.switchMode(v,'save');
  for(let p=0;p<5;p++){
    V.move(v,p,5);a.ok(view().has('quick'));
    V.ask(v,'save');a.deepEqual([...view()],['cancel','accept']);V.apply(v,s);a.ok(view().has('delete'));
    V.ask(v,'lock');const ids=view();a.ok(!ids.has('primary')&&!ids.has('delete')&&ids.has('lock'))
  }
  V.switchMode(v,'load');
  for(let p=0;p<8;p++){V.move(v,p,5);a.ok(view().has('primary'))}
  V.ask(v,'load');V.apply(v,s);V.tick(v,s,.24);a.ok(view().size===0);
  V.tick(v,s,.26);a.ok(view().has('save')&&view().has('load')&&view().has('pick0'))
 })
}
test('A failed thumbnail surface cannot prevent restore',()=>{
 const s=P.create(),v=V.fresh();
 const draw=paint(createCanvas(320,180),art,(w,h)=>{if(w===896)throw Error('no bitmap');return createCanvas(w,h)});
 V.show(v);a.ok(draw(s,1600,900,v).some(hit=>hit.id==='primary'));V.ask(v,'load');V.apply(v,s);V.tick(v,s,1);
 a.equal(P.node(s).id,'r1.ask')
});
const B=require('../src/hub');
for(let [w,h] of [[1600,900],[900,1500],[900,1890],[900,2080]]){
 test('Title / pause / routing / confirmation '+w+'x'+h,()=>{
  const s=P.create(),v=V.fresh(),b=B.make(),draw=paint(createCanvas(w/5,h/5),art,createCanvas);
  const checkNow=()=>{B.tick(b,.45,s.fx);return check(draw(s,w,h,v,b),w,h)};
  a.ok(!checkNow().has('continue'));
  for(let j=0;j<4;j++){B.slide(b,j);a.ok(checkNow().has('plate'+j))}
  V.show(v,'load');v.origin='title';a.ok(!checkNow().has('save'));V.close(v);
  B.navigate(b,s,'new',P);a.ok(checkNow().has('pause'));
  B.navigate(b,s,'pause',P);a.ok(checkNow().has('title'));
  B.navigate(b,s,'title',P);a.deepEqual([...checkNow()],['no','yes']);
  B.navigate(b,s,'yes',P);a.ok(checkNow().has('continue'))
 })
}

for(let [w,h] of [[1600,900],[900,1500],[900,1890],[900,2080]]){
 test('Chronicle exploration, all route targets and confirmation '+w+'×'+h,()=>{
  const s=P.create(),v=V.fresh(),b=B.make(true),draw=paint(createCanvas(w/5,h/5),art,createCanvas);
  V.restore(s,V.demos[4]);C.enter(b,s);
  function view(){
    B.tick(b,.5,s.fx);C.tick(b.map,.5,s.fx);
    return check(draw(s,w,h,v,b),w,h)
  }
  const visible=view();for(let i=0;i<11;i++)a.ok(visible.has('node'+i));
  for(const k of ['readHere','locate','tour','leaveMap'])a.ok(visible.has(k));
  C.act(b,s,v,'node1');C.act(b,s,v,'readHere');
  a.deepEqual([...view()],['cancel','accept']);
  C.act(b,s,v,'cancel');C.act(b,s,v,'node9');s.fx.motion=0;a.ok(view().has('readHere'))
 })
}

const K=require('../src/keeps');
for(const kind of ['cg','memory'])test('Collection / '+kind+' / rotate in place, partial and full unlocks',()=>{
 const h=B.make(),s=P.create(),v=V.fresh(),draw=paint(createCanvas(320,180),art,createCanvas);
 v.story=true;
 function view(id){
  K.tick(h,.6,s.fx);
  for(const [w,ht] of [[1600,900],[900,1500],[900,2080],[1600,900]]){
   const ids=check(draw(s,w,ht,v,h),w,ht);a.ok(ids.has(id),id);
  }
 }
 for(const count of [0,1,6]){
  C.ids.slice(5,5+count).forEach(id=>s.read.add(id));
  K.open(h,s,kind);view('layout');K.act(h,'layout');view(count===6?'extras':'layout');
  K.act(h,'layout');
  if(count>0){
    K.act(h,'play');view('next');
    if(kind==='cg'){
     K.act(h,'zoom');K.act(h,'next');view('zoom');K.act(h,'clean');view('clean')
    }else for(let j=0;j<11;j++){K.act(h,'next');view('next')}
    K.act(h,'return')
  }
  K.act(h,'return')
 }
});
