'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const D=require('../src/logic.js'),F=require('../src/graph.js'),seed=require('../scenarios.json');
const stars=()=>D.clone(seed.stars),check=b=>{const r=D.inspect(b);assert.deepEqual(r.errors,[]);return r};
for(const [id,scenes,paths,ends,expected] of [
 ['stars',127,192,24,['mio.confide','mio.wait']],
 ['worldline',22,14,4,['ear','hand']]
]){
 const b=seed[id];
 test(id+' / 全経路と途中の全履歴を独立して再生',()=>{
  const r=check(b);assert.deepEqual(r.warnings,[]);
  assert.equal(r.g.order.length,scenes);assert.equal(r.g.ends.length,ends);
  assert.equal(r.ends.length,paths);
  const plan=F.journeys(r.g).map(x=>JSON.stringify(F.save(x))).sort();
  assert.equal(new Set(plan).size,paths);
  assert.deepEqual(plan,r.ends.map(x=>JSON.stringify(x)).sort());
  for(const [key,records] of r.paths)for(const rec of records){
   const st=F.restore(r.g,rec);assert.equal(st.n.id,key);assert.deepEqual(F.save(st),rec)
  }
 });
 test(id+' / 合流した二つの履歴をJSON経由で復元',()=>{
  const r=check(b),refs=D.refs(b,r);
  const saved=D.importData(JSON.stringify({format:'aster-director/1',book:b,refs}));
  assert.equal(saved.refs[0].at,saved.refs[1].at);
  const g=check(saved.book).g;
  assert.deepEqual(saved.refs.map(rec=>D.branch(g,rec).next.id),expected);
  assert.equal(D.branch(g,{...refs[0],rev:g.rev+1}),null)
 });
 test(id+' / 試遊用の音楽と作中素材はすべて存在する',()=>{
  const m=D.trialAssets(b);
  assert.equal(m.audio.length,1);assert(!m.art.includes('chart'));
  for(const [group,keys] of Object.entries(m))for(const k of keys){
   const file=path.join(__dirname,'..',group,k+(group==='art'?'.webp':'.mp3'));
   assert(fs.statSync(file).size>1024)
  }
  assert(m.art.includes('guests')&&m.art.includes('deck'))
 })
}
test('台詞変更・選択肢並べ替え・両側に場面を挿入しても既存の選択を維持',()=>{
 const b=stars(),r=check(b),refs=D.refs(b,r);
 const n=b.nodes['mio.gift'];n.out.reverse();n.lines[0].text='今夜だけは、聞いてください。';
 const ids=n.out.map((_,i)=>D.insert(b,n.id,i));
 const updated=check(b);assert.equal(updated.ends.length,192);
 for(const prior of r.ends)assert.deepEqual(F.save(F.restore(updated.g,prior)),prior);
 const after=refs.map(s=>D.branch(updated.g,s));
 assert.deepEqual(after.map(v=>v.next.id),['mio.confide','mio.wait']);assert.deepEqual(after.map(v=>v.bond),[2,1]);
 assert.equal(after[0].log[1],'片耳を借りる');
 for(const k of ids)assert(D.remove(b,k));
 assert.equal(check(b).g.order.length,127);
 assert(!ids.includes(D.insert(b,n.id,0)))
});
test('条件変更で使われない経路に警告、既存の記録を勝手に変更しない',()=>{
 const b=stars(),r=check(b),refs=D.refs(b,r),copy=D.clone(refs);
 b.nodes['mio.quiet'].out[0].if.min=8;
 const current=check(b);
 assert(current.warnings.some(x=>x.id==='mio.confide'));
 assert.deepEqual(refs.map(s=>D.branch(current.g,s).next.id),['mio.wait','mio.wait']);
 const old=r.paths.get('mio.confide')[0];assert.equal(D.branch(current.g,old),null);
 assert.deepEqual(refs,copy)
});
test('循環、切れたリンク、重複したID、未入力、無条件の順序を検出',()=>{
 for(const [rule,re] of [
  [b=>b.nodes['mio.gift'].out[0].to=b.start,/循環/],
  [b=>b.nodes['mio.gift'].out[0].to='invalid',/分岐先/],
  [b=>b.nodes['mio.gift'].out[0].id='stay',/重複/],
  [b=>b.nodes['mio.gift'].lines[0].text=' ',/空の台詞/],
  [b=>b.nodes['mio.quiet'].out.reverse(),/最後に/],
  [b=>b.nodes['mio.quiet'].out.pop(),/条件なし/],
  [b=>b.chapters[2].time='27:45',/時刻/]
 ]){
  const b=stars();rule(b);const r=D.inspect(b);
  assert(r.errors.some(x=>re.test(x.msg)),re.source);assert(!r.g)
 }
});
test('未接続の選択肢から新しい結末を作る',()=>{
 const b=stars(),n=b.nodes[b.start];b.nodes={[n.id]:n};n.out=[];n.pick=false;n.end=true;
 assert.equal(check(b).ends.length,1);
 const k=D.insert(b,n.id);assert.equal(check(b).ends[0].at,k);
 n.pick=true;n.out[0].label='待つ';n.out.push({id:'return',to:'',label:'帰る',flag:'',add:0});
 const other=D.insert(b,n.id,1);assert.equal(b.nodes[other].end,true);
 assert.equal(check(b).ends.length,2);assert.equal(D.remove(b,n.id),false)
});
test('読み込み時の形式・範囲・画像・キーを検証する',()=>{
 const source={format:'aster-director/1',book:stars(),refs:[null,null]};
 for(const x of [{...source,format:'other'},{...source,refs:[{}]}])assert.throws(()=>D.importData(JSON.stringify(x)));
 assert.throws(()=>D.importData('{"__proto__":{}}'));
 for(const change of [{pic:'constructor'},{pic:['mio']},{zoom:500},{id:'x"/>'},{lines:[]}]){
  const b=stars();Object.assign(b.nodes['mio.gift'],change);assert(!D.shape(b))
 }
});
test('話者や章の時間・位置の編集は物語の経路に影響しない',()=>{
 const b=stars(),r=check(b);
 Object.assign(b.chapters[3],{time:'04:41',place:'観測デッキ北',x:580,y:-312});
 Object.assign(b.nodes['mio.gift'].lines[0],{actor:'me',text:'<灯り> & "星"'});
 const next=check(b);assert.deepEqual(r.ends,next.ends);
 assert(next.warnings.some(x=>x.msg.includes('時刻')))
});

