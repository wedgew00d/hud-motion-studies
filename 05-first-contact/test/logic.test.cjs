const {test}=require('node:test'),assert=require('node:assert/strict');
const D=Function(require('node:fs').readFileSync(require('node:path').join(__dirname,'../src/director.js'),'utf8')+'\nreturn Director')();
test('Same 5.75 s landing on every timeline',()=>{
 for(let i=0;i<4;i++){
  let prev=0;
  for(let frame=0;frame<=216;frame++){
    const t=frame/24,q=D.timing(i,t);
    assert(q.reveal>=prev&&q.reveal<=1);prev=q.reveal;
    assert.equal(q.ready,t>=5.75);
    if(q.ready){assert.equal(q.contact,1);assert.equal(q.reveal,1)}
  }
 }
});
test('Start skips unfinished title, then opens and closes private channel',()=>{
 for(let i=0;i<4;i++){
  let d=D.deck();d.select(i);d.start();assert.equal(d.p.t,5.75);assert.equal(d.p.signal,-1);
  d.start();d.advance(3);assert.equal(d.p.signal,3);
  d.advance(11);assert.equal(d.p.signal,6.5);assert.equal(d.p.mode,'pause');
  d.start();assert.equal(d.p.signal,-1);assert.equal(d.p.i,i)
 }
});
test('Four-up selection keeps time and pause after the opening and in the idle animation',()=>{
 for(let t of [1.34,7.73,14.87]){
  let d=D.deck();d.advance(t);d.toggle();d.compare();d.advance(.5);
  assert.equal(d.p.t,t);d.select(3,false,true);
  assert.equal(d.p.t,t);assert.equal(d.p.mode,'pause');assert.equal(d.p.quad,false);
  d.toggle();d.advance(.4);assert(d.p.t>t)
 }
});
test('Reel carries between modes and holds final frame at any playback speed',()=>{
 for(let speed of [1,.5,.25]){
  let d=D.deck();d.p.speed=speed;d.reel();d.advance(20/speed);assert.equal(d.p.i,2);assert.equal(d.p.t,2);
  d.advance(19/speed);assert.equal(d.p.i,3);assert.equal(d.p.t,9);assert.equal(d.p.roll,false);assert.equal(d.p.mode,'pause')
 }
});
test('Switches cancel transition state and invalid keys are ignored',()=>{
 const d=D.deck();d.seek(7);d.start();d.select(2);
 assert.equal(d.p.signal,-1);d.select(6);assert.equal(d.p.i,2);d.seek(15);assert.equal(d.p.t,9);d.seek(-2);assert.equal(d.p.t,0);
 d.reel();d.start();assert.equal(d.p.roll,false);d.start();d.compare();assert.equal(d.p.signal,-1)
});
test('Reduced motion loads the settled title with no advancing clock',()=>{
 const d=D.deck(true);d.advance(.3);assert.equal(d.p.t,7);assert.equal(d.p.mode,'pause');
 assert.equal(D.timing(0,.02,false).reveal,1);assert(D.words.at(-1)[1]<D.arrival)
});
