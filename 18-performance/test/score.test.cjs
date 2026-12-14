const {test}=require('node:test'),assert=require('node:assert/strict');
const A=require('../src/score.js');
const approx=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,a+' != '+b);
for(const [i,d] of A.defaults().entries()){
 const {takes:[a,b],length}=A.pair(i,d);
 test(A.cast[i].en+' / same line, distinct direction',()=>{
  assert.equal(length,8);assert.equal(a.line,b.line);
  assert.ok(a.start<b.start&&a.end<b.end);
  assert.ok(a.look<b.look);assert.notDeepEqual(a.smiles,b.smiles);
  assert.equal(A.validLine(d.line,d.kana),'')
 });
 for(let s of [a,b]){
  test(A.cast[i].en+' / '+s.j+' seek invariant and clean loop',()=>{
   const stamps=[s.focus+.03,s.start+.1,s.end+.7,s.end-.025,0];
   const before=stamps.map(t=>A.pose(s,t,length));
   assert.deepEqual([...stamps].reverse().map(t=>A.pose(s,t,length)).reverse(),before);
   for(let t of [0,length]){
    const p=A.pose(s,t,length);
    for(let key of ['mouth','tilt','closed','gx','gy','x','y','push','light'])approx(p[key],0)
   }
   assert.ok(s.sounds.every(q=>q.t>=0&&q.t<length));
   for(let q of s.seq.filter(x=>x.pause)){
    const t=(q.in+q.out)*.5;
    approx(A.pose(s,t,length).mouth,0)
   }
   assert.equal(A.revealed(s,0),0);assert.equal(A.revealed(s,length),[...s.line].length);
   assert.equal(s.letters.length,[...s.line].length);
   for(let k=1;k<s.letters.length;k++)assert.ok(s.letters[k]>=s.letters[k-1])
  })
 }
}
test('Mio / lettering waits for focus',()=>{
 const s=A.pair(0,A.defaults()[0]).takes[1];
 assert.equal(s.line.slice(0,A.revealed(s,s.focus-.12)),'はい。……');
 assert.equal(s.line.slice(0,A.revealed(s,s.focus)),'はい。……ちゃ');
});
test('Kana / digraph, sokuon, long vowel and pauses',()=>{
 assert.deepEqual(A.parse('キャット、ボール。').map(x=>x.v),[0,-1,4,-1,4,4,2,-1]);
 assert.deepEqual(A.parse('アイウエオ').map(x=>x.v),[0,1,2,3,4])
});
test('Timing edits affect only one take, including its sounds',()=>{
 const d=A.defaults()[0],old=A.pair(0,d);d.takes[1].wait+=.45;
 const next=A.pair(0,d);assert.deepEqual(next.takes[0],old.takes[0]);
 approx(next.takes[1].start-old.takes[1].start,.45);
 approx(next.takes[1].sounds[2].t-old.takes[1].sounds[2].t,.45)
});
test('No gaze and smile controls at zero',()=>{
 const d=A.defaults()[0];d.takes[1].smile=d.takes[1].look=0;
 const a=A.pair(0,d);for(let t=0;t<8;t+=.021){
  const p=A.pose(a.takes[1],t,8);approx(p.light,0);assert.ok(Math.abs(p.gx)<.4)
 }
});
test('Edited lines and extreme waits keep sounds and poses within duration',()=>{
 for(let [i,d] of A.defaults().entries())for(let n of [1,9,86])for(let v of [0,1]){
  d.kana='あ'.repeat(n);d.line='今';
  for(const q of d.takes)for(const [k,range] of Object.entries(A.limits))q[k]=range[v];
  const {takes,length}=A.pair(i,d);
  for(let s of takes){
   assert.ok(s.end+2<length);
   assert.ok(s.sounds.every(q=>q.t>=0&&q.t<length));
   for(let t=0;t<=length;t+=.024){
    const p=A.pose(s,t,length);
    for(let k of ['mouth','closed','light'])assert.ok(p[k]>=0&&p[k]<=1);
    for(let k of ['gx','gy','x','y','tilt','push'])assert.ok(Number.isFinite(p[k]))
   }
  }
 }
});
test('Different punctuation still completes a kanji line',()=>{
 const d=A.defaults()[1];d.line='「今、ここで」';d.kana='いまここで';
 const score=A.pair(1,d);for(let s of score.takes)assert.equal(A.revealed(s,s.end),d.line.length)
});
test('Invalid input is rejected',()=>{
 for(const plain of ['', '  ', 'a'.repeat(58)])assert.ok(A.validLine(plain,'は'));
 for(const kana of ['！！！','漢字','<tag>','っん',' ア '.repeat(88)])assert.ok(A.validLine('テスト',kana));
});
test('JSON round trip preserves every take',()=>{
 const docs=A.defaults();docs[2].takes[1].wait=.42;docs[2].line='セラ';
 assert.deepEqual(A.unpack(A.pack(docs)),docs)
});
test('Reject wrong project, broken JSON, bad keys, range and type',()=>{
 assert.throws(()=>A.unpack('[]'));assert.throws(()=>A.unpack('{"oops"'));
 for(const damage of [a=>a.version++,a=>a.scenes.reverse(),a=>a.scenes[0].takes.pop(),a=>a.scenes[1].takes[0].look=18,a=>a.scenes[2].line={},a=>a.scenes[2].takes[1].pace='1']){
  const file=JSON.parse(A.pack(A.defaults()));damage(file);
  assert.throws(()=>A.unpack(JSON.stringify(file)))
 }
});
