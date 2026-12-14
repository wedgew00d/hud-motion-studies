// Integrated with the editor in app.js. Shared selection, undo buffer and play state.
let intake='',commentIndex=0,commentKey='',lastReport=null,lastBase=null,lastView='';
const markFor=id=>notes[id]||R.note(),ensure=id=>notes[id]??=R.note();
const hasText=c=>!!c.text.trim();
const markState=id=>R.status(notes[id],b,id);
const filterNames={route:'選択中の人物',all:'全シーン',fix:'要修正',ok:'確定',again:'再確認',star:'お気に入り',memo:'メモあり',changed:'変更あり',open:'未確認'};
function matches(k,id){
 const m=markFor(id);
 return k==='all'||k==='route'||(k==='changed'?delta.changed.has(id):k==='star'?m.star:k==='memo'?m.comments.some(hasText):markState(id)===k)
}
function marks(id){
 const m=markFor(id),k=markState(id);
 return '<span class="marks">'+(m.star?I('star',14):'')+(m.comments.some(hasText)?I('msg',13):'')+(k==='open'?'':'<b class="'+k+'">'+R.states[k]+'</b>')+(delta.changed.has(id)?'<u title="変更あり"></u>':'')+'</span>'
}
const changedLines=()=>delta.blocks.reduce((n,t)=>n+t.rows.length,0);
function noteCount(){return Object.values(notes).reduce((n,m)=>n+m.comments.filter(hasText).length,0)}
function updateDelta(){
 if(lastReport!==report||lastBase!==baseline){
  delta=R.inspect(base,b,baseline,report);lastReport=report;lastBase=baseline
 }
 const mode=$('filter').value||'route',entries=Object.keys(b.nodes);
 $('filter').innerHTML=options(Object.fromEntries(Object.entries(filterNames).map(([k,s])=>[k,k==='route'?(b.id==='stars'?'人物別に表示':'物語の順に表示'):s+'　'+entries.filter(id=>matches(k,id)).length])),mode);
 $('example').textContent=demo?'見本を終了':'見本を試す';$('example').classList.toggle('on',demo);
 document.body.classList.toggle('demo',demo);
 countDesk()
}
function countDesk(){
 const f=delta.fx,imp=f?new Set([...f.scenes,...f.rerouted].map(t=>t.id)).size:'—';
 const nums={diff:changedLines(),impact:imp,log:noteCount()};
 for(const el of all('#deskTabs button')){
  const k=el.dataset.view;
  if(el.querySelector('em'))el.querySelector('em').textContent=nums[k];
  el.classList.toggle('sel',view===k);el.classList.toggle('attention',k==='impact'&&(!f||!!f.lost.length))
 }
 const stat=$('reportStatus');
 stat.textContent=(demo?'練習用　／　':'')+'変更 '+nums.diff+'　要修正 '+Object.keys(notes).filter(k=>markState(k)==='fix').length+'　メモ '+nums.log;
 $('brief').classList.toggle('noted',!!nums.log)
}
function goReview(id,ln,which='review'){
 if(!Object.hasOwn(b.nodes,id))return;
 tab=which;view='line';$('filter').value='route';
 select(id,Math.max(0,b.nodes[id].lines.findIndex(q=>q.id===ln)),false);
 if(which!=='review')page('edit')
}
function setVerdict(id,k){
 const m=ensure(id);
 m.status=k;if(k==='ok')m.seal=R.fingerprint(b,id);else delete m.seal
}
function verdictUI(id){
 const k=markState(id);
 return '<div class="verdict">'+['open','fix','ok'].map(s=>'<button class="'+s+'" data-verdict="'+s+'" aria-pressed="'+(k===s)+'">'+(s==='open'?'':I(s==='fix'?'warn':'check',15))+R.states[s]+'</button>').join('')+'</div>'+(k==='again'?'<p class="warn">確定後に変更されました。内容を再確認してください。</p>':'')
}
function favUI(id){
 const m=markFor(id);
 return '<button class="heart" aria-pressed="'+m.star+'" aria-label="お気に入り" title="お気に入り">'+I('star',21)+'</button>'
}
function bindMarks(host,id,commit){
 for(const el of all('[data-verdict]',host))el.onclick=()=>commit(()=>setVerdict(id,el.dataset.verdict));
 host.querySelector('.heart').onclick=()=>commit(()=>{const m=ensure(id);m.star=!m.star})
}
function makeComment(n,i,st){
 const line=n.lines[i];
 return {line:line.id,quote:R.speech(line),tag:'台詞',text:'',history:st?st.trail.filter(x=>x.n.pick).map(x=>x.e.label+' ['+x.e.id+']'):[]}
}
function side(host){
 const n=cur(),m=markFor(key),idx=key+'/'+n.lines[row].id;
 if(idx!==commentKey){commentKey=idx;commentIndex=m.comments.findIndex(c=>c.line===n.lines[row].id)}
 const active=m.comments[commentIndex],c=active||makeComment(n,row),lineNum=n.lines.findIndex(l=>l.id===c.line);
 const snap=active&&R.speech(n.lines[row])!==c.quote;
 const next=Object.keys(b.nodes).filter(id=>['fix','again'].includes(markState(id)));
 let content='<div class="sceneInfo"><div><small>'+(demo?'見本　／　':'')+'CH '+N(n.ch+1)+'　·　'+E(n.id)+'</small><h3>'+E(n.title)+'</h3></div>'+favUI(key)+'</div>'+verdictUI(key);
 content+='<div class="row memoHead">'+I('msg',17)+'<strong>フィードバック</strong><span class="push"></span><button id="newComment" title="別のメモを追加">'+I('plus',16)+'追加</button></div>';
 if(m.comments.length&&(m.comments.length>1||!active)){
  content+='<div class="commentPick">'+m.comments.map((c,i)=>'<button data-mem="'+i+'" class="'+(i===commentIndex?'sel':'')+'">'+N(i+1)+' '+E(c.tag)+'</button>').join('')+(!active?'<small>新規</small>':'')+'</div>'
 }
 content+='<div class="memoMeta"><select aria-label="メモの分類" id="tag">'+options(Object.fromEntries(R.tags.map(s=>[s,s])),c.tag)+'</select><small>台詞 '+(lineNum<0?'削除済み':N(lineNum+1))+'</small></div>';
 content+='<textarea id="memo" aria-label="フィードバック" maxlength="3000" rows="5" placeholder="ここで一拍置いてほしい、など…">'+E(c.text)+'</textarea>';
 if(snap)content+='<details class="oldQuote"><summary>記録時の台詞を確認</summary><p>'+E(c.quote)+'</p></details>';
 if(active?.history.length)content+='<p class="historyTag">試遊時　'+E(c.history.join(' → '))+'</p>';
 content+='<div class="row memoFoot"><small id="noteState">'+(active?'入力内容を自動保存':'入力すると自動保存')+'</small><span class="push"></span><button id="trashNote" title="このメモを削除" '+(!active?'disabled':'')+'>'+I('trash',15)+'</button></div>';
 content+='<div class="reviewJump"><div class="row"><b>要修正・再確認</b><small class="push">'+next.length+'</small></div>';
 for(const id of next.filter(id=>id!==key).slice(0,3))content+='<button class="rjump" data-target="'+id+'">'+I('pin',15)+'<span>'+E(b.nodes[id].title)+'</span><small>'+E(b.nodes[id].route?D.names[b.nodes[id].route]:'CH '+N(b.nodes[id].ch+1))+'</small></button>';
 if(next.length===1&&next[0]===key)content+='<p>このシーンのみです。</p>';else if(!next.length)content+='<p>要修正のシーンをここから開けます。</p>';
 content+='</div><div class="requestWrap"><button id="openDoc" class="primaryDoc">'+I('text')+'AI修正依頼書を確認</button></div>';
 host.innerHTML=content;
 bindMarks(host,key,fn=>{checkpoint();fn();syncMarks(true)});
 for(const el of all('[data-target]',host))el.onclick=()=>goReview(el.dataset.target);
 for(const el of all('[data-mem]',host))el.onclick=()=>openComment(key,+el.dataset.mem);
 const memoField=$('memo'),tag=$('tag');
 function writeNote(){
  if(!memoField.value.trim()&&!m.comments[commentIndex]&&tag.value==='台詞')return;
  if(commentIndex<0||!m.comments[commentIndex]){
   const items=markFor(key).comments;
   if(items.length>=200){ping('この場面のメモは200件までです');return}
   checkpoint('memo-new-'+key);
   const rec=ensure(key);c.quote=R.speech(n.lines[row]);commentIndex=rec.comments.push(c)-1;
   m.comments=rec.comments;lastField='memo-'+key+'-'+commentIndex
  }else checkpoint('memo-'+key+'-'+commentIndex);
  const item=ensure(key).comments[commentIndex];item.tag=tag.value;item.text=memoField.value;
  const pick=host.querySelector('.commentPick');
  if(pick){
   const draft=pick.querySelector('small');if(draft)draft.remove();
   let btn=pick.querySelector('[data-mem="'+commentIndex+'"]');
   if(!btn){btn=document.createElement('button');btn.className='sel';btn.dataset.mem=commentIndex;btn.onclick=()=>openComment(key,+btn.dataset.mem);pick.append(btn)}
   btn.textContent=N(commentIndex+1)+' '+item.tag
  }
  $('trashNote').disabled=false;syncMarks(false);
  $('noteState').textContent=$('state').className==='warn'?'未保存・書き出し推奨':'保存済み　'+item.text.length+' 文字'
 }
 memoField.oninput=writeNote;memoField.onblur=()=>{lastField=''};tag.onchange=writeNote;
 bind('newComment',()=>{if(active&&!active.text.trim()||!active&&!memoField.value.trim()){memoField.focus();return}
  commentIndex=-1;side(host);$('memo').focus()});
 bind('trashNote',()=>{if(commentIndex<0||!confirm('選択中のメモを削除しますか？'))return;
  checkpoint();ensure(key).comments.splice(commentIndex,1);commentKey='';syncMarks(true)});
 bind('openDoc',requestDoc)
}
function openComment(id,i){
 if(!b.nodes[id])return;
 const c=notes[id].comments[i];commentIndex=i;
 commentKey=id+'/'+(b.nodes[id].lines.find(l=>l.id===c.line)||b.nodes[id].lines[0]).id;
 goReview(id,c.line);page('edit')
}
function syncMarks(refresh){
 save();status();list();if(refresh)side($('fields'));if(view==='log')ledger()
}
function paintWords(x,y,isOld){
 const a=Array.from(x),b=Array.from(y);let i=0,j=0;
 while(i<a.length&&i<b.length&&a[i]===b[i])i++;
 while(j<Math.min(a.length,b.length)-i&&a[a.length-1-j]===b[b.length-1-j])j++;
 const v=isOld?a:b;
 return E(v.slice(0,i).join(''))+'<mark>'+E(v.slice(i,v.length-j).join(''))+'</mark>'+E(v.slice(v.length-j).join(''))
}
function compareLine(host){
 const n=cur(),now=n.lines[row],prev=base.nodes[key]?.lines.find(l=>l.id===now.id);
 host.innerHTML='<div class="paper"><div class="original"><div class="row"><strong>原稿</strong><span>'+E(prev?D.names[prev.actor]:'追加台詞')+'</span></div><div id="originalText"></div></div><div class="working"><div class="row"><strong>'+I('pencil',15)+'現在稿</strong><span class="push">'+E(D.names[now.actor])+'</span><button id="revert">台詞を戻す</button></div><textarea aria-label="現在稿の台詞" maxlength="700" id="draftLine" rows="2">'+E(now.text)+'</textarea></div></div>';
 const box=$('draftLine'),rev=$('revert');
 const display=()=>{$('originalText').innerHTML=prev?paintWords(prev.text,now.text,true):'原稿にはありません';rev.disabled=!prev||now.text===prev.text&&now.actor===prev.actor};
 display();
 box.oninput=()=>{
  const before=markState(key),matchesQuote=markFor(key).comments[commentIndex]?.quote===R.speech(now);
  original=false;change('quick.'+key+'/'+now.id,()=>now.text=box.value);display();
  if(before!==markState(key)||matchesQuote!==(markFor(key).comments[commentIndex]?.quote===R.speech(now)))side($('fields'))
 };
 box.onblur=()=>lastField='';
 rev.onclick=()=>{original=false;edit(()=>{now.text=prev.text;now.actor=prev.actor})}
}
function ledger(){
 if(tab!=='review')return;
 const host=$('ledger'),scroll=lastView===view?host.scrollTop:0;lastView=view;countDesk();
 if(view==='line'){compareLine(host);return}
 const items=delta.blocks,f=delta.fx;
 const jump=(id,t,attr='')=>'<button class="detail" '+(id&&Object.hasOwn(b.nodes,id)?'data-jump="'+id+'"':'disabled')+' '+attr+'>'+t+'</button>';
 const name=id=>E(b.nodes[id]?.title||base.nodes[id]?.title||id);
 const hint=s=>'<div class="hint">'+s+'</div>';
 let html='';
 if(view==='diff'){
  if(!items.length)html=hint('原稿と現在稿は同じです。台詞や条件を編集すると変更箇所がここに並びます。');
  for(const block of items){
   const id=block.id||Object.keys(b.nodes).find(k=>b.nodes[k].ch===block.ch)||b.start;
   for(const [label,x,y,line] of block.rows){
    const a=String(x??'（なし）'),z=String(y??'（なし）');
    html+=jump(id,'<b>'+E(block.title)+'</b>　<small>'+E(label)+'</small><div class="minus">'+paintWords(a,z,true)+'</div><div class="plus">'+paintWords(a,z,false)+'</div>',line?'data-to-line="'+line+'"':label.startsWith('分岐')?'data-to-tab="links"':block.id?'':'data-to-tab="look"')
   }
  }
 }else if(view==='impact'){
  if(!f){
   html=hint('検証エラーがあるため、影響は未判定です。');
   for(const [title,rep] of [['原稿',baseline],['現在稿',report]])for(const e of rep.errors)html+=jump(e.id,E(title+'　'+e.msg),'data-to-tab="links"')
  }else{
   html='<div class="metrics"><span>結末まで <b>'+baseline.ends.length+' → '+report.ends.length+'</b></span><span>到達不可 <b>'+f.lost.length+'</b></span><span>新規到達 <b>'+f.added.length+'</b></span><span>結末の履歴変化 <b>'+f.different+'</b></span></div>';
   if(!f.scenes.length&&!f.rerouted.length)html+=hint('到達する履歴と自動分岐の行き先に変化はありません。');
   for(const t of f.rerouted)html+=jump(t.id,'<strong>'+name(t.id)+'</strong>　自動分岐が変化　'+t.count+'件<div class="path"><span>'+name(t.before)+'</span><b>→</b><span>'+name(t.after)+'</span></div><small>例　'+E(R.see(base,t.old))+'</small>','data-impact="1"');
   for(const t of f.scenes)html+=jump(t.id,(t.after===0?'<em>到達不可</em> ':t.before===0?'<em>新規</em> ':'')+'<b>'+name(t.id)+'</b>　'+(t.end?'結末':'到達履歴')+'　'+t.before+' → '+t.after+'<div>'+(t.missing?'失われた例　'+E(R.see(base,t.missing)):'新しい例　'+E(R.see(b,t.newPath)))+'</div>')
  }
 }else{
  for(const id of R.noteKeys(notes)){
   const m=notes[id],comments=m.comments.map((c,i)=>({c,i})).filter(v=>v.c.text.trim());
   const header='<b>'+name(id)+'</b>　'+R.states[markState(id)]+(m.star?'　★':'')+(b.nodes[id]?'':'　削除済み');
   if(!comments.length)html+=jump(id,header);
   for(const {c,i} of comments)html+=jump(id,header+'　<small>'+E(c.tag)+'</small><div>'+E(c.text)+'</div>','data-comment="'+i+'"')
  }
  if(!html)html=hint('場面に残したメモ、お気に入り、確認状況をここに集めます。')
 }
 host.innerHTML=html;
 for(const el of all('[data-jump]',host))el.onclick=()=>{
  const d=el.dataset;if(d.impact)return divergence(f.rerouted.find(t=>t.id===d.jump));
  if(d.comment!==undefined)return openComment(d.jump,+d.comment);
  goReview(d.jump,d.toLine,d.toTab)
 };
 host.scrollTop=scroll
}
function divergence(t){
 popup('同じ選択で変わった返事',true);
 body.innerHTML='<p>'+E(R.see(base,t.old))+'　／　'+E(b.nodes[t.id].title)+'</p><div class="twins"></div>';
 for(const [book,id,title] of [[base,t.before,'原稿'],[b,t.after,'現在稿']]){
  const n=book.nodes[id],card=document.createElement('section');card.className='take';
  card.innerHTML='<b>'+title+'　／　'+E(n.title)+'</b><div class="still"></div><div class="reply">'+E(n.lines.map(R.speech).join('\n'))+'</div>';
  body.querySelector('.twins').append(card);plate(card.querySelector('.still'),n,0,book.chapters[n.ch])(95)
 }
 option('分岐条件を編集',()=>{panel.close();goReview(t.id,null,'links')},b.nodes[t.id].title);
 option('現在稿をこの履歴で再生',()=>test(t.now),R.see(b,t.now))
}


