const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const src=['memory','canvas','shots','theater','gallery','player']
  .map(file=>fs.readFileSync(path.join(__dirname,'../src',file+'.js'),'utf8')).join('\n');
const {Memory:M,makePainter}=Function(src+'\nreturn {Memory,makePainter}')();

// This checks scheduling, independent of the machine's actual rendering speed.
for(const hz of [60,90,120,144])test(hz+' Hz • no idle throttle in either direction',()=>{
 const s=M.create(),step=1000/hz;
 assert.equal(M.needsFrame(s,step,false),false);
 for(const grid of [true,false]){
  M.browse(s,grid);
  let n=0;
  while(M.moving(s)){
   assert.ok(M.needsFrame(s,step,false));
   M.tick(s,1/hz);
   assert.ok(++n<=hz)
  }
  assert.equal(n,Math.ceil(M.switchSeconds*hz));
  assert.equal(s.view,+grid)
 }
});

// Count surface allocations and verify hit targets without requiring a native canvas module.
function scene(){
 const gradient=()=>({addColorStop(){}});
 const art=new Proxy({},{get:()=>({width:1600,height:900})});
 let allocations=0;
 function surface(width,height){
  ++allocations;
  const ctx=new Proxy({globalAlpha:1,createRadialGradient:gradient,createLinearGradient:gradient},
   {get:(o,k)=>o[k]??(()=>{})});
  return {width,height,getContext:()=>ctx}
 }
 const canvas=surface(1600,900),s=M.create(),paint=makePainter(canvas,art,surface);
 const resize=(w,h)=>{canvas.width=w;canvas.height=h;paint(s,w,h)};
 resize(canvas.width,canvas.height);
 return {s,paint,resize,count:()=>allocations}
}
test('idle preparation covers all 12 cells and both endpoints for eight switches',()=>{
 const {s,paint,count}=scene();
 let n=0;
 while(paint.warm())assert.ok(++n<30);
 const ready=count(),original=paint.flightParts(s);
 assert.equal(original.tiles.length,12);
 for(let i=0;i<8;i++){
  M.browse(s);
  const parts=paint.flightParts(s);
  assert.equal(parts.board,original.board);
  assert.equal(parts.detail,original.detail);
  assert.equal(parts.buttons[1].filter(b=>b.id.startsWith('card')).length,12);
  for(let k=0;k<12;k++){
   M.tick(s,M.switchSeconds/11);
   paint(s,1600,900)
  }
  assert.equal(count(),ready)
 }
});
test('bookmark and read changes update the selected cell, preserving other artwork',()=>{
 const {s,paint}=scene();
 M.browse(s,true);M.tick(s,1);
 const before=paint.flightParts(s);
 M.bookmark(s);
 const marked=paint.flightParts(s);
 M.record(s).read=2;
 const read=paint.flightParts(s);
 for(const [x,y] of [[before,marked],[marked,read]]){
  assert.notEqual(x.board,y.board);
  assert.notEqual(x.detail,y.detail);
  assert.equal(x.hero,y.hero);
  assert.equal(x.tiles.filter((t,i)=>t.img!==y.tiles[i].img).length,1)
 }
 assert.match(read.buttons[1].find(b=>b.id==='gridMark').name,/解除/);
 s.fx.glow=false;
 assert.notEqual(paint.flightParts(s).hero,read.hero)
});
test('portrait second page, new selection and filter use the correct destination',()=>{
 const {s,paint,resize}=scene();
 M.browse(s,true);M.tick(s,1);
 const wide=paint.flightParts(s);
 resize(900,1860);
 M.navigate(s,'next',true);
 const page=paint.flightParts(s);
 assert.equal(page.tiles.length,6);
 assert.notEqual(page.board,wide.board);
 assert.equal(page.board.height,1860);
 assert.ok(page.buttons[1].some(b=>b.id==='pageBack'));
 M.focus(s,M.groups[2][3]);
 const last=paint.flightParts(s);
 assert.deepEqual(last.to,last.tiles[5].box);
 M.filter(s,'hero2');
 const filtered=paint.flightParts(s);
 assert.equal(filtered.tiles.length,4);
 assert.deepEqual(filtered.to,filtered.tiles[3].box);
 assert.ok(filtered.to.y+filtered.to.h<1860);
 assert.notEqual(last.board,filtered.board);
 M.filter(s,'star');
 assert.equal(paint.flightParts(s),null);
 M.browse(s,false);
 assert.ok(paint.flightParts(s))
});
test('turning layers and page controls match the settled PC and portrait grids',()=>{
 for(const mobile of [false,true]){
   const {paint,s,resize}=scene(),w=mobile?900:1600,h=mobile?1950:900;
   M.browse(s,true);M.tick(s,1);resize(w,h);
   for(const f of ['all','hero2','hero0','unread']){
    M.filter(s,f);M.tick(s,1);
    let n=0;while(paint.warm())assert.ok(++n<70);
    const count=M.positions(s,mobile).pages;
    for(let i=0;i<count;i++){
     const old=M.positions(s,mobile),j=M.eid(s);
     M.navigate(s,'next',mobile);
     const p=M.positions(s,mobile),layers=paint.pageParts(s,old,j);
     assert.equal(layers.incoming.length,p.items.length);
     assert.equal(layers.outgoing.length,old.items.length);
     const inFlight=paint(s,w,h,true),final=paint(s,w,h);
     assert.deepEqual(inFlight.map(x=>x.id).sort(),final.map(x=>x.id).sort());
     assert.deepEqual(final.filter(x=>/^page\d+$/.test(x.id)).map(x=>x.id),Array.from({length:count},(_,i)=>'page'+i));
     assert.deepEqual(final.filter(x=>x.id.startsWith('card')).map(x=>x.id),p.items.map(j=>'card'+j));
     const buttons=final.filter(x=>x.id.startsWith('page')).sort((a,b)=>a.x-b.x);
     for(const [n,b] of buttons.entries()){
      if(n)assert.ok(buttons[n-1].x+buttons[n-1].w<=b.x+.01);
      assert.ok(b.x>=0&&b.x+b.w<=w&&b.y+b.h<=h)
     }
     assert.ok(layers.incoming.every(({img})=>!layers.outgoing.some(k=>k.img===img)));
    }
   }
 }
});
