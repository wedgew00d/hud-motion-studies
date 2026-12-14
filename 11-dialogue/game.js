'use strict';
const FILES={"coffee": "./art/coffee.webp", "deck": "./art/deck.webp", "hangar": "./art/hangar.webp", "lounge": "./art/lounge.webp", "mio-portrait": "./art/mio-portrait.webp", "mio-smile": "./art/mio-smile.webp", "mio": "./art/mio.webp", "reika-portrait": "./art/reika-portrait.webp", "reika-smile": "./art/reika-smile.webp", "reika": "./art/reika.webp", "sera-portrait": "./art/sera-portrait.webp", "sera-smile": "./art/sera-smile.webp", "sera": "./art/sera.webp", "echo": "./audio/echo.mp3", "home": "./audio/home.mp3", "table": "./audio/table.mp3"};
// Script IDs, not array indices, are the persistent keys for saves and backlog.
const Episode=(()=>{
 const cast=[
  {id:'reika',name:'星宮 礼華',en:'REIKA HOSHIMIYA',role:'艦隊指揮官',color:'#ff9eb1',eye:[.606,.236]},
  {id:'mio',name:'水瀬 澪',en:'MIO MINASE',role:'通信技師',color:'#86edff',eye:[.56,.256]},
  {id:'sera',name:'セラ・ヴァレン',en:'SERA VALEN',role:'テストパイロット',color:'#ffc382',eye:[.4,.214]},
  {id:'me',name:'俺',en:'WATCH OFFICER',role:'当直士官',color:'#b5d4ff'},
  {id:'tape',name:'帰還記録',en:'VOICE ARCHIVE',role:'自動再生',color:'#ffba85'},
  {id:'narrator',name:'',en:'',role:'',color:'#f8dfb7'}
 ];
 const phases=[
  ['午前五時の忘れ物','THE MISSING VOICE','艦橋ラウンジ','04:52','lounge'],
  ['四人目の声','OPEN CHANNEL','第七観測窓','04:56','deck'],
  ['ただいま','HOMEWARD','','04:59','lounge'],
  ['朝食の時間','FIRST LIGHT','艦橋ラウンジ','05:00','coffee']
 ];
 const routes=[
 {where:'艦長私室',bg:'lounge',request:'礼華に、報告の続きを',chapter:'敬礼をほどいて',
  start:[
   [0,'……はい、当直士官。報告を聞きます。'],
   [5,'礼華がグラスを置いた。\n俺が背筋を伸ばすと、彼女は小さく吹き出した。','cg'],
   [0,'あら、本当に敬礼する人がある？\nその手、こっちに貸して。','cg'],
   [3,'礼華。ただいま。','cg']],
  ask:'彼女の手に触れたまま、もう少しだけ。',
  replies:[
   ['「今だけ、甘えていいか」','片方ずつの重み',[
    [0,'許可します。……私も、半分だけ甘えていいなら。','cg'],
    [5,'預けるつもりだった肩に、先に彼女の額が触れた。','cg'],
    [0,'おかえりなさい。\nもう少しだけ、こうしていてね。','cg']],'さっきの続き、今度は私があなたに肩を貸す番よ。'],
   ['「今度は俺が、迎えに行く」','桟橋の約束',[
    [0,'だったら、桟橋の端で待っていて。\n艦橋からでも見つけられるように。','cg'],
    [3,'帽子でも振ろうか？','cg'],
    [0,'ううん。私が一番に手を振るの。\n……おかえりなさい、私の当直さん。','cg']],'約束、覚えていてね。桟橋のいちばん端よ。']
  ]},
 {where:'第七観測窓',bg:'deck',request:'澪に、回線の向こうから',chapter:'片耳だけの回線',
  start:[
   [1,'今、こちらの音、聞こえますか？'],
   [5,'同じベンチに座って、片方ずつイヤホンをつける。\nすぐ隣の吐息が、ほんの少し遅れて聞こえた。','cg'],
   [1,'この距離なら、途中で途切れたりしません。\n……どうぞ。','cg'],
   [3,'澪、ただいま。','cg']],
  ask:'耳もとで、小さく息を吸う音がした。',
  replies:[
   ['「録音、残しておこうか」','ふたりの波形',[
    [1,'はい。じゃあ私の声も、一緒に。','cg'],
    [1,'おかえりなさい。……あっ。','cg'],
    [5,'画面の端で、二人分の笑い声が\nひとつの大きな波になった。','cg']],'今の笑い声も、ちゃんと入ってました。ほら、ここ。'],
   ['「返事は、耳もとで聞きたい」','遅延ゼロ',[
    [5,'澪の指が、俺の耳からイヤホンをそっと外した。','cg'],
    [1,'……おかえりなさい。','cg'],
    [1,'これなら、遅れませんね。\n聞き逃したら、何度でも言いますから。','cg']],'おかえりなさい。……今のは、私がもう一度言いたくて。']
  ]},
 {where:'第十二格納庫',bg:'hangar',request:'セラに、いつもの場所で',chapter:'白線を越えたら',
  start:[
   [2,'あ、待った！　その白線から、もう一歩向こう。'],
   [5,'床の境界線をまたいで振り返る。\nセラは機体の横で、両手を大きく広げた。','cg'],
   [2,'よし。そこが玄関。\nあたし、迎える側は初めてなんだ。','cg'],
   [3,'……ただいま、セラ。','cg']],
  ask:'駆け寄ってきたセラが、白線の手前で止まった。',
  replies:[
   ['一歩踏み込んで抱きとめる','着地成功',[
    [2,'うわっ。……へへっ、着地成功！','cg'],
    [5,'飛び込んできた勢いのまま、二人で半回転した。','cg'],
    [2,'おかえり。……なあ、あと一周だけ、いい？','cg']],'次はあたしが受け止めるから。手、広げて待ってる。'],
   ['「いつもみたいに、敬礼で」','二度目は内緒',[
    [2,'了解！　当直士官殿の、無事の帰還を……','cg'],
    [2,'……だめだ、顔見たら笑っちゃう。\nおかえり！','cg'],
    [5,'敬礼を解いたその手が、白線を越えて\n俺の手を握った。','cg']],'机の下なら見えないだろ？　……もう一回、手、貸して。']
  ]}
 ];
 const nodes={};
 function put(id,phase,who,text,view,focus,next,extras={}){
   if(nodes[id])throw Error(id);
   nodes[id]={id,phase,who,text,view,focus,next,...extras}
 }
 // Focus is independent of the narrator. An ensemble shot lists its cast left to right.
 put('cup',0,0,'コーヒーは四人分。ちゃんと揃ってるわね。\n……じゃあ、この一人分の空白は、誰のかしら？','solo',0,'tease');
 put('tease',0,2,'あ、あたしの砂糖なら二人分だよ。\n夜通し飛んだんだから、大目に見てよ。','duo',2,'laugh',{pair:[0,2]});
 put('laugh',0,0,'ふふ。お砂糖の取り調べは、朝食のあとにするわ。','duo',0,'show',{pair:[0,2],smile:true});
 put('show',0,1,'こっちです。昨夜の、私たちの帰還記録。\nほら、声が三人分しか入ってなくて。','solo',1,'ring',{signal:true});
 put('ring',1,5,'観測窓の前で、澪が再生キーを押した。\n受話器の奥で、鈴が二度鳴った。','scope',1,'first',{cue:'bell'});
 put('first',1,4,'『星宮、帰艦しました』\n『水瀬です、ただいま』『たっだいまー！』','scope',1,'last');
 put('last',1,4,'『こちら当直。三名の帰還を確認。これで、全員……』','scope',1,'silence');
 put('silence',1,5,'ぷつり。\n四つ目の波形が、途中で途切れている。','scope',1,'count',{cue:'cut',accent:'途切れている'});
 put('count',1,3,'これ、俺の声だ。\n……俺は、ずっとこの艦にいたぞ。','duo',1,'answer',{pair:[2,1]});
 put('answer',1,2,'うん。あたしたちが帰るまで、\n一晩中、あの席を離れなかったんだろ？','duo',2,'empty',{pair:[2,1]});
 put('empty',1,1,'だから、あなたの当直が終わったら、\n今度は私たちが言おうって、三人で決めたんです。','duo',1,'off',{pair:[2,1]});
 put('off',1,0,'交代の署名、済ませてきたわ。\nあなたも、もう帰ってきていいのよ。','solo',0,'call',{accent:'帰ってきていいのよ'});
 put('call',1,5,'あと一言だけ、忘れていた。\n最初に、誰に届けよう。','pick',0,null,{choice:routes.map((r,i)=>[r.request,'r'+i+'.0'])});
 routes.forEach((r,i)=>{
   const base='r'+i+'.';
   r.start.forEach(([who,str,view='solo'],j)=>put(base+j,2,who,str,view,i,j===3?base+'ask':base+(j+1),{route:i,accent:j===3?'ただいま':''}));
   put(base+'ask',2,5,r.ask,'cg',i,null,{route:i,choice:r.replies.map((x,b)=>[x[0],base+b+'.0'])});
   r.replies.forEach(([label,title,script,after],b)=>{
    const key=base+b+'.';
    script.forEach(([who,str,view],j)=>put(key+j,2,who,str,view,i,j===2?key+'dawn':key+(j+1),{route:i,ending:b,accent:str.includes('おかえり')?'おかえり':''}));
    put(key+'dawn',3,5,'五時の鐘が鳴る。席に戻ると、四つのカップから\nまだ、細い湯気が立っていた。','coffee',i,key+'promise',{route:i,ending:b,cue:'bell'});
    put(key+'promise',3,i,after,'coffee',i,key+'final',{route:i,ending:b});
    put(key+'final',3,3,'それじゃあ、今度こそ。\n……四名、全員の帰還を確認。','coffee',i,null,{route:i,ending:b,end:title,accent:'四名'});
   })
 });
 return {id:'dawn-11',start:'cup',title:'午前五時の忘れ物',nodes,cast,routes,phases}
})();
if(typeof module!=='undefined')module.exports=Episode;

