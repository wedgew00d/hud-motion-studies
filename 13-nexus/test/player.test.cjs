const test=require('node:test'),a=require('node:assert/strict'),P=require('../src/player');
const {nodes,start,routes}=P.E;
const go=s=>{P.reveal(s);P.forward(s)};
function follow(s,id){
 for(let j=0;j<64&&P.node(s).id!==id;j++)go(s);
 a.equal(P.node(s).id,id)
}
function branch(s,i){P.reveal(s);P.select(s,i)}
test('one reachable story graph with six conclusions, no missing choices or cycles',()=>{
 const all=new Set();
 function visit(id,chain){
  a.ok(nodes[id]);a.ok(!chain.includes(id),id);all.add(id);
  const n=nodes[id];
  a.ok(n.text&&n.text.length&&n.id===id&&P.cast[n.who]&&P.phases[n.phase]);
  a.equal([n.next,n.end,n.choice].filter(Boolean).length,1);
  if(n.choice)a.equal(n.choice.length,new Set(P.exits(n)).size);
  for(const k of P.exits(n))visit(k,[...chain,id])
 }
 visit(start,[]);a.equal(all.size,Object.keys(nodes).length);
 a.equal(new Set(Object.values(nodes).filter(n=>n.end).map(n=>n.end)).size,6)
});
for(let i=0;i<3;i++)for(let b=0;b<2;b++){
 test('manual, restore and rewind '+i+' / '+b,()=>{
  const s=P.create();
  follow(s,'call');branch(s,i);follow(s,'r'+i+'.ask');branch(s,b);
  follow(s,'r'+i+'.'+b+'.final');go(s);
  a.equal(P.node(s).end,routes[i].replies[b][1]);a.ok(s.over);a.equal(s.path.length,24);
  const copy=P.create(JSON.parse(P.dump(s)));
  a.deepEqual(copy.path,s.path);a.deepEqual(copy.read,s.read);
  a.equal(P.endings(copy).length,1);
  P.back(s,s.path.indexOf('r'+i+'.ask'));a.ok(P.ready(s));a.ok(!s.over);
  P.select(s,1-b);a.equal(P.node(s).ending,1-b);
  P.back(s,s.path.indexOf('call'));a.ok(P.ready(s));
  P.select(s,(i+1)%3);a.equal(P.node(s).route,(i+1)%3);a.ok(!s.path.includes('r'+i+'.0'));
  P.reset(s);a.equal(P.node(s).id,start);a.equal(P.endings(s).length,1)
 });
 for(const fps of [24,60,144])test('auto waits for choices '+i+' / '+b+' / '+fps+'fps',()=>{
  const s=P.create();P.toggle(s,'auto');
  for(let k=0;k<fps*78;k++)P.tick(s,1/fps);
  a.equal(P.node(s).id,'call');a.equal(P.ready(s),true);P.select(s,i);
  for(let k=0;k<fps*35;k++)P.tick(s,1/fps);
  a.equal(P.node(s).id,'r'+i+'.ask');a.equal(P.ready(s),true);P.select(s,b);
  for(let k=0;k<fps*42;k++)P.tick(s,1/fps);
  a.equal(P.node(s).end,routes[i].replies[b][1]);a.ok(s.over);a.ok(!s.auto);a.equal(s.read.size,24)
 })
}
test('first tap completes the line and second advances',()=>{
 const s=P.create();P.tick(s,.15);a.ok(!P.finished(s));a.equal(s.read.size,0);P.forward(s);a.ok(P.finished(s));a.equal(s.path.length,1);
 P.forward(s);a.equal(s.path.length,2)
});
test('skip stops on unread and waits at choices even when already read',()=>{
 const s=P.create();P.toggle(s,'skip');a.equal(s.skip,false);
 go(s);go(s);P.reset(s);P.toggle(s,'skip');a.equal(s.skip,true);
 for(let j=0;j<40;j++)P.tick(s,.01);
 a.equal(P.node(s).id,'laugh');a.equal(s.skip,false);a.ok(!s.read.has('laugh'));
 follow(s,'call');branch(s,2);go(s);P.reset(s);P.toggle(s,'skip');
 for(let j=0;j<300;j++)P.tick(s,.02);
 a.equal(P.node(s).id,'call');a.equal(s.skip,false);a.ok(P.ready(s))
});
test('hidden mode and overlays suspend reading, choice input is guarded',()=>{
 const s=P.create();s.auto=true;P.menu(s,'log');P.tick(s,30);P.forward(s);a.equal(s.seen,0);
 P.menu(s,'');s.hidden=true;P.tick(s,30);a.equal(s.seen,0);P.forward(s);a.equal(s.hidden,false);
 follow(s,'call');P.select(s,1);a.equal(P.node(s).id,'call');P.reveal(s);
 P.menu(s,'cfg');P.select(s,1);P.menu(s,'');P.select(s,-1);a.equal(P.node(s).id,'call')
});
test('damaged data, legacy settings and accessibility',()=>{
 const s=P.create({episode:P.E.id,path:['cup','tease','call','r2.0'],read:['cup','bad','__proto__'],fx:{size:812,glass:'0',face:-4}});
 a.deepEqual(s.path,['cup','tease']);a.deepEqual([...s.read],['cup']);
 a.equal(s.fx.size,130);a.equal(s.fx.glass,P.prefs.glass);a.equal(s.fx.face,0);
 const t=P.create(null,{size:110,glass:34,master:0});a.equal(t.fx.size,110);a.equal(t.fx.glass,34);a.equal(t.fx.master,0);
 const u=P.create(null,null,true);P.tick(u,1);a.equal(u.t,0);a.ok(u.seen>0);
 P.edit(t,'master',123);a.equal(t.fx.master,100);P.edit(t,'auto',0);a.equal(t.fx.auto,0);P.toggle(t,'auto');a.equal(t.auto,false)
});
test('all six endings survive replay on the same record',()=>{
 let s=P.create();for(let i=0;i<3;i++)for(let b=0;b<2;b++){
  P.reset(s);follow(s,'call');branch(s,i);follow(s,'r'+i+'.ask');branch(s,b);
  while(!s.over)go(s);s=P.create(JSON.parse(P.dump(s)))
 }
 a.equal(P.endings(s).length,6);a.equal(s.read.size,Object.keys(nodes).length)
});
