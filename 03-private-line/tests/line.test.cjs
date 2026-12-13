const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {Story,Signal,Reel}=Function(['motion','story','demo','sound'].map(n=>fs.readFileSync(path.join(__dirname,'../src',n+'.js'),'utf8')).join('\n')+'\nreturn {Story,Signal,Reel}')();
function call(who,speed=0,s=Story.scene()){
  s.speed=speed;Story.select(s,who);Story.step(s,.33);
  assert.equal(s.fx[who],1);Story.dial(s);assert.equal(s.mode,'dial');
  assert.equal(Story.step(s,Story.speeds[speed][2]),'connect');assert.equal(s.node,'hello');return s
}
function finish(s){assert.equal(s.mode,'end');assert.equal(Story.step(s,2),'return');assert.equal(s.mode,'select')}
function choose(s,i,node){
  assert.equal(s.mode,'call');Story.choose(s,i);
  if(s.mode==='switch'){
    const dur=Story.speeds[s.speed][2]*.46;
    Story.step(s,dur*.5);assert(Math.abs(s.priv-.5)<1e-6);
    assert.equal(Story.step(s,dur*.51),'intimate');assert.equal(s.priv,1)
  }
  if(node!==undefined)assert.equal(s.node,node)
}
for(const [i,h] of Story.crew.entries()){
 test(h.jp+' / both invitations, both responses, all three pacing modes, return call',()=>{
  for(let speed=0;speed<3;speed++)for(let brief of [true,false])for(let pick=0;pick<2;pick++){
    let s=call(i,speed);assert.equal(Story.line(i,'hello',false).text,h.greet);
    if(brief)choose(s,0,'brief');
    choose(s,brief?0:1,'private');choose(s,0,'second');choose(s,pick,'end'+pick);
    assert.equal(Story.line(i,s.node,false).text,h.reply[pick]);assert(!s.known.some(Boolean));
    choose(s,0);finish(s);assert.deepEqual(s.known,[0,1,2].map(k=>i===k));
    call(i,speed,s);assert.equal(s.priv,0);assert.equal(Story.line(i,s.node,s.known[i]).text,h.again);
    choose(s,1,'again');assert.equal(Story.line(i,'again',true).text,h.reunion);
    choose(s,0);finish(s);assert(s.known[i]);
  }
 });
 test(h.jp+' / hanging up and work-only routes never accept invitations',()=>{
   for(const route of [[0,1,0],[],[0],[0,0],[1],[1,0],[1,0,0],[1,0,1]]){
     let s=call(i);
     for(const c of route)choose(s,c);
     Story.stop(s);finish(s);assert.deepEqual(s.known,[false,false,false])
   }
 });
 test(h.jp+' / every message and option fits two-line layout',()=>{
   for(const key of ['hello','brief','private','second','end0','end1','again','bye']){
     for(const known of [true,false]){
       const row=Story.line(i,key,known);assert(row.text.split('\n').length<=2);
       for(const text of row.text.split('\n'))assert(text.length<=24,text);
       for(const opt of row.choices)assert(opt.label.length<=22,opt.label)
     }
   }
 })
}
test('Immediately choosing after hover retains the intended person',()=>{
 const s=Story.scene();Story.select(s,2);Story.step(s,.04);Story.select(s,0);Story.dial(s);Story.select(s,1);
 assert.equal(s.i,0);assert.deepEqual(s.fx,[1,0,0]);Story.choose(s,1);assert.equal(s.node,'hello')
});
test('Fixed-time film includes all three contacts and marks exactly one invitation inside its own instance',()=>{
 let s=Story.scene(),calls=[],cues=[];
 for(let i=1;i<=Reel.length*30;i++){
   Reel.tick(s,i/30-s.t,(key,k)=>{if(key==='dial')calls.push(k);cues.push(Signal.action(s,key))});
   const frame=Reel.at(i/30);
   assert.equal(s.i,frame.i);assert.equal(s.node,frame.node);
   if(frame.mode!==s.mode)assert(['call','select','end','dial','switch'].includes(frame.mode)&&Math.min(s.u,s.age,frame.u,frame.age)<.06)
 }
 assert.deepEqual(calls,[1,0,2]);assert.equal(cues.filter(k=>k==='save').length,1);
 assert(cues.includes('bells'));assert.deepEqual(s.known,[false,true,false]);assert.equal(s.mode,'select');
 assert.deepEqual(Story.scene().known,[false,false,false])
});
test('Telephone motifs are distinct and produce two valid channels',()=>{
 const tones=new Set();
 for(let i=0;i<3;i++){
   let [a,b]=Signal.cue('dial',i,2);
   assert(a.every(Number.isFinite)&&b.every(Number.isFinite));assert.notDeepEqual(a,b);
   tones.add(a[2400]);assert(a.length>Signal.rate*.36)
 }
 assert.equal(tones.size,3)
});
