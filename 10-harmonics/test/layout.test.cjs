const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {createCanvas}=require('@napi-rs/canvas');
const {Tune:M,makeScene}=Function(['model','scene','panel'].map(k=>fs.readFileSync(path.join(__dirname,'../src',k+'.js'),'utf8')).join('\n')+'\nreturn {Tune,makeScene}')();
const art={};for(const h of M.people){art[h.id]=createCanvas(160,90);art[h.id+'-b']=createCanvas(40,40)}
for(const [w,h] of [[1600,900],[900,1700],[900,1950],[900,2080]]){
 const paint=makeScene(createCanvas(w/4,h/4),art,createCanvas);
 for(const u of [0,1,2,3,4,5])test(w+'x'+h+' / '+(M.tabs[u]?.title||['full','still'][u-4]),()=>{
  const s=M.create();M.category(s,Math.min(3,u));M.change(s,0);if(u===4)s.full=true;
  if(u===5)M.edit(s,'motion',0);M.tick(s,.18);
  const hits=paint(s,w,h),ids=new Set(hits.map(v=>v.id));
  a.equal(hits.length,ids.size);
  for(const v of ['replay','pause','line','next','prev','mute','fs','person0','person1','person2','view'])a.ok(ids.has(v));
  a.equal(ids.has('save'),u!==4);a.equal(ids.has('advance'),u===4);
  a.equal(ids.has('particles'),u===3);
  for(const [i,v] of hits.entries()){
   a.ok(v.label);a.ok(v.x>=0&&v.y>=0&&v.w>0&&v.h>0&&v.x+v.w<=w&&v.y+v.h<=h,v.id);
   for(const b of hits.slice(0,i))a.ok(v.x+v.w<=b.x||b.x+b.w<=v.x||v.y+v.h<=b.y||b.y+b.h<=v.y,v.id+' overlaps '+b.id)
  }
  s.compare=true;M.tick(s,1);
  const after=paint(s,w,h);
  if(u!==5)a.deepEqual(after.map(h=>h.id),hits.map(h=>h.id))
 })
}