// The story advances only through these commands. No browser or rendering dependency.
const Player=(()=>{
 const E=typeof Episode!=='undefined'?Episode:require('./episode.js');
 const {nodes,cast,routes,phases}=E;
 const K=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v)),M=(a,b,k)=>a+(b-a)*k;
 const S=(v,l=0,r=1)=>{let u=K((v-l)/(r-l));return u*u*(3-2*u)};
 const node=s=>nodes[s.path.at(-1)],length=n=>[...n.text.replaceAll('\n','')].length;
 const finished=s=>s.seen>=length(node(s)),ready=s=>!!node(s).choice&&finished(s);
 const prefs={rate:24,size:100,glass:78,font:0,auto:2,motion:1,focus:1,face:1,kinetic:1,glow:1,master:72,bgm:54,se:58};
 const ranges={rate:[4,60],size:[80,130],glass:[12,100],auto:[1,3],master:[0,100],bgm:[0,100],se:[0,100]};
 function clean(raw){
  const q={...prefs};for(const k in prefs)if(Number.isFinite(raw?.[k]))q[k]=K(Math.round(raw[k]),...(ranges[k]||[0,1]));
  return q
 }
 const exits=n=>n.choice?n.choice.map(v=>v[1]):n.next?[n.next]:[];
 function create(raw,system,reduced=false){
  const path=[E.start],read=new Set(),valid=raw?.episode===E.id;
  if(valid){
   if(Array.isArray(raw.read))for(const id of raw.read)if(typeof id==='string'&&Object.hasOwn(nodes,id))read.add(id);
   if(Array.isArray(raw.path)&&raw.path[0]===E.start)for(const id of raw.path.slice(1,Object.keys(nodes).length)){
    if(!exits(nodes[path.at(-1)]).includes(id))break;
    path.push(id)
   }
  }
  const fx=clean(valid?raw.fx:system);
  if(reduced&&!valid&&!system)fx.motion=0;
  return {path,read,fx,t:0,age:0,seen:0,wait:0,reveal:0,version:0,revision:0,over:false,overlay:'',hidden:false,
   cursor:0,logPage:0,auto:false,skip:false,muted:true,hot:'',notice:'',ttl:0,px:0,py:0,tx:0,ty:0,justRead:false}
 }
 const dump=s=>JSON.stringify({episode:E.id,version:1,path:s.path,fx:s.fx,read:[...s.read]});
 function notify(s,str){s.notice=str;s.ttl=1.55}
 function reveal(s){
  const n=node(s);s.seen=length(n);s.wait=0;
  if(!s.read.has(n.id)){s.read.add(n.id);s.justRead=true;s.revision++}
  if(n.choice||n.end)s.skip=false
 }
 function enter(s){
  s.version++;s.revision++;s.age=s.seen=s.wait=s.reveal=s.cursor=s.ttl=0;
  s.hidden=s.over=s.justRead=false;s.overlay='';s.hot='';
  const n=node(s);
  if(s.skip&&(!s.read.has(n.id)||n.choice||n.end)){s.skip=false;notify(s,n.choice?'選択肢で停止しました':'既読スキップ終了')}
 }
 function back(s,i){
  if(!Number.isInteger(i)||i<0||i>=s.path.length)return;
  s.auto=s.skip=false;s.path.length=i+1;enter(s);reveal(s)
 }
 function reset(s){s.auto=s.skip=false;s.path=[E.start];enter(s)}
 function forward(s){
  if(s.overlay)return;
  if(s.hidden){s.hidden=false;return}
  if(s.over)return;
  if(s.skip){s.skip=false;return}
  if(!finished(s)){reveal(s);return}
  const n=node(s);
  if(n.choice)return;
  if(n.end){s.over=true;s.auto=false;s.age=0;s.revision++;return}
  s.path.push(n.next);enter(s)
 }
 function select(s,i){
  const n=node(s);
  if(s.overlay||s.hidden||!ready(s)||!n.choice[i])return;
  s.path.push(n.choice[i][1]);enter(s)
 }
 function toggle(s,what){
  if(s.overlay||s.over)return;
  if(what==='auto'){s.auto=!s.auto;s.skip=false;s.wait=0}
  if(what==='skip'){
   if(s.skip){s.skip=false;return}
   if(!s.read.has(node(s).id)||s.justRead||node(s).choice||node(s).end){notify(s,'既読の台詞だけスキップできます');return}
   s.skip=true;s.auto=false;s.wait=0
  }
 }
 function menu(s,what){
  s.overlay=s.overlay===what?'':what;s.skip=false;s.hot='';s.logPage=0;s.ttl=0;
 }
 function tick(s,dt){
   const n=node(s),fx=s.fx;
   s.ttl=Math.max(0,s.ttl-dt);
   if(!s.overlay){
    s.t+=fx.motion?dt:0;s.age+=dt;
    const a=1-Math.exp(-5*dt);
    s.px=M(s.px,s.tx,a);s.py=M(s.py,s.ty,a)
   }
   if(s.hidden||s.over||s.overlay)return;
   if(s.skip){
    s.wait+=dt;
    if(s.wait>=.14){s.path.push(n.next);enter(s)}
    return
   }
   if(!finished(s)){
    s.reveal+=dt*fx.rate;
    const str=n.text.replaceAll('\n','');
    while(s.seen<str.length&&s.reveal>=1){
      const ch=str[s.seen++];s.reveal-=1+(ch==='…'?.062:/[、。！？]/.test(ch)?.105:0)*fx.rate
    }
    if(finished(s))reveal(s)
   }else{
    s.wait+=dt;
    if(s.auto&&!n.choice&&s.wait>=[0,4,2.15,1.12][fx.auto]+.021*length(n))forward(s)
   }
 }
 const endings=s=>Object.values(nodes).filter(n=>n.end&&s.read.has(n.id));
 function edit(s,key,val){if(!(key in prefs))return;s.fx=clean({...s.fx,[key]:val});s.revision++}
 return {E,K,M,S,cast,phases,routes,node,length,exits,create,dump,prefs,clean,finished,ready,notify,edit,reveal,back,reset,forward,select,toggle,menu,tick,endings}
})();
if(typeof module!=='undefined')module.exports=Player;

