const test=require('node:test'),a=require('node:assert/strict');
const P=require('../src/player'),C=require('../src/chronicle'),B=require('../src/hub'),K=require('../src/keeps'),V=require('../src/archive');
const copy=s=>P.create(JSON.parse(P.dump(s)));
function play(s,i){
 P.reset(s);
 for(let step=0;step<50&&!P.node(s).end;step++){
   P.reveal(s);
   if(P.ready(s))P.select(s,P.node(s).id==='call'?Math.floor(i/2):i%2);
   else P.forward(s)
 }
 a.equal(P.node(s).id,C.ids[i+5])
}
test('No samples, no unlocked art on birth, locked playback stays closed',()=>{
 const s=P.create(),h=B.make(),v=V.fresh();v.story=true;V.show(v);
 a.equal(v.page,0);V.move(v,7,3);a.equal(v.page,0);
 for(const kind of ['cg','memory']){
   K.open(h,s,kind);
   for(let i=0;i<h.album.cards.length;i++){
    K.act(h,'play');a.equal(h.album.view,'detail');a.ok(!h.album.cards[i].open);K.act(h,'next')
   }
   K.act(h,'return');a.equal(h.page,'title')
 }
});
for(let i=0;i<6;i++)test('Only the selected branch is earned, isolated playback / '+i,()=>{
 const s=P.create(),v=V.fresh(),h=B.make(true);
 play(s,i);const lib=K.library(s);
 a.deepEqual(lib.cg,[i<2,i===2||i===3,i>=4,true]);
 a.ok(!lib.memory.some(Boolean));
 P.reveal(s);a.deepEqual(K.library(s).memory,C.history(s).slice(5));
 a.equal(K.library(s).memory.filter(Boolean).length,1);P.forward(s);
 V.push(v,s,'quick');const save=P.dump(s),slots=JSON.stringify(v.data);
 B.transit(h,s,'game');K.open(h,s,'memory');K.act(h,'play');
 const b=h.album;
 a.equal(b.index,i);a.equal(b.lines.at(-1).id,C.ids[i+5]);
 a.equal(b.lines.find(n=>!n.id).text,P.routes[i>>1].replies[i%2][0]);
 a.ok(!b.lines.some(n=>n.choice));
 K.act(h,'autoPlay');for(let j=0;j<20;j++)K.tick(h,9,s.fx);
 a.equal(b.view,'detail');K.act(h,'return');a.equal(h.page,'game');
 a.equal(save,P.dump(s));a.equal(slots,JSON.stringify(v.data));
 a.deepEqual(K.library(copy(s)),K.library(s))
});
test('Playing behind skipped text logs the CG, not the skipped lines',()=>{
 const s=P.create();P.edit(s,'unread',1);
 P.toggle(s,'skip');for(let i=0;i<25;i++)P.tick(s,.16);
 P.select(s,2);P.toggle(s,'skip');for(let i=0;i<25;i++)P.tick(s,.16);
 a.ok(P.ready(s));a.ok(!s.read.has('r2.1'));a.deepEqual(K.library(s).cg,[false,false,true,false]);
 P.back(s,0);a.deepEqual(K.library(copy(s)).cg,[false,false,true,false])
});
test('Older saves recover CG evidence without unlocking the other endings',()=>{
 const raw={episode:P.E.id,version:1,path:['cup'],read:[C.ids[6]],fx:{size:110,unread:1}};
 const s=P.create(raw);
 a.deepEqual(K.library(s).cg,[true,false,false,true]);
 a.ok(V.restore(s,V.demos[4]));P.back(s,0);
 a.deepEqual(K.library(copy(s)).cg,[true,true,false,true]);a.equal(s.fx.size,110);a.equal(s.fx.unread,1);
 a.deepEqual(K.library(s).memory,[false,true,false,false,false,false])
});
test('Six unique endings gate the coda, even across replays, restarts and reloads',()=>{
 let s=P.create();const h=B.make(true);
 for(const i of [5,2,3,5,1,0,1,4]){
  play(s,i);P.reveal(s);s=copy(s);
  a.equal(K.library(s).complete,i===4)
 }
 const before=P.dump(s);B.transit(h,s,'pause');K.open(h,s,'memory');a.equal(h.album.index,6);
 K.act(h,'play');a.equal(h.album.lines.length,12);K.act(h,'prev');a.equal(h.album.line,0);
 K.act(h,'return');B.navigate(h,s,'memory',P);B.navigate(h,s,'leave',P);
 a.equal(h.page,'album');K.act(h,'return');a.equal(h.page,'pause');a.equal(P.dump(s),before)
});
