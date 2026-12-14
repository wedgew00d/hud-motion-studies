const {test}=require('node:test'),a=require('node:assert/strict');
const V=require('../src/archive'),P=require('../src/player');
const roundTrip=v=>V.fresh(JSON.parse(JSON.stringify(v.data)));
function sample(s,j){a.ok(V.restore(s,V.demos[j]));a.equal(P.node(s).id,V.idOf(V.demos[j]))}
function command(v,s,op,time){V.ask(v,op);a.equal(v.modal,op);V.apply(v,s,time)}
test('Mio to Sera ending, reload and resume Mio with the latest preferences and reading record',()=>{
 const s=P.create(),v=V.fresh();sample(s,4);
 const path=[...s.path];V.show(v,'save');command(v,s,'save',55);
 P.back(s,s.path.indexOf('call'));P.select(s,2);
 while(!s.over){
   P.reveal(s);if(P.ready(s))P.select(s,0);else P.forward(s)
 }
 a.deepEqual(P.endings(s).map(n=>n.end),['着地成功']);
 P.edit(s,'size',130);P.edit(s,'master',20);
 const re=P.create(JSON.parse(P.dump(s))),v2=roundTrip(v);
 V.show(v2);command(v2,re,'load');
 a.equal(V.tick(v2,re,.39),false);a.equal(P.node(re).end,'着地成功');
 a.equal(V.tick(v2,re,.08),true);
 a.ok(!v2.open&&!re.over&&!re.skip&&!re.auto&&P.ready(re));
 a.deepEqual(re.path,path);a.equal(re.fx.size,130);a.equal(re.fx.master,20);
 a.equal(P.endings(re)[0].end,'着地成功');a.ok(re.read.has('r2.ask'));
 P.select(re,1);a.deepEqual(v2.data.manual[0].path,path)
});
test('30 independent manual checkpoints, restart and choose the next free one',()=>{
 let s=P.create(),v=V.fresh();
 for(let i=0;i<30;i++){
  V.show(v,'save');a.equal(V.index(v.page,v.sel),i);
  sample(s,i%6);command(v,s,'save',i+1);v=roundTrip(v)
 }
 a.equal(V.occupied(v),30);V.show(v);a.equal(V.slot(v),'M–30');a.equal(V.idOf(V.current(v)),'r2.ask');
 V.move(v,3,2);command(v,s,'delete');V.show(v,'save');a.equal(V.slot(v),'M–21')
});
test('Protection survives reload, rejects overwrite and deletion. Cancel is inert',()=>{
 const s=P.create(),v=V.fresh();V.show(v,'save');command(v,s,'save',7);V.ask(v,'lock');
 const r=roundTrip(v);V.show(r);a.equal(V.current(r).lock,true);
 for(const op of ['save','delete']){V.ask(r,op);a.equal(r.modal,'');a.equal(V.current(r).stamp,7)}
 a.equal(V.write(r,s,9),false);V.ask(r,'lock');
 V.ask(r,'delete');V.cancel(r);a.equal(V.current(r).stamp,7);
 command(r,s,'save',11);a.equal(V.current(r).stamp,11);command(r,s,'delete');a.equal(V.current(r),null)
});
test('No writes, protection changes or deletion on sample and rotating pages',()=>{
 const s=P.create(),v=V.fresh();V.show(v);a.deepEqual(V.recent(v),[7,4]);
 for(let p of [5,6,7]){
  V.move(v,p,0);const old=JSON.stringify(V.list(v));
  for(let op of ['save','lock','delete'])V.ask(v,op);
  a.equal(v.modal,'');a.equal(V.write(v,s),false);a.equal(JSON.stringify(V.list(v)),old)
 }
 a.equal(v.revision,0);V.switchMode(v,'save');V.move(v,7,2);a.equal(v.page,0)
});
test('Invalid or foreign paths are isolated per slot',()=>{
 const s=P.create(),start=P.node(s).id,valid=V.demos[4];
 const bad=[null,0,{},'x',{episode:'X'},{v:4},{stamp:NaN},{stamp:-2},{path:[]},{path:[start,'r1.ask']},{path:[start,'__proto__']},{path:{}}];
 const v=V.fresh({manual:[valid,...bad.map(x=>x&&typeof x==='object'&&Object.keys(x).length?{...valid,...x}:x)],auto:[{},valid]});
 a.equal(V.occupied(v),1);a.equal(v.data.auto.length,1);
 a.equal(V.restore(s,{...valid,path:[start,'oops']}),false);a.deepEqual(s.path,[start])
});
test('Auto & quick keep six newest distinct consecutive positions',()=>{
 let s=P.create(),v=V.fresh();
 for(let i=0;i<9;i++){sample(s,i%6);V.push(v,s,'quick',i);V.push(v,s,'auto',i+50)}
 V.push(v,s,'quick',80);v=roundTrip(v);
 a.deepEqual(v.data.quick.map(e=>e.stamp),[80,7,6,5,4,3]);a.deepEqual(v.data.auto.map(e=>e.stamp),[58,57,56,55,54,53]);
 V.show(v);a.equal(V.slot(v),'Q–01');V.ask(v,'quickLoad');V.cancel(v);a.equal(v.open,false)
});
test('Auto only at phase boundaries, choices and endings during ordinary progression',()=>{
 const s=P.create(),v=V.fresh();let count=0;
 while(!s.over){
  P.reveal(s);const prev=P.node(s);
  if(P.ready(s))P.select(s,1);else P.forward(s);
  V.autosave(v,s,prev);const n=P.node(s);
  if(n!==prev&&(n.phase!==prev.phase||n.choice||n.end))count++;
  a.equal(v.revision,count)
 }
 a.equal(count,6);a.equal(V.idOf(v.data.auto[0]),'r1.1.final')
});
test('Every line round-trips with a valid thumbnail reference, reduced motion loads immediately',()=>{
 for(const n of Object.values(P.E.nodes)){
  const v=V.fresh(),s=P.create();s.fx.motion=0;
  s.path=V.pathTo(n.id);V.show(v,'save');command(v,s,'save');P.reset(s);
  a.equal(V.info(V.current(v)).n.id,n.id);command(v,s,'load');a.ok(V.tick(v,s,0));
  a.equal(P.node(s).id,n.id);a.ok(P.finished(s));a.equal(s.fx.motion,0)
 }
});