function makePainter(canvas,art,surface){
 const {K,S,M,E,cast,phases,routes,node,length,finished,ready}=Player;const TAU=Math.PI*2;
 const {sin,cos,max,min,abs,round,floor,PI,pow,exp}=Math;
 const ink='#030914',ice='#9eeeff',fog='#b6cddd',white='#f6fbff';
 const mono='"DM Mono",monospace',bar='Barlow,sans-serif',eng='Inter,sans-serif',jp='"Yu Gothic","Hiragino Sans","Noto Sans CJK JP",sans-serif',serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';
 let c=canvas.getContext('2d',{alpha:false});
 let W,H,X,Y,m,s,fx,t,n,hue,hits,hot,age;
 const save=fn=>{c.save();fn();c.restore()};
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
  a(op,()=>c.drawImage(q,x-w,y-h,2*w,2*h),'lighter')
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
 function four(x,y,w,h,d,col,th=2){
  for(let k of [-1,1])for(let z of [-1,1]){
   const b=x+k*w/2,l=y+z*h/2;path([[b-k*d,l],[b,l],[b,l-z*d]],col,th)
  }
 }
 const faces=[
  {x:537,eye:[373,264,312,132],mouth:[478,421,154,79]},
  {x:508,eye:[323,298,362,142],mouth:[463,447,140,99]},
  {x:463,eye:[312,276,300,147],mouth:[416,412,152,111]}];
 for(const [i,v] of faces.entries()){
  for(const key of ['eye','mouth']){
   const [x,y,w,h]=v[key],can=surface(w,h),m=can.getContext('2d');
   m.drawImage(art[cast[i].id+'-smile'],x,y,w,h,0,0,w,h);
   m.globalCompositeOperation='destination-in';
   for(let j=0;j<2;j++){
    const g=m.createLinearGradient(0,0,j?0:w,j?h:0);
    for(const [u,color] of [[0,'transparent'],[.14,'black'],[.86,'black'],[1,'transparent']])g.addColorStop(u,color);
    m.fillStyle=g;m.fillRect(0,0,w,h)
   }
   v[key+'Patch']=can
  }
 }
 const gold='#ffdb9a',rose='#ff9177',num=n=>('0'+n).slice(-2);
 const opacity=(col,op)=>col+round(255*K(op)).toString(16).padStart(2,'0');
 const eyes=[[[460,346,17,8],[614,324,18,8]],[[423,386,20,11],[592,353,19,11]],[[399,378,16,9],[536,334,16,9]]];
 // A low-res copy is sufficient for a second focal plane. Both layers share the lens.
 const soft=new Map();
 function blur(name){
  if(!soft.has(name)){
   const img=art[name],w=round(img.width/3),h=round(img.height/3);
   const small=surface(w,h),q=small.getContext('2d');
   q.drawImage(img,0,0,w,h);
   const out=surface(w,h),g=out.getContext('2d');g.filter='blur(1.35px)';g.drawImage(small,0,0);
   soft.set(name,out)
  }
  return soft.get(name)
 }
 const grain=surface(236,124),g=grain.getContext('2d');
 let seed=1191;const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 for(let j=0;j<3600;j++){g.fillStyle=rand()<.5?'#a0cdff18':'#00031118';g.fillRect(rand()*236,rand()*124,1,1)}
 const dust=Array.from({length:67},()=>[rand(),rand(),rand(),rand()]);
 const old=surface(1,1),glass=surface(256,68),lens=surface(1,1);
 let version=-1,prior,transition=false,lastFocus=-1,chapterStart=0;
 function actor(i,x,y,k,weight,who){
   const f=faces[i],id=cast[i].id+'-portrait',pic=art[id],cx=f.x,cy=f.eye[1]+f.eye[3]*.5;
   const talk=n.who===i&&s.seen>0&&!finished(s)&&!s.overlay;
   const z=t*1.48+i*1.89;
   const breath=fx.motion?sin(z)*3.5:0;
   const delta=fx.motion?(sin(z*.51)*3+s.px*12):0;
   const b=(t+1.67*i+.38)%4.32;
   const blink=fx.face&&fx.motion?S(b,3.55,3.62)*(1-S(b,3.66,3.78)):0;
   const smile=fx.face&&n.smile&&n.who===i?(fx.motion?S(age,.16,.37)*(1-S(age,1.19,1.5)):1):0;
   at(x+delta,y+breath,()=>{
    c.translate(-cx,-cy);
    c.drawImage(pic,0,0);
    // Aim toward the speaker on two-shots. Translate tiny iris samples inside the eye.
    if(fx.face){
     const gaze=K((who?who:0)*2.8+(fx.motion?sin(z*.73)*.92+s.px*2.3:0),-4,4);
     for(const [ex,ey,r,h] of eyes[i])save(()=>{
      c.beginPath();c.ellipse(ex,ey,r+2,h+1,-.19,0,TAU);c.clip();
      c.drawImage(pic,ex-r-8,ey-h-6,2*r+16,2*h+12,ex-r-8+gaze,ey-h-6,2*r+16,2*h+12)
     });
     a(max(blink,smile),()=>c.drawImage(f.eyePatch,...f.eye.slice(0,2)));
     const speak=talk&&fx.motion?(.18+.52*S(sin(17*t+i)+sin(23*t)*.47,-.62,.79)):0;
     a(max(smile,speak),()=>c.drawImage(f.mouthPatch,...f.mouth.slice(0,2)))
    }
    if(weight<.998&&fx.focus){
     a(1-weight,()=>c.drawImage(blur(id),0,0,pic.width,pic.height));
     a((1-weight)*.48,()=>c.drawImage(shadows[i],0,0,pic.width,pic.height))
    }
    if(fx.focus&&weight>.05)a(weight*.085,()=>c.drawImage(rims[i],0,0,pic.width,pic.height),'screen')
   },k)
 }
 function tint(i,rim){
  const pic=art[cast[i].id+'-portrait'],q=surface(pic.width/2,pic.height/2),f=q.getContext('2d');
  f.drawImage(pic,0,0,q.width,q.height);f.globalCompositeOperation='source-in';
  const g=f.createLinearGradient(0,0,q.width,q.height*.3);
  g.addColorStop(0,gold);g.addColorStop(.42,'#ffffff35');g.addColorStop(1,cast[i].color);
  f.fillStyle=rim?g:'#02112e';f.fillRect(0,0,q.width,q.height);return q
 }
 const shadows=faces.map((_,i)=>tint(i,false)),rims=faces.map((_,i)=>tint(i,true));
 function cover(id,cx,cy,lx,ly,k,soften){
   const p=art[id],w=p.width,h=p.height;
   const z=max(W/w,H/h)*k,dx=K(cx-w*lx*z,W-w*z,0),dy=K(cy-h*ly*z,H-h*z,0);
   c.drawImage(p,dx,dy,w*z,h*z);
   if(soften)a(soften,()=>c.drawImage(blur(id),dx,dy,w*z,h*z));
 }
 function wave(x,y,w,h,col,j,power=1){
  const count=floor(w/5);
  for(let i=0;i<count;i++){
   let u=i/count,b=sin(PI*u),energy=abs(sin(21*u+.4*j)*cos(7*u+j*1.9));
   const v=power*(.55+.45*abs(sin(i*2.721+j)))*(.81+.19*sin(6*t-16*u));
   const hh=1.5+h*v*b*(.1+energy*.91);
   rect(x+u*w,y-hh,2.3,2*hh,opacity(col,.52+b*.44))
  }
 }
 // Four voice tracks. The dotted last segment is resolved in the final scene.
 function recorder(x,y,scale,full=false){
  const cut=n.id==='silence'||n.id==='last',col=cut?rose:ice,complete=n.phase===3;
  at(x,y,()=>{
   light(0,0,382,361,'#215993',.4);
   const grd=c.createRadialGradient(0,0,8,0,0,235);
   grd.addColorStop(0,'#041529d6');grd.addColorStop(.68,'#001631ac');grd.addColorStop(1,'#00153200');
   dot(0,0,235,grd);
   for(const r of [143,153,165,193])dot(0,0,r,col+'54',1.15);
   for(let i=0;i<120;i++){
    const b=i*TAU/120+t*.023,st=i%10?179:172;
    line(cos(b)*st,sin(b)*st,cos(b)*185,sin(b)*185,opacity(col,i%10?.42:.95),i%5?1.05:2.5)
   }
   for(let j=0;j<4;j++){
    const b=-PI/2+.05+j*PI/2,r=156,end=b+PI/2-.1,missing=j===3&&!complete;
    if(missing)c.setLineDash([4,8]);
    dot(0,0,r,missing?rose:col,missing?3:4,b,end);c.setLineDash([]);
    const p=b+.19+.62*S(.5+.5*sin(.8*t+j));
    if(!missing)dot(0,0,164,white,1.85,p,p+.24);
    diamond(201*cos(b-.05),201*sin(b-.05),4.5,white);
   }
   const angle=t*.39-.6;
   dot(0,0,192,col+'d1',2.3,angle,angle+.68);
   flare(192*cos(angle),192*sin(angle),78,col,.72);
   txt('VOICE  LOG',0,-88,16,white,mono,3.8,'center');
   txt(complete?'04':'03',-7,-25,73,white,bar,1,'right');
   line(1,-2,17,-40,col,1.7);
   txt('04',30,-15,33,complete?col:rose,bar,2);
   wave(-109,38,218,33,col,3,cut?.05:1);
   txt(complete?'ALL  HOME':cut?'SIGNAL LOST':'RETURN  CALL',0,91,14.5,cut?rose:col,mono,1.8,'center');
   if(full){
    for(const dir of [-1,1]){
     path([[dir*196,31],[dir*238,73],[dir*308,73]],col+'92',1.3);
     cross(dir*308,73,5,col)
    }
   }
  },scale)
 }
 function track(x,y,w,j){
  const missing=j===3,live=n.id==='last'&&missing,col=missing?rose:cast[j].color;
  const h=79;
  path(bevel(x,y,w,h,10),'#06172dd9');
  line(x,y+h,x+w-8,y+h,col+'78');
  txt(num(j+1),x+16,y+25,16,col,mono,1);
  txt(missing?'WATCH OFFICER':cast[j].en,x+59,y+23,18,white,bar,2);
  wave(x+17,y+54,w-34,17,col,j,missing?(live?.86:.04):1);
  diamond(x+w-24,y+24,6,col,missing?2:0);
 }
 function shot(){
  const phase=n.phase,duo=n.view==='duo',playing=n.view==='scope',all=n.view==='pick',still=n.view==='cg'||n.view==='coffee',i=n.focus;
  const drift=fx.motion?sin(t*.34):0;
  const eyeY=m?H*.303:all?258:291;
  const bg=phase===2?routes[n.route].bg:phases[phase][4];
  rect(0,0,W,H,ink);
  if(still){
    const id=phase===3?'coffee':cast[i].id,[u,v]=phase===3?[[.22,.284],[.51,.267],[.782,.27]][i]:cast[i].eye;
    const zoom=phase===3?(m?1.03:1.045):(m?1.04:1.22);
    cover(id,X+20*drift,eyeY,u,v,zoom+.021*drift,0)
  }else{
   cover(bg,X+30*drift-28*s.px,Y-18*s.py,.5,.49,1.115,fx.focus?(playing?.89:.58):0);
   if(playing)rect(0,0,W,H,'#020b1f75');
   const col=phase===0?'#ffab69':'#6cc8ff';
   light(W*.18,H*.44,W*.48,H*.48,col,.22+.04*drift);
   if(playing){
    recorder(m?X:W*.342,m?H*.276:342,m?min(1.34,H*.000815):1.036,true);
    for(let j=0;j<4;j++)track(m?56+404*(j%2):891,m?H*.48+floor(j/2)*95:154+99*j,m?384:493,j)
   }else if(all){
    for(let j of [0,2,1]){
     const v=m?.69:.84;
     actor(j,X+(j-1)*(m?293:471),eyeY+(j===1?22:-14),v,j===1?1:.83,0)
    }
   }else if(duo){
    const now=n.pair.indexOf(i),q=fx.motion?S(age,0,.46):1;
    for(let j of [1-now,now]){
     const id=n.pair[j],v=j===now?1:0;
     const w=lastFocus>=0?M(1-v,v,q):v;
     actor(id,X+(j-.5)*(m?460:665),eyeY+(1-w)*(-12)+16,(m?.864:.9)+.061*w,w,(j? -1:1)*(1-w))
    }
   }else{
    const zoom=fx.motion?S(age,0,1.1):1;
    const solo=phase===2;
    const x=m?X+(solo?0:65):W*(solo?.53:.62);
    light(x-222,eyeY+38,520,520,cast[i].color,.18);
    actor(i,x,eyeY+(m?19:5)+3*drift,(m?max(.98,H/1540):.937)+(solo?.112:0)+.018*zoom,1,0);
    if(!solo&&!s.hidden)recorder(m?176:W*.218,m?H*.482:365,m?.7:1.008)
   }
  }
  if(!s.hidden&&phase===3&&(n.end||s.over)){
   const u=fx.motion?S(age,0,.42):1;
   a(u,()=>recorder(m?151:162,m?H*.47:446,m?.51:.56))
  }
  // A portrait crop can expose the bottom of a waist-up sprite on tall displays.
  if(m&&(all||duo)){
   const floorY=min(H,eyeY+(all?720:910));
   rect(0,floorY-235,W,H-floorY+235,grad(0,floorY-235,0,floorY,[0,'#04112400'],[.64,'#04112483'],[1,'#041124']))
  }
  if(!playing)for(const [u,v,r,b] of dust){
   const x=W*u+drift*r*14,y=H*((v+1-(t*(.012+b*.007)%1))%1);
   if(x>W*.24&&x<W*.78&&y<H*.6)continue;
   const k=sin(1.33*t+u*52)*.25+.5;
   dot(x,y,1+r,opacity(gold,k));if(b>.52)light(x,y,11,11,gold,k*.46)
  }
  const dark=c.createRadialGradient(X,Y*.86,H*.36,X,Y*.86,W*.67+H*.21);
  dark.addColorStop(0,'#02051a00');dark.addColorStop(1,'#010515a6');rect(0,0,W,H,dark);
  if(s.hidden)return;
  rect(0,0,W,m?240:178,grad(0,0,0,m?240:178,[0,'#010719d9'],[1,'#03071300']));
  const sy=H-(m?785:431);
  rect(0,sy,W,H-sy,grad(0,sy,0,H,[0,'#02081a00'],[.76,'#03071676'],[1,'#030918df']));
 }
 function scene(){
  const same=version===s.version;
  if(!same){
   if(!prior||prior.phase!==n.phase||prior.route!==n.route)chapterStart=t-age;
   lastFocus=n.pair&&prior?.pair&&n.pair.join()===prior.pair.join()&&n.focus!==prior.focus?prior.focus:-1;
   transition=fx.motion&&prior&&(prior.view!==n.view||prior.phase!==n.phase||prior.route!==n.route||prior.view==='solo'&&prior.focus!==n.focus);
   if(transition&&lens.width===canvas.width&&lens.height===canvas.height){
    old.width=lens.width;old.height=lens.height;old.getContext('2d').drawImage(lens,0,0)
   }else transition=false;
   version=s.version;prior=n
  }
  shot();
  if(lens.width!==canvas.width||lens.height!==canvas.height){
   lens.width=canvas.width;lens.height=canvas.height;transition=false
  }
  if(fx.motion)lens.getContext('2d').drawImage(canvas,0,0);
  if(transition&&age<.45&&fx.motion){
   const q=S(age,0,.45);
   a(1-q,()=>c.drawImage(old,-W*.015*q,0,W*(1+.03*q),H));
   const x=(W+240)*q-120;
   a(.55*sin(PI*q),()=>{light(x,Y,380,H,ice,.52);line(x+88,0,x-88,H,white+'9a',2)})
  }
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
     if(s.muted){L(4,-4,12,4);L(4,4,12,-4)}else{dot(0,0,7,col,2,-.72,.72);dot(0,0,12,col,2,-.76,.76)}
   }
   if(id==='close'){L(-9,-9,9,9);L(9,-9,-9,9)}
  },k)
 }
 const title=(str,x,y,size,col=white,font=jp,sp=1,wt=700,elapsed=age)=>{
   if(!fx.kinetic||!fx.motion||elapsed>.75)return txt(str,x,y,size,col,font,sp,'left',wt);
   let dx=0;
   for(const [i,ch] of [...str].entries()){
    const v=S(elapsed,.019*i,.24+.019*i);
    a(v,()=>txt(ch,x+dx,y+10*(1-v),size,col,font,sp,'left',wt));
    c.font=wt+' '+size+'px '+font;dx+=c.measureText(ch).width+sp
   }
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
 function header(){
   const [name,,location,time]=phases[n.phase],k=m?1.2:1,y=m?74:62;
   emblem(m?64:82,y,k);
   const left=m?119:138;
   if(!m){
    txt('ASTER',left,y-10,29,white,eng,5.2);txt('D I A L O G U E',left+2,y+20,12.5,gold,mono,1.28);
    line(309,y-22,293,y+22,white+'55',1.25);
   }
   const bx=m?left:336;
   txt('SCENE   '+num(n.phase+1)+'   /   04',bx,y-17*k,14.5*k,gold,mono,2);
   title(n.phase===2?routes[n.route].chapter:name,bx,y+13*k,23*k,white,jp,2.1,700,t-chapterStart);
   const rx=W-(m?306:307);
   if(!m){
     txt(n.phase===2?routes[n.route].where:location,rx-132,y+1,18,white,jp,2,'right');
     txt(time,rx-23,y,30,gold,mono,.8,'right');
     line(rx,y-21,rx,y+21,white+'62')
   }else txt(time,rx-28,y,32,gold,mono,0,'right');
   for(let [j,id] of ['mute','cfg','fs'].entries()){
    const cx=rx+54+j*85;
    if(hot===id)light(cx,y,61,56,gold,.38);
    icon(id,cx,y,k*1.19,hot===id?gold:white);
    hit(id,[s.muted?'音をオンにする':'消音する','設定を開く','全画面切替'][j],cx-42,y-41,84,82)
   }
   const ly=m?139:113,p=(n.phase+1)/4;
   line(47,ly,W-47,ly,white+'38');line(47,ly,47+p*(W-94),ly,gold+'ac',1.8);
   for(let j=0;j<5;j++)diamond(47+(W-94)*j/4,ly,3.3,j/4<=p?gold:white+'a5');
   flare(47+p*(W-94),ly,77,gold,.65)
 }
 function footer(){
  const k=m?1.27:1,cy=H-(m?77:49),d=m?210:165;
  if(!m){
    for(let i=0;i<20;i++)line(111+i*6,cy+4,117+i*6,cy-5,i<4?hue:white+'63',1.6);
    txt('LOG  '+String(s.path.length).padStart(3,'0'),261,cy,16,white,mono,1.6);
    if(s.read.has(n.id)&&!s.justRead)txt('既読',395,cy,17,gold,jp,2)
  }
  for(const [j,[id,label]] of [['log','ログ'],['auto','オート'],['skip','スキップ'],['hide','非表示']].entries()){
   const x=(m?X:W-100-2*d)+(j-1.5)*d,lit=s[id]===true,col=lit?gold:hot===id?hue:white;
   if(lit||hot===id){
    light(x,cy,d*.66,44,col,.26);line(x-d*.34,cy+26*k,x+d*.34,cy+26*k,col,2);
   }
   icon(id,x-13*k-label.length*10*k,cy,1.03*k,col);
   txt(label,x+17*k,cy,18.5*k,col,jp,1.5*k,'center');
   hit(id,label,x-d*.5,cy-34*k,d-1,68*k)
  }
 }
 function wrap(str,cap){
  const lines=[];
  for(let part of str.split('\n')){
   while(part.length>cap){
    let b=cap;
    if(m&&part.length<=cap*2){
      b=Math.ceil(part.length/2);
      const words=Array.from(part).map((ch,i)=>'、。！？'.includes(ch)?i+1:0).filter(i=>i>=part.length-cap&&i<=cap&&abs(i-b)<6);
      if(words.length)b=words.sort((x,y)=>abs(x-b)-abs(y-b))[0]
    }
    if('、。！？……」』'.includes(part[b]))b--;
    if('「『'.includes(part[b-1]))b--;
    lines.push(part.slice(0,b));part=part.slice(b)
   }
   lines.push(part)
  }
  return lines
 }
 function panel(){
   const speaker=cast[n.who],narr=n.who===5;
   const w=m?824:1360,x=(W-w)/2,base=H-(m?147:96);
   const size=(m?35:31)*fx.size/100,sp=1.65,cap=floor((w-(m?104:225))/(size+sp)),rows=wrap(n.text,cap);
   const leading=size*1.54,bodyH=max(m?258:138,rows.length*leading+23);
   const h=bodyH+(m?115:91),y=base-h;
   const pts=[[x,y+23],[x+23,y],[x+w*.305,y],[x+w*.305+21,y+12],[x+w,y+12],[x+w,base-28],[x+w-28,base],[x,base]];
   clip(pts,()=>{
    const g=glass.getContext('2d'),k=canvas.height/H;
    g.drawImage(canvas,x*k,y*k,w*k,h*k,0,0,glass.width,glass.height);
    a(.6,()=>c.drawImage(glass,x,y,w,h));
    const op=fx.glass*.01;
    rect(x,y,w,h,grad(x,y,x+w*.18,base,[0,opacity('#020b1d',min(.98,op+.13))],[.43,opacity('#05172b',op)],[1,opacity('#030b1b',min(.99,op+.13))]));
    rect(x,y,w,h,grad(x,y,x+w,y,[0,hue+'1e'],[.32,hue+'00'],[1,'#1f335812']));
    for(let j=x;j<x+w;j+=236)for(let b=y;b<base;b+=124)a(.38,()=>c.drawImage(grain,j,b));
    light(x+182,y,343,79,hue,.18)
   });
   path(pts,white+'63',1.25,true);
   path([[x,y+78],[x,y+24],[x+24,y],[x+w*.305,y],[x+w*.305+21,y+12],[x+w*.44,y+12]],hue,2);
   path([[x+w,base-85],[x+w,base-28],[x+w-28,base],[x+w-109,base]],hue,2.4);
   const mx=x+(m?46:60),my=y+(m?66:51);
   diamond(mx+2,my,10,hue,1.8);diamond(mx+2,my,4,white);
   const jpName=narr?'航海日誌':speaker.name;
   title(jpName,mx+32,my,m?34:28,hue,jp,3);
   const nx=mx+37+jpName.length*(m?37:31);
   if(!m||jpName.length<7)txt(narr?'LOGBOOK':speaker.en,nx+23,my+3,m?19:17,white,bar,2.4);
   if(!m){
    if(speaker.role)txt(speaker.role,x+w-267,my+1,16,fog,jp,2,'right');
    line(x+w-242,my-9,x+w-242,my+10,white+'6e');
    wave(x+w-215,my,152,18,hue,n.who,finished(s)?.26:1)
   }else wave(x+w-169,my,127,16,hue,n.who,finished(s)?.32:1);
   line(mx-9,my+(m?38:30),x+w-48,my+(m?38:30),white+'30');
   const top=my+(m?52:40)+leading/2;
   let start=0;
   save(()=>{
    c.shadowColor='#000b';c.shadowBlur=4;
    const font=fx.font?jp:serif;
    for(let [j,v] of rows.entries()){
     const visible=v.slice(0,max(0,s.seen-start)),sy=top+leading*j;
     const hl=n.accent&&v.indexOf(n.accent);
     if(fx.kinetic&&n.accent&&hl>=0){
      const a=visible.slice(0,hl),b=visible.slice(hl,hl+n.accent.length),d=visible.slice(hl+n.accent.length);
      let dx=mx;
      for(let [r,str] of [a,b,d].entries()){
       const lift=r===1&&!finished(s)&&fx.motion?-2.5:0;
       if(r===1&&str.length&&fx.motion){
        const w=str.length*(size+sp);
        light(dx+w*.5,sy,w*.84,size*1.55,gold,finished(s)?.08:.16)
       }
       txt(str,dx,sy+lift,size,r===1?gold:white,font,sp,'left',500);
       c.letterSpacing=sp+'px';dx+=c.measureText(str).width;c.letterSpacing='0px'
      }
     }else txt(visible,mx,sy,size,white,font,sp,'left',500);
     start+=v.length
    }
   });
   if(!ready(s)){
    const xx=x+w-(m?76:91),yy=base-(m?57:65);
    at(xx,yy,()=>{
     const v=finished(s),r=23,angle=v?t*.73:-PI*.5;
     dot(0,0,r,white+'58',1.3);
     dot(0,0,r,hue,2,angle,angle+(v?4.26:TAU*s.seen/length(n)));
     if(v){
      diamond(0,sin(t*3)*2,10,hue,2);diamond(0,sin(t*3)*2,4,white);
      light(0,0,37,36,hue,.34)
     }
    },m?1.21:1);
    if(!m)txt(s.skip?'SKIP':s.auto?'AUTO':n.end?'END':'NEXT',xx,yy+38,12,hue,mono,2,'center')
   }
   return y
 }
 function button(id,str,x,y,w,h,selected=false,col=ice,sz=m?29:21){
  const lit=hot===id||selected,b=bevel(x,y,w,h,13);
  path(b,lit?grad(x,y,x+w,y,[0,col],[1,white]):'#061326ed');
  path(b,lit?white:col+'93',1.6,true);
  txt(str,x+w/2,y+h/2,sz,lit?ink:white,jp,1.2,'center');
  hit(id,str,x,y,w,h)
 }
 function choices(y){
   const count=n.choice.length,w=m?782:count===3?445:620,h=m?91:84;
   const top=y-(m?count*(h+11)+25:h+39);
   for(let [j,[str]] of n.choice.entries()){
    const x=X-w/2+(m?0:(j-(count-1)/2)*(w+21));
    const id='pick'+j,sel=s.cursor===j,col=count===3?cast[j].color:gold,cy=top+(m?j*(h+11):0);
    const op=fx.motion&&fx.kinetic?S(s.wait,.045*j,.2+.045*j):1;
    a(.48+.52*op,()=>at(29*(1-op),0,()=>{
      const b=bevel(x,cy,w,h,15);
      path(b,'#041123f5');path(b,grad(x,cy,x+w,cy,[0,col+(sel?'59':'17')],[1,col+'02']));
      path(b,sel?col:col+'8e',sel?2.5:1.3,true);
      path([[x+11,cy+h-1],[x+72,cy+h-1],[x+87,cy+1],[x+15,cy+1],[x+1,cy+16],[x+1,cy+h-1]],sel?col:col+'3a');
      txt(['A','B','C'][j],x+42,cy+h/2,31,sel?ink:col,bar,1,'center');
      txt(str,x+(m?120:101),cy+h/2,m?30:count===3?21:24,white,jp,1.2);
      diamond(x+w-46,cy+h/2,10,col,1.4);if(sel){diamond(x+w-46,cy+h/2,4,white);flare(x+93,cy+h,137,col,.72)}
    }));
    hit(id,str,x,cy,w,h)
   }
 }
 function ending(){
   const y=m?H*.565:466,amount=Player.endings(s).length;
   rect(0,0,W,H,grad(0,0,0,H,[0,'#02061400'],[.38,'#02122410'],[.69,'#020d20dc'],[1,'#020717ef']));
   line(X-320,y,X+320,y,gold+'9e');star(X,y,12,gold);flare(X,y,211,gold);
   txt('A S T E R     /     E P I L O G U E    '+num(n.route*2+n.ending+1),X,y+48,18,gold,mono,1.5,'center');
   txt(n.end,X,y+120,m?57:51,white,serif,6,'center',600);
   txt('結末　'+num(amount)+' / 06',X,y+186,m?25:19,gold,jp,3,'center');
   const w=m?640:300,h=m?83:68;
   for(let [j,[key,str]] of [['again','返事を選び直す'],['route','別の相手を選ぶ'],['reset','最初から読む']].entries()){
    const x=m?X-w/2:X+(j-1)*(w+21)-w/2;
    button(key,str,x,y+238+(m?j*102:0),w,h,s.cursor===j,gold)
   }
 }
 function overlay(){
  rect(0,0,W,H,'#010616b5');
  const log=s.overlay==='log',w=m?828:1136,h=m?min(1430,H-82):804,x=X-w/2,y=Y-h/2,r=x+w,b=y+h;
  const shape=bevel(x,y,w,h,27);
  path(shape,grad(x,y,r,b,[0,'#102944f8'],[.4,'#07172bf9'],[1,'#030d21f9']));
  path(shape,ice+'84',1.4,true);
  line(x+27,y,x+w*.48,y,gold,2);
  light(x+128,y+74,277,142,ice,.15);
  txt(log?'BACKLOG':'SETTINGS',x+43,y+64,m?59:54,white,bar,3);
  txt(log?'会話履歴':'環境設定',x+(log?m?308:292:m?313:284),y+70,m?26:21,gold,jp,2);
  icon('close',r-66,y+64,m?1.7:1.26,hot==='close'?gold:white);
  hit('close','閉じる',r-111,y+18,90,90);
  line(x+42,y+121,r-42,y+121,white+'40');
  if(log){
   const list=s.path,count=5,end=list.length-s.logPage*count,start=max(0,end-count),dh=(h-(m?360:275))/count;
   txt('行を選ぶと、その場面から読み直せます。',x+46,y+157,m?23:17,fog,jp,1);
   for(let i=start;i<end;i++){
    const v=E.nodes[list[i]],sp=cast[v.who],id='jump'+i,yy=y+(m?214:185)+(i-start)*dh;
    const xx=x+41,len=w-82,hh=dh-7;
    const q=hot===id||i===list.length-1,cc=sp.color;
    path(bevel(xx,yy,len,hh,10),q?cc+'22':white+'08');
    rect(xx,yy+10,3,hh-20,cc);
    txt(num(i+1),xx+25,yy+(m?35:27),m?23:17,cc,mono,2);
    txt(sp.name||'航海日誌',xx+76,yy+(m?35:27),m?26:20,cc,jp,1.4);
    if(v.choice){
     const choice=v.choice.find(p=>p[1]===list[i+1]);
     txt(choice?'選択　'+choice[0]:'選択待ち',xx+len-19,yy+(m?35:27),m?20:16,gold,jp,.8,'right')
    }
    const lines=wrap(v.text.replaceAll('\n',m?'':'　'),m?26:45);
    for(const [j,str] of lines.entries())txt(str,xx+25,yy+(m?85:56)+j*(m?36:24),m?24.5:20,white,serif,.65,'left',500);
    hit(id,(sp.name||'航海日誌')+'　'+v.text,xx,yy,len,hh)
   }
   const h0=m?83:58,y0=b-(m?116:75);
   if(start)button('older','前の記録',x+42,y0,210,h0,0,gold);
   if(end<list.length)button('newer','次の記録',r-252,y0,210,h0,0,gold);
   txt(num(start+1)+' – '+num(end)+'  /  '+num(list.length),X,y0+h0/2,m?25:20,white,mono,1.5,'center')
  }else{
   const list=[
    ['rate','文字速度','字/秒'],['size','文字サイズ','％'],['glass','ウィンドウ濃度','％'],['font','書体',['明朝','ゴシック']],
    ['auto','自動送り',['','遅い','標準','速い']],['master','全体音量','％'],['motion','モーション'],['face','表情・瞬き'],
    ['focus','ピント・照明'],['kinetic','文字演出'],['glow','光の演出'],['bgm','BGM 音量','％']
   ];
   const dh=m?(h-355)/12:75,ww=m?w-90:(w-136)/2;
   for(const [i,[key,label,unit=['OFF','ON']]] of list.entries()){
    const xx=x+46+(m?0:(i%2)*(ww+44)),yy=y+(m?185:182)+dh*(m?i:floor(i/2)),v=fx[key];
    line(xx,yy+dh*.49,xx+ww,yy+dh*.49,white+'26');
    txt(label,xx,yy,m?26:20,white,jp,1);
    const val=Array.isArray(unit)?unit[v]:v+unit;
    txt(val,xx+ww-(m?157:117),yy,m?26:19,ice,jp,1,'center');
    const bw=m?81:60,bh=min(78,dh-5);
    for(const sign of [-1,1]){
     const cx=xx+ww-(m?157:117)+sign*(m?116:87),id=(sign===1?'plus-':'minus-')+key;
     path(bevel(cx-bw/2+1,yy-bh/2+4,bw-2,bh-8,7),hot===id?ice+'5f':ice+'14');
     line(cx-9,yy,cx+9,yy,white,2.2);if(sign>0)line(cx,yy-9,cx,yy+9,white,2.2);
     hit(id,label+'　'+val+(sign>0?'　増やす':'　減らす'),cx-bw/2,yy-bh/2,bw,bh)
    }
   }
   txt('設定はこの作品に自動保存されます',X,b-(m?154:133),m?22:17,fog,jp,1,'center');
   button('reset','最初から読む',x+46,b-(m?109:93),m?340:355,m?75:61,false,gold);
   button('close2','会話に戻る',r-46-(m?340:355),b-(m?109:93),m?340:355,m?75:61,true,ice)
  }
 }
 return function draw(state,width,height){
  W=width;H=height;X=W/2;Y=H/2;m=H>W;s=state;t=s.t;n=node(s);age=s.age;hot=s.hot;hits=[];fx=s.fx;
  hue=cast[n.who].color;
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  scene();
  if(!s.hidden){
   header();
   if(s.over)ending();
   else{
    const y=panel();
    if(ready(s))choices(y);
    else hit('go','台詞を全文表示・次へ',0,m?137:113,W,H-(m?277:200));
    footer()
   }
   if(s.ttl>0){
    const y=m?179:157;
    path(bevel(X-234,y-26,468,52,9),'#030e22ed');
    txt(s.notice,X,y,m?25:20,gold,jp,1,'center')
   }
  }else hit('show','ウィンドウを表示',0,0,W,H);
  if(s.overlay){hits=[];overlay()}
  return hits
 }
}