function playNote(st,i){
 const n=st.n,c=makeComment(n,i,st),m=markFor(n.id);
 let star=m.star,k=markState(n.id);
 popup('プレイ中のメモ');
 body.innerHTML='<div class="sceneInfo"><div><small>CH '+N(n.ch+1)+'　/　'+E(n.id)+'</small><h3>'+E(n.title)+'</h3></div>'+favUI(n.id)+'</div><blockquote>'+E(c.quote)+'</blockquote><p>'+E(c.history.join(' → ')||'選択前')+'</p>'+verdictUI(n.id)+'<label class="tagline">分類<select id="liveTag">'+options(Object.fromEntries(R.tags.map(v=>[v,v])),c.tag)+'</select></label><textarea id="liveText" aria-label="プレイ中のメモ" rows="4" placeholder="気になったことを記録…" maxlength="3000"></textarea><div class="row"><small class="push">M でメモを開く</small><button class="prime" id="recordMemo">'+I('check')+'記録して再開</button></div>';
 const fav=body.querySelector('.heart');
 fav.onclick=()=>{star=!star;fav.setAttribute('aria-pressed',star)};
 const buttons=all('[data-verdict]',body);
 for(const el of buttons)el.onclick=()=>{k=el.dataset.verdict;for(const other of buttons)other.setAttribute('aria-pressed',el===other)};
 bind('recordMemo',()=>{
  c.text=$('liveText').value.trim();c.tag=$('liveTag').value;
  if(c.text&&m.comments.length>=200){$('liveText').value=c.text;alert('この場面のメモは200件までです');return}
  checkpoint();
  const target=ensure(n.id);target.star=star;
  if(k!=='again')setVerdict(n.id,k);
  if(c.text)target.comments.push(c);
  commentKey='';save();panel.close();ping($('state').className==='warn'?'未保存です。JSONを書き出してください':n.title+' に記録しました')
 });
 $('liveText').focus()
}
const bundle=()=>R.packageData(b,refs,base,notes);
const fileName=suffix=>'Review-'+b.id+(demo?'-sample':'')+suffix;
function saveBundle(){
 const data=JSON.stringify(bundle());
 download(data,'application/json',fileName('.json'));panel.close()
}
function requestDoc(){
 report=D.inspect(b);status();popup('AI修正依頼書',true);
 const md=R.markdown(base,b,notes,delta,demo);
 body.innerHTML='<div class="summaryDoc"><div><b>'+E(b.title)+'</b><p>修正依頼と現在稿のJSONを一緒に渡せます。送信は行いません。</p></div><button id="copyDoc" class="soft">'+I('duplicate')+'コピー</button><button id="getMd" class="prime">'+I('export')+'Markdown</button></div>'+
 '<textarea rows="16" id="md" readonly aria-label="修正依頼書の本文"></textarea><div class="fileBar"><button class="soft" id="getCurrent">現在稿 JSON</button><button class="soft" id="getPack">レビュー一式 JSON</button></div>';
 $('md').value=md;
 bind('copyDoc',async()=>{
  try{await navigator.clipboard.writeText(md);$('copyDoc').textContent='コピーしました'}
  catch{$('md').select();$('copyDoc').textContent=document.execCommand('copy')?'コピーしました':'選択中・手動でコピー'}
 });
 bind('getMd',()=>download(md,'text/markdown;charset=utf-8',fileName('-request.md')));
 bind('getCurrent',()=>download(JSON.stringify(memo(),null,2),'application/json','Director-'+b.id+'-edited.json'));
 bind('getPack',saveBundle)
}
function pickFile(type){
 if(demo){body.insertAdjacentHTML('afterbegin','<p class="warn">練習用の見本を終了してからファイルを開いてください。</p>');return}
 intake=type;$('file').click()
}
function rebase(){
 if(!confirm('現在稿を新しい比較元にしますか？ 変更一覧を空にして、メモとマークは残します。'))return;
 panel.close();edit(()=>{base=D.clone(b);baseline=D.inspect(base);original=false;view='line'},'review')
}
function install(v,how){
 if(b.id!==v.book.id)load(v.book.id);
 checkpoint();const dest=how==='current'&&Object.hasOwn(v.book.nodes,key)?key:v.book.start;
 if(how==='base'){base=D.clone(v.book);notes={}}
 if(how==='bundle'){base=v.base;notes=v.notes}
 baseline=D.inspect(base);
 b=v.book;refs=v.refs;route=b.nodes[dest].route||'mio';openGroups={};commentKey='';
 key=dest;row=0;tab='review';original=false;view=how==='current'?'diff':'line';
 $('search').value='';$('filter').value='route';render();save();page('viewer');ping('読み込みました　'+b.title)
}
function initDesk(){
 bind('brief',requestDoc);bind('reportStatus',requestDoc);
 bind('example',()=>{
  const exit=demo;demo=!demo;
  let id='stars';try{if(exit&&localStorage.getItem(store+'current')==='worldline')id='worldline'}catch{}
  commentKey='';load(id,true);
  if(demo){view='impact';ledger()}
  try{const url=new URL(location.href);url.search='';if(demo)url.search='?demo=1&impact=1';history.replaceState(null,'',url)}catch{}
  ping(demo?'見本専用の保存欄に切り替えました':'作業中の台本に戻りました')
 });
 bind('beforeLook',()=>{original=true;preview()});bind('afterLook',()=>{original=false;preview()});
 for(const el of all('[data-view]'))el.onclick=()=>{view=el.dataset.view;report=D.inspect(b);status();ledger()};
 $('filter').onchange=()=>{$('search').value='';list(true)};
 $('file').onchange=async ev=>{
  const file=ev.target.files[0];ev.target.value='';if(!file)return;
  const mode=intake;
  try{
   if(file.size>15000000)throw Error('ファイルが大きすぎます');
   const txt=await file.text();
   const v=mode==='bundle'?R.unpack(txt):D.importData(txt);
   if(mode==='current'&&v.book.id!==b.id)throw Error('現在稿には同じ作品のJSONを選んでください。');
   const title=mode==='base'?'原稿と現在稿を置き換え、メモを初期化':mode==='current'?'メモと原稿を残し、現在稿を差し替え':'レビュー一式を復元';
   const hits=Object.keys(v.book.nodes).filter(k=>Object.hasOwn(base.nodes,k)).length;
   const note=mode==='current'?'\n共通の場面IDは '+hits+' 件です。':'';
   if(!confirm('「'+v.book.title+'」で「'+seed[v.book.id].title+'」の作業欄を更新します。'+title+'しますか？'+note))return;
   panel.close();install(v,mode)
  }catch(e){
   popup('読み込みを中止しました');
   body.innerHTML='<p>台本JSONの種類と対象作品をご確認ください。編集中のデータは保持されています。</p>';
   const msg=document.createElement('p');msg.className='warn';msg.textContent=e instanceof SyntaxError?'JSON形式が正しくありません。':e.message;body.append(msg);
   option('ファイル選択に戻る',files)
  }
 }
}

