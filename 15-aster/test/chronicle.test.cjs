const test=require('node:test'),eq=require('node:assert/strict');
const P=require('../src/player'),V=require('../src/archive'),B=require('../src/hub'),C=require('../src/chronicle');
const setup=()=>{
 const h=B.make(),s=P.create(),v=V.fresh();
 return {h,s,v,press:k=>C.act(h,s,v,k)}
};
test('Every replay point is backed by a real path in the episode',()=>{
 eq.equal(C.ids.length,11);
 for(let i=0;i<C.ids.length;i++){
  eq.equal(C.routes[i].at(-1),C.ids[i]);
  eq.ok(V.check({path:C.routes[i],v:1,episode:P.E.id,stamp:0}));
  if(i)eq.ok(C.routes[i].includes(C.ids[C.up(i)]))
 }
});
test('Unseen preview, tour, cancel, and keyboard browsing do not discover lines',()=>{
 const {h,s,v,press}=setup();const before=P.dump(s);
 C.enter(h,s);const g=h.map;
 for(let i=0;i<11;i++){
  const item=C.info(g,s,i);eq.equal(item.dest,0);eq.equal(item.resume,true);
  for(const n of Object.values(P.E.nodes)){
   if(n.end)eq.ok(!JSON.stringify(item).includes(n.end));
   eq.ok(!item.line.includes(n.text))
  }
 }
 press('right');press('right');press('down');eq.equal(g.index,3);
 press('right');eq.equal(g.index,7);press('left');eq.equal(g.index,3);
 press('tour');for(let i=0;i<100;i++)C.tick(g,.13,s.fx);
 eq.equal(g.index,3);eq.equal(g.play,null);
 press('leaveMap');eq.equal(h.page,'title');eq.equal(h.has,false);eq.equal(P.dump(s),before);eq.equal(v.revision,0)
});
test('A new end is concealed until the final line has appeared',()=>{
 const {s,h,press}=setup();s.path=C.routes[7].slice();
 C.enter(h,s);eq.equal(h.map.seen[7],false);eq.equal(C.info(h.map,s,7).title,'未到達の結末');
 press('leaveMap');P.reveal(s);C.enter(h,s);
 eq.equal(h.map.now,7);eq.equal(C.info(h.map,s,7).title,P.node(s).end)
});
for(let i=5;i<11;i++)test('Unlock, back up and recover ending '+(i-4)+' without leaking its sibling',()=>{
 const {h,s,v,press}=setup();h.has=true;h.page='game';
 P.edit(s,'unread',1);
 const skip=()=>{P.toggle(s,'skip');for(let t=0;t<60;t++)P.tick(s,.14)};
 skip();P.select(s,C.branch(i));skip();P.select(s,(i-5)%2);skip();
 eq.equal(P.node(s).id,C.ids[i]);eq.ok(!s.read.has('cup'));
 C.enter(h,s);eq.equal(h.map.seen.filter(Boolean).length,4);
 const before=P.dump(s);press('node'+(i%2?i+1:i-1));
 eq.equal(C.info(h.map,s).dest,C.up(i));
 press('readHere');eq.ok(h.map.confirm);press('cancel');eq.equal(P.dump(s),before);eq.equal(v.revision,0);
 press('readHere');press('accept');
 eq.ok(P.ready(s));eq.equal(P.node(s).id,C.ids[C.up(i)]);eq.equal(V.idOf(v.data.auto[0]),C.ids[i]);
 P.select(s,1-(i-5)%2);skip();eq.equal(P.endings(s).length,2);
 V.restore(s,v.data.auto[1]||v.data.auto[0]);eq.equal(P.node(s).id,C.ids[i]);
 P.reset(s);const copy=P.create(JSON.parse(P.dump(s)));
 eq.equal(C.history(copy).filter(Boolean).length,5);eq.ok(!copy.read.has('cup'));
 C.enter(h,copy);C.act(h,copy,v,'node'+i);C.act(h,copy,v,'readHere');C.act(h,copy,v,'accept');
 eq.equal(P.node(copy).id,C.ids[i]);eq.equal(P.endings(copy).length,2)
});
test('Unfinished dialogue keeps authoring position, partial text, and auto mode on close',()=>{
 const {s,h,press}=setup();P.reveal(s);P.forward(s);P.tick(s,.08);P.toggle(s,'auto');
 const before=P.dump(s),partial=s.seen;h.page='game';C.enter(h,s);
 press('node9');press('locate');press('readHere');eq.equal(h.page,'game');eq.equal(P.dump(s),before);eq.equal(s.seen,partial);eq.ok(s.auto)
});
test('Version 1 progress, unknown records and invalid targets',()=>{
 const x=P.create({episode:P.E.id,version:1,read:['r0.0.final','garbage'],path:C.routes[3]});
 eq.equal(C.history(x)[5],true);eq.equal(C.history(x)[3],true);
 const y=P.create({episode:'different',version:2,visited:C.ids,read:C.ids});
 eq.equal(C.history(y).filter(Boolean).length,1);const h=B.make();C.enter(h,y);
 C.select(h.map,50);eq.equal(h.map.index,0)
});