(async()=>{
 const P=Player,$=id=>document.getElementById(id),stage=$('stage'),canvas=$('screen'),actions=$('actions');
 const key='aster.11.dialogue.v1',read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
 const prior=read(key),system=read('aster.10.harmonics.v1')?.prefs;
 const s=P.create(prior,system,matchMedia('(prefers-reduced-motion: reduce)').matches);
 const surface=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 const art={};
 const load=name=>new Promise((resolve,reject)=>{
  const img=new Image();img.onload=()=>{art[name]=img;resolve()};img.onerror=()=>reject(Error(name));img.src=FILES[name]
 });
 try{
  const names=Object.keys(FILES).filter(k=>!['table','echo','home'].includes(k));
  const fonts=['700 26px Inter','700 32px Barlow','400 15px "DM Mono"'];
  await Promise.all([...names.map(load),Promise.race([new Promise(r=>setTimeout(r,700)),Promise.allSettled(fonts.map(f=>document.fonts?.load(f)))])])
 }catch(err){
  $('loadnote').textContent='画像を読み込めませんでした　'+err.message;
  $('retry').hidden=false;$('retry').onclick=()=>location.reload();return
 }
 const paint=makePainter(canvas,art,surface);
 let W,H,dirty=true,fitting=true,revision=-1,blocked=false,last=0,v=-1;
 const resize=()=>{fitting=dirty=true};
 addEventListener('resize',resize);document.addEventListener('fullscreenchange',resize);
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(resize).observe(stage.parentElement);
 function fit(){
  const w=stage.parentElement.clientWidth,h=stage.parentElement.clientHeight;
  W=h>w*1.05?900:1600;H=W===900?P.K(h*900/w,1500,2080):900;
  const k=Math.min(w/W,h/H),dpr=Math.min(devicePixelRatio||1,2,1.35/k);
  stage.style.width=W*k+'px';stage.style.height=H*k+'px';
  canvas.width=Math.max(1,Math.round(W*k*dpr));canvas.height=Math.max(1,Math.round(H*k*dpr));fitting=false
 }
 function persist(){
  if(s.revision!==revision){
   revision=s.revision;
   try{localStorage.setItem(key,P.dump(s))}catch{
    if(!blocked){P.notify(s,'この画面を閉じるまで記録します');blocked=true}
   }
  }
 }
 // Synchronized loops keep the musical phrase when the camera cuts.
 let ctx,channels=[],master,fxBus,loading=false;
 function mix(){
   if(!ctx)return;
   const phase=P.node(s).phase,q=phase===1?1:phase>=2?2:0,t=ctx.currentTime;
   master.gain.setTargetAtTime(s.muted||document.hidden?0:s.fx.master*.01,t,.022);
   fxBus.gain.setTargetAtTime(s.fx.se*.01,t,.035);
   channels.forEach((bus,i)=>bus.gain.setTargetAtTime(i===q?s.fx.bgm*(s.overlay?.0045:.009):0,t,.23))
 }
 async function enable(){
  if(s.muted||document.hidden){mix();return}
  try{
   if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    master=ctx.createGain();master.connect(ctx.destination);
    fxBus=ctx.createGain();fxBus.connect(master);mix()
   }
   if(ctx.state==='suspended')await ctx.resume();
   if(channels.length||loading)return;
   loading=true;
   const tracks=await Promise.all(['table','echo','home'].map(async name=>{
    const src=FILES[name];let buffer;
    if(src.startsWith('data:')){
      const raw=atob(src.split(',')[1]),u=new Uint8Array(raw.length);
      for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i);buffer=u.buffer
    }else buffer=await (await fetch(src)).arrayBuffer();
    return ctx.decodeAudioData(buffer)
   }));
   const start=ctx.currentTime+.05;
   channels=tracks.map((buffer,i)=>{
    const src=ctx.createBufferSource(),gain=ctx.createGain();gain.gain.value=0;
    src.buffer=buffer;src.loop=true;src.connect(gain);gain.connect(master);src.start(start);return gain
   });mix()
  }catch{loading=false;s.muted=true;P.notify(s,'音声を読み込めませんでした');mix()}
 }
 function sound(id){
  if(!ctx||s.muted||s.skip||document.hidden)return;
  const ring=id==='bell',cut=id==='cut';
  const notes=ring?[880,1318.51]:cut?[132,99]:id==='select'?[659.25,987.77]:[783.99];
  for(let [j,hz] of notes.entries()){
   const t=ctx.currentTime+j*(ring?.46:.068),o=ctx.createOscillator(),g=ctx.createGain();
   o.frequency.value=hz;
   const end=t+(ring?1.67:cut?.34:.14);
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(ring?.19:cut?.21:.06,t+.007);
   g.gain.exponentialRampToValueAtTime(.0001,end);o.connect(g);g.connect(fxBus);o.start(t);o.stop(end+.01)
  }
 }
 function enlarge(){
   const fail=()=>P.notify(s,'全画面表示を利用できません');
   try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(fail)}catch{fail()}
 }
 const menuEnd=['again','route','reset'];
 function act(id){
   dirty=true;
   if(id==='mute'){s.muted=!s.muted;enable()}
   else if(id==='fs')enlarge();
   else if(id==='auto'||id==='skip')P.toggle(s,id);
   else if(id==='hide'||id==='show'){s.hidden=!s.hidden;s.skip=false}
   else if(id==='go')P.forward(s);
   else if(id==='log'||id==='cfg')P.menu(s,id);
   else if(id==='close'||id==='close2')P.menu(s,'');
   else if(id==='older'||id==='newer')s.logPage=P.K(s.logPage+(id==='older'?1:-1),0,Math.ceil(s.path.length/5)-1);
   else if(id.startsWith('jump'))P.back(s,Number(id.slice(4)));
   else if(id.startsWith('pick'))P.select(s,Number(id.slice(4)));
   else if(id==='again'||id==='route')P.back(s,s.path.indexOf(id==='again'?'r'+P.node(s).route+'.ask':'call'));
   else if(id==='reset')P.reset(s);
   else if(id.includes('-')){
    const [dir,k]=id.split('-'),step=({rate:4,size:5,glass:5,master:10,bgm:10})[k]||1;
    P.edit(s,k,s.fx[k]+(dir==='plus'?step:-step));
    if(k==='master'||k==='bgm'){s.muted=false;enable()}
   }
   mix();sound(id.startsWith('pick')?'select':'key');persist()
 }
 function moveCursor(id){
  if(id.startsWith('pick'))s.cursor=Number(id.slice(4));
  if(s.over&&menuEnd.includes(id))s.cursor=menuEnd.indexOf(id)
 }
 let controls=new Map(),geometry='';
 function sync(hits){
  const sig=hits.map(h=>h.id+'@'+h.y).join('|')+W+'/'+H;
  if(sig!==geometry){
   geometry=sig;
   const ids=new Set(hits.map(h=>h.id));
   for(const [id,b] of controls)if(!ids.has(id)){b.remove();controls.delete(id);if(s.hot===id)s.hot=''}
   for(let [i,h] of hits.entries()){
    const id=h.id;let b=controls.get(id);
    if(!b){
     b=document.createElement('button');b.id='cmd-'+id;b.type='button';
     b.onclick=()=>act(id);
     b.onpointerenter=e=>{s.hot=id;if(e.pointerType!=='touch')moveCursor(id);dirty=true};
     b.onpointerleave=()=>{if(s.hot===id)s.hot='';dirty=true};
     b.onfocus=()=>{moveCursor(id);dirty=true};
     controls.set(id,b)
    }
    if(actions.children[i]!==b)actions.insertBefore(b,actions.children[i]||null);
    Object.assign(b.style,{left:h.x/W*100+'%',top:h.y/H*100+'%',width:h.w/W*100+'%',height:h.h/H*100+'%'})
   }
  }
  for(const {id,name} of hits){
   const a=controls.get(id);
   if(a.getAttribute('aria-label')!==name)a.setAttribute('aria-label',name);
   if(id==='auto'||id==='skip')if(a.getAttribute('aria-pressed')!==String(s[id]))a.setAttribute('aria-pressed',s[id])
  }
 }
 stage.addEventListener('pointermove',e=>{
  const b=stage.getBoundingClientRect();s.tx=(e.clientX-b.left)/b.width-.5;s.ty=(e.clientY-b.top)/b.height-.5
 });
 stage.addEventListener('pointerleave',()=>{s.tx=s.ty=0});
 stage.addEventListener('contextmenu',e=>{e.preventDefault();if(s.overlay)act('close');else if(!s.over)act('hide')});
 let lastScroll=-1000;
 stage.addEventListener('wheel',e=>{
  if(!e.deltaY||e.ctrlKey||s.hidden)return;
  e.preventDefault();
  if(e.timeStamp-lastScroll<260)return;lastScroll=e.timeStamp;
  if(!s.overlay&&e.deltaY<0)act('log');else if(s.overlay==='log')act(e.deltaY<0?'older':'newer')
 },{passive:false});
 addEventListener('keydown',e=>{
  const k=e.key.toLowerCase(),advance=k==='enter'||k===' ';
  if(e.altKey||e.metaKey||e.ctrlKey||e.isComposing)return;
  if(advance&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&e.target.id!=='cmd-go'&&e.target.id!=='cmd-show')return;
  if(e.repeat&&!k.startsWith('arrow'))return;
  let op;
  if(s.overlay){
   if(k==='escape'||(s.overlay==='log'&&k==='l')||(s.overlay==='cfg'&&k==='c'))op='close';
   else if(s.overlay==='log')op=({arrowleft:'older',arrowup:'older',arrowdown:'newer',arrowright:'newer',pageup:'older',pagedown:'newer'})[k]
  }else if(s.hidden){if(advance||k==='escape'||k==='h')op='show'}
  else if(k==='m'||k==='f'||k==='c'||k==='l')op=({m:'mute',f:'fs',c:'cfg',l:'log'})[k];
  else if(s.over||P.ready(s)){
    const list=s.over?menuEnd:P.node(s).choice.map((_,i)=>'pick'+i);
    if(k.startsWith('arrow')){
      s.cursor=(s.cursor+list.length+(['arrowleft','arrowup'].includes(k)?-1:1))%list.length;
      if(e.target.tagName==='BUTTON')e.target.blur();dirty=true;e.preventDefault();return
    }
    if(advance)op=list[s.cursor];else if(/^[1-3]$/.test(k))op=list[Number(k)-1];
    else if(k==='h'&&!s.over)op='hide';else if(k==='escape')op='log'
  }else if(advance||k==='arrowright')op='go';
  else op=({h:'hide',a:'auto',s:'skip',arrowleft:'log',escape:'cfg'})[k];
  if(op){e.preventDefault();act(op)}
 });
 addEventListener('aster:config',e=>{if(e.detail?.prefs){s.fx=P.clean({...s.fx,...e.detail.prefs});s.revision++;dirty=true;mix()}});
 addEventListener('pagehide',persist);
 document.addEventListener('visibilitychange',()=>{last=0;dirty=true;mix();if(document.hidden)persist()});
 function render(now){
  const dt=last?Math.min(.13,(now-last)/1000):0;
  if(!dirty&&last&&dt<((s.overlay||(!s.fx.motion&&P.finished(s)))?.096:P.finished(s)&&s.age>.7?.032:.012)){
   requestAnimationFrame(render);return
  }
  if(fitting)fit();last=now;
  P.tick(s,dt);
  if(v!==s.version){
   v=s.version;const n=P.node(s);
   $('speak').textContent=P.cast[n.who].name+'　'+n.text;
   mix();if(n.cue)sound(n.cue)
  }
  sync(paint(s,W,H));persist();dirty=false;
  requestAnimationFrame(render)
 }
 if(s.path.length>1)P.notify(s,'前回の続きから再開しました');
 render(performance.now());$('loading').hidden=true
})();
