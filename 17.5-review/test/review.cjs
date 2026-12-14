'use strict';
const {test}=require('node:test'),a=require('node:assert/strict');
const D=require('../src/logic.js'),R=require('../src/review.js');
const {stars:s,worldline:w}=require('../scenarios.json');
const bundle=()=>{
 const {b,notes}=R.sample(s);
 return R.packageData(b,D.refs(s,D.inspect(s)),s,notes)
};
for(const book of [s,w])test(book.id+' / 無編集の原稿で差分・経路変化なし',()=>{
 const r=R.inspect(book,D.clone(book));a.deepEqual(r.blocks,[]);a.equal(r.fx.different,0);a.deepEqual(r.fx.scenes,[]);a.deepEqual(r.fx.rerouted,[])
});
test('親密度の変更で結末数が同じでも失った返事を特定する',()=>{
 const {book:b,notes}=bundle(),r=R.inspect(s,b);
 a.equal(r.left.ends.length,192);a.equal(r.right.ends.length,192);
 a.equal(r.fx.different,0);a.equal(r.fx.ending.length,0);
 a.deepEqual(r.fx.lost.map(x=>x.id),['mio.confide']);
 const ex=r.fx.rerouted[0];a.equal(ex.id,'mio.quiet');a.equal(ex.count,1);
 a.equal(ex.before,'mio.confide');a.equal(ex.after,'mio.wait');
 a.deepEqual(ex.old.answers,ex.now.answers);
 a.equal(R.see(s,ex.old),'水瀬 澪 → 片耳を借りる → 二人の笑い声');
 a.equal(R.noteKeys(notes).length,3);a.equal(s.nodes['mio.quiet'].out[0].if.min,2)
});
test('台詞差し替えと選択肢の並べ替えを検出。到達性は変わらない',()=>{
 const b=D.clone(s);b.nodes['mio.gift'].out.reverse();b.nodes['mio.gift'].lines[0].text='星がきれい。';
 const r=R.inspect(s,b);
 a.equal(r.blocks.length,1);a.deepEqual(r.blocks[0].rows.map(x=>x[0]),['台詞 [l0]','分岐の順序']);
 a.equal(r.fx.different,0);a.equal(r.fx.scenes.length,0)
});
test('同数の経路が別の結末に進む場合も判別',()=>{
 const b=D.clone(s);const [p,q]=b.nodes['mio.last'].out;[p.to,q.to]=[q.to,p.to];
 const r=R.inspect(s,b);a(r.fx.different>0);a.equal(r.fx.ending.length,2);
 a.equal(r.left.ends.length,r.right.ends.length)
});
test('フラグの付与を変更し、到達不能な結末と経路減少を検出',()=>{
 const b=D.clone(s);b.nodes['mio.gift'].out[0].flag='changed';
 const r=R.inspect(s,b);
 a(r.fx.lost.some(x=>x.id==='mio.ending.secret'&&x.end));a(r.right.ends.length<192);
 a(r.fx.different>0);a(r.blocks[0].rows[0][2].includes('changed'))
});
test('場面の追加・削除、章、カメラ、台詞ID、話者をまとめて比較',()=>{
 const b=D.clone(w);const key=D.insert(b,'lamp');b.chapters[0].place='星の岬';b.nodes.lamp.pan=15;b.nodes.lamp.lines[0].actor='me';b.nodes.lamp.lines.reverse();
 const r=R.inspect(w,b),ids=r.blocks.map(v=>v.id);
 a(ids.includes(key));a(ids.includes('lamp'));a(ids.includes(null));
 a.equal(r.fx.added[0].id,key);a.equal(r.fx.different,0);
 a(R.inspect(b,w).blocks.find(v=>v.id===key).rows[0][0]==='場面削除')
});
test('未接続は影響ゼロとして扱わない。メモと台本は復元可能',()=>{
 const v=bundle();v.book.nodes['mio.gift'].out[0].to='';
 const r=R.inspect(v.base,v.book);a.equal(r.fx,null);a(r.right.errors.length>0);
 a.match(R.markdown(v.base,v.book,v.notes,r),/未判定/);a.deepEqual(R.unpack(JSON.stringify(v)),v)
});
test('確定後の変更と取り消し・章の変更を区別',()=>{
 const v=bundle(),id='mio.ask.look',n=v.book.nodes[id],m=v.notes[id];
 a.equal(R.status(m,v.book,id),'ok');n.zoom++;a.equal(R.status(m,v.book,id),'again');
 n.zoom--;a.equal(R.status(m,v.book,id),'ok');v.book.chapters[n.ch].time='23:22';a.equal(R.status(m,v.book,id),'again')
});
test('レビュー一式とDIRECTOR形式は別々に復元できる',()=>{
 const v=bundle();a.deepEqual(R.unpack(JSON.stringify(v)),v);
 const script={format:'aster-director/1',book:v.book,refs:v.refs};
 a.deepEqual(D.importData(JSON.stringify(script)),script);
 a.throws(()=>R.unpack(JSON.stringify(script)));a.throws(()=>D.importData(JSON.stringify(v)));
 const {book,base}=v;book.title='修正';a.notEqual(book.title,base.title)
});
test('不正なタグ・台本の別作品混入・無効なメモのキーを拒否',()=>{
 for(const f of [v=>v.base=w,v=>v.notes['mio.gift'].comments[0].tag='foo',v=>v.notes['bad"<>']=R.note(),v=>v.notes.toString=R.note(),v=>v.notes['mio.gift'].star='1']){
  const v=bundle();f(v);a.throws(()=>R.unpack(JSON.stringify(v)))
 }
});
test('依頼書に記録時の文、修正後の文、複数メモと選択順を保持',()=>{
 const v=bundle(),id='mio.gift',m=v.notes[id];
 m.comments.push({...m.comments[0],text:'ここは光を落とす',tag:'演出・音',history:['水瀬 澪 [mio]']});
 v.book.nodes[id].lines[0].text='目を閉じてみて。';
 const r=R.inspect(v.base,v.book),md=R.markdown(v.base,v.book,v.notes,r,true);
 for(const s of ['練習用','ここは光を落とす','「もう少し」の前で一拍','目を閉じてみて。','水瀬 澪 [mio]','お気に入り','到達不可','打ち明け話','親密度 ≥ 3','[mio.gift]'])a(md.includes(s),s)
});
test('場面の削除後もメモを取り違えない',()=>{
 const v=bundle(),id='mio.ask.look';a(D.remove(v.book,id));
 a.equal(R.status(v.notes[id],v.book,id),'again');
 const md=R.markdown(v.base,v.book,v.notes,R.inspect(v.base,v.book));
 a.match(md,/現在稿にはこの場面がありません/);a.match(md,/該当台詞なし/)
});

