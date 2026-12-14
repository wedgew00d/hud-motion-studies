// Stable scene/choice ids and the original ASTER save format.
const Director=(()=>{
 const F=typeof Flight==='undefined'?require('./graph'):Flight;
 const clone=value=>JSON.parse(JSON.stringify(value));
 const pictures={mio:'澪とイヤホン',reika:'礼華の私室',sera:'セラの帰投',ayano:'椎名 綾乃',noa:'ノア・リード',tamaki:'御影 環',bay:'アステル湾',deck:'観測デッキ',light:'七番岬の灯台',sun:'夜明け',lounge:'ラウンジ',coffee:'朝のコーヒー',hangar:'格納庫',aster:'星を返す朝',space:'星空'};
 const names={mio:'水瀬 澪',reika:'星宮 礼華',sera:'セラ・ヴァレン',ayano:'椎名 綾乃',noa:'ノア・リード',tamaki:'御影 環',log:'航海日誌',me:'俺'};
 const validId=v=>typeof v==='string'&&/^[a-zA-Z0-9_.-]{1,90}$/.test(v)&&!(v in Object.prototype);
 const word=(v,size)=>typeof v==='string'&&v.length<=size;
 const own=(o,key)=>Object.hasOwn(o,key);
 function shape(b){
  if(!b||!['stars','worldline'].includes(b.id)||!word(b.title,60)||!validId(b.start)||!Number.isInteger(b.rev)||b.rev<1||
    !Array.isArray(b.chapters)||!b.chapters.length||b.chapters.length>60||!b.nodes||typeof b.nodes!=='object'||Array.isArray(b.nodes)||!own(b.nodes,b.start)||Object.keys(b.nodes).length>500)return false;
  for(const x of b.chapters)if(!x||!word(x.title,60)||!word(x.place,60)||!word(x.time,10)||!Number.isFinite(x.x)||!Number.isFinite(x.y)||Math.abs(x.x)>680||Math.abs(x.y)>400)return false;
  for(const [id,n] of Object.entries(b.nodes)){
   if(!n||n.id!==id||!validId(id)||!word(n.title,60)||!Number.isInteger(n.ch)||!b.chapters[n.ch]||typeof n.pic!=='string'||!own(pictures,n.pic)||
    !['stars','scan','none'].includes(n.fx)||!['push','pull','still'].includes(n.motion)||!Number.isFinite(n.zoom)||n.zoom<100||n.zoom>155||!Number.isFinite(n.pan)||Math.abs(n.pan)>100||
    typeof n.route!=='string'||!(n.route===''||own(names,n.route))||typeof n.pick!=='boolean'||typeof n.end!=='boolean'||
    !Array.isArray(n.lines)||!n.lines.length||n.lines.length>60||!Array.isArray(n.out)||n.out.length>12)return false;
   const ids=new Set();
   for(const l of n.lines){if(!l||!validId(l.id)||ids.has(l.id)||typeof l.actor!=='string'||!own(names,l.actor)||!word(l.text,700))return false;ids.add(l.id)}
   for(const e of n.out)if(!e||!validId(e.id)||!word(e.label,90)||!word(e.to,90)||!word(e.flag,48)||!Number.isInteger(e.add)||Math.abs(e.add)>10||
    (e.if!=null&&(typeof e.if!=='object'||Array.isArray(e.if)||!word(e.if.has??'',48)||!Number.isInteger(e.if.min??0)||(e.if.min??0)<0||(e.if.min??0)>99)))return false
  }
  return true
 }
 function inspect(b){
  const errors=[],warnings=[],paths=new Map(),ends=[],used=new Set(),incoming=new Map();
  const issue=(id,msg,warning=false)=>(warning?warnings:errors).push({id,msg});
  if(!shape(b)){issue(b?.start,'台本の形式、素材名、または値の範囲を確認してください');return {errors,warnings,paths,ends}}
  if(!b.title.trim())issue(b.start,'作品名が空です');
  const nodes=clone(b.nodes);
  b.chapters.forEach((c,i)=>{
   const key=Object.values(nodes).find(n=>n.ch===i)?.id||b.start;
   if(!c.title.trim()||!/^([01]\d|2[0-3]):[0-5]\d$/.test(c.time))issue(key,'章の名前または時刻が未入力です');
   if(i&&c.time<b.chapters[i-1].time)issue(key,'章の時刻が前の章より早くなっています',true)
  });
  for(const n of Object.values(nodes)){
   n.text=n.lines.map(l=>l.text).join('\n');
   if(!n.title.trim())issue(n.id,'場面名が空です');
   if(n.lines.some(l=>!l.text.trim()))issue(n.id,'空の台詞があります');
   if(n.lines.some(l=>l.text.length>100))issue(n.id,'長い台詞です。分けると読みやすくなります',true);
   if(n.end!==!n.out.length||n.pick&&n.end)issue(n.id,'結末か分岐先を指定してください');
   if(n.out.length&&!n.out.some(e=>!e.if))issue(n.id,'条件なしで進める行が必要です');
   const ids=new Set();
   for(const [i,e] of n.out.entries()){
    if(!own(nodes,e.to))issue(n.id,'分岐先が見つかりません　'+(e.to||'未設定'));
    if(ids.has(e.id))issue(n.id,'分岐IDが重複しています');
    ids.add(e.id);
    if(n.pick&&!e.label.trim())issue(n.id,'選択肢の文が空です');
    if(!n.pick&&!e.if&&i!==n.out.length-1)issue(n.id,'条件のない自動分岐を最後に移動してください');
    if(!incoming.has(e.to))incoming.set(e.to,[]);incoming.get(e.to).push(n.id)
   }
  }
  const visiting=new Set(),visited=new Set();
  function link(k){
   if(visiting.has(k)){issue(k,'同じ場面に戻る循環があります');return}
   if(visited.has(k)||!own(nodes,k))return;
   visiting.add(k);visited.add(k);for(const e of nodes[k].out)link(e.to);visiting.delete(k)
  }
  link(b.start);
  for(const k of Object.keys(nodes))if(!visited.has(k))issue(k,'開始地点から接続されていません');
  const report={errors,warnings,paths,ends,incoming};
  if(errors.length)return report;
  try{
   const g=F.compile({id:b.id,rev:b.rev,start:b.start,nodes});report.g=g;
   let count=0;
   const stack=[F.init(g)];
   while(stack.length){
    if(++count>26000)throw Error('経路が多すぎます。分岐を整理してください');
    const st=stack.pop(),n=st.n,r=F.save(st);
    if(!paths.has(n.id))paths.set(n.id,[]);
    paths.get(n.id).push(r);
    if(n.end){ends.push(r);continue}
    const exits=n.out.filter(e=>F.allows(e,st));if(!n.pick)exits.splice(1);
    for(const e of exits.reverse()){
     used.add(n.id+'|'+e.id);
     const next={...st,trail:st.trail.slice(),answers:st.answers.slice(),flags:new Set(st.flags)};
     if(!F.advance(next,e.id))throw Error('進行できない分岐があります');
     stack.push(next)
    }
   }
   for(const n of Object.values(nodes)){
    if(!paths.has(n.id))issue(n.id,'条件を満たす経路がありません',true);
    else for(const e of n.out)if(!used.has(n.id+'|'+e.id))issue(n.id,'使われない分岐　'+(e.label||nodes[e.to].title),true)
   }
  }catch(e){issue(b.start,e.message);delete report.g}
  return report
 }
 function sample(report,key,index=0){
  const all=report.paths.get(key)||[];return all[index]||all[0]
 }
 function branch(g,record){
  if(!g||!record)return null;
  const st=F.restore(g,record);if(!st)return null;
  const {n}=st,e=n.out.find(e=>F.allows(e,st));
  return {st,n,next:g.nodes[e?.to],bond:st.bond,flags:[...st.flags],log:st.trail.filter(x=>x.n.pick).map(x=>x.e.label)}
 }
 function refs(b,report){
  if(!report.g)return [null,null];
  const key=b.id==='stars'?'mio.quiet':'interval',rs=report.paths.get(key)||[];
  const str=rs.map(r=>branch(report.g,r));
  const i=str.findIndex(y=>y.next?.id!==str[0]?.next?.id);
  return [rs[0],rs[i>0?i:1]].map(r=>r||null)
 }
 function unique(prefix,used){let i=1;while(used(prefix+i))i++;return prefix+i}
 // Do not redirect an old take to a new scene or choice when an ID is deleted.
 function allocate(b,prefix,used){
  let i=Number.isSafeInteger(b.serial)&&b.serial>=0&&b.serial<1e10?b.serial:0;
  do{i++}while(used(prefix+i));
  b.serial=i;return prefix+i
 }
 function insert(b,id,i=0,title='新しい場面'){
  const n=b.nodes[id],next=n.out[i];
  if(!next&&!n.end)throw Error('挿入する分岐を選んでください');
  const key=allocate(b,'scene.',k=>own(b.nodes,k));
  const v=clone(n);v.id=key;v.title=title;v.lines=[{id:'l0',actor:n.lines.at(-1).actor,text:'……'}];v.pick=false;v.end=!next||!own(b.nodes,next.to);
  v.out=!v.end?[{id:'e0',label:'',flag:'',add:0,to:next.to}]:[];
  if(next)next.to=key;else{n.end=false;n.out=[{id:'e0',label:'',flag:'',add:0,to:key}]}
  b.nodes[key]=v;return key
 }
 function remove(b,id){
  const n=b.nodes[id],e=n.out[0];
  if(id===b.start||!e||n.pick||n.out.length!==1||e.if||e.add||e.flag||e.to===id||!own(b.nodes,e.to))return false;
  for(const x of Object.values(b.nodes))for(const k of x.out)if(k.to===id)k.to=e.to;
  delete b.nodes[id];return e.to
 }
 function trialAssets(book){
  const art=new Set();
  for(const {pic} of Object.values(book.nodes)){
   if(['ayano','noa','tamaki'].includes(pic)){art.add('guests');art.add('deck')}
   else art.add(pic)
  }
  return {art:[...art],audio:[book.id==='stars'?'home':'table']}
 }
 function importData(text){
  if(text.length>1800000)throw Error('ファイルが大きすぎます');
  const v=JSON.parse(text,(key,value)=>{if(['__proto__','constructor','prototype'].includes(key))throw Error('無効なキーです');return value});
  if(v?.format!=='aster-director/1'||!shape(v.book)||!Array.isArray(v.refs)||v.refs.length!==2||
    v.refs.some(r=>r!==null&&(!r||!Array.isArray(r.answers)||r.answers.length>500||!validId(r.at)||r.answers.some(p=>!Array.isArray(p)||p.length!==2||!p.every(validId)))))throw Error('DIRECTORの台本ファイルを選んでください');
  return v
 }
 return {clone,shape,inspect,trialAssets,names,pictures,sample,branch,refs,insert,remove,allocate,unique,importData}
})();
if(typeof module!=='undefined')module.exports=Director;
