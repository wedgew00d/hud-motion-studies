const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {P,V,C,K,B}=Function(['radio','player','archive','hub','chronicle','keeps'].map(k=>fs.readFileSync(path.join(__dirname,'../src',k+'.js'),'utf8')).join('\n')+'\nreturn {P:Player,V:Vault,C:Chronicle,K:Keeps,B:Nexus}')();
test('Second script and cast, independent read state / all paths and coda',()=>{
 const main=require('../src/player'),other=main.create();
 main.reveal(other);
 const s=P.create(JSON.parse(main.dump(other))),v=V.fresh(),h=B.make();
 a.equal(s.read.size,0);a.notEqual(P.E.title,main.E.title);
 a.equal(V.check(require('../src/archive').capture(other)),null);
 a.equal(C.ids.length,11);a.ok(P.cast.slice(0,3).every((p,i)=>p.name!==main.cast[i].name));
 for(let j=0;j<6;j++){
   P.reset(s);B.transit(h,s,'game');
   for(let i=0;i<40&&!s.over;i++){
    P.reveal(s);
    if(P.ready(s)){
     V.push(v,s,'quick');a.ok(V.restore(s,V.current({...v,page:6,sel:0})));P.select(s,P.node(s).id==='call'?j>>1:j%2)
    }else P.forward(s)
   }
   a.equal(P.node(s).id,C.ids[5+j]);a.equal(K.script(j).at(-1).end,P.node(s).end);
   C.enter(h,s);a.equal(h.map.index,5+j);C.back(h,s);
   K.open(h,s,'cg');a.ok(h.album.cards[j>>1].open);K.act(h,'return')
 }
 K.open(h,s,'memory');K.act(h,'play');a.equal(h.album.lines.length,4)
});
