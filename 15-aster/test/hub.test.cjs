const test=require('node:test'),a=require('node:assert/strict');
const P=require('../src/player'),V=require('../src/archive'),B=require('../src/hub');
const T=require('../modules/config/src/model');
test('Fresh title excludes Continue and restores the selected visual',()=>{
 const h=B.make(false,2),s=P.create();
 a.equal(B.choose(h,'continue'),false);B.navigate(h,s,'continue',P);a.equal(h.page,'title');
 B.step(h,1);a.equal(B.rows(h)[h.cursor],'load');B.slide(h,4);a.equal(h.plate,0);
 B.navigate(h,s,'new',P);a.equal(h.page,'game');a.ok(h.has)
});
test('Reading preferences, title, pause and old saves are independent',()=>{
 const h=B.make(true),s=P.create();V.restore(s,V.demos[4]);
 const current=V.capture(s);B.navigate(h,s,'continue',P);
 B.navigate(h,s,'config',P);a.equal(h.back,'game');
 const prefs=T.create({prefs:s.fx});T.edit(prefs,'size',120);T.edit(prefs,'unread',1);
 s.fx=P.clean(JSON.parse(T.save(prefs)).prefs);B.navigate(h,s,'leave',P);
 a.ok(P.ready(s));a.equal(s.fx.size,120);a.equal(s.fx.unread,1);
 B.navigate(h,s,'pause',P);
 for(const kind of ['memory','cg','config']){
  B.choose(h,kind);B.navigate(h,s,kind,P);a.ok(B.external(h));B.navigate(h,s,'leave',P);
  a.equal(h.page,'pause');a.equal(B.rows(h)[h.cursor],kind)
 }
 B.navigate(h,s,'title',P);B.navigate(h,s,'no',P);a.equal(h.page,'pause');
 B.navigate(h,s,'title',P);B.navigate(h,s,'yes',P);a.equal(h.page,'title');
 B.navigate(h,s,'continue',P);a.deepEqual(current.path,s.path);a.ok(P.ready(s));
 P.select(s,1);V.restore(s,current);a.equal(s.fx.unread,1);a.equal(s.fx.size,120)
});
test('New game asks first, preserves read flags and does not delete saves',()=>{
 const s=P.create(),v=V.fresh(),h=B.make(true);
 V.restore(s,V.demos[5]);V.show(v,'save');V.write(v,s);
 B.navigate(h,s,'new',P);a.equal(h.modal,'new');B.navigate(h,s,'no',P);a.equal(P.node(s).id,'r2.ask');
 B.navigate(h,s,'new',P);B.navigate(h,s,'yes',P);a.equal(P.node(s).id,'cup');
 a.ok(s.read.has('r2.ask'));a.equal(V.idOf(V.current(v)),'r2.ask')
});
test('Skip through unread dialogue requires explicit opt-in and can be stopped midway',()=>{
 const s=P.create();
 a.equal(T.defaults().unread,0);a.equal(s.fx.unread,0);
 P.toggle(s,'skip');a.ok(!s.skip);
 P.edit(s,'unread',1);a.ok(!s.skip);P.toggle(s,'skip');P.tick(s,.15);
 a.equal(s.path.length,2);P.toggle(s,'skip');P.tick(s,1);a.equal(s.path.length,2);
 a.equal(s.read.has('cup'),false);
 P.toggle(s,'skip');P.edit(s,'unread',0);P.tick(s,.2);a.ok(!s.skip);
 const old=P.create({episode:P.E.id,path:['cup'],fx:{size:120}});a.equal(old.fx.unread,0)
});
for(let i=0;i<3;i++)for(let j=0;j<2;j++)test('Unread skip stops at both choices and the ending '+i+'/'+j,()=>{
 const s=P.create();P.edit(s,'unread',1);
 function burst(){
  P.toggle(s,'skip');a.ok(s.skip);
  for(let k=0;k<300;k++)P.tick(s,.02);
  a.ok(!s.skip&&P.finished(s));a.ok(!s.over)
 }
 burst();a.equal(P.node(s).id,'call');a.ok(P.ready(s));
 a.ok(!s.read.has('cup'));P.select(s,i);burst();a.equal(P.node(s).id,'r'+i+'.ask');
 P.select(s,j);burst();a.equal(P.node(s).id,'r'+i+'.'+j+'.final');
 P.toggle(s,'skip');a.ok(!s.skip);a.equal(P.endings(s).length,1);
 const resume=P.create(JSON.parse(P.dump(s)));a.equal(resume.fx.unread,1);
 a.deepEqual(resume.path,s.path);a.equal(P.endings(resume).length,1)
});
