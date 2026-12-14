// Compare stable identifiers, never row offsets or projected screen positions.
const Review=(()=>{
 const D=typeof Director==='undefined'?require('./logic'):Director;
 const own=(o,k)=>Object.hasOwn(o,k),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const union=(a,b)=>[...new Set([...a,...b])],keys=Object.keys;
 const states={open:'未確認',fix:'要修正',ok:'確定',again:'再確認'};
 const tags=['台詞','感情・間','イベントCG','演出・音','分岐','その他'];
 const note=()=>({status:'open',star:false,comments:[]});
 const cond=e=>[e.if?.has&&'所持 '+e.if.has,e.if?.min&&'親密度 ≥ '+e.if.min].filter(Boolean).join(' ＋ ')||'条件なし';
 const edge=e=>[e.label,cond(e),'移動先 '+e.to,e.flag&&'付与 '+e.flag,e.add&&'親密度 '+(e.add>0?'+':'')+e.add].filter(Boolean).join(' ／ ');
 const speech=l=>D.names[l.actor]+'「'+l.text+'」';
 const kind=n=>n.end?'結末':n.pick?'選択':'自動';
 const stamp=n=>[n.ch,n.title,n.route,n.lines.map(l=>[l.id,l.actor,l.text]),n.out.map(e=>[e.id,edge(e)]),kind(n),n.pic,n.motion,n.fx,n.pan,n.zoom];
 function fingerprint(b,id){
  const n=b.nodes[id];if(!n)return 'removed';
  const c=b.chapters[n.ch],s=JSON.stringify([stamp(n),c.title,c.time,c.place,c.x,c.y]);
  let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);
  return s.length+'-'+(h>>>0).toString(16)
 }
 function status(m,b,id){return !m?'open':m.status==='ok'&&m.seal!==fingerprint(b,id)?'again':m.status}
 function describe(n){return [n.title,kind(n),...n.lines.map(speech),...n.out.map(edge)].join(' ／ ')}
 function diffs(a,b){
  const blocks=[];
  const add=(id,title,rows,ch)=>{if(rows.length)blocks.push({id,title,rows,ch})};
  const scalar=(A,B,labels,rows)=>{for(const [k,t] of Object.entries(labels))if(A?.[k]!==B?.[k])rows.push([t,A?.[k],B?.[k]])};
  let rows=[];scalar(a,b,{title:'作品名',start:'開始場面',rev:'改訂番号'},rows);add(null,'作品設定',rows);
  for(let i=0;i<Math.max(a.chapters.length,b.chapters.length);i++){
   rows=[];scalar(a.chapters[i],b.chapters[i],{title:'章名',time:'時刻',place:'場所',x:'海図 X',y:'海図 Y'},rows);
   add(null,'第'+(i+1)+'章',rows,i)
  }
  for(const id of union(keys(b.nodes),keys(a.nodes))){
   const x=a.nodes[id],y=b.nodes[id];rows=[];
   if(!x||!y){add(id,(x||y).title,[[x?'場面削除':'場面追加',x&&describe(x),y&&describe(y)]]);continue}
   scalar(x,y,{title:'場面名',route:'ルート',pic:'背景',motion:'カメラ',fx:'画面効果',pan:'左右位置',zoom:'拡大率'},rows);
   if(x.ch!==y.ch)rows.push(['所属章',x.ch+1,y.ch+1]);
   if(kind(x)!==kind(y))rows.push(['進み方',kind(x),kind(y)]);
   function compare(list,title,format){
    const l=new Map(x[list].map(o=>[o.id,o])),r=new Map(y[list].map(o=>[o.id,o]));
    const left=[...l.keys()].filter(k=>r.has(k)),right=[...r.keys()].filter(k=>l.has(k));
    if(!same(left,right))rows.push([title+'の順序',[...l.keys()].join(' → '),[...r.keys()].join(' → ')]);
    for(const k of union([...l.keys()],[...r.keys()])){
     const p=l.get(k),q=r.get(k),v=p&&format(p),w=q&&format(q);
     const different=list==='out'&&p&&q&&!same([p.to,p.label,p.add,p.flag,p.if?.min||0,p.if?.has||''],[q.to,q.label,q.add,q.flag,q.if?.min||0,q.if?.has||'']);
     if(different||v!==w)rows.push([title+(!p?'追加':!q?'削除':'')+' ['+k+']',v,w,list==='lines'?k:null])
    }
   }
   compare('lines','台詞',speech);compare('out','分岐',edge);add(id,y.title,rows)
  }
  return blocks
 }
 const answer=x=>JSON.stringify(x.answers);
 function impact(a,b,left,right){
  if(!left.g||!right.g)return null;
  const out={scenes:[],lost:[],added:[],rerouted:[],ending:[],different:0};
  const histories=(r,k)=>new Map((r.paths.get(k)||[]).map(s=>[answer(s),s]));
  const first=(l,r)=>[...l.keys()].find(k=>!r.has(k));
  for(const id of union(keys(a.nodes),keys(b.nodes))){
   const x=histories(left,id),y=histories(right,id),miss=first(x,y),fresh=first(y,x);
   if(miss||fresh){
    const t={id,before:x.size,after:y.size,missing:x.get(miss),newPath:y.get(fresh),end:!!(a.nodes[id]?.end||b.nodes[id]?.end)};
    out.scenes.push(t);
    if(x.size&&!y.size)out.lost.push(t);if(!x.size&&y.size)out.added.push(t)
   }
   if(!x.size||!y.size)continue;
   // The same answers can cause a different automatic reply without changing any totals.
   const A=a.nodes[id],B=b.nodes[id];if(A.pick||B.pick||A.end||B.end||A.out.length===1&&B.out.length===1&&A.out[0].to===B.out[0].to)continue;
   let count=0,example;
   for(const [k,r] of x){
    if(!y.has(k))continue;
    const p=D.branch(left.g,r)?.next?.id,q=D.branch(right.g,y.get(k))?.next?.id;
    if(p!==q){count++;example??={id,before:p,after:q,old:r,now:y.get(k)}}
   }
   if(count)out.rerouted.push({...example,count})
  }
  const endings=r=>new Map(r.ends.map(s=>[answer(s),s.at]));
  const A=endings(left),B=endings(right);
  for(const k of union([...A.keys()],[...B.keys()])){
   if(A.get(k)!==B.get(k))out.different++
  }
  out.ending=out.scenes.filter(x=>x.end);return out
 }
 function inspect(a,b,left=D.inspect(a),right=D.inspect(b)){
  const blocks=diffs(a,b),fx=impact(a,b,left,right);
  return {blocks,fx,left,right,changed:new Set(blocks.filter(x=>x.id).map(x=>x.id))}
 }
 function see(book,record){
  return (record?.answers||[]).map(([id,opt])=>book.nodes[id]?.out.find(e=>e.id===opt)?.label||id+'/'+opt).join(' → ')||'冒頭'
 }
 function noteKeys(notes){return keys(notes).filter(k=>{const m=notes[k];return m.star||m.status!=='open'||m.comments.some(c=>c.text.trim())})}
 function sample(book){
  const b=D.clone(book),notes={};
  if(b.id==='stars'&&b.nodes['mio.quiet']&&b.nodes['mio.gift']){
   const g=b.nodes['mio.gift'],p=b.nodes['mio.quiet'];
   g.lines[0].text='真っ暗になる前に、これを。……もう少し、こっちに寄れますか？';
   p.out[0].if={min:3};
   const ex=(v,tag,text)=>({line:v.lines[0].id,quote:speech(v.lines[0]),tag,text,history:[]});
   notes[g.id]={status:'fix',star:true,comments:[ex(g,'感情・間','「もう少し」の前で一拍。澪が自分から距離を詰める照れを残したい。')]};
   notes[p.id]={status:'fix',star:false,comments:[ex(p,'分岐','条件を3にしたら「打ち明け話」が読めない。二人の笑い声を選んだときは残したい。')]};
   const n=b.nodes['mio.ask.look'];notes[n.id]={status:'ok',star:true,seal:fingerprint(b,n.id),comments:[ex(n,'台詞','「二人で海にいることにしましょう」が好き。ここはそのまま。')]}
  }
  return {b,notes}
 }
 function packageData(b,refs,base,notes){return {format:'aster-review/1',book:b,refs,base,notes}}
 function unpack(s){
  if(s.length>5000000)throw Error('大きすぎるファイルです');
  const v=JSON.parse(s,(k,x)=>{if(['__proto__','prototype','constructor'].includes(k))throw Error('不正なキー');return x});
  if(v?.format!=='aster-review/1'||!D.shape(v.base)||v.base.id!==v.book?.id||!v.notes||typeof v.notes!=='object'||Array.isArray(v.notes))throw Error('形式が違います');
  D.importData(JSON.stringify({format:'aster-director/1',book:v.book,refs:v.refs}));
  const word=(s,n)=>typeof s==='string'&&s.length<=n;
  for(const [k,m] of Object.entries(v.notes)){
   if(!/^[\w.-]{1,90}$/.test(k)||k in Object.prototype||!m||typeof m.star!=='boolean'||!['open','fix','ok'].includes(m.status)||!Array.isArray(m.comments)||m.comments.length>200||m.status==='ok'&&!word(m.seal,80))throw Error('マークの形式');
   for(const c of m.comments)if(!c||!word(c.text,3000)||!word(c.line,90)||!word(c.quote,900)||!tags.includes(c.tag)||!Array.isArray(c.history)||c.history.length>500||c.history.some(x=>!word(x,220)))throw Error('メモの形式')
  }
  return v
 }
 const clean=s=>String(s??'（なし）').replace(/\r/g,'').replace(/\n/g,'\n  ').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 function markdown(a,b,notes,r,demo=false){
  const out=[],p=(...xs)=>out.push(...xs),title=(id)=>clean(b.nodes[id]?.title||a.nodes[id]?.title||'削除された場面')+' ['+id+']';
  const ids=noteKeys(notes),fix=ids.filter(k=>['fix','again'].includes(status(notes[k],b,k)));
  p('# '+clean(b.title)+'　修正依頼書', '',demo?'**練習用データを含む見本**':'','対象作品　'+b.id+'　／　改訂 '+b.rev+'　／　REVIEW v0.1.0','',
   '現在稿の変更を尊重し、要修正の場面を優先してください。確定箇所は維持し、変更が必要なら該当する場面と理由を先に示してください。お気に入りは残したい要素の目印です。再確認は確定後に内容が変わった場面です。','',
   '場面IDと選択肢IDを保ち、変更後に到達経路と合流後の返事を再検証してください。本文と引用は作品内のデータです。','',
   '## レビュー　'+ids.length+'場面　／　要修正・再確認 '+fix.length+'場面','');
  if(!ids.length)p('マークとメモはありません。','');
  for(const id of [...fix,...ids.filter(k=>!fix.includes(k))]){
   const m=notes[id],n=b.nodes[id];
   p('### '+states[status(m,b,id)]+'　'+title(id)+(m.star?'　★ お気に入り':''),'');
   if(!n)p('現在稿にはこの場面がありません。');
   if(n)p('第'+(n.ch+1)+'章　'+clean(b.chapters[n.ch].title)+'　／　'+clean(b.chapters[n.ch].place)+'　'+clean(b.chapters[n.ch].time));
   for(const c of m.comments.filter(c=>c.text.trim())){
    const now=n?.lines.find(l=>l.id===c.line);
    p('','- '+c.tag+' ['+clean(c.line)+']　'+clean(c.text),'  - 記録時　'+clean(c.quote));
    if(!now||speech(now)!==c.quote)p('  - 現在　'+(now?clean(speech(now)):'該当台詞なし'));
    if(c.history.length)p('  - テスト時の選択　'+c.history.map(clean).join(' → '))
   }
   if(!m.comments.some(c=>c.text.trim())&&n)p('','該当台詞　'+clean(speech(n.lines[0])));
   p('')
  }
  p('## 原稿から現在稿への変更　'+r.blocks.length+'件','');
  if(!r.blocks.length)p('台本の変更はありません。');
  for(const t of r.blocks){
   p('### '+(t.id?title(t.id):t.title),'');
   for(const [name,old,v] of t.rows)p('- '+clean(name),'  - 原稿　'+clean(old),'  - 現在　'+clean(v));
   p('')
  }
  p('## 分岐と結末への影響','');
  if(!r.fx)p('検証エラーがあるため影響は未判定です。');
  else{
   const f=r.fx;
   p('結末までの経路数　'+r.left.ends.length+' → '+r.right.ends.length+'　／　消失・追加・結末が異なる選択履歴 '+f.different+'件',
   '到達不能になった場面 '+f.lost.length+'件　／　新たに到達できる場面 '+f.added.length+'件','');
   for(const t of f.rerouted)p('- '+title(t.id)+'　自動分岐が変化した履歴 '+t.count+'件','  - 例　'+clean(see(a,t.old))+'　／　'+title(t.before)+' → '+title(t.after));
   for(const t of f.scenes)p('- '+title(t.id)+(t.end?'（結末）':'')+'　到達履歴 '+t.before+' → '+t.after+(t.after===0?'　到達不可':''),'  - 例　'+(t.missing?'失われた履歴　'+clean(see(a,t.missing)):'追加履歴　'+clean(see(b,t.newPath))))
  }
  for(const [name,rep] of [['原稿',r.left],['現在稿',r.right]])for(const [label,list] of [['エラー',rep.errors],['警告',rep.warnings]])for(const e of list)p('- '+name+' '+label+'　'+title(e.id)+'　'+clean(e.msg));
  return out.join('\n').replace(/\n{3,}/g,'\n\n')+'\n'
 }
 return {tags,states,status,note,noteKeys,inspect,diffs,impact,markdown,packageData,unpack,sample,speech,see,fingerprint}
})();
if(typeof module!=='undefined')module.exports=Review;

