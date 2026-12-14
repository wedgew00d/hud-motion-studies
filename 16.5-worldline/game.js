(()=>{
const media={"art": {"aster": "./art/aster.webp", "bay": "./art/bay.webp", "chart": "./art/chart.webp", "coffee": "./art/coffee.webp", "deck": "./art/deck.webp", "guests": "./art/guests.webp", "hangar": "./art/hangar.webp", "light": "./art/light.webp", "lounge": "./art/lounge.webp", "mio": "./art/mio.webp", "reika": "./art/reika.webp", "sera": "./art/sera.webp", "sun": "./art/sun.webp"}, "audio": {"home": "./audio/home.mp3", "table": "./audio/table.mp3", "voyage": "./audio/voyage.mp3"}};
// Choice IDs are scoped to the question. A save never relies on display order.
const Flight=(()=>{
 function compile(book){
  const {nodes,start,id,rev}=book;
  const order=[],active=new Set(),seen=new Set(),prev=new Map();
  const valid=x=>typeof x==='string'&&/^[a-z0-9_.-]+$/i.test(x);
  if(!valid(id)||!Number.isInteger(rev)||rev<1)throw Error('Invalid book');
  function visit(key){
   if(!valid(key)||!Object.hasOwn(nodes,key))throw Error('Missing scene '+key);
   if(active.has(key))throw Error('Cycle at '+key);
   if(seen.has(key))return;
   const n=nodes[key];active.add(key);seen.add(key);
   if(key!==n.id||!n.text||!n.title||!Array.isArray(n.out)||(!n.end===!n.out.length))throw Error('Invalid scene '+key);
   if(n.out.length&&!n.out.some(e=>!e.if))throw Error('Missing fallback '+key);
   const labels=new Set();
   for(let i=0;i<n.out.length;i++){
    const edge=n.out[i];
    if(n.pick){
     if(!valid(edge.id)||labels.has(edge.id)||!edge.label)throw Error('Choice key at '+key);
     labels.add(edge.id)
    }else if(!edge.if&&i!==n.out.length-1)throw Error('Unreachable exit '+key);
    if(!prev.has(edge.to))prev.set(edge.to,[]);
    prev.get(edge.to).push(key);
    visit(edge.to)
   }
   active.delete(key);order.push(key)
  }
  visit(start);order.reverse();
  for(const k of Object.keys(nodes))if(!seen.has(k))throw Error('Unreachable '+k);
  return {...book,order,prev,ends:order.filter(k=>nodes[k].end)}
 }
 const allows=(edge,st)=>!edge.if||((edge.if.min||0)<=st.bond&&(!edge.if.has||st.flags.has(edge.if.has)));
 const init=g=>({g,n:g.nodes[g.start],trail:[],answers:[],flags:new Set(),bond:0});
 function advance(st,id){
   const n=st.n,e=n.pick?n.out.find(v=>v.id===id):n.out.find(v=>allows(v,st));
   if(!e||!allows(e,st))return false;
   st.trail.push({n,e});
   if(n.pick)st.answers.push([n.id,e.id]);
   if(e.flag)st.flags.add(e.flag);
   st.bond+=e.add||0;
   st.n=st.g.nodes[e.to];return true
 }
 const save=st=>({version:2,book:st.g.id,rev:st.g.rev,at:st.n.id,answers:st.answers.map(pair=>[...pair])});
 function restore(g,record){
  if(!record||record.book!==g.id||record.version!==2||!Number.isInteger(record.rev)||record.rev<1||record.rev>g.rev||!Array.isArray(record.answers)||record.answers.length>g.order.length)return null;
  let at=record.at;
  if(record.rev!==g.rev&&Object.hasOwn(g.alias||{},at))at=g.alias[at];
  if(typeof at!=='string'||!Object.hasOwn(g.nodes,at))return null;
  const st=init(g);let cursor=0;
  while(st.n.id!==at){
   let id;
   if(st.n.pick){
    const answer=record.answers[cursor++];
    if(!Array.isArray(answer)||answer.length!==2||answer[0]!==st.n.id||typeof answer[1]!=='string')return null;
    id=answer[1]
   }
   if(!advance(st,id))return null
  }
  return cursor===record.answers.length?st:null
 }
 function prefix(st,target){
  if(st.n.id===target)return save(st);
  const q=init(st.g);
  for(const {n,e} of st.trail){
   if(n.id===target)return save(q);
   if(!advance(q,e.id))break
  }
  return null
 }
 // Re-rank a selected chapter or an arbitrary subgraph. Merged nodes occupy just one slot.
 function layout(g,keys){
  const chosen=new Set(keys),rank=new Map(),columns=[];
  for(const k of g.order)if(chosen.has(k)){
   const r=Math.max(-1,...(g.prev.get(k)||[]).map(p=>rank.get(p)??-1))+1;
   rank.set(k,r);(columns[r]??=[]).push(k)
  }
  const pos=new Map();
  columns.forEach((col,x)=>{
   col.sort((a,b)=>g.nodes[a].sort-g.nodes[b].sort||keys.indexOf(a)-keys.indexOf(b));
   col.forEach((k,i)=>pos.set(k,{x,y:i-(col.length-1)/2}))
  });
  return {columns,pos}
 }
 // ASTER v1 stored the entire traversal. Validate it against the unmodified old graph
 // before extracting decisions. Refuse impossible paths rather than guessing their answers.
 function migrate(old,g,r){
  if(!r||r.episode!==old.id||r.v!==1||!Array.isArray(r.path)||r.path[0]!==old.start||r.path.length>Object.keys(old.nodes).length)return null;
  const answers=[];
  for(let i=1;i<r.path.length;i++){
   const n=old.nodes[r.path[i-1]],to=r.path[i];
   if(typeof to!=='string'||!Object.hasOwn(old.nodes,to))return null;
   if(n.choice){
    if(!n.choice.some(([,k])=>k===to))return null;
    answers.push([n.id,to])
   }else if(n.next!==to)return null
  }
  const st=restore(g,{version:2,book:g.id,rev:1,at:r.path.at(-1),answers});
  return st?save(st):null
 }
 // Reached points retain more than one valid history after a merge.
 function mark(log,st){
  const key=st.n.id,list=log[key]??=[],record=save(st);
  const keyOf=r=>JSON.stringify(r.answers);
  const i=list.findIndex(r=>keyOf(r)===keyOf(record));
  if(i>=0)list.splice(i,1);
  list.unshift(record)
 }
 function journeys(g){
  // Authoring test only. The player resolves just the active history.
  const results=[],stack=[init(g)];
  while(stack.length){
   const st=stack.pop();
   while(!st.n.end&&!st.n.pick)if(!advance(st))throw Error('No valid exit');
   if(st.n.end){results.push(st);continue}
   for(const e of st.n.out)if(allows(e,st)){
    const fresh=restore(g,save(st));advance(fresh,e.id);stack.push(fresh)
   }
  }
  return results
 }
 return {compile,init,advance,save,restore,prefix,migrate,layout,allows,mark,journeys}
})();
if(typeof module!=='undefined')module.exports=Flight;

// Each scene can belong to several people. A chapter is an address in time and space.
const Strait=(()=>{
 const F=typeof Flight!=='undefined'?Flight:require('./graph');
 const cast=[
  ['reika','星宮 礼華','REIKA','艦隊指揮官','#ff89ac',.606,.236],
  ['mio','水瀬 澪','MIO','通信技師','#77edff',.56,.256],
  ['sera','セラ・ヴァレン','SERA','テストパイロット','#ffb26a',.40,.214],
  ['ayano','椎名 綾乃','AYANO','船医・植物学者','#72efc1',.54,.245],
  ['noa','ノア・リード','NOA','機関主任','#ffe371',.48,.24],
  ['tamaki','御影 環','TAMAKI','星図記録官','#c0a1ff',.53,.255]
 ].map(([id,name,en,role,color,x,y],i)=>({id,name,en,role,color,eye:[x,y],i}));
 const chapters=[
 // time, chapter, landmark, radio code, x, y, keyframe, logline
 ['04:38','最後の灯台','七番岬','CAPE 07',-486,245,'light','消灯式の直前、無人のはずの島から返事が届く。'],
 ['04:43','七秒の遅れ','西水道','WEST PASS',-318,72,'mio','一度だけ、誰かと同じものを見る時間がある。'],
 ['04:47','地図にない家','旧市街','OLD TOWN',-212,-159,'bay','沈んだ街の住所が、古い海図に浮かび上がる。'],
 ['04:52','海の上の窓','南桟橋','PIER 12',-36,67,'hangar','船に残された二つの品。運べるのはひとつ。'],
 ['04:56','二人の当直','観測デッキ','DECK 03',129,237,'deck','次の点灯まで、誰かと二人で海を見ていた。'],
 ['05:02','白帆の帰港','潮見湾','SHIOMI BAY',291,63,'sun','夜明けに間に合うよう、白い船が湾を渡る。'],
 ['05:08','こちら、故郷','東中継所','RELAY 09',435,-148,'lounge','灯台の回線に、最後の一言を残す。'],
 ['05:12','明け方の航路','新港','NEW HARBOR',557,-37,'aster','朝日が昇り、最後の便が岸を離れる。']
 ].map(([time,title,place,code,x,y,pic,summary],i)=>({time,title,place,code,x,y,pic,summary,i}));
 const nodes={};
 const option=(id,label,to,flag,cond,hint)=>({id,label,to,flag,if:cond,hint});
 // A script line has its own speaker. The first listed character sets the initial point of view.
 function scene(id,ch,title,pic,people,lines,out,flags={}){
   const text=lines.map(pair=>pair[1]).join('\n');
   const edges=typeof out==='string'?[{to:out}]:out||[];
   nodes[id]={id,title,pic,people,lines,text,ch,out:edges,pick:edges.some(e=>e.label),end:!edges.length,...flags}
 }
 scene('lamp',0,'七番岬の消灯式','light',[0,1,2],[
  [0,'午前五時十二分。最後の連絡船が出たら、あの灯台を消すわ。'],
  [1,'あの、艦長。灯台が光るたびに、沖でもう一つ光ります。七秒遅れて。'],
  [2,'沖って……あそこ、去年、海に沈んだ街だよ？']
 ],'watch');
 scene('watch',0,'当直日誌','deck',[1,0],[
  [-1,'二十年つけてきた当直日誌の、最後の一行だけが空いていた。'],
  [1,'「異常なし」って書くの、少しだけ待ってくれませんか。'],
  [-2,'わかった。最後の一行は、二人で書こう。']
 ],'choose');
 scene('choose',1,'どこで光を待つ？','bay',[0,1,2],[
  [0,'次に灯台が回るまで、一分。私たちのうち、誰と確かめる？']
 ],[option('sound','澪と音を拾う','sound','voice'),option('wing','セラと上空へ出る','wing','sky'),option('log','礼華と日誌を開く','log','paper')]);
 scene('sound',1,'息継ぎの音','mio',[1],[
  [1,'私のイヤホン、左だけどうぞ。波が引いたところで……ほら。'],
  [-1,'小さく、息を吸う音。誰かが灯台の光を数えている。'],
  [1,'機械じゃない。人が、あの七秒を待ってるんです。']
 ],'address');
 scene('wing',1,'真上から見た海','sera',[2],[
  [2,'手、貸して。旋回するよ。……あの光、家の形に並んでる！'],
  [-1,'上空から見た波の間に、長い通りと、小さな四角が四十七個。'],
  [2,'灯台に向いてるのは、どの家も窓があったほうだ。']
 ],'address');
 scene('log',1,'日誌の余白','reika',[0],[
  [0,'灯台守の最後のページ。読んでくれる？　私、この字に弱いの。'],
  [-2,'「七秒待てば、うちの窓から女房が合図を返す」'],
  [0,'……私の父の字よ。報告に書き残すようなことじゃないのにね。']
 ],'address');
 scene('address',2,'四十七の住所','bay',[5,1,2],[
  [5,'消した地番を古い海図から戻しました。光の位置は、旧市街の四十七軒。'],
  [1,'今度は近くの船から、声が入ります。連絡船「白帆」です。'],
  [2,'船の後ろに細い綱が見える。あの人たち、何を曳いてるの？']
 ],'keeper');
 scene('keeper',2,'海に浮かぶ窓','light',[5,3],[
  [3,'瓶ですよ。引っ越しの前に、それぞれの家の窓ガラスで吹いたんです。'],
  [5,'年に一度、故郷の真上で灯りを入れる。今夜が最後だそうです。']
 ],'freight');
 scene('freight',3,'一箱分の余白','hangar',[4,3],[
  [4,'船から預かった荷物だ。朝の展示に持っていくには、一箱しか間に合わない。'],
  [3,'片方は窓辺で育てていた花の種。もう片方には、あの街の音が入ってます。']
 ],[option('seed','綾乃の種箱を運ぶ','seed','seed'),option('tape','ノアの録音箱を運ぶ','tape','tape')]);
 scene('seed',3,'潮に強い花','ayano',[3],[
  [3,'どの封筒にも住所が書いてあるでしょう。新しい港に同じ並びで植えるの。'],
  [-2,'春になったら、海の上からでも道がわかるな。'],
  [3,'ええ。そのときは、あなたが最初のお客様。']
 ],'interval');
 scene('tape',3,'古いマイク','noa',[4],[
  [4,'録音の最後、七秒だけ空いてるんだ。消し忘れじゃないよ。'],
  [-2,'灯台が光ってから、家が答えるまでの七秒か。'],
  [4,'そう。誰かの「ただいま」を待つための、ちゃんとした空白だ。']
 ],'interval');
 scene('interval',4,'灯りを待つ間','deck',[5,4],[
  [5,'船を新港に誘導します。その間、観測デッキへ戻ってください。'],
  [4,'さっき一緒にいた人が、そこで待ってる。熱いのを二つ、渡しておいたよ。']
 ],[{if:{has:'voice'},to:'ear'},{if:{has:'sky'},to:'hand'},{to:'margin'}]);
 scene('ear',4,'左耳の秘密','mio',[1],[
  [1,'左の音、小さくなかったですか？　私、あれだけ少し絞ってるんです。'],
  [-2,'どうして左だけ？'],
  [1,'いつもあなたが立つ側だから。通信が入っても、声、聞き逃したくなくて。']
 ],'return',{private:true});
 scene('hand',4,'降りてからも','sera',[2],[
  [2,'もう旋回しないよ。……なのにまだ、手、握ってくれてるんだね。'],
  [-2,'離してほしい？'],
  [2,'ううん。次の光が見えるまで。……見えなかったら、もう一周。']
 ],'return',{private:true});
 scene('margin',4,'父の万年筆','reika',[0],[
  [0,'父の日誌を笑えないわ。今朝の欄にもう、あなたのことを二行も書いたもの。'],
  [-2,'任務の報告に？'],
  [0,'私の日誌に。こっちは……あなたにだけ、読んでほしいの。']
 ],'return',{private:true});
 scene('return',5,'最後の乗客','sun',[2,3,0],[
  [2,'白帆が入った！　船の窓から、おばあちゃんが一人、こっちを見てる。'],
  [3,'以前、灯台守の奥様だった方です。ずっと船に乗って、合図を返していたのよ。'],
  [0,'……母さん。あの家がなくなったあとも、ずっと？']
 ],'greeting');
 scene('greeting',5,'余白の使い道','light',[1,0,4],[
  [1,'船から伝言です。「今日は、灯台のほうから返事がほしい」'],
  [4,'昔の灯台のマイク、まだ生きてるよ。あんたが送れる。'],
  [0,'お願い。あの人が待っていた七秒に、何か、返してあげて。']
 ],'final');
 scene('final',6,'誰の声を届ける？','lounge',[0,1,2,3,4,5],[
  [-1,'一周、また一周。最後の光が海を撫でる。俺はマイクの前で息を吸った。']
 ],[
  option('me','当直として「おかえり」を','end.home'),
  option('flower','春の招待状を読む','end.seed',null,{has:'seed'},'第4章で種箱を選ぶ'),
  option('street','街の朝をもう一度流す','end.tape',null,{has:'tape'},'第4章で録音箱を選ぶ'),
  option('family','礼華に父の日誌を手渡す','end.letter',null,{has:'paper'},'第2章で日誌を選ぶ')
 ]);
 scene('end.home',7,'七秒目のただいま','coffee',[0,1,2],[
  [-2,'こちら七番岬。当直より、白帆の皆さんへ。……おかえりなさい。'],
  [1,'返事、きました。四十七人ぶんの「ただいま」です。'],
  [-1,'日誌の最後に、澪と二人で「全戸、帰宅」と書いた。']
 ]);
 scene('end.seed',7,'春の地図','light',[3,5],[
  [-2,'来年の春、新港の花壇でお会いしましょう。あなたの家の前で。'],
  [5,'地図の表記を訂正しました。空き地から、旧市街へ。'],
  [3,'一緒に植えてくれる？　一軒ずつ、思い出を聞きながら。']
 ]);
 scene('end.tape',7,'朝の音','bay',[4,1],[
  [-1,'戸を引く音。自転車のベル。パン屋のシャッター。七秒の沈黙のあと、船から笑い声が届いた。'],
  [4,'これでちょうど一本、埋まった。あの街の次の朝だ。'],
  [1,'今日の日付で、保存します。']
 ]);
 scene('end.letter',7,'うちの窓から','aster',[0,1,2],[
  [0,'こちら、七番岬。……母さん、今日からは私が窓で待ってる。帰ってきて。'],
  [-1,'七秒も待てずに、白帆の窓が光った。'],
  [0,'日誌の最後の一行、貸してね。「今朝、私たちの家に、一つ窓が増えました」']
 ]);
 const g=F.compile({id:'worldline',start:'lamp',rev:1,nodes});
 const groups=chapters.map(c=>Object.keys(nodes).filter(k=>nodes[k].ch===c.i));
 const ends=groups.at(-1);
 function plan(ch,who=-1){
  const block=groups[ch].filter(k=>who<0||nodes[k].people.includes(who));
  return block
 }
 return {cast,chapters,nodes,g,ends,groups,plan}
})();
if(typeof module!=='undefined')module.exports=Strait;

const Route=(()=>{
 const B=typeof Strait==='undefined'?require('./story'):Strait,F=typeof Flight==='undefined'?require('./graph'):Flight;
 const {nodes:N,chapters:C,groups,cast,g,ends}=B;
 const clamp=(v,l,h)=>Math.min(h,Math.max(l,v));
 const num=n=>String(n).padStart(2,'0');
 const wrap=(v,l)=>(v%l+l)%l;
 const restore=r=>F.restore(g,r);
 const read=(s,k)=>!!s.log[k]?.length;
 const record=(s,k)=>s.log[k]?.[k===s.k?s.variant:0];
 const visited=(s,i)=>groups[i].some(k=>read(s,k));
 const visible=(s,i)=>B.plan(i,s.who);
 const chs=s=>C.map(c=>c.i).filter(i=>visible(s,i).length);
 const slot=st=>({r:F.save(st),line:0});
 function clean(o){
   const a=restore(o?.r);
   if(a&&Number.isInteger(o.line)&&o.line>=0&&o.line<a.n.lines.length)return {r:F.save(a),line:o.line};
   return null
 }
 function make(raw={},reduced=false){
  raw=raw?.v===1?raw:{};
  const s={mode:'map',layer:0,k:g.start,who:-1,t:0,age:2,change:2,appeared:0,variant:0,log:Object.create(null),current:clean(raw.current),prev:clean(raw.prev),slot:clean(raw.slot),
   active:null,hot:'',hint:'',ttl:0,panel:'',confirm:null,seen:0,replay:null,tour:null,instant:!!raw.instant,auto:false,hide:false,
   motion:raw.motion??!reduced,detail:raw.detail??true,invertX:raw.invertX===true,invertY:raw.invertY===true,
   mute:true,rev:0,drag:0,tilt:0,mag:1,fx:'',cam:null};
  for(const [k,list] of Object.entries(raw.log||{})){
    if(!Object.hasOwn(N,k)||!Array.isArray(list))continue;
    for(let v of list.slice().reverse()){
      const st=restore(v);if(st?.n.id===k)F.mark(s.log,st)
    }
  }
  if(s.current)s.k=s.current.r.at;
  return s
 }
 const pack=s=>JSON.stringify({v:1,log:s.log,current:s.current,prev:s.prev,slot:s.slot,instant:s.instant,detail:s.detail,motion:s.motion,invertX:s.invertX,invertY:s.invertY});
 const info=(s,str)=>{s.hint=str;s.ttl=2.4};
 function home(s){s.drag=s.tilt=0;s.mag=1}
 // Invert only new pointer deltas. The current camera pose and scripted moves stay intact.
 function rotate(s,dx,dy){
  s.drag=clamp(s.drag+(s.invertX?-dx:dx)*.0032,-1.55,1.55);
  s.tilt=clamp(s.tilt-(s.invertY?-dy:dy)*.0023,-.31,.69)
 }
 function focus(s,k,layer=s.layer){
  if(!N[k])return;
  if(k!==s.k||s.layer!==layer)s.change=0;
  if(s.k!==k)s.variant=0;
  if(layer!==s.layer)home(s);
  s.layer=layer;s.k=k;
  if(s.who>=0&&!N[k].people.includes(s.who))s.who=-1
 }
 function chapter(s,i,l=0){
  const arr=visible(s,i);
  if(!arr.length)return;
  const key=[s.k,s.current?.r.at].find(k=>arr.includes(k))||arr.find(k=>read(s,k))||arr[0];
  focus(s,key,l)
 }
 function select(s,who){
  s.who=who;
  const a=chs(s);
  chapter(s,a.includes(N[s.k].ch)?N[s.k].ch:a[0]);s.change=0;home(s)
 }
 function dest(s){
  const k=s.k,n=N[k],cur=s.current;
  if(cur&&!s.variant&&(cur.r.at===k||(!s.layer&&N[cur.r.at].ch===n.ch&&s.who<0)))return [cur,'続きを読む'];
  const saved=record(s,k);
  if(saved)return [{r:saved,line:0},n.pick?'選び直す':'ここから読む'];
  if(k===g.start||!cur&&!Object.keys(s.log).length)return [slot(F.init(g)),'物語を始める'];
  // For an unvisited point, find the nearest recorded decision that can lead there.
  const eligible=paths.filter(st=>st.n.id===k||st.trail.some(x=>x.n.id===k));
  let best=null,bestRank=-1;
  for(const st of eligible){
    for(const [i,{n:p}] of st.trail.entries()){
      if(p.id===k)break;
      if(p.pick&&i>bestRank&&read(s,p.id)){
       const r=F.prefix(st,p.id);
       if(s.log[p.id].some(q=>JSON.stringify(q.answers)===JSON.stringify(r.answers))){bestRank=i;best={r,line:0}}
      }
    }
  }
  if(cur&&eligible.some(st=>st.trail.findIndex(x=>x.n.id===cur.r.at)>=0&&st.trail.findIndex(x=>x.n.id===cur.r.at)<(st.trail.findIndex(x=>x.n.id===k)===-1?Infinity:st.trail.findIndex(x=>x.n.id===k))&&JSON.stringify(F.prefix(st,cur.r.at)?.answers)===JSON.stringify(cur.r.answers)))return [cur,'現在地から読む'];
  return best?[best,'手前の選択へ']:[slot(F.init(g)),'最初から読む']
 }
 const paths=F.journeys(g);
 const line=s=>s.active.n.lines[s.row];
 const full=s=>s.seen>=line(s)[1].length;
 function stamp(s){
   if(s.replay)return;
   s.current={r:F.save(s.active),line:s.row};
   s.rev++
 }
 function reveal(s){
  s.seen=line(s)[1].length;
  if(!s.replay&&s.row===s.active.n.lines.length-1&&!s.marked){
   F.mark(s.log,s.active);s.rev++;s.marked=true;
   if(s.active.n.end){s.fx='bell';s.auto=false}
  }
 }
 function begin(s,index=0){
  s.row=index;s.seen=s.age=s.wait=0;s.hide=false;s.marked=false;s.hot='';
  stamp(s);
  if(!s.motion||s.instant)reveal(s)
 }
 function launch(s,pos,remember=true){
  if(remember&&s.current&&JSON.stringify(s.current)!==JSON.stringify(pos))s.prev=s.current;
  s.mode='story';s.active=restore(pos.r);s.panel='';s.auto=false;s.replay=null;s.who=-1;
  begin(s,pos.line)
 }
 function replay(s){
  const target=restore(record(s,s.k));if(!target)return;
  s.replay=target.trail.map(({n,e})=>({n,e})).concat({n:target.n});
  s.index=0;s.mode='story';s.auto=true;s.active={n:s.replay[0].n};begin(s)
 }
 function exit(s){
  if(!s.replay){focus(s,s.active.n.id,1);home(s)}
  s.auto=s.hide=false;s.active=null;s.panel='';s.replay=null;s.mode='map';s.age=s.change=0;s.hot=''
 }
 function next(s,answer){
  if(s.hide){s.hide=false;return}
  if(!full(s))return reveal(s);
  if(s.row+1<s.active.n.lines.length)return begin(s,s.row+1);
  if(s.replay){
    if(++s.index===s.replay.length)return exit(s);
    s.active={n:s.replay[s.index].n};return begin(s)
  }
  if(s.active.n.end)return exit(s);
  if(s.active.n.pick&&!answer){s.auto=false;return}
  if(F.advance(s.active,answer)){s.fx=answer?'select':'step';begin(s)}
 }
 function move(s,d){
  if(!s.layer){
   const arr=chs(s);
   chapter(s,arr[wrap(arr.indexOf(N[s.k].ch)+d,arr.length)])
  }else{
   const arr=chs(s).flatMap(i=>visible(s,i));
   focus(s,arr[wrap(arr.indexOf(s.k)+d,arr.length)])
  }
 }
 function tour(s,track){
  const st=restore(s.current?.r);
  let order=track&&st?[...st.trail.map(p=>p.n.id),st.n.id]:chs(s).map(i=>visible(s,i)[0]);
  if(track&&!st)return info(s,'物語を始めると現在地までの航跡が残ります');
  const old={k:s.k,who:s.who,layer:s.layer,variant:s.variant};
  if(track)s.who=-1;
  s.tour={track,order,index:0,elapsed:0,duration:track?1.46:3.18,old};
  home(s);focus(s,order[0],0);s.change=0
 }
 function stop(s,revert=false){
  if(revert)Object.assign(s,s.tour.old);
  s.tour=null;s.change=0;home(s)
 }
 function act(s,id){
  id=id.replace(/^(rail|also|label)\./,'');
  s.fx='tap';
  if(s.confirm){
   const q=s.confirm;s.confirm=null;
   if(id==='yes'){
    if(q.save){s.slot=s.current;s.rev++;s.panel='';info(s,'手動記録に保存しました')}
    else launch(s,q.pos)
   }
   return
  }
  if(s.tour){
   if(id==='mute'){s.mute=!s.mute;return}
   if(id==='pause'){s.tour.paused=!s.tour.paused;return}
   if(id==='back'||id==='stop')return stop(s,true);
   if(id==='next'||id==='prev'){
    const q=s.tour;q.index=wrap(q.index+(id==='next'?1:-1),q.order.length);q.elapsed=0;focus(s,q.order[q.index],0);s.change=0;return
   }
   stop(s)
  }
  if(id==='mute'){s.mute=!s.mute;return}
  if(id==='menu'){s.panel=s.panel?'':'menu';s.auto=false;return}
  if(s.panel){
   if(id==='back')s.panel='';
   if(['instant','motion','detail','invertX','invertY'].includes(id)){s[id]=!s[id];s.rev++}
   if(id==='save'&&!s.replay&&s.current)s.confirm={save:true,title:s.slot?'手動記録を上書きしますか？':'この位置を保存しますか？'};
   if(['prevSave','slot','current'].includes(id)){
    const pos=id==='prevSave'?s.prev:s[id];
    if(pos)s.confirm={pos,title:'この記録から再開しますか？'}
   }
   if(id==='resetView'){if(s.mode==='story')exit(s);s.panel='';select(s,-1);focus(s,s.current?.r.at||g.start,0)}
   return
  }
  if(s.mode==='story'){
   if(id==='back'&&s.hide){s.hide=false;return}
   if(id==='map'||id==='back')return exit(s);
   if(id==='hide'){s.hide=!s.hide;s.auto=false;return}
   if(id==='auto'){s.auto=!s.auto;return}
   if(id==='finish')return exit(s);if(id==='go'){s.auto=false;return next(s)}
   if(id==='earlier'&&s.replay){s.index=Math.max(0,s.index-1);s.active={n:s.replay[s.index].n};begin(s);return}
   if(s.replay)return;
   if(id==='retry'){
    const q=s.active.trail.findLast(u=>u.n.pick);
    if(q)launch(s,{r:F.prefix(s.active,q.n.id),line:0});return
   }
   if(id.startsWith('answer:')&&s.active.n.pick){s.auto=false;next(s,id.slice(7))}
   return
  }
  if(id==='time')select(s,-1);
  else if(id==='people')select(s,s.who>=0?s.who:N[s.k].people[0]);
  else if(id.startsWith('who:'))select(s,+id.slice(4));
  else if(id.startsWith('ch:')){
    const i=+id.slice(3);if(i===N[s.k].ch&&!s.layer)focus(s,s.k,1);else chapter(s,i);
    s.fx='select'
  }else if(id.startsWith('event:')){const k=id.slice(6);focus(s,k,s.k===k?2:1);s.fx='select'}
  else if(id==='in')focus(s,s.k,clamp(s.layer+1,0,2));
  else if(id==='out'||id==='back'){if(!s.layer&&s.who>=0)select(s,-1);else focus(s,s.k,Math.max(0,s.layer-1))}
  else if(id==='overview'){home(s);focus(s,s.k,0)}
  else if(id==='next'||id==='prev'){home(s);move(s,id==='next'?1:-1)}
  else if(id==='locate'){if(s.current){s.who=-1;home(s);focus(s,s.current.r.at,1)}else focus(s,g.start,0)}
  else if(id==='tour'||id==='trace')tour(s,id==='trace');
  else if(id==='start'){
    const [pos]=dest(s);
    if(s.current&&JSON.stringify(pos)!==JSON.stringify(s.current))s.confirm={pos,title:'現在地を退避して読み直しますか？'};
    else launch(s,pos)
  }else if(id==='replay')replay(s);
  else if(id==='variant'&&read(s,s.k))s.variant=(s.variant+1)%s.log[s.k].length
 }
 function tick(s,dt){
   const d=s.motion?dt:1;s.age+=d;s.change+=d;s.appeared+=d;s.ttl=Math.max(0,s.ttl-dt);
   if(s.panel||s.confirm||s.hide||s.tour?.paused)return;
   if(s.motion)s.t+=dt;
   if(s.tour){
    const q=s.tour;q.elapsed+=dt;
    if(q.elapsed>=q.duration){
      q.elapsed-=q.duration;q.index++;
      if(q.index>=q.order.length){stop(s,!q.track);return}
      focus(s,q.order[q.index],0);s.change=0;s.fx='select'
    }
   }
   if(s.mode!=='story')return;
   if(!full(s)){
    if(s.seen+dt*28>=line(s)[1].length||s.instant||!s.motion)reveal(s);else s.seen+=dt*28
   }else if(s.auto){
    if(!s.replay&&(s.active.n.pick||s.active.n.end)&&s.row===s.active.n.lines.length-1){s.auto=false;return}
    s.wait+=dt;if(s.wait>1.19+line(s)[1].length*.042)next(s)
   }
 }
 return {B,F,C,N,cast,groups,ends,g,make,num,wrap,clamp,read,visited,visible,chs,record,restore,full,line,pack,info,dest,tick,act,paths,focus,chapter,home,rotate}
})();
if(typeof module!=='undefined')module.exports=Route;

const Ports=[[404,-137,1],[876,361,0],[296,80,1],[-598,157,0],[-539,-143,0],[863,-569,1],[-508,-349,0],[-877,483,0],[247,168,0],[532,578,0],[-261,-134,0],[-628,-194,0],[-4,386,0],[-422,459,0],[7,-278,1],[612,-526,1],[671,35,1],[392,232,0],[-820,-126,0],[-542,-281,0],[-428,-62,0],[-860,-256,0],[526,192,0],[534,4,1],[-768,402,0],[598,197,0],[434,-52,1],[608,486,0],[404,-218,1],[369,590,0],[-248,508,0],[100,110,0],[-634,79,0],[594,-18,1],[-309,415,0],[-168,538,0],[444,273,0],[229,24,1],[-589,-323,0],[468,-174,1],[375,298,0],[-865,619,0],[788,-108,1],[463,571,0],[-777,-282,0],[-804,-352,0],[621,302,0],[-495,438,0],[368,372,0],[-765,583,0],[-681,373,0],[-408,-382,0],[688,330,0],[-53,-354,1],[803,608,0],[-218,-82,0],[712,599,0],[-440,200,0],[-328,508,0],[-788,486,0],[23,-205,0],[262,249,0],[352,33,1],[119,418,0],[41,447,0],[288,-9,1],[-882,556,0],[506,-55,1],[841,-257,1],[169,100,0],[541,511,0],[-783,-26,0],[-867,-71,0],[749,-175,1],[-710,-312,0],[-525,-210,0],[479,-322,1],[549,-532,1],[-732,-73,0],[-68,-474,1],[-478,-275,0],[193,420,0],[692,104,1]];

// A moving camera is shared by the ground, raised paths, captions and pointer tests.
const Optics=(()=>{
 const {C,N,groups}=Route;
 const {cos,sin,exp,min,max,abs}=Math;
 const mix=(a,b,f)=>a+(b-a)*f;
 function place(k){
  const n=N[k],p=C[n.ch],layout=eventLayout[n.ch];
  const [x,y]=layout[k];return [p.x+x,p.y+y]
 }
 const eventLayout=groups.map((list,ch)=>{
  const {pos,columns}=Route.F.layout(Route.g,list);
  return Object.fromEntries(list.map(k=>{
   const {x,y}=pos.get(k);
   const dx=columns.length===1?0:(x-(columns.length-1)*.5)*92;
   const dy=y*min(82,180/max(1,columns[x].length-1));
   return [k,[dx+dy*.27,dy-.3*dx]]
  }))
 });
 function view(s,W,H,dt){
  const m=H>W,t=s.t,ch=N[s.k].ch,n=C[ch],wide=!s.layer;
  const [x,y]=place(s.k);
  let aim={x:0,y:9,yaw:(m?-.5:-.01)+.036*sin(t*.31),pitch:(m?.86:.64)+.052*cos(t*.29),dist:m?1930:1395,px:m?W*.5:700,py:m?(H-410)*.5+48:467};
  if(!wide){
    const close=s.layer===2;
    Object.assign(aim,{x:close?x:n.x,y:close?y:n.y,yaw:.18+.15*sin(t*.54),pitch:.78+.053*sin(t*.46),dist:(close?306:455)*(m?1.46:1),px:m?450:745,py:m?(H-410)*.5+70:468})
  }
  if(s.tour){
    const tr=s.tour,p=tr.elapsed/tr.duration,ratio=tr.index/(tr.order.length-1||1);
    const [tx,ty]=tr.track?place(s.k):[n.x,n.y],high=tr.index===0||tr.index===tr.order.length-1;
    Object.assign(aim,{x:tx,y:ty,yaw:-.48+.9*ratio+.14*p,pitch:.43+.27*(.5+.5*sin(tr.index*1.81+p)),dist:(high?839:560+130*cos(tr.index*3.3))*(1.11-p*.23)*(m?1.24:1),px:m?450:804,py:m?H*.46:488})
  }else if(wide&&s.motion){
    const a=Math.max(0,1-s.appeared/1.48)**3;
    aim.dist+=410*a;aim.yaw-=a*.19;aim.pitch-=a*.26
  }
  if(wide&&!s.tour&&s.mag>1){
    const f=1-1/s.mag;aim.x=mix(aim.x,n.x,f);aim.y=mix(aim.y,n.y,f)
  }
  aim.dist/=s.mag;aim.yaw+=s.drag;aim.pitch=Route.clamp(aim.pitch+s.tilt,.34,1.445);
  if(!s.cam||s.cam.m!==m||!s.motion)s.cam={a:aim,b:{...aim},m};
  // Cascaded damping keeps velocity continuous if the destination changes mid-flight.
  const {a,b}=s.cam,f=1-exp(-dt*(s.tour?(s.tour.track?7.2:4.8):9.4));
  for(let k of Object.keys(aim)){a[k]=mix(a[k],aim[k],f);b[k]=mix(b[k],a[k],f)}
  const {yaw,pitch,dist,px,py}=b,F=m?1010:1240,u=cos(yaw),v=sin(yaw),sp=sin(pitch),cp=cos(pitch);
  function project(x,y,z=0){
   x-=b.x;y-=b.y;
   const rx=u*x-v*y,ry=v*x+u*y,depth=dist-ry*cp-z*sp,k=F/max(42,depth);
   return [px+rx*k,py+(ry*sp-z*cp)*k,k,depth]
  }
  return {...b,F,u,v,sp,cp,project}
 }
 return {view,place}
})();
// GPU projection on browsers with a software projection for movie rendering and older devices.
function seafloor(image,surface){
 const el=surface(8,8);
 let gl=typeof document==='undefined'?null:el.getContext('webgl2',{antialias:false,alpha:false,depth:false,preserveDrawingBuffer:false});
 let gpu,soft;
 if(gl)try{
  const program=gl.createProgram();
  function attach(type,src){
   const shader=gl.createShader(type);gl.shaderSource(shader,'#version 300 es\n'+src);gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
   gl.attachShader(program,shader)
  }
  attach(gl.VERTEX_SHADER,'void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.); }');
  attach(gl.FRAGMENT_SHADER,`precision highp float;
    uniform sampler2D tex;
    uniform vec4 heading,axis,pixel;
    uniform vec2 centre;
    out vec4 col;
    void main(){
     vec2 xy=gl_FragCoord.xy*pixel.xy+pixel.zw;
     float s=axis.x,c=axis.y,d=axis.z,f=axis.w;
     float slope=f*s+xy.y*c;
     float b=xy.y*d/max(1.,slope),a=xy.x*(d-b*c)/f;
     vec2 p=centre+vec2(a*heading.x+b*heading.y,b*heading.x-a*heading.y);
     vec2 uv=p/vec2(3000.,2000.)+.5;
     float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
     float soft=1.45*smoothstep(115.,385.,abs(xy.y));
     vec3 ground=texture(tex,uv,soft-.4).rgb;
     vec3 fog=vec3(.008,.014,.044);
     col=vec4(mix(fog,ground,smoothstep(.0,.095,edge)*smoothstep(0.,160.,slope)),1.);
    }`);
  gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Projection link');
  gl.useProgram(program);
  const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  for(let k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
  const u=Object.fromEntries(['heading','axis','pixel','centre'].map(k=>[k,gl.getUniformLocation(program,k)]));
  gpu=(cam,W,H,w,h)=>{
   if(el.width!==w||el.height!==h){el.width=w;el.height=h;gl.viewport(0,0,w,h)}
   gl.uniform4f(u.heading,cam.u,cam.v,0,0);
   gl.uniform4f(u.axis,cam.sp,cam.cp,cam.dist,cam.F);
   gl.uniform4f(u.pixel,W/w,-H/h,-cam.px,H-cam.py);
   gl.uniform2f(u.centre,cam.x,cam.y);
   gl.drawArrays(gl.TRIANGLES,0,3);return el
  };
  el.addEventListener('webglcontextlost',()=>{gpu=null})
 }catch{gpu=null}
 function cpu(){
  const tex=surface(image.width,image.height),tc=tex.getContext('2d');tc.drawImage(image,0,0);
  const plate=surface(8,8),pc=plate.getContext('2d');let pixels,dst;
  const data=tc.getImageData(0,0,image.width,image.height).data,src=new Uint32Array(data.buffer);
  const R=image.width,H0=image.height;
  return (cam,W,H,w,h)=>{
   if(w!==plate.width||h!==plate.height){plate.width=w;plate.height=h;pixels=pc.createImageData(w,h);dst=new Uint32Array(pixels.data.buffer)}
   const {px,py,F,cp,sp,u,v,dist,x,y}=cam;
   for(let j=0,k=0;j<h;j++){
    const dy=(j+.5)*H/h-py,sy=dy*dist/Math.max(1,F*sp+dy*cp),step=(dist-sy*cp)/F;
    let U=(x+sy*v-px*step*u)*1.2+R*.5,V=(y+sy*u+px*step*v)*1.2+H0*.5;
    const du=step*u*W/w*1.2,dv=-step*v*W/w*1.2;
    for(let i=0;i<w;i++,U+=du,V+=dv){
      dst[k++]=U>=0&&V>=0&&U<R&&V<H0?src[(U|0)+(V|0)*R]:0xff0b0402
    }
   }
   pc.putImageData(pixels,0,0);return plate
  }
 }
 return (context,cam,W,H)=>{
  const k=Math.min(gpu?1.24:typeof document==='undefined'?1:.78,context.canvas.width/W);
  const plate=(gpu||(soft??=cpu()))(cam,W,H,Math.round(W*k),Math.round(H*k));context.drawImage(plate,0,0,W,H)
 }
}

function makePainter(canvas,art,surface){
 const V=Route,{B,F,g,C,N,groups,cast,read,visited,clamp,num}=V,TAU=2*Math.PI;const K=(n,a=0,b=1)=>clamp(n,a,b),S=(v,l=0,h=1)=>{const n=K((v-l)/(h-l),0,1);return n*n*(3-2*n)},M=(x,y,u)=>x+(y-x)*u;
 const {sin,cos,max,min,abs,round,floor,PI,pow,exp}=Math;
 const ink='#030914',ice='#9eeeff',fog='#b6cddd',white='#f6fbff';
 const mono='"DM Mono",monospace',bar='Barlow,sans-serif',eng='Inter,sans-serif',jp='"Yu Gothic","Hiragino Sans","Noto Sans CJK JP",sans-serif',serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';
 let c=canvas.getContext('2d',{alpha:false});
 let W,H,X,Y,m,s,fx,t,n,hue,hits,hot,age;
 const save=fn=>{c.save();try{fn()}finally{c.restore()}};
 const a=(op,fn,blend)=>{if(op<.001)return;c.save();c.globalAlpha*=K(op);if(blend)c.globalCompositeOperation=blend;fn();c.restore()};
 const at=(x,y,fn,sx=1,sy=sx,r=0)=>save(()=>{c.translate(x,y);if(r)c.rotate(r);c.scale(sx,sy);fn()});
 const rect=(x,y,w,h,fill)=>{c.fillStyle=fill;c.fillRect(x,y,w,h)};
 const path=(points,fill,width=0,closed=false)=>{c.beginPath();for(const p of points)c.lineTo(p[0],p[1]);if(closed)c.closePath();if(width){c.strokeStyle=fill;c.lineWidth=width;c.stroke()}else{c.fillStyle=fill;c.fill()}};
 const line=(x,y,xx,yy,col,w=1)=>path([[x,y],[xx,yy]],col,w);
 const grad=(x,y,x1,y1,...stops)=>{let g=c.createLinearGradient(x,y,x1,y1);for(const [k,col] of stops)g.addColorStop(k,col);return g};
 const bevel=(x,y,b,h,d)=>[[x+d,y],[x+b,y],[x+b,y+h-d],[x+b-d,y+h],[x,y+h],[x,y+d]];
 const clip=(pts,fn)=>save(()=>{c.beginPath();for(let p of pts)c.lineTo(...p);c.closePath();c.clip();fn()});
 const dot=(x,y,r,col,width=0,left=0,right=TAU)=>{c.beginPath();c.arc(x,y,r,left,right);if(width){c.lineWidth=width;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}};
 const txt=(str,x,y,size,col=white,font=jp,sp=0,align="left",wt=font===mono?400:700)=>{
    c.font=wt+' '+size+'px '+font;c.textBaseline="middle";c.fillStyle=col;c.textAlign=align;
    if(sp)c.letterSpacing=sp+'px';c.fillText(str,x+(align==='center'?sp/2:align==='right'?sp:0),y);if(sp)c.letterSpacing='0px'
 };
 const cross=(x,y,r,col,w=1)=>{line(x-r,y,x+r,y,col,w);line(x,y-r,x,y+r,col,w)};
 const diamond=(x,y,b,col,w=0)=>path([[x-b,y],[x,y-b],[x+b,y],[x,y+b]],col,w,true);
 const star=(x,y,r,col)=>path([[x-r,y],[x-r*.16,y-r*.16],[x,y-r*1.45],[x+r*.16,y-r*.16],[x+r,y],[x+r*.16,y+r*.16],[x,y+r*1.45],[x-r*.16,y+r*.16]],col);
 const glows=new Map();
 function light(x,y,w,h,col,op){
  if(!fx.glow||op<=0)return;
  let q=glows.get(col);
  if(!q){q=surface(256,256);let ctx=q.getContext('2d'),g=ctx.createRadialGradient(128,128,0,128,128,128);
   for(const [p,k] of [[0,'ff'],[.12,'ac'],[.35,'45'],[.66,'11'],[1,'00']])g.addColorStop(p,col+k);
   ctx.fillStyle=g;ctx.fillRect(0,0,256,256);glows.set(col,q)}
  a(op*fx.bloom/54,()=>c.drawImage(q,x-w,y-h,2*w,2*h),'lighter')
 }
 function flare(x,y,width,col,str=1){
  if(!fx.glow)return;
  a(str,()=>{light(x,y,width,width*.052,col,.76);light(x,y,width*.19,width*.2,col,.6);
   line(x-width,y,x+width,y,grad(x-width,y,x+width,y,[0,col+'00'],[.5,white],[1,col+'00']),1.6);
   star(x,y,min(7,width*.045),white)},'lighter')
 }
 function hit(id,name,x,y,w,h,op=1){
   const x0=max(0,x),y0=max(0,y),w0=min(W,x+w)-x0,h0=min(H,y+h)-y0;
   if(w0>2&&h0>2)hits.push({id,name,x:x0,y:y0,w:w0,h:h0})
 }
 function icon(id,x,y,k,col){
  at(x,y,()=>{
   c.lineCap='round';c.lineJoin='round';
   const l=(...v)=>path(v,col,2.1),L=(...v)=>line(...v,col,2);
   if(id==='auto'||id==='skip'){
    for(let d of id==='skip'?[-6,4]:[0])path([[-5+d,-9],[7+d,0],[-5+d,9]],col,id==='skip'?1.5:0,true);
    if(id==='auto')dot(0,0,14,col,1.45,-1,3.75)
   }
   if(id==='log'){for(let j=-1;j<=1;j++){L(-6,j*7,12,j*7);rect(-13,j*7-1.4,2.8,2.8,col)}}
   if(id==='hide'){l([-14,0],[-7,-6],[0,-8],[7,-6],[14,0],[7,6],[0,8],[-7,6],[-14,0]);dot(0,0,4,col);L(-10,11,10,-11)}
   if(id==='cfg')for(let i=-1;i<2;i++){let u=i===0?6:-5+i*2;L(-12,8*i,u-4,8*i);L(u+4,i*8,12,i*8);dot(u,i*8,3,col,1.7)}
   if(id==='fs')for(const dx of [-1,1])for(const dy of [-1,1])l([dx*4,dy*11],[dx*11,dy*11],[dx*11,dy*4]);
   if(id==='mute'){
     path([[-13,-4],[-8,-4],[-1,-10],[-1,10],[-8,4],[-13,4]],col,1.9,true);
     if(s.mute){L(4,-4,12,4);L(4,4,12,-4)}else{dot(0,0,7,col,2,-.72,.72);dot(0,0,12,col,2,-.76,.76)}
   }
   if(id==='close'){L(-9,-9,9,9);L(9,-9,-9,9)}
  },k)
 }
 function emblem(x,y,k){
   at(x,y,()=>{
     dot(0,0,24,white+'ac',1.4,.12,5.72);
     dot(0,0,30,gold,2.15,-1.32,.38);
     at(0,0,()=>{star(0,0,18,white);dot(0,0,2.8,ink)},1.06,1.12,.23);
     at(0,0,()=>dot(0,0,39,gold,2,-.17,3.07),1,.26,-.46);
     diamond(9,-29,3,gold)
   },k)
 }
 const gold='#ffe0a3',blue='#70c8fc',dark='#020719';
 let field;
 const center=(str,x,y,sz,cl=white,font=jp,sp=1,wt)=>txt(str,x,y,sz,cl,font,sp,'center',wt);
 function fit(str,x,y,w,size,col=white,font=jp,sp=1,al='left',wt=700){
  c.font=wt+' '+size+'px '+font;
  const width=c.measureText(str).width+str.length*sp;
  txt(str,x,y,min(size,size*w/max(1,width)),col,font,sp,al,wt)
 }
 function wrap(text,limit){
   const lines=[];
   for(let v of text.split('\n')){
    while(v.length>limit){
     let k=limit;
     if('。、？！…」』'.includes(v[k]))k--;
     if('「『'.includes(v[k-1]))k--;
     lines.push(v.slice(0,k));v=v.slice(k)
    }
    lines.push(v)
   }
   return lines
 }
 function type(str,x,y,sz,col,font=jp,sp=1,phase=s.change){
   if(!s.motion||phase>.72)return txt(str,x,y,sz,col,font,sp);
   let px=x;c.font='700 '+sz+'px '+font;
   for(const [i,ch] of [...str].entries()){
    const f=S(phase+.08,i*.018,.27+i*.018);
    a(f,()=>txt(ch,px+18*(1-f),y,sz,col,font));px+=c.measureText(ch).width+sp
   }
 }
 function button(id,str,x,y,w,h,lit=false,col=ice,sz=m?29:22){
   const hover=id===hot,shape=bevel(x,y,w,h,11);
   path(shape,lit?grad(x,y,x+w,y,[0,col],[.63,'#f5fdff'],[1,col]):hover?'#23465cfa':'#040e21df');
   path(shape,lit||hover?white:col+'86',hover?2:1.2,true);
   if(lit){line(x+10,y+h-4,x+w*.51,y+h-4,ink+'5f',2);flare(x+w*.32,y,95,col,.55)}
   fit(str,x+w/2,y+h/2,w-23,sz,lit?ink:hover?col:white,jp,1.6,'center');
   hit(id,str,x,y,w,h)
 }
 function stamp(id,x,y,k=1){
  dot(x,y,28*k,'#031022b9');dot(x,y,28*k,id===hot?white:ice+'77',1.3);
  icon(id,x,y,k*1.2,id===hot?gold:white);
  hit(id,id==='mute'?(s.mute?'音をオンにする':'消音する'):'全画面切替',x-34*k,y-34*k,k*68,k*68)
 }
 // Art slots are independent of route count. A single sheet provides the three guest portraits.
 function imagePart(r){
  const pic=art[r.id]||art.guests;
  if(pic!==art.guests)return [pic,0,0,pic.width,pic.height];
  const width=pic.width/3;return [pic,width*(r.i-3)+2,0,width-4,pic.height]
 }
 function frame(r,x,y,w,h,k=1,ex=.52,ey=.32,shot=''){
  let [pic,u,v,pw,ph]=shot?[art[shot],0,0,art[shot].width,art[shot].height]:imagePart(r);
  const z=max(w/pw,h/ph)*k,sw=w/z,sh=h/z,[xx,yy]=shot?[.5,.3]:r.eye;
  c.drawImage(pic,u+K(xx*pw-ex*sw,0,pw-sw),v+K(yy*ph-ey*sh,0,ph-sh),sw,sh,x,y,w,h)
 }
 function medallion(r,x,y,rad){
  save(()=>{
    c.beginPath();c.arc(x,y,rad,0,TAU);c.clip();
    frame(r,x-rad,y-rad,rad*2,rad*2,r.i<3?2.27:1.06,.5,.445);
    rect(x-rad,y,2*rad,rad,grad(0,y,0,y+rad,[0,ink+'00'],[1,ink+'a3']))
  });
  dot(x,y,rad,r.color,2)
 }
 function orbit(x,y,rx,ry,rot,col,width=1,from=0,to=TAU){
  c.beginPath();c.ellipse(x,y,rx,ry,rot,from,to);c.strokeStyle=col;c.lineWidth=width;c.stroke()
 }
 function lock(x,y,col,k=1){
   at(x,y,()=>{
    dot(0,-3,6,col,2.4,PI,TAU);line(-6,-3,-6,2,col,2.4);line(6,-3,6,2,col,2.4);
    rect(-9,0,18,12,col);dot(0,5,2,ink)
   },k)
 }
 let seed=16001;
 const rnd=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
 const dust=Array.from({length:192},()=>[rnd(),rnd(),rnd(),rnd()]);
 function ticks(x,y,r,col,offset,density=96){
   at(x,y,()=>{
    for(let i=0;i<density;i++){
     const j=TAU*i/density,l=i%8===0?13:i%4===0?8:3;
     line(r*cos(j),r*sin(j),(r-l)*cos(j),(r-l)*sin(j),col+(i%4?'4c':'bb'),i%4?1:1.8)
    }
   },1,1,offset)
 }

 const sea=seafloor(art.chart,surface),pink='#ff558b',aqua='#2acffa',sky='#70deff',orange='#ffb754',dim='#8daec8',black='#020714';
 let lens,P,marks=[],pins=[],people,chapter,now,mode;
 const colFor=i=>i>=6?pink:i===5?'#d3bcff':sky;
 const hidden=k=>!read(s,k)&&(N[k].private||N[k].end||N[k].ch===1&&!N[k].pick||N[k].ch===3&&!N[k].pick);
 const nameOf=k=>hidden(k)?(N[k].end?'結末 ':N[k].private?'個別通信 ':'未観測 ')+num(groups[N[k].ch].filter(x=>!N[x].pick&&N[x].private===N[k].private).indexOf(k)+1):N[k].title;
 const photo=(key,x,y,w,h,zoom=1,ex=.5,ey=.4)=>{
  const actor=cast.find(r=>r.id===key);
  return frame(actor,x,y,w,h,zoom,ex,ey,actor?'':key)
 };
 function paintBase(){
  sea(c,lens,W,H);
  rect(0,0,W,H,grad(0,0,0,H,[0,'#000313f5'],[.19,'#00031466'],[.42,'#03112720'],[.64,'#02163528'],[.85,'#020715ad'],[1,black]));
  light(W*.68,H*.38,W*.52,H*.29,'#3e386c',.29);
  if(!s.detail)return;
  for(let j=-15;j<=15;j++){
    for(let i=-22;i<=22;i++){
     const q=P(i*65,j*65),[x,y,k,d]=q;
     if(d<120||x<-265||x>W+260||y<-123||y>H+130)continue;
     const tone=(i*65-j*44>140&&j<2)?pink:ice;
     const bold=j%4===0&&i%4===0;
     const u=P((i+1)*65,j*65),v=P(i*65,(j+1)*65);
     line(x,y,u[0],u[1],ice+(j%4===0?'3d':'1c'),.85);
     line(x,y,v[0],v[1],ice+(i%4===0?'38':'1b'),.9);
     if(bold){
      cross(x,y,K(k*5,3,9),ice+'c9',1.2);
      txt((i+28)+' / '+(j+24),x+8,y-8,K(10*k,9,15),ice+'9a',mono,.8)
     }else dot(x,y,K(k*1.12,.8,1.65),tone+'a4')
    }
  }
  for(const [x,y,p] of Ports){
    const [a,b,sc,z]=P(x,y);
    if(a<-76||a>W+76||b<-56||b>H+90||z<130)continue;
    const col=p?pink:sky;
    for(let i=0;i<21;i++){
      const u=x+cos(i*11.3+x)*i*1.24,v=y+sin(i*4.2+y)*i*.94;
      const h=2+13*(.5+.5*cos(i*7.3-x*.5))**5;
      const [tx,ty,k]=P(u,v,h),bot=P(u,v,0);
      line(bot[0],bot[1],tx,ty,col+'67',min(4.2,k*1.8));
      if(i%4===0)rect(tx-1,ty,min(3.4,k*1.5),1.25,white+'b0')
    }
    light(a,b-4*sc,46*sc,27*sc,col,.19)
  }
  const floorLabels=[[-648,103,'NORTH   BASIN'],[-315,355,'S H E L F    0 7'],[-95,-330,'N A R U   I S L E S'],[85,-110,'ASTER    STRAIT'],[357,271,'LOW   TIDE'],[580,-310,'E A S T     B A N K'],[-840,-167,'LORAN'],[21,423,'MIZUHO  BANK']];
  for(let [x,y,name] of floorLabels){
   const [u,v,k,d]=P(x,y),[u1,v1]=P(x+43,y);if(d<180||u<0||u>W||v<0||v>H)continue;
   at(u,v,()=>center(name,0,0,16,white+'87',mono,3),K(k,.65,1.76),K(k*.83,.57,1.5),Math.atan2(v1-v,u1-u))
  }
  // Reference meridians and an illuminated sea-level contour, visible through the route.
  for(let j=0;j<2;j++){
   const col=j?pink:ice,ar=[];
   for(let i=0;i<=100;i++){
    const x=142+j*27+sin(i*.11)*50+i*3.9,y=-625+i*7.12,z=18+8*sin(i*.11+t);
    const D=P(x,y,z),E=P(x,y,0);if(D[3]<130)continue;
    if(i%2===0)line(...D.slice(0,2),...E.slice(0,2),col+(j?'51':'37'),1.3);
    ar.push(D)
   }
   if(ar.length>2)path(ar,col+(j?'97':'4a'),1.35)
  }
  for(let [u,v,w,b] of dust){
    const x=u*W+sin(v*15+t*.33)*4,y=H*((v-t*.006*b)%1);
    if(y<0)continue;
    const tone=u>.54&&v<.43?pink:sky;
    if(w>.91)light(x,y,32*b+4,25*b+4,tone,.26);
    a(.4+.34*sin(u*13+t),()=>dot(x,y,1+b,tone))
  }
 }
 function loop(x,y,z,rad,col,width=1,from=0,to=TAU){
  const p=[];
  for(let j=0;j<=56;j++){
   const b=M(from,to,j/56),q=P(x+rad*cos(b),y+rad*sin(b),z);
   if(q[3]>124)p.push(q)
  }
  if(p.length>1)path(p,col,width)
 }
 function post(x,y,h,col,sel,tag,active){
  const low=P(x,y),tip=P(x,y,h);
  const [a,b,k,d]=tip;
  if(d<150||a<-180||a>W+180||b<-155||b>H+190)return;
  let sz=K(k,.65,2),r=(sel?37:21)/sz,base=low.slice(0,2);
  const pulse=(t*.46)%1;
  light(...base,90,49,col,sel?.98:.44);
  loop(x,y,0,r,col+'ed',sel?2.2:1.2);
  loop(x,y,0,r*.58,col+'d4',2.2);
  if(sel){
   loop(x,y,0,r*1.33,white+'9e');
   for(let i=0;i<2;i++){
    const p=(pulse+i*.5)%1;
    loop(x,y,0,r*(1.1+p*1.6),col+round(255*(1-p)).toString(16).padStart(2,"0"),1.6);
    loop(x,y,0,r*1.8,col,2.8,t*.8+i*PI,t*.8+.94+i*PI)
   }
   for(let i=0;i<44;i++){
    const b=i*TAU/44+t*.16;
    const q=P(x+r*1.58*cos(b),y+r*1.58*sin(b)),p=P(x+r*1.7*cos(b),y+r*1.7*sin(b));
    line(q[0],q[1],p[0],p[1],col+'98',i%4?1:1.9)
   }
   path([[low[0]-r*k,low[1]],[a-3,b],[a+3,b],[low[0]+r*k,low[1]]],grad(0,b,0,low[1],[0,col+'06'],[1,col+'53']));
   flare(...base,163,col,.86)
  }
  line(...base,a,b,col+'35',sel?10:6);line(...base,a,b,col,sel?2.2:1.4);
  const v=M(low[0],a,pulse),w=M(low[1],b,pulse);
  star(v,w,4.2,white);light(v,w,21,32,col,.66);
  diamond(...base,5,white);
  const size=m?1.23:1;
  light(a,b,sel?78:36,sel?78:36,col,sel?.76:.57);
  if(sel){
   dot(a,b,22*size,col+'64',1.45);
   for(let i=0;i<4;i++)dot(a,b,25*size,col,2.2,t*.55+i*PI/2,t*.55+i*PI/2+.74);
   flare(a,b,119,col,1)
  }
  diamond(a,b,(sel?16:11)*size,sel?gold:black);
  diamond(a,b,(sel?16:11)*size,sel?white:col,1.9);
  if(tag==='pick')diamond(a,b,6*size,sel?ink:ice);
  else if(tag==='locked')lock(a,b,col,.58*size);
  else dot(a,b,(sel?5:4)*size,sel?black:active?gold:white);
  return tip
 }
 function link(u,v,col,active,index=0,arc=28){
  const points=[],base=[],dash=[];let p1;
  for(let j=0;j<=38;j++){
   const r=j/38,a=M(u[0],v[0],r),b=M(u[1],v[1],r),z=M(u[2],v[2],r)+arc*4*r*(1-r);
   const d=P(a,b,z);
   if(d[3]<146)continue;
   points.push(d);base.push(P(a,b,1));
   if(s.detail&&j%6===0)line(d[0],d[1],base.at(-1)[0],base.at(-1)[1],col+'37',1);
   if((j+index)%4===0)dash.push(d)
  }
  if(points.length<2)return;
  path(base,col+'4d',2);path(points,col+(active?'2c':'12'),active?12:8);
  path(points,col+(active?'69':'3d'),active?5:3.4);
  save(()=>{
   if(!active){c.setLineDash([7,6]);c.lineDashOffset=-t*16}
   path(points,active?white:col,active?2.5:1.85)
  });
  for(let q of dash)dot(q[0],q[1],1.56,white+'c7');
  const at=(t*(active?.54:.32)+index*.21)%1;
  const j=floor(at*(points.length-1)),r=at*(points.length-1)-j;
  const a=M(points[j][0],points[j+1][0],r),b=M(points[j][1],points[j+1][1],r);
  light(a,b,48,48,col,active?.95:.67);star(a,b,active?7:4,white)
 }
 function drawMap(){
  paintBase();
  const detailed=s.layer>0&&!s.tour,route=V.restore(V.record(s,s.k)||s.current?.r);
  const seen=new Set(route?.trail.map(({n,e})=>n.id+'>'+e.to)||[]);
  const top=C.map((p,i)=>[p.x,p.y,[75,96,85,63,101,88,106,61][i]]);
  marks=[];pins=[];
  if(s.tour?.track){
   const {order,index}=s.tour;
   const trail=order.map(k=>[...Optics.place(k),58]);
   for(let j=1;j<trail.length;j++)link(trail[j-1],trail[j],j<=index?gold:sky,j<=index,j,18);
   for(const [i,k] of order.entries()){
     const col=i===index?gold:i<index?ice:sky;
     const tip=post(...trail[i],col,i===index,N[k].pick?'pick':'point',i<=index);
     if(tip&&i===index)marks.push({tip,col,sel:true,id:'event:'+k,i:N[k].ch,str:C[N[k].ch].title})
   }
  }else if(!detailed){
   for(let j=0;j<7;j++){
    const used=visited(s,j+1),on=chapter.i===j||s.tour?.index===j+1;
    link(top[j],top[j+1],used?gold:colFor(j+1),used||on,j,34+(j%3)*14)
   }
   for(const j of [1,3,6]){
    const f=top[j],g=top[j+1],h=[M(f[0],g[0],.5)+(j===1?-102:88),M(f[1],g[1],.5)+(j===1?-12:30),28];
    a(.68,()=>{link(f,h,j===6?pink:sky,false,2,8);link(h,g,j===6?pink:sky,false,3,12)});
    const q=P(...h);if(q[3]>146)diamond(q[0],q[1],6,white,1.8)
   }
   for(const i of [2,6,7,1,3,5,4,0]){
    const ok=people.includes(i),id='ch:'+i,sel=i===chapter.i,col=sel?gold:visited(s,i)?orange:colFor(i);
    a(ok?1:.19,()=>{
     const tip=post(...top[i],col,sel||id===hot,'point',visited(s,i));
     if(tip&&ok)marks.push({tip,col,sel,id,i,str:C[i].title})
    })
   }
  }else{
   const list=groups[chapter.i];
   const pts=Object.fromEntries(list.map(k=>[k,[...Optics.place(k),42]]));
   const next=C[chapter.i+1],prev=C[chapter.i-1];
   for(let k of list){
    const n=N[k];
    for(const e of n.out){
     const used=seen.has(k+'>'+e.to);
     if(pts[e.to])link(pts[k],pts[e.to],used?gold:sky,used,2,14);
     else if(next)a(.45,()=>link(pts[k],[next.x,next.y,65],sky,false,5,32))
    }
    if(prev&&g.prev.get(k)?.some(q=>!pts[q]))a(.45,()=>link([prev.x,prev.y,65],pts[k],sky,false,0,28))
   }
   for(const [i,k] of list.entries()){
    const ok=V.visible(s,chapter.i).includes(k),sel=s.k===k,col=sel?gold:read(s,k)?sky:hidden(k)?pink:ice,id='event:'+k;
    a(ok?1:.23,()=>{
     const tip=post(...pts[k],col,sel||id===hot,N[k].pick?'pick':hidden(k)?'locked':'point',read(s,k));
     if(tip&&ok)marks.push({tip,col,sel,id,i,str:nameOf(k)})
    })
   }
  }
  // Fade defocused terrain behind the heads-up layer.
  rect(0,0,W,H,grad(0,0,0,H,[0,black+'f3'],[.19,black+'23'],[.53,black+'00'],[.77,black+'39'],[1,black]));
  if(!m&&!s.tour)rect(1112,0,488,H,grad(1112,0,W,0,[0,black+'00'],[.5,black+'c5'],[1,black+'f8']));
  for(const q of marks)if(!q.sel)caption(q,detailed);
  const target=marks.find(q=>q.sel);
  if(target)caption(target,detailed);
  return target?.tip
 }
 function caption(q,local){
  const [x,y]=q.tip,{str,col,sel,id,i}=q;
  if(x<0||x>W||y<(m?171:99)||y>H-110)return;
  if(s.tour&&!sel)return;
  const d=m?1.26:1,sz=sel?21:17;
  const label=local?str:num(i+1)+'  '+str;
  const width=min(local?226:189,sz*(label.length+.73))*d;
  let lx=K(x,m?108:width*.5+29,W-(m?108:310)),ly=y-48*d;
  if(!local&&[1,7].includes(i))ly=y+43*d;
  if(!local&&i===4&&!m)ly=y+109;
  if(local&&!m&&N[s.k].ch===7){lx=x+130;ly=y}
  const small=m&&(!local||!sel)&&!s.tour;
  if(small){
   center(num(i+1),x,y-48,30,col,mono,1)
  }else{
   rect(lx-width/2,ly-16*d,width,32*d,grad(lx-width/2,0,lx+width/2,0,[0,black+'75'],[.15,black+'df'],[.91,black+'dd'],[1,black+'66']));
   line(lx-width/2,ly+16*d,lx+width/2,ly+16*d,col+(sel?'da':'75'),sel?2:1);
   fit(label,lx,ly,width-11,sz*d,sel?gold:white,jp,.95,'center')
  }
  if(s.tour)return;
  const rad=m?45:30;
  if(x<(m?W:1290)&&y<(m?H*.72:720))hit(id,label,x-rad,y-rad,rad*2,rad*2);
  if(!small&&lx+width*.5<(m?W:1301))hit('label.'+id,label+'を選択',lx-width/2,ly-18*d,width,36*d)
 }

 function head(){
   const h=m?168:99;
   rect(0,0,W,h,grad(0,0,0,h,[0,black],[1,black+'4e']));
   emblem(62,49,.9);
   txt('WORLDLINE',118,40,m?44:43,white,bar,4);
   txt('ASTER    /    最後の灯台',120,78,m?18:16,ice,jp,2.3);
   line(37,h,W-37,h,ice+'65');line(37,h,163,h,sky,2.4);
   if(!s.tour){
    for(const [i,name] of ['時系列','人物別'].entries()){
     const id=i?'people':'time',x=m?36+215*i:506+i*181,y=m?135:52,w=m?207:176;
     const on=!!i===(s.who>=0);
     if(on||id===hot)rect(x,m?104:12,w,m?63:86,grad(0,8,0,h,[0,ice+'00'],[1,ice+(on?'2b':'0f')]));
     if(on){line(x,h,x+w,h,sky,3);flare(x+w*.52,h,107,sky,.72)}
     center(name,x+w*.5,y,m?29:23,on?white:fog,jp,4);
     hit(id,name,x,y-(m?33:37),w,m?66:74)
    }
    button('tour','航路ツアー',m?501:1006,m?103:23,m?179:164,m?61:54,false,ice,m?26:21);
    button('trace','航跡再生',m?694:1184,m?103:23,m?168:141,m?61:54,false,gold,m?26:21)
   }else{
    const q=s.tour;
    txt(q.track?'FLIGHT LOG':'CINEMATIC TOUR',m?49:585,m?134:49,m?24:22,gold,mono,4);
    const p=(q.index+q.elapsed/q.duration)/q.order.length;
    line(37,h,37+(W-74)*p,h,gold,3);flare(37+(W-74)*p,h,112,gold)
   }
   if(!s.tour)button('menu','記録・設定',m?471:1341,m?20:23,m?215:133,m?66:54,false,ice,m?27:19);
   stamp('mute',m?746:1514,50,m?1.17:.9);stamp('fs',m?838:1572,50,m?1.17:.83)
 }
 function telemetry(){
  if(!s.detail)return;
  for(let dir of [1,-1]){
    const x=dir===1?19:W-19;
    for(let j=0;j<82;j++){
     const y=(m?192:133)+j*(m?(H*.6-192)/82:6.5);
     line(x,y,x+dir*(j%10===0?13:j%5===0?8:3),y,ice+'64')
    }
  }
  if(!m){
    const x=473,y=124;
    for(let i=0;i<=100;i++){
     const l=x+i*6.2;
     line(l,y,l,y+(i%10?4:10),ice+(i%10?'55':'ac'));
     if(i%20===0)center(num((360+round(lens.yaw*57)+i-50)%360),l,y+23,12,fog,mono,1)
    }
    path([[772,119],[792,119],[782,130]],gold);
    txt('AZ   '+((360+lens.yaw*57.296)%360).toFixed(1)+'°     /     ALT   '+round(lens.dist)+' M',47,676,14,ice,mono,1.75);
    for(let i=0;i<84;i++)rect(48+i*3.4,692-(i%5?3:6),1.35,i%5?3:6,i<lens.dist*.043?sky:dim+'62')
  }
 }
 function leader(points,tone,progress){
   const n=points.length-1;
   for(let i=0;i<n;i++){
    const [x,y]=points[i],[u,v]=points[i+1],p=K(progress*n-i);
    if(p===0)break;
    const a=M(x,u,p),b=M(y,v,p);
    line(x,y,a,b,tone+'ab',1.3);
    if(p<1)flare(a,b,40,tone,.7)
   }
 }
 function dossier(tip){
   if(s.layer===2)return;const q=s.tour,local=s.layer>0||q?.track;
   const collapse=m&&!q;
   if(collapse&&s.who>=0)return;
   const x=m?44:52,y=m?212:s.who>=0&&!q?238:164,w=m?236:q?328:274,h=m?123:q?170:138;
   const active=s.motion?S(s.change,0,.49):1;
   let key=local&&!hidden(s.k)?now.pic:chapter.pic;
   if(s.who>=0&&!q&&!local)key=cast[s.who].id;
   if(tip&&!m){
    const [u,v]=tip;
    const orient=u<x+w?x+w*.65:x+w;
    if(v>y+h||u>x+w)
     leader([[orient,y+h],[orient+41,y+h+41],[u-51,y+h+41],[u-14,v-13]],gold,K(active*1.16))
   }
   const title=q?'ARCHIVE  /  '+num(chapter.i+1):'CH  '+num(chapter.i+1)+'   /   '+chapter.code;
   rect(x-5,y-37,w+10,h+82,black+'93');
   txt(title,x,y-18,m?20:16,ice,mono,1.7);
   diamond(x+w-8,y-18,5.3,gold);
   clip(bevel(x,y,w,h,0),()=>{
    photo(key,x,y,w,h,1.03+.094*(1-active),.54,.38);
    if(s.detail)for(let i=0;i<h;i+=4)rect(x,y+i,w,1,'#00132f28');
    if(active<1){rect(x,y+h*active,w,h*(1-active),black+'75');flare(x+w*.46,y+h*active,w*.76,ice,.97)}
   });
   for(let i of [0,1])for(let j of [0,1]){
     const a=x+i*w,b=y+j*h;
     path([[a,b+(j?-11:11)],[a,b],[a+(i?-18:18),b]],white,1.9)
   }
   const label=s.who>=0&&!q&&!local?cast[s.who].name:chapter.place;
   fit(label,x,y+h+24,w*.64,m?24:20,white,jp,1.6);
   txt(chapter.time,x+w-4,y+h+24,m?20:16,gold,mono,1.5,'right');
   if(!m&&s.detail&&s.who<0){
     line(x,y+h+48,x+128,y+h+48,fog+'8f');
     txt('A  '+(34+chapter.y*.0018).toFixed(4)+'  N',x,y+h+62,12,ice,mono,1.2);
     txt('B  '+(129+chapter.x*.0016).toFixed(4)+'  E',x,y+h+79,12,ice,mono,1.2);
     for(let j=0;j<25;j++)rect(x+144+j*3.5,y+h+52,2,4+sin(.8*t+j*.3)**2*14,ice+'7c')
   }
 }
 function portraits(){
  if(s.who<0||s.layer===2)return;
  const y=m?236:158,step=m?137:184,x=m?99:127;
  rect(28,y-(m?60:49),m?844:1153,m?156:100,grad(0,y-47,0,y+93,[0,black+'5c'],[.4,black+'e9'],[1,black+'00']));
  for(let r of cast){
    const xx=x+r.i*step,on=r.i===s.who,id='who:'+r.i;
    medallion(r,m?xx:xx-42,y,m?43:31);
    if(on||id===hot){dot(m?xx:xx-42,y,m?49:37,r.color,2.4);flare(m?xx:xx-42,y+(m?49:37),72,r.color)}
    if(m)center(r.name.split(' ').at(-1).split('・')[0],xx,y+74,25,on?r.color:white);
    else{txt(r.en,xx+4,y-16,16,r.color,mono,1);fit(r.name,xx+4,y+13,109,20,on?r.color:white)}
    hit(id,r.name,x+r.i*step-step*.5,y-(m?61:43),step,m?151:90)
  }
 }
 function rail(){
  const local=s.layer>0,list=local?V.visible(s,chapter.i):C.map(c=>c.i);
  const pos=local?s.k:chapter.i,top=m?H-561:189;
  const w=m?826/list.length:242;
  if(!m){
   txt(local?'SCENE   INDEX':'CHAPTER   INDEX',1308,148,19,ice,mono,2);
   line(1307,166,1556,166,ice+'86');
   if(local)button('overview','全章へ',1302,604,241,55,false,sky)
  }
  for(const [j,i] of list.entries()){
   const x=m?37+j*w:1302,y=m?top:top+j*(local?90:51);
   const on=i===pos,id=(local?'event:':'ch:')+i,passed=local?read(s,i):visited(s,i);
   const ok=local||people.includes(i);
   a(!ok?.35:1,()=>{
    const tone=on?gold:passed?ice:dim;
    if(on||hot===id){
     rect(x,y,w-2,m?72:local?77:49,grad(x,0,x+w,0,[0,tone+'40'],[1,tone+'0c']));
     rect(x,y,m?w-1:3,m?3:local?77:48,tone);flare(x+12,y,65,tone,.6)
    }
    if(m){
     center(local?nameOf(i):num(i+1),x+w/2,y+34,local?min(26,(w-20)/nameOf(i).length):29,tone,local?jp:mono,1);
     if(passed)diamond(x+w/2,y+63,4,gold)
    }else{
     diamond(x+17,y+24,5,tone,passed||on?0:1.35);
     if(local){
      txt('LOG  '+num(j+1),x+38,y+23,15,tone,mono,1);
      fit(nameOf(i),x+38,y+54,195,21,on?gold:white)
     }else{
      txt(C[i].time,x+34,y+25,15,tone,mono);
      fit(C[i].title,x+99,y+25,143,20,on?gold:white,jp,.6)
     }
    }
    if(ok)hit('rail.'+id,local?nameOf(i):'第'+(i+1)+'章 '+C[i].title,x,y,w,m?74:local?84:49)
   })
  }
  if(!m&&!local){
   line(1305,606,1548,606,ice+'5c');
   txt('SCENES    '+num(Object.keys(s.log).length)+' / '+Object.keys(N).length,1311,627,15,fog,mono,1.1);
   txt('ENDINGS   '+num(B.ends.filter(k=>read(s,k)).length)+' / 04',1311,652,15,fog,mono,1.1)
  }
 }
 function dashboard(){
   const h=m?589:188,y=H-h,x=m?43:58,local=s.layer>0;
   rect(0,y-67,W,h+67,grad(0,y-67,0,H,[0,black+'00'],[.22,black+'ea'],[1,black]));
   line(38,y,W-38,y,ice+'75');line(38,y,285,y,gold,2.8);
   const v=y+(m?139:33);
   const code=local?'SCENE   '+num(groups[now.ch].indexOf(s.k)+1):'CHAPTER   '+num(chapter.i+1);
   txt(code+'     /     '+chapter.code,x,v,m?24:18,gold,mono,2.3);
   const title=local?nameOf(s.k):chapter.title;
   type(title,x,v+(m?67:53),m?50:min(45,406/title.length),white,serif,m?3:2.7);
   let desc=local?hidden(s.k)?'未観測の分岐。手前の選択からたどれます。':now.pick?'この場面で返事を選びます。':read(s,s.k)?now.lines[0][1]:chapter.summary:chapter.summary;
   const hist=V.restore(V.record(s,s.k)),n=s.log[s.k]?.length;
   if(local&&hist?.answers.length)desc=hist.trail.filter(o=>o.n.pick).map(o=>o.e.label).join('  /  ');
   fit(desc,x,v+(m?132:111),m?809:741,m?26:21,local&&hist?gold:fog,jp,.8);
   const team=local?now.people:[...new Set(groups[chapter.i].flatMap(k=>N[k].people))];
   if(!m){
    const xx=545;
    txt('CHANNEL',xx,y+34,15,ice,mono,2.3);
    for(let [i,r] of team.entries())medallion(cast[r],xx+22+i*53,y+84,24)
   }else{
    for(let [i,r] of team.entries())medallion(cast[r],811-i*62,v,28)
   }
   const bx=m?43:872,by=m?H-282:y+24,bw=m?813:677;
   const size=m?80:53;
   const opts=[['prev','前'],['next','次'],['locate','現在地'],['overview','全体'],[s.layer===2?'out':'in',s.layer===0?'場面へ':s.layer===1?'詳細へ':'場面へ']];
   const widths=m?[99,99,173,155,235]:[80,80,138,130,209];let mx=bx;
   for(let [i,[id,txt]] of opts.entries()){button(id,txt,mx,by,widths[i],size,false,ice,m?29:21);mx+=widths[i]+(m?13:10)}
   const top=by+size+(m?20:15),rh=m?97:66;
   button('start',V.dest(s)[1],bx,top,bw*.533,rh,true,gold,m?35:25);
   if(local&&n>1){
    button('variant','履歴 '+(s.variant+1)+'/'+n,bx+bw*.555,top,bw*.214,rh,false,ice,m?22:18);
    button('replay','回想',bx+bw*.79,top,bw*.21,rh,false,ice)
   }else if(n)button('replay','ここまで回想',bx+bw*.555,top,bw*.445,rh,false,sky);
   else button(s.who<0?'also.people':'also.time',s.who<0?'人物から探す':'時系列に戻る',bx+bw*.555,top,bw*.445,rh,false,sky);
   if(m)center('ピンチで拡大　／　ドラッグで回転　／　同じ地点を選んで詳細へ',X,H-37,21,dim);
   else txt('DRAG  回転    /    WHEEL  拡大    /    ESC  戻る',836,685,15,ice,jp,1)
 }
 function cinema(){
  const q=s.tour,y=H-(m?422:217);
  rect(0,y-45,W,H-y+45,grad(0,y-45,0,H,[0,black+'00'],[.43,black+'dd'],[1,black]));
  const text=q.track?now.lines[0][1]:chapter.summary;
  const title=q.track?now.title:chapter.title;
  type(title,61,y+51,m?49:43,white,serif,4);
  fit(text,63,y+122,m?760:881,m?32:25,white);
  const yy=m?H-171:H-139;
  for(const [i,[id,l]] of [['prev','前'],['pause',q.paused?'再開':'一時停止'],['next','次'],['stop','終了']].entries()){
    button(id,l,(m?53:966)+i*(m?201:144),yy,m?185:134,m?92:66,false,i===3?gold:ice)
  }
 }
 function mapView(){
  const pos=drawMap();telemetry();dossier(pos);
  if(s.tour)cinema();else{if(s.layer===2){hits=[];detail()}portraits();dashboard();rail()}
  head()
 }

 function story(){
  const st=s.active,n=st.n,[i,str]=V.line(s),r=cast[i],tone=r?.color||gold,rep=s.replay;
  const chapter=C[n.ch],fin=s.row===n.lines.length-1&&V.full(s),choose=fin&&n.pick&&!rep;
  const u=s.motion?1-S(s.age,0,.71):0,base=H-(m?399:250),x=m?33:62;
  const actor=cast.find(a=>a.id===n.pic);
  if(actor?.i>=3&&!m){
   photo('deck',0,0,W,H);frame(actor,675,0,925,H,1.03+.025*u,.49,.31);
   rect(600,0,375,H,grad(600,0,975,0,[0,black],[1,black+'00']))
  }else if(actor&&!m){
   const width=W*1.22,dx=K(1039-width*actor.eye[0],W-width,0);
   frame(actor,dx,0,width,H,1.017+u*.022,.5,.32)
  }else photo(n.pic,0,0,W,H,1.032+.013*cos(t*.39)+.014*u,m?.49:.5,.29);
  rect(0,0,W,H,grad(0,0,0,H,[0,black+'ed'],[.24,black+'00'],[.54,black+'00'],[.87,black+'db'],[1,black]));
  if(!m)rect(0,0,W*.53,H,grad(0,0,W*.53,0,[0,black+'d1'],[1,black+'00']));
  if(s.hide){hit('go','表示を戻す',0,0,W,H);return}
  if(!choose)hit('go',fin&&n.end?'航路へ戻る':V.full(s)?'次へ':'全文表示',0,113,W,H-204);
  const bh=m?75:57;
  button('map',rep?'回想終了':'航路へ',x,27,m?195:135,bh,false,tone);
  button('menu','記録・設定',x+(m?213:150),27,m?222:165,bh);
  stamp('mute',W-158,60,m?1.18:1);stamp('fs',W-60,60,m?1.18:1);
  const info=rep?'REPLAY    '+num(s.index+1)+' / '+num(rep.length):'CH. '+num(n.ch+1)+'    /    '+chapter.time;
  txt(info,x,m?157:138,m?26:21,tone,mono,2.5);
  type(n.end?'明け方の航路':n.title,x,m?211:185,m?40:34,white,serif,2,s.age+.1);
  if(!m)txt('W O R L D L I N E      /      '+chapter.code,W-233,59,17,white,mono,1.3,'right');
  if(!choose){
   const yy=m?287:274;
   for(let [j,id] of n.people.entries()){
    const xx=x+28+j*(m?87:81),rad=i===id?35:26;
    a(i===id?1:.74,()=>medallion(cast[id],xx,yy,rad));
    if(i===id){dot(xx,yy,rad+6,tone,2,-1.6+t*.4,3.16+t*.4);flare(xx,yy+rad,89,tone,.84)}
   }
  }
  if(choose){
   const gap=m?101:78,w=m?834:635;
   for(const [j,e] of n.out.entries()){
    const y=base-18-gap*(n.out.length-j);
    if(F.allows(e,st))button('answer:'+e.id,num(j+1)+'　'+e.label,x,y,w,gap-12,false,tone,m?34:26);
    else{
     path(bevel(x,y,w,gap-12,14),black+'e7');lock(x+39,y+(gap-12)/2,gold,1.2);
     fit(e.hint,x+84,y+(gap-12)/2,w-111,m?28:21,fog)
    }
   }
  }
  if(rep&&fin&&rep[s.index].e?.label){
   const h=m?96:77;
   rect(x,base-h-18,m?831:659,h,black+'db');
   fit('記録した返事　／　'+rep[s.index].e.label,x+19,base-h/2-18,m?777:601,m?31:23,gold)
  }
  if(fin&&n.end){
   const y=base-(m?228:181);
   rect(0,y-15,m?W:722,base-y+15,grad(0,0,m?W:722,0,[0,black+'e0'],[1,black+'00']));
   type(n.title,x,y+18,m?54:47,gold,serif,5,s.age);
   if(!rep){
    button('retry','返事を選び直す',x,base-(m?123:94),m?444:315,m?93:65,false,gold);
    button('finish','航路に戻る',m?501:399,base-(m?123:94),m?354:240,m?93:65,true,tone)
   }
  }
  const b=32;
  path(bevel(b,base,W-2*b,H-base-18,17),grad(0,base,0,H,[0,'#061126ed'],[1,black+'f5']));
  line(b+17,base,W-b,base,tone+'bd');line(b+17,base,b+248,base,tone,3);
  flare(114+u*163,base,184,tone,.92);
  const lx=m?66:107,yy=base+(m?56:41);
  txt(r?.name||(i===-2?'当直士官':'航海日誌'),lx,yy,m?37:28,tone,jp,2.1);
  txt(chapter.place+'     '+num(s.row+1)+' / '+num(n.lines.length),W-lx,yy,m?24:20,fog,jp,.7,'right');
  const lines=wrap(str,m?20:41);
  let seen=floor(s.seen);
  lines.forEach((l,j)=>{
   if(seen>0)txt(l.slice(0,seen),lx,base+(m?126:98)+j*(m?48:41),m?34:29,white,jp,1,'left',500);
   seen-=l.length
  });
  if(V.full(s)&&!choose)diamond(W-lx-8,H-(m?143:104)+4*sin(t*3),8,tone);
  const nav=rep?[['earlier','上一幕'],['auto',s.auto?'停止':'自動'],['hide','非表示']]:[['auto',s.auto?'停止':'自動'],['hide','非表示']];
  for(let [j,[id,label]] of nav.entries()){
   if(id==='auto'&&!rep&&(choose||n.end&&fin))continue;
   const w=m?182:157,x=W-lx-(nav.length-j)*w;
   const y=H-(m?70:56);
   if(s[id]||hot===id)rect(x,y-29,w-5,58,tone+'2d');
   if(id!=='earlier')icon(id,x+30,y,m?1.24:1,tone);
   center(label,x+w*.61,y,m?28:21,white);
   hit(id,label,x,y-(m?38:32),w,m?76:64)
  }
  if(!m)txt(rep?'PLAYBACK    /    READ ONLY':'LOG   '+num(Object.keys(s.log).length)+'   /   '+num(Object.keys(N).length)+'      '+(read(s,n.id)?'READ':'LIVE'),lx,H-56,16,dim,mono,2)
 }
 function detail(){
   const show=!hidden(s.k)&&read(s,s.k);
   const x=m?55:394,y=m?H*.24:191,w=m?790:803,h=m?450:400;
   const phase=s.motion?S(s.change,0,.37):1;
   a(phase,()=>{
    rect(x-7,y-45,w+14,h+138,black+'ed');line(x,y-45,x+w,y-45,sky,2.7);
    photo(hidden(s.k)?chapter.pic:now.pic,x,y,w,h,1.025+.065*(1-phase));
    rect(x,y,w,h,grad(0,y,0,y+h,[0,black+'11'],[.48,black+'00'],[1,black+'ee']));
    txt('SCENE    /    '+chapter.code,x+8,y-23,m?22:18,ice,mono,2);
    txt(show?'ARCHIVED':'PREVIEW',x+w-9,y-23,m?21:17,gold,mono,2,'right');
    type(nameOf(s.k),x+21,y+h-46,m?42:36,white,jp,2);
    const caption=show?now.lines[0][1]:hidden(s.k)?'この場面の内容は、到達した後に表示されます。':chapter.summary;
    fit(caption,x+18,y+h+44,w-36,m?28:22,fog);
    button('also.out','閉じる',x+w-141,y+13,125,55,false,ice,m?26:21);
    flare(x+224,y-45,124,ice)
   })
 }
 function menu(){
  hits=[];rect(0,0,W,H,black+'d9');
  const w=m?842:998,h=m?1360:838,x=X-w/2,y=Y-h/2,l=x+47,b=w-94;
  path(bevel(x,y,w,h,24),'#06142bf9');path(bevel(x,y,w,h,24),ice+'99',1,true);
  txt('記録・設定',l,y+(m?87:65),m?47:37,white,jp,4);
  button('back','戻る',x+w-203,y+(m?46:31),157,m?79:63);
  const d=m?124:85;
  for(const [i,[id,title,obj]] of [['current','現在地',s.current],['prevSave','退避先',s.prev],['slot','手動記録',s.slot]].entries()){
   const yy=y+(m?176:126)+i*d,sz=m?27:22;
   rect(l,yy,b,d-9,hot===id?'#1c3b55':'#11283e');
   const n=N[obj?.r.at];
   txt(title,l+17,yy+(d-9)/2,sz,ice);
   if(n){
    fit('CH '+num(n.ch+1)+'　'+(read(s,n.id)?n.title:C[n.ch].title)+'　'+(obj.line+1)+' / '+n.lines.length,l+(m?175:171),yy+(d-9)/2,b-(m?316:336),sz,white);
    if(!s.replay)button(id,'読込',l+b-136,yy+7,124,d-23,false,sky,m?27:22)
   }else txt('記録なし',l+185,yy+(d-9)/2,sz,dim)
  }
  const yy=y+(m?560:393);
  if(s.current&&!s.replay)button('save','現在地を手動保存',l,yy,b*.54,m?93:67,false,gold);
  button('resetView','全体図へ戻る',l+b*.56,yy,b*.44,m?93:67,false,ice);
  const opts=[['motion','モーション'],['detail','地形の詳細表示'],['instant','台詞の即時表示']];
  for(let [i,[op,title]] of opts.entries()){
   const y0=y+(m?681:477)+i*(m?102:67);
   txt(title,l,y0+(m?43:29),m?33:25,white);
   button(op,s[op]?'ON':'OFF',l+b*.64,y0,b*.36,m?84:58,s[op],ice);hits.at(-1).name=title+' '+(s[op]?'ON':'OFF')
  }
  const divider=y+(m?990:685);
  line(l,divider,l+b,divider,ice+'50');
  for(const [i,[op,title]] of [['invertX','左右ドラッグ'],['invertY','上下ドラッグ']].entries()){
   const xx=l+(m?0:i*(b*.5+21)),yy=divider+(m?24+i*102:19);
   const value=s[op]?'反転':'通常';
   txt(title,xx,yy+(m?42:29),m?33:25,white);
   button(op,value,xx+(m?b*.64:230),yy,m?b*.36:b*.5-251,m?84:58,s[op],gold,m?32:25);
   hits.at(-1).name=title+' '+value
  }
  fit('記録はこのブラウザに保存。回想とツアーは進行に影響しません。',l,y+h-(m?121:40),b,m?24:19,fog);
  if(m)txt('全体図で二本指を広げると拡大できます。',l,y+h-70,24,ice)
 }
 function confirmBox(){
  hits=[];rect(0,0,W,H,black+'e9');
  const x=X-399;
  path(bevel(x,Y-164,798,328,23),'#0a1b31');path(bevel(x,Y-164,798,328,23),gold,1.5,true);
  center('WORLDLINE    /    CONFIRM',X,Y-104,21,gold,mono,2.1);
  fit(s.confirm.title,X,Y-34,725,m?35:31,white,jp,1,'center');
  button('no','キャンセル',x+48,Y+36,333,81);button('yes','決定',X+20,Y+36,333,81,true,gold)
 }

 return function draw(state,width,height,dt=1/30){
  s=state;W=width;H=height;X=W/2;Y=H/2;m=W<H;age=s.age;t=s.t;hot=s.hot;hits=[];fx={glow:true,bloom:53};
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  people=V.chs(s);now=N[s.k];chapter=C[now.ch];lens=Optics.view(s,W,H,dt);P=lens.project;
  if(s.mode==='map')mapView();else story();
  if(s.panel)menu();
  if(s.confirm)confirmBox();
  if(s.ttl>0&&!s.confirm)a(min(1,s.ttl*3),()=>{
   const y=m?H*.39:107,w=m?803:675;
   path(bevel(X-w/2,y,w,72,17),black+'ec');line(X-w/2+20,y,X+w/2,y,gold,2);
   fit(s.hint,X,y+36,w-47,m?27:21,gold,jp,1,'center')
  });
  return hits
 }
}

(async function game(){
 const $=id=>document.getElementById(id),stage=$('stage'),cv=$('sky'),act=$('actions'),speak=$('speak'),loader=$('loading');
 const V=Route,key='aster.165.worldline.v1',art={};let store,raw;
 try{store=localStorage;raw=JSON.parse(store.getItem(key))}catch{}
 const s=V.make(raw,matchMedia('(prefers-reduced-motion: reduce)').matches);
 const surface=(w,h)=>{const p=document.createElement('canvas');p.width=w;p.height=h;return p};
 let count=0;
 try{
  await Promise.all(Object.entries(media.art).map(async([k,url])=>{
   const pic=new Image();pic.src=url;await pic.decode();art[k]=pic;
   $('meter').style.width=(++count/Object.keys(media.art).length*100)+'%'
  }));
  await Promise.allSettled(['700 42px Barlow','400 21px "DM Mono"','700 20px Inter'].map(k=>document.fonts.load(k)))
 }catch{ $('status').textContent='画像を取得できませんでした。もう一度開いてください。';return }
 let w,h,scale,raf=0,prev=0,hits=[],revision=s.rev,err=false,music='',ctx,fallback=false;
 const draw=makePainter(cv,art,surface),elms=new Map(),track=new Audio();
 track.loop=true;track.volume=.41;
 function audio(){
   if(s.mute||document.hidden){track.pause();s.fx='';return}
   const name=s.mode==='map'?'voyage':s.active.n.end?'home':'table';
   if(name!==music){track.src=media.audio[name];music=name}
   if(track.paused&&!fallback){fallback=true;track.play().catch(()=>{}).finally(()=>fallback=false)}
   if(s.fx&&ctx&&ctx.state==='running'){
    const o=ctx.createOscillator(),amp=ctx.createGain(),t=ctx.currentTime;
    o.frequency.value={step:529,tap:836,select:659,bell:1318}[s.fx]||835;
    o.connect(amp).connect(ctx.destination);amp.gain.setValueAtTime(.038,t);
    amp.gain.exponentialRampToValueAtTime(.0001,t+(s.fx==='bell'?1.09:.21));o.start();o.stop(t+1.12)
   }
   s.fx=''
 }
 function flush(){
  if(revision===s.rev)return;
  revision=s.rev;
  try{store.setItem(key,V.pack(s))}catch{if(!err){V.info(s,'保存できない環境です。このタブでのみ記録します');err=true}}
 }
 function size(){
   const tall=innerHeight>innerWidth;
   w=tall?900:1600;h=tall?V.clamp(900*innerHeight/innerWidth,1500,2080):900;
   scale=Math.min(innerWidth/w,innerHeight/h);
   const k=Math.min(1.46,devicePixelRatio*scale);
   cv.width=Math.round(w*k);cv.height=Math.round(h*k);
   stage.style.width=w*scale+'px';stage.style.height=h*scale+'px';paint(.02)
 }
 function dom(){
   const used=new Set();
   for(const {id,name,x,y,w:b,h:d} of hits){
    if(used.has(id))continue;
    used.add(id);
    let el=elms.get(id);
    if(!el){
     el=document.createElement('button');act.append(el);elms.set(id,el);
     el.addEventListener('click',e=>{if(e.detail===0){e.preventDefault();perform(id)}});
     el.addEventListener('focus',()=>s.hot=id)
    }
    if(el.getAttribute('aria-label')!==name)el.setAttribute('aria-label',name);
    const pos=[x,y,b,d].map(Math.round).join('|');
    if(el.dataset.pos!==pos){
      el.dataset.pos=pos;el.style.cssText='left:'+x*100/w+'%;top:'+y*100/h+'%;width:'+b*100/w+'%;height:'+d*100/h+'%;z-index:'+(id==='go'?1:2)
    }
   }
   for(const [k,el] of elms)if(!used.has(k)){el.remove();elms.delete(k)}
   const n=s.active?.n;
   const desc=s.confirm?s.confirm.title:s.panel?'記録・設定':n?(V.cast[V.line(s)[0]]?.name||'')+'　'+V.line(s)[1]:V.C[V.N[s.k].ch].title;
   if(speak.textContent!==desc)speak.textContent=desc
 }
 function paint(dt=0){
  hits=draw(s,w,h,dt);dom();flush();audio()
 }
 function animate(now){
   const delta=(now-prev)*.001;
   if(delta>=(s.change<1.2||s.tour||s.age<.75||pointers.size||s.appeared<1.7?.014:.031)){
    const dt=Math.min(.13,delta);
    prev=now;V.tick(s,dt);paint(dt)
   }
   raf=requestAnimationFrame(animate)
 }
 function perform(id){
   if(!id)return;
   if(id==='fs'){
    if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
    else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>V.info(s,'全画面表示を利用できません'));
    else V.info(s,'全画面表示を利用できません');return
   }
   if(id==='mute'&&s.mute){
    try{ctx??=new AudioContext();ctx.resume().catch(()=>{})}catch{}
   }
   V.act(s,id);paint()
 }
 const pointers=new Map();
 const onMap=()=>s.mode==='map'&&!s.panel&&!s.confirm&&!s.tour;
 const inField=p=>onMap()&&s.layer<2&&p.y>(h>w?170:102)&&p.y<(h>w?h-560:708);
 const pos=e=>{const r=stage.getBoundingClientRect();return {x:(e.clientX-r.left)*w/r.width,y:(e.clientY-r.top)*h/r.height}};
 const hit=p=>hits.findLast(a=>p.x>=a.x&&p.x<a.x+a.w&&p.y>=a.y&&p.y<a.y+a.h)?.id;
 function zoom(p,f){
   s.mag=V.clamp(s.mag*f,.82,2.36);s.change=0
 }
 let pin=0;
 stage.addEventListener('pointerdown',e=>{
   if(e.button!==0)return;e.preventDefault();
   const p=pos(e);stage.setPointerCapture(e.pointerId);
   pointers.set(e.pointerId,{p,start:p,id:hit(p),drag:false,field:inField(p)});
   if(pointers.size>1)for(let o of pointers.values())o.drag=true;
   if(document.activeElement instanceof HTMLButtonElement)document.activeElement.blur()
 });
 stage.addEventListener('pointermove',e=>{
  const p=pos(e),o=pointers.get(e.pointerId);s.dx=p.x*2/w-1;
  if(!o){s.hot=hit(p)||'';stage.style.cursor=s.hot?'pointer':inField(p)?'grab':'default';return}
  const dx=p.x-o.p.x,dy=p.y-o.p.y;
  o.p=p;
  if(Math.hypot(p.x-o.start.x,p.y-o.start.y)>13)o.drag=true;
  if(!o.field||!o.drag)return;
  if(pointers.size===2){
    const [a,b]=[...pointers.values()].map(q=>q.p);
    const next=Math.max(10,Math.hypot(a.x-b.x,a.y-b.y));
    if(pin)zoom({x:(a.x+b.x)/2,y:(a.y+b.y)/2},next/pin);
    pin=next
  }else{
   V.rotate(s,dx,dy)
  }
 });
 function end(e){
   const o=pointers.get(e.pointerId);pin=0;pointers.delete(e.pointerId);
   if(!o||o.drag||e.type!=='pointerup')return;
   if(o.id===hit(pos(e))||o.id?.startsWith("ch:")&&elms.has(o.id))perform(o.id)
 }
 for(const k of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(k,end);
 stage.addEventListener('wheel',e=>{
  e.preventDefault();const p=pos(e);
  if(inField(p))zoom(p,Math.exp(V.clamp(-e.deltaY*.002,-.5,.5)))
 },{passive:false});
 stage.addEventListener('contextmenu',e=>{e.preventDefault();perform('back')});
 window.addEventListener('keydown',e=>{
   if(e.metaKey||e.altKey||e.ctrlKey||e.repeat)return;
   const k=e.key;
   if((k==='Enter'||k===' ')&&document.activeElement instanceof HTMLButtonElement)return;
   let id=k==='Escape'?'back':k==='ArrowLeft'?'prev':k==='ArrowRight'?'next':'';
   if(k==='Enter'||k===' ')id=s.confirm?'yes':s.panel?'':s.mode==='story'?'go':s.tour?'pause':'start';
   const letter=k.toLowerCase();
   if(onMap())id=({arrowdown:'in',arrowup:'out',home:'locate',0:'overview',p:s.who===-1?'people':'time',t:'tour'})[letter]||id;
   if(!s.panel&&!s.confirm&&s.mode==='story'){
    if(/^[1-4]$/.test(k)&&!s.hide&&!s.replay&&s.active.n.pick&&V.full(s)&&s.row+1===s.active.n.lines.length){
     const edge=s.active.n.out[Number(k)-1];if(edge&&V.F.allows(edge,s.active))id='answer:'+edge.id
    }
    if(letter==='a'&&!s.hide)id='auto';
    if(letter==='h')id='hide'
   }
   if(!s.panel&&!s.confirm)id=({m:'mute',f:'fs',c:s.tour?'':'menu'})[letter]||id;
   if(id){e.preventDefault();perform(id)}
 });
 addEventListener('resize',size);addEventListener('pagehide',flush);
 document.addEventListener('visibilitychange',()=>{
  cancelAnimationFrame(raf);audio();flush();
  if(!document.hidden){prev=performance.now();raf=requestAnimationFrame(animate)}
 });
 size();loader.hidden=true;prev=performance.now();raf=requestAnimationFrame(animate)
})();

})();