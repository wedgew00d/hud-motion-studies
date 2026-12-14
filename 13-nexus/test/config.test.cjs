const test=require('node:test'),assert=require('node:assert/strict');
const render=require('../tools/modes.cjs');
test('Both unread skip buttons stay distinct from AUTO and save at phone and desktop sizes',async()=>{
 const {M,p,draw}=await render('config',320,180);
 M.tick(p,1);
 for(const [w,h] of [[1600,900],[900,1700],[900,1890],[900,2080]]){
  for(const enabled of [1,0]){
   M.edit(p,'unread',enabled);M.tick(p,.5);
   const hits=draw(p,w,h);
   for(const value of [0,1]){
    const b=hits.find(e=>e.id==='unread-'+value);
    assert.equal(b.key,'unread');assert.equal(b.choice,value);
    assert.ok(b.x>=0&&b.y>=0&&b.w>24&&b.h>24&&b.x+b.w<=w+.01&&b.y+b.h<=h+.01);
    for(const v of hits)if(b!==v)assert.ok(v.x+v.w<=b.x+.01||v.y+v.h<=b.y+.01||b.x+b.w<=v.x+.01||b.y+b.h<=v.y+.01,b.id+' overlaps '+v.id+' at '+w+'x'+h);
   }
   assert.equal(JSON.parse(M.save(p)).prefs.unread,enabled)
  }
 }
});
