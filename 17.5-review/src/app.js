(()=>{
const D=Director,F=Flight,{icon:I,esc:E,num:N,face,faces,cast,artCss,plate}=UI;
const $=id=>document.getElementById(id),all=(s,r=document)=>Array.from(r.querySelectorAll(s)),bind=(id,fn)=>$(id).onclick=fn;
const panel=$('panel'),body=$('body'),stage=$('stage'),mobile=matchMedia('(max-width:960px)');
const R=Review;
let demo=!seed.play&&new URLSearchParams(location.search).get('demo')==='1',base,baseline,notes,delta,view='line',original=false;
const store='aster.review.1.',slot=id=>store+(demo?'example.':'')+id;
const actorNames=D.names,photos=D.pictures;
let b,key,row=0,tab='script',route='mio',report,refs,back=[],ahead=[],openGroups={},scale=1,stamp=95,anim,draw,playing=false,music=false,audio,toastID,run=null,lastField='',rebuild,loading=false;
const cur=()=>b.nodes[key],memo=()=>({format:'aster-director/1',book:b,refs}),clip=()=>({id:key,row,route,...R.packageData(b,refs,base,notes)});
const currentRecords=()=>report.paths.get(key)||[];
const controls=(r=document)=>{for(const el of all('[data-ico]',r)){el.insertAdjacentHTML('afterbegin',I(el.dataset.ico));if(el.title)el.setAttribute('aria-label',el.title.split(' (')[0])}};
function ping(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(toastID);toastID=setTimeout(()=>$('toast').hidden=true,2700)}
function page(p){
 if(p==='check')return diagnostics();
 document.body.dataset.page=p;
 for(const el of all('nav button'))el.classList.toggle('sel',el.dataset.page===p);
 if(p==='viewer')requestAnimationFrame(flow)
}
function popup(title,wide=false){
 panel.classList.toggle('large',wide);panel.querySelector('h2').textContent=title;body.replaceChildren();
 if(!panel.open)panel.showModal();panel.scrollTop=0;body.scrollTop=0
}
function save(){
 try{const v=JSON.stringify(clip());if(v.length>5000000)throw Error();localStorage.setItem(slot(b.id),v);if(!demo)localStorage.setItem(store+'current',b.id);$('state').textContent='保存済み';$('state').className=''}
 catch{$('state').textContent='未保存・書き出し推奨';$('state').className='warn';ping('自動保存できません。レビュー一式をJSONで保存してください')}
}
function load(id,initial=false){
 let v;try{const raw=localStorage.getItem(slot(id));if(raw){v=R.unpack(raw);if(v.book.id!==id)throw Error()}}catch{v=null;ping('保存済み台本を読めないため見本を表示します')}
 base=v?.base||D.clone(seed[id]);baseline=D.inspect(base);
 const init=!v&&demo&&id==='stars'?R.sample(base):null;
 b=v?.book||init?.b||D.clone(base);report=D.inspect(b);refs=v?.refs||D.refs(base,baseline);notes=v?.notes||init?.notes||{};
 commentKey='';original=false;view='line';$('filter').value='route';
 
 key=v?(Object.hasOwn(b.nodes,v.id)?v.id:b.start):id==='stars'?'mio.gift':'choose';row=Number.isInteger(v?.row)&&v.row>=0?Math.min(v.row,cur().lines.length-1):0;route=cur().route||'mio';
 back=[];ahead=[];openGroups={};tab='review';$('book').value=id;$('search').value='';lastField='';
 if(!initial&&!demo){try{localStorage.setItem(store+'current',id)}catch{}}
 $('state').className='';$('state').textContent=v?'保存済み':'サンプル';render();page('viewer');track()
}
function checkpoint(k=''){
 if(!k||k!==lastField){back.push(JSON.stringify(clip()));if(back.length>35)back.shift()}
 lastField=k;ahead=[]
}
function rewind(from,to){
 if(!from.length)return;
 to.push(JSON.stringify(clip()));const x=JSON.parse(from.pop());b=x.book;key=x.id;row=x.row;route=x.route;refs=x.refs;notes=x.notes;base=x.base;baseline=D.inspect(base);original=false;
 commentKey='';lastField='';$('search').value='';render();save()
}
function edit(fn,after=''){
 checkpoint();fn();if(after)tab=after;render();save()
}
function select(id,line=0,animate=true){
 if(!Object.hasOwn(b.nodes,id))return;
 key=id;row=line;original=false;route=cur().route||route;
 lastField='';openGroups[cur().ch]=true;$('search').value='';
 render();save();if(animate)animateLine();
 if(mobile.matches)page('viewer')
}
function track(){
 audio?.pause();
 if(!music)return;
 const name=b.id==='stars'?'home':'table';
 if(audio?.dataset.id!==name){audio=new Audio(media.audio[name]);audio.dataset.id=name;audio.loop=true;audio.volume=.33}
 audio.play().catch(e=>{if(e.name!=='AbortError'){music=false;ping('もう一度音声をオンにしてください')}})
}
function sound(){
 music=!music;track();
 for(const el of [$('mute'),$('gameMute')])if(el){el.innerHTML=I(music?'sound':'mute');el.setAttribute('aria-pressed',music)}
}
function status(){
 updateDelta();
 const {errors,warnings,ends}=report,fail=errors.length,bad=refs.filter(v=>v&&!D.branch(report.g,v)).length;
 $('stats').textContent=Object.keys(b.nodes).length+' 場面　／　'+(fail?'—':ends.length)+' 経路　／　'+Object.values(b.nodes).filter(n=>n.end).length+' 結末';
 $('check').innerHTML=I(fail||warnings.length||bad?'warn':'check')+(fail?fail+' 件のエラー':warnings.length+bad?(warnings.length+bad)+' 件の警告':'エラーなし');
 $('check').style.color=fail?'#ff8799':bad||warnings.length?'var(--hot)':'';
 $('undo').disabled=!back.length;$('redo').disabled=!ahead.length
}
function list(center=false){
 const stars=b.id==='stars',m=$('members');m.hidden=!stars;
 if(stars){
  m.innerHTML=seed.cast.map(r=>'<button title="'+r.name+'" aria-label="'+r.name+'" class="'+(route===r.id?'sel':'')+'" data-member="'+r.id+'">'+face(r.id)+'</button>').join('');
  for(const el of all('button',m))el.onclick=()=>{$('filter').value='route';route=el.dataset.member;select(b.nodes[route+'.gift']?route+'.gift':Object.keys(b.nodes).find(k=>b.nodes[k].route===route)||b.start)}
 }
 const q=$('search').value.trim().toLowerCase(),groups=b.chapters.map(()=>[]);
 for(const n of Object.values(b.nodes)){
  const mode=$('filter').value||'route';
  if(mode==='route'&&!q&&stars&&n.route&&n.route!==route)continue;
  if(!matches(mode,n.id))continue;
  if(q&&![n.title,n.id,b.chapters[n.ch].title,...n.lines.flatMap(l=>[actorNames[l.actor],l.text]),...n.out.map(e=>e.label),...(notes[n.id]?.comments||[]).map(c=>c.text)].join(' ').toLowerCase().includes(q))continue;
  groups[n.ch].push(n)
 }
 const ids=new Map((report.g?.order||Object.keys(b.nodes)).map((k,i)=>[k,i]));
 let total=0;
 $('scenes').innerHTML=groups.map((ns,i)=>{
  if(!ns.length)return '';
  ns.sort((x,y)=>(ids.get(x.id)||0)-(ids.get(y.id)||0));
  return '<details data-ch="'+i+'" '+(q||openGroups[i]!==false?'open':'')+'><summary>'+I('right',13)+N(i+1)+'　'+E(b.chapters[i].title)+'<small>'+E(b.chapters[i].time)+'</small></summary>'+ns.map(n=>{
   const err=report.errors.some(x=>x.id===n.id);
   return '<button data-scene="'+n.id+'" class="entry '+(n.id===key?'sel':'')+'"><small>'+N(++total)+'</small><span>'+E(n.title||'名称未設定')+'</span>'+marks(n.id)+'<i class="'+(n.pick?'split':'')+'">'+I(err?'warn':n.end?'end':n.pick?'flow':n.out.length>1?'branch':'msg',14)+'</i></button>'
  }).join('')+'</details>'
 }).join('')||'<p>一致する場面がありません。</p>';
 $('count').textContent=N(total);
 for(const el of all('#scenes details'))el.ontoggle=()=>{if(el.isConnected&&!q)openGroups[el.dataset.ch]=el.open};
 for(const el of all('[data-scene]'))el.onclick=()=>select(el.dataset.scene);
 if(center)requestAnimationFrame(()=>{const active=$('scenes').querySelector('.sel');if(active){const p=$('scenes'),y=active.getBoundingClientRect().top-p.getBoundingClientRect().top;if(y<0||y>p.clientHeight-45)p.scrollTop+=y-p.clientHeight*.38}})
}
function flow(){
 const host=$('flow');if(!host.clientWidth)return;
 const n=cur(),prev=new Map(),keys=Object.keys(b.nodes);
 for(const id of keys)for(const e of b.nodes[id].out){if(!prev.has(e.to))prev.set(e.to,[]);prev.get(e.to).push(id)}
 const cols=new Map([[0,[key]]]),seen=new Set([key]);
 for(const dir of [-1,1])for(let i=1;i<=4;i++){
  const arr=[];
  for(const k of cols.get((i-1)*dir)||[])for(const id of (dir<0?prev.get(k)||[]:b.nodes[k].out.map(e=>e.to))){
   if(!Object.hasOwn(b.nodes,id)||seen.has(id)||arr.length>=12)continue;
   seen.add(id);arr.push(id)
  }
  if(!arr.length)break;
  cols.set(dir*i,arr)
 }
 const low=Math.min(...cols.keys()),high=Math.max(...cols.keys());
 const w=145*scale,h=56*scale,pitch=w+51*scale,dy=h+15*scale;
 const width=Math.max(host.clientWidth,(high-low)*pitch+w+46);
 const height=Math.max(host.clientHeight-3,Math.max(...Array.from(cols.values(),v=>v.length))*dy+12);
 const pos=new Map();
 for(const [col,ids] of cols)ids.forEach((id,i)=>pos.set(id,[width/2+(col-(low+high)/2)*pitch-w/2,height/2+(i-(ids.length-1)/2)*dy]));
 const paths=[],buttons=[];
 for(const [id,[x,y]] of pos){
  const node=b.nodes[id],active=id===key,col=active?'#6be8d4':'#4c607c';
  node.out.forEach((e,j)=>{
   if(!pos.has(e.to))return;const [tx,ty]=pos.get(e.to),a=x+w,bx=tx-a;
   const color=j&&node.out.length>1?'#c497f0':active||e.to===key?'#62dcca':col;
   paths.push('<path d="M'+a+' '+y+' C'+(a+bx*.5)+' '+y+' '+(tx-bx*.5)+' '+ty+' '+tx+' '+ty+'" fill="none" stroke="'+color+'" stroke-width="1.7"/>');
   if(node.out.length>1&&bx>24)paths.push('<text x="'+(tx-13)+'" y="'+(ty-6)+'" font-size="10" fill="'+color+'">'+String.fromCharCode(j+65)+'</text>')
  });
  buttons.push('<button class="node '+(active?'sel ':'')+(node.pick?'pick':'')+'" data-node="'+id+'" title="'+E(node.title)+'" style="width:'+w+'px;height:'+h+'px;left:'+x+'px;top:'+(y-h/2)+'px;font-size:'+13*scale+'px"><small>'+I(node.end?'end':node.pick?'flow':'msg',13)+' '+N(node.ch+1)+'　'+(node.pick?'選択':node.end?'結末':node.out.length>1?'条件':E(actorNames[node.lines[0].actor]))+'</small><span>'+E(node.title||'名称未設定')+'</span></button>')
 }
 host.innerHTML='<div class="graph" style="width:'+width+'px;height:'+height+'px"><svg width="'+width+'" height="'+height+'">'+paths.join('')+'</svg>'+buttons.join('')+'</div>';
 const q=pos.get(key);host.scrollLeft=q[0]+w/2-host.clientWidth*(low<0&&high>0?.42:.5);host.scrollTop=q[1]-host.clientHeight/2;
 $('fit').textContent=Math.round(scale*100)+'%';$('level').textContent='CH '+N(n.ch+1);
 for(const el of all('[data-node]'))el.onclick=()=>select(el.dataset.node)
}
function stampAt(n){
 stamp=Math.max(0,Math.min(95,n));draw(stamp);$('stamp').textContent='00:'+N(Math.floor(stamp/24))+':'+N(stamp%24);
 $('time').value=stamp;range($('time'))
}
function range(el){el.style.setProperty('--value',100*(+el.value-el.min)/(el.max-el.min)+'%')}
function stop(){playing=false;cancelAnimationFrame(anim);$('linePlay').innerHTML=I('play')}
function animateLine(from=0){
 stop();playing=true;$('linePlay').innerHTML=I('pause');
 const start=performance.now()-from/24*1000;
 function update(t){
  const n=Math.floor((t-start)*.024);
  if(n!==stamp)stampAt(n);
  if(n>=95)stop();else anim=requestAnimationFrame(update)
 }
 anim=requestAnimationFrame(update)
}
function preview(){
 stop();const n=cur();row=Math.min(row,n.lines.length-1);
 const orig=base.nodes[key],i=orig?.lines.findIndex(l=>l.id===n.lines[row].id)??-1;
 if(i<0||tab!=='review')original=false;
 $('beforeLook').disabled=i<0;
 $('beforeLook').classList.toggle('active',original);$('afterLook').classList.toggle('active',!original);
 draw=original?plate($('screen'),orig,i,base.chapters[orig.ch]):plate($('screen'),n,row,b.chapters[n.ch]);stampAt(95);
 $('clipid').textContent=n.id+'　/　'+N(row+1)+' of '+N(n.lines.length);
 $('prev').disabled=!row;$('next').disabled=row>=n.lines.length-1
}
function render(){
 clearTimeout(rebuild);$('book').selectedOptions[0].textContent=b.title||'無題';report=D.inspect(b);status();preview();list(true);fields();flow()
}
function change(k,fn,full=false){
 checkpoint(k);fn();save();preview();$('undo').disabled=false;$('redo').disabled=true;
 if(full){lastField='';render();return}
 clearTimeout(rebuild);
 rebuild=setTimeout(()=>{report=D.inspect(b);status();list();flow()},130)
}
function chooseLine(i){
 row=i;preview();fields();save();animateLine()
}

function options(dict,val){return Object.entries(dict).map(([k,v])=>'<option value="'+E(k)+'" '+(k===String(val)?'selected':'')+'>'+E(v)+'</option>').join('')}
const sel=(name,label,dict,val)=>'<label>'+label+'<select data-prop="'+name+'">'+options(dict,val)+'</select></label>';
const input=(name,label,val,max=60,type='text')=>'<label>'+E(label)+'<input data-prop="'+name+'" value="'+E(val)+'" type="'+type+'" maxlength="'+max+'"></label>';
const cmd=(op,icon,title,cls='')=>'<button class="'+cls+'" data-op="'+op+'" title="'+E(title)+'" aria-label="'+E(title)+'">'+I(icon,15)+'</button>';
const wideBtn=(op,icon,label)=>'<button data-op="'+op+'" class="stretch dash">'+I(icon,16)+E(label)+'</button>';
const go=(to,prefix,title)=>'<button class="selector" data-goto="'+E(to)+'"><small>'+E(prefix)+'</small><span>'+E(title)+'</span>'+I('right',15)+'</button>';
const swap=(a,i,j)=>{if(j>=0&&j<a.length)[a[i],a[j]]=[a[j],a[i]]};
function condition(e){
 return [e.if?.min?'親密度 ≥ '+e.if.min:'',e.if?.has?'所持　'+e.if.has:''].filter(Boolean).join(' ＋ ')||'条件なし'
}
function fields(){
 const host=$('fields'),n=cur(),c=b.chapters[n.ch],scroll=host.scrollTop;
 const list=Object.fromEntries(b.chapters.map((v,i)=>[i,N(i+1)+'　'+v.title]));
 const targets=Object.fromEntries(Object.values(b.nodes).sort((x,y)=>Number(y.route===n.route)-Number(x.route===n.route)||x.ch-y.ch).map(x=>[x.id,N(x.ch+1)+'　'+x.title+(x.route&&x.route!==n.route?' ／ '+actorNames[x.route]:'')+'  ['+x.id+']']));
 for(const el of all('[data-tab]'))el.classList.toggle('sel',el.dataset.tab===tab);
 let h='';
 document.body.classList.toggle('review',tab==='review');
 if(tab==='review'){side(host);ledger();return}
 if(tab==='script'){
  h='<section class="group">'+sel('ch','チャプター',list,n.ch)+'<div style="margin-top:10px">'+input('title','場面名',n.title)+'</div></section>'+
  '<section class="group"><div class="row"><strong>台詞</strong><small class="push">'+N(n.lines.length)+'</small>'+cmd('lineAdd','plus','台詞を追加')+'</div>';
  n.lines.forEach((l,i)=>{
   h+='<div class="line '+(row===i?'sel':'')+'" data-line="'+i+'"><div class="row">'+face(l.actor)+'<select aria-label="話者 '+(i+1)+'" data-prop="line.'+i+'.actor">'+options(actorNames,l.actor)+'</select>'+
   (i?cmd('lineUp.'+i,'up','台詞を上へ'):'')+(i<n.lines.length-1?cmd('lineDown.'+i,'down','台詞を下へ'):'')+
   (n.lines.length>1?cmd('lineDel.'+i,'trash','台詞を削除'):'')+'</div><textarea aria-label="台詞 '+(i+1)+'" data-prop="line.'+i+'.text" maxlength="700" rows="3">'+E(l.text)+'</textarea><div class="row"><small class="push">'+N(i+1)+'</small><small class="counter">'+l.text.length+' 文字</small></div></div>'
  });
  h+=wideBtn('lineAdd','plus','台詞を追加')+'</section><section class="group"><div class="row"><strong class="push">'+(n.pick?'選択肢':n.end?'結末':'次の場面')+'</strong><button data-op="links">分岐を編集 '+I('right',13)+'</button></div>';
  h+=n.out.map((e,i)=>go(e.to,String.fromCharCode(65+i),n.pick?e.label:b.nodes[e.to]?.title)).join('');
  h+='</section>'+wideBtn('insert','plus','この後に場面を追加');
  if(key!==b.start&&!n.pick&&n.out.length===1&&!n.out[0].if&&!n.out[0].flag&&!n.out[0].add)h+='<button data-op="delete" class="stretch danger">場面を削除して前後を接続</button>'
 }else if(tab==='links'){
  h='<div class="row"><strong class="push">'+E(n.title)+'</strong><small>'+N(n.out.length)+' 本</small></div><p>分岐先と条件を編集します。条件が空の行は常に有効です。</p>'+sel('kind','進み方',{pick:'選択肢を表示',auto:'上から条件を判定',end:'ここで終了'},n.end?'end':n.pick?'pick':'auto');
  for(const [i,e] of n.out.entries()){
   const tag='e.'+i+'.';
   h+='<div class="edge"><div class="row"><small class="push">LINK　'+String.fromCharCode(65+i)+'</small>'+
   (i?cmd('up.'+i,'up','分岐を上へ'):'')+(i<n.out.length-1?cmd('down.'+i,'down','分岐を下へ'):'')+
   cmd('insert.'+i,'plus','間に場面を挿入')+cmd('del.'+i,'trash','分岐を削除')+'</div>'+
   (n.pick?input(tag+'label','選択肢',e.label,90):'')+sel(tag+'to','分岐先',{'':'未設定',...targets},e.to)+
   '<div class="row">'+input(tag+'has','必要なフラグ',e.if?.has||'',48)+input(tag+'min','必要な親密度',e.if?.min||0,2,'number')+'</div><div class="row">'+input(tag+'flag','付けるフラグ',e.flag,48)+input(tag+'add','親密度の増減',e.add,3,'number')+'</div></div>'
  }
  if(!n.end)h+=wideBtn('add','plus','分岐を追加');
  h+='<p>この作品のフラグ</p><div class="tokens">'+[...new Set(Object.values(b.nodes).flatMap(v=>v.out.map(o=>o.flag)).filter(Boolean))].map(x=>'<code>'+E(x)+'</code>').join(' ')+'</div>'
 }else{
  h='<div class="row"><strong class="push">チャプター設定</strong><small>CH '+N(n.ch+1)+'</small></div><p>同じ章の全場面に反映されます。</p>'+input('c.title','章タイトル',c.title)+'<div class="row" style="margin-top:9px">'+input('c.time','時刻',c.time,5,'time')+input('c.place','場所',c.place)+'</div><div class="map" id="chart" aria-label="章の海図"></div><div class="row">'+input('c.x','X',c.x,4,'number')+input('c.y','Y',c.y,4,'number')+'</div><p>海図を押すと章の位置が変わります。</p><section class="group"><strong>カメラ</strong><div class="row">'+sel('motion','動き',{push:'寄り',pull:'引き',still:'固定'},n.motion)+sel('fx','効果',{stars:'光の粒',scan:'走査線',none:'なし'},n.fx)+'</div>';
  for(const [k,title,min,max] of [['zoom','拡大率',100,155],['pan','左右の位置',-100,100]])h+='<label style="margin-top:14px">'+title+'　<output>'+n[k]+'%</output><input type="range" data-prop="'+k+'" min="'+min+'" max="'+max+'" value="'+n[k]+'"></label>';
  h+='</section><strong>背景・イベントCG</strong><div class="thumbgrid">'+Object.entries(photos).map(([id,label])=>'<button data-pic="'+id+'" class="'+(id===n.pic?'sel':'')+'"><span>'+label+'</span></button>').join('')+'</div>'
 }
 if(tab==='look')h+=input('bookTitle','作品名',b.title)+wideBtn('chapter','plus','この場面から新しい章へ');
 host.innerHTML=h;
 for(const el of all('[data-pic]',host)){
  el.style.cssText=artCss(el.dataset.pic);el.onclick=()=>{edit(()=>n.pic=el.dataset.pic);animateLine()}
 }
 for(const el of all('[data-op]',host))el.onclick=()=>operation(el.dataset.op);
 for(const el of all('[data-goto]',host))el.onclick=()=>select(el.dataset.goto);
 for(const el of all('[data-prop]',host)){
  const prop=el.dataset.prop;
  if(el.type==='range')range(el);
  if(el.tagName==='TEXTAREA')el.onfocus=()=>{
   row=+prop.split('.')[1];for(const p of all('.line',host))p.classList.toggle('sel',+p.dataset.line===row);preview()
  };
  el.onblur=()=>{lastField='';if(el.type==='number'){
   const [kind,i,k]=prop.split('.');
   el.value=kind==='c'?c[i]:k==='min'?(n.out[i]?.if?.min||0):n.out[i]?.[k]??0
  }};
  const update=()=>{
   const [kind,i,k]=prop.split('.'),v=el.value;
   if(kind==='kind'&&v==='end'&&n.out.length&&!confirm('この場面の分岐を外して結末にしますか？')){fields();return}
   const number=(lo,hi)=>Math.min(hi,Math.max(lo,Math.trunc(+v)||0));
   change(prop,()=>{
    if(kind==='bookTitle'){b.title=v;$('book').selectedOptions[0].textContent=v||'無題'}else if(kind==='line'){row=+i;n.lines[row][k]=v;el.closest('.line').querySelector('.counter').textContent=n.lines[row].text.length+' 文字'}
    else if(kind==='c'){c[i]=i==='x'?number(-680,680):i==='y'?number(-400,400):v;chart()}
    else if(kind==='e'){
     const e=n.out[+i];
     if(k==='has'||k==='min'){e.if??={};e.if[k]=k==='min'?number(0,99):v;if(!e.if.min&&!e.if.has)delete e.if}
     else e[k]=k==='add'?number(-10,10):v
    }else if(kind==='kind'){
     n.end=v==='end';n.pick=v==='pick';
     if(n.end)n.out=[];else if(!n.out.length)n.out.push(newEdge(n));
     if(n.pick)n.out.forEach((e,j)=>e.label||=b.nodes[e.to]?.title||'選択肢 '+(j+1))
    }else n[kind]=kind==='ch'||el.type==='range'?+v:v;
    if(el.type==='range'){range(el);el.previousElementSibling.textContent=v+'%'}
   },el.tagName==='SELECT')
  };
  if(el.tagName==='SELECT')el.onchange=update;else el.oninput=update
 }
 function chart(){
  const box=$('chart');if(!box)return;
  box.style.backgroundImage='linear-gradient(#06112344,#03122677),url("'+media.art.chart+'")';
  const coords=b.chapters.map(x=>[680+x.x,400+x.y]);
  box.innerHTML='<svg viewBox="0 0 1360 800"><polyline points="'+coords.map(x=>x.join(',')).join(' ')+'" fill="none" stroke="#9fdfee" stroke-width="6" stroke-dasharray="13 9"/>'+coords.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(i===n.ch?29:14)+'" stroke="#fff" stroke-width="5" fill="'+(i===n.ch?'#ff9856':'#32dbce')+'"/>').join('')+'</svg>';
  box.onpointerdown=ev=>{
   const r=box.getBoundingClientRect();
   edit(()=>{c.x=Math.round(1360*((ev.clientX-r.left)/r.width-.5));c.y=Math.round(800*((ev.clientY-r.top)/r.height-.5))})
  }
 }
 chart();host.scrollTop=scroll
}
const newEdge=n=>({id:D.allocate(b,'link',k=>n.out.some(e=>e.id===k)),label:'新しい選択肢',to:'',add:0,flag:''});
function operation(op){
 const [kind,index]=op.split('.'),n=cur(),i=+index;
 if(kind==='chapter'){
  if(b.chapters.length>=60)return ping('章数の上限です');
  return edit(()=>{b.chapters.push({...b.chapters[n.ch],title:'新しい章'});n.ch=b.chapters.length-1})
 }
 if(kind==='links')return $('tabs').querySelector('[data-tab=links]').click();
 if(kind==='insert'&&n.out.length>1&&!index){
  popup('挿入する分岐を選択');
  for(const [j,e] of n.out.entries())option((e.label||condition(e))+'　→　'+(b.nodes[e.to]?.title||'未設定'),()=>{panel.close();operation('insert.'+j)});return
 }
 if(kind==='delete'&&!confirm('この場面を削除して前後を接続しますか？'))return;
 if(kind==='add'&&n.out.length>=12)return ping('1場面の分岐は12本までです');
 if(kind==='insert'&&Object.keys(b.nodes).length>=500)return ping('上限の500場面です');
 if(kind==='lineAdd'&&n.lines.length>=60)return ping('1場面の台詞は60行までです');
 edit(()=>{
  if(kind==='lineAdd'){n.lines.splice(row+1,0,{id:D.allocate(b,'l',k=>n.lines.some(l=>l.id===k)),text:'',actor:n.lines[row].actor});row++}
  if(kind==='lineDel'){n.lines.splice(i,1);if(i<row)row--}
  if(kind==='lineUp'||kind==='lineDown'){row=i+(kind==='lineUp'?-1:1);swap(n.lines,i,row)}
  if(kind==='up'||kind==='down')swap(n.out,i,i+(kind==='up'?-1:1));
  if(kind==='del'){n.out.splice(i,1);if(!n.out.length){n.pick=false;n.end=true}}
  if(kind==='add'){const e=newEdge(n);n.out.splice(n.pick?n.out.length:Math.max(0,n.out.length-1),0,e)}
  if(kind==='insert'){$('filter').value='route';key=D.insert(b,key,i||0);tab='script';row=0;openGroups[cur().ch]=true}
  if(kind==='delete'){const to=D.remove(b,key);if(to){key=to;row=0}else ping('場面を削除できません')}
 });
 if(kind==='insert'){if(mobile.matches)page('edit');const el=document.querySelector('[data-prop=title]');el.focus();el.select()}
 if(kind==='lineAdd')document.querySelector('[data-prop="line.'+row+'.text"]').focus()
}


function option(label,action,desc=''){
 const el=document.createElement('button');el.className='file';el.innerHTML='<b>'+E(label)+'</b>'+(desc?'<span>'+E(desc)+'</span>':'');
 el.onclick=action;body.append(el);return el
}
function diagnostics(){
 report=D.inspect(b);status();popup('台本の検証');
 const {errors,warnings,ends}=report;
 body.innerHTML='<div class="summary">'+I(errors.length?'warn':'check',23)+'<b>'+errors.length+' エラー　'+warnings.length+' 警告</b></div><p>全 '+Object.keys(b.nodes).length+' 場面　／　終点まで '+ends.length+' 経路</p>';
 for(const e of [...errors,...warnings])option((b.nodes[e.id]?.title||e.id)+'　／　'+e.msg,()=>{panel.close();tab='links';select(e.id,0,false);page('edit')},e.id);
 refs.forEach((r,i)=>{if(r&&!D.branch(report.g,r))option('履歴 '+(i?'B':'A')+' を復元できません',comparison,'条件または接続先が変わっています')});
 if(!errors.length)option('結末ごとの到達経路',()=>{
  popup('結末とテスト経路',true);
  for(const n of Object.values(b.nodes).filter(v=>v.end)){
   const records=report.paths.get(n.id)||[];
   option((n.route?actorNames[n.route]+'　／　':'')+n.title+'　　'+records.length+' 経路',()=>{panel.close();select(n.id);comparison(true)},n.id)
  }
 },'各結末を選び、たどってきた選択を確認できます');
 option('履歴 A・B を比較',()=>comparison(false));
}
function summary(v){
 return (v.log.join('　→　')||'開始地点')+'　／　親密度 '+v.bond+'　／　'+(v.flags.join('・')||'フラグなし')
}
function comparison(here=false){
 report=D.inspect(b);status();
 if(!report.g)return diagnostics();
 popup('履歴比較',true);
 const rs=currentRecords();
 const saved=refs.map(r=>D.branch(report.g,r));
 if(!here&&saved.every(Boolean)&&refs[0]?.at===refs[1]?.at){
  body.innerHTML='<p>記録した選択を、現在の台本で再計算しました。台詞や分岐の順序を変えても、選択IDが同じなら履歴が残ります。</p>'
 }else body.innerHTML='<p>場面を選び、ここまでに通った選択を A・B に記録できます。</p>';
 const wrap=document.createElement('div');wrap.className='twins';body.append(wrap);
 for(let i=0;i<2;i++){
  const r=refs[i],v=saved[i],tag=i?'B':'A',card=document.createElement('section');card.className='take';wrap.append(card);
  card.innerHTML='<div class="row"><strong class="push">TAKE　'+tag+'</strong><small>'+(v?E(v.n.title):r?'復元不可':'未記録')+'</small></div>';
  if(v){
   const reply=!v.n.pick&&v.next?v.next:v.n;
   card.innerHTML+='<div class="still"></div><p>'+E(summary(v))+'</p><b>'+(reply===v.n?'現在　':'次へ　')+E(reply.title)+'</b><div class="reply">'+E(reply.lines[0].text)+'</div><div class="row"><button class="soft">編集へ</button><button class="prime">'+I('play')+'ここから再生</button></div>';
   plate(card.querySelector('.still'),reply,0,b.chapters[reply.ch])(95);
   const [jump,play]=card.querySelectorAll('button');
   jump.onclick=()=>{panel.close();select(v.n.id);page('edit')};play.onclick=()=>test(r)
  }else card.innerHTML+='<p class="warn">'+(r?'この履歴の分岐は現在の台本で通れません。元の記録は残しています。':'下の経路から記録してください。')+'</p>'
 }
 const attach=document.createElement('section');attach.className='assign';
 attach.innerHTML='<b>比較する合流点</b><div class="row"><select aria-label="合流点"></select><button class="soft">見本の履歴</button></div><div class="routes"></div>';
 body.append(attach);
 const choices=Object.values(b.nodes).filter(n=>n.id===key||(report.paths.get(n.id)?.length||0)>1&&(report.incoming?.get(n.id)?.length||0)>1);
 const where=attach.querySelector('select');
 where.innerHTML=options(Object.fromEntries(choices.map(n=>[n.id,(n.route?actorNames[n.route]+' ／ ':'')+n.title+'　('+ (report.paths.get(n.id)?.length||0)+' 経路)'])),here?key:choices.some(n=>n.id===refs[0]?.at)?refs[0].at:key);
 function pick(){
  const optionsAt=report.paths.get(where.value)||[],holder=attach.querySelector('.routes');
  holder.innerHTML='<select aria-label="ここまでの選択">'+optionsAt.map((x,i)=>'<option value="'+i+'">'+E(summary(D.branch(report.g,x)))+'</option>').join('')+'</select><div class="row"><button class="soft">A に記録</button><button class="soft">B に記録</button><button class="soft">両方を設定</button></div>';
  const values=holder.querySelector('select'),buttons=holder.querySelectorAll('button');
  buttons.forEach((el,i)=>{el.disabled=optionsAt.length<(i===2?2:1);el.onclick=()=>{
   checkpoint();
   if(i===2){
    const first=D.branch(report.g,optionsAt[0]);
    refs=[optionsAt[0],optionsAt.find(x=>D.branch(report.g,x).next?.id!==first.next?.id)||optionsAt[1]]
   }else refs[i]=optionsAt[+values.value];
   save();comparison(false)
  }})
 }
 where.onchange=pick;pick();
 attach.querySelector('button').onclick=()=>{checkpoint();refs=D.refs(b,report);save();comparison()}
}
function startMenu(){
 report=D.inspect(b);status();if(!report.g)return diagnostics();
 popup('テストプレイ');
 const rs=currentRecords();
 body.innerHTML='<p>本編のセーブや既読状態には触れません。テスト中に A・B を記録して後から比較できます。</p>';
 if(rs.length){
  const select=document.createElement('select');select.setAttribute('aria-label','開始履歴');
  select.innerHTML=rs.map((r,i)=>'<option value="'+i+'">'+E(summary(D.branch(report.g,r)))+'</option>').join('');
  if(rs.length>1)body.append(select);
  option('この台詞から　／　'+cur().title,()=>test(rs[+select.value],row),'台詞 '+N(row+1)+'　'+cur().lines[row].text)
 }
 option('物語の冒頭から',()=>test(F.save(F.init(report.g))),b.title);
 option('履歴 A・B を比較',()=>comparison());
 for(const [i,r] of refs.entries()){
  const v=D.branch(report.g,r);if(v)option('履歴 '+(i?'B':'A')+'　／　'+v.n.title,()=>test(r),summary(v))
 }
}
function test(record,line=0){
 const st=F.restore(report.g,record);if(!st)return ping('この履歴は現在の台本では復元できません');
 if(run)cancelAnimationFrame(run.raf);
 if(!seed.play){
  stop();panel.close();
  for(const el of all('header,main,footer,nav'))el.inert=true
 }
 run={st,line,history:[],origin:record,first:line};stage.hidden=false;game()
}
function leave(){
 if(seed.play){cancelAnimationFrame(run.raf);run=null;stage.innerHTML='<div class="endplate"><h1>'+E(b.title)+'</h1><button class="prime" id="again">最初から読む</button></div>';bind('again',()=>test(F.save(F.init(report.g))));return}
 for(const el of all('header,main,footer,nav'))el.inert=false;
 stage.hidden=true;stage.replaceChildren();if(run)cancelAnimationFrame(run.raf);run=null;render();
}
function game(){
 const a=run,st=a.st,n=st.n,final=a.line===n.lines.length-1;
 cancelAnimationFrame(a.raf);
 stage.innerHTML='<div class="gamebar"><button id="exit">'+I('x')+'編集に戻る</button><small>'+E(b.title)+' ／ '+E(n.title)+'</small><div class="push"></div><button id="aSave">A に記録</button><button id="bSave">B に記録</button><button id="gameMute" aria-label="音声の切替">'+I(music?'sound':'mute')+'</button></div><div class="movie"></div><div class="gamefoot"><button id="again">'+I('reset')+'やり直す</button><button id="before">'+I('back')+'戻る</button><small class="push">親密度 '+st.bond+'　'+E([...st.flags].join(' / '))+'</small><button id="advance" class="prime">'+(final&&n.end?'読了':final&&n.pick?'選択肢へ':'次へ')+I('right')+'</button></div>';
 const target=stage.querySelector('.movie'),renderFrame=plate(target,n,a.line,b.chapters[n.ch]);
 if(!seed.play){
  const capture=document.createElement('button');capture.id='capture';capture.innerHTML=I('msg')+'メモ';capture.onclick=()=>{if(!done)finish();playNote(st,a.line)};
  $('aSave').before(capture)
 }
 if(seed.play){$('exit').remove();$('aSave').remove();$('bSave').remove()}
 const start=performance.now(),slow=!matchMedia('(prefers-reduced-motion:reduce)').matches;
 let done=false;
 function finish(){
  cancelAnimationFrame(a.raf);renderFrame(95);done=true;
  if(final&&n.pick&&!target.querySelector('.choices')){
   const opts=document.createElement('div');opts.className=n.out.length>=4?'choices multi':'choices';target.append(opts);
   for(const [i,e] of n.out.entries()){
    const el=document.createElement('button');el.disabled=!F.allows(e,st);
    el.innerHTML='<small>'+String.fromCharCode(65+i)+'</small><span>'+E(e.label)+'</span>'+(el.disabled?'<em>'+E(condition(e))+'</em>':I('right'));
    el.onclick=ev=>{ev.stopPropagation();advance(e.id)};opts.append(el)
   }
   $('advance').disabled=true;$('advance').textContent='選択待ち'
  }
 }
 function tick(now){let k=(now-start)*.024*1.75;if(k>=95||!slow)finish();else{renderFrame(Math.floor(k));a.raf=requestAnimationFrame(tick)}}
 tick(start);
 function advance(id){
  if(!done){finish();return}
  if(final&&n.pick&&!id)return;
  if(final&&n.end){leave();return}
  a.history.push([F.save(st),a.line]);
  if(!final)a.line++;else{if(!F.advance(st,id)){a.history.pop();return}a.line=0}
  game()
 }
 target.onclick=ev=>{if(!ev.target.closest('.choices'))advance()};
 bind('advance',()=>advance());bind('gameMute',sound);bind('again',()=>test(a.origin,a.first));if(!seed.play)bind('exit',leave);
 $('before').disabled=!a.history.length;bind('before',()=>{const [rec,line]=a.history.pop();a.st=F.restore(report.g,rec);a.line=line;game()});
 if(!seed.play)for(const [i,k] of ['aSave','bSave'].entries())bind(k,()=>{checkpoint();refs[i]=F.save(st);save();ping('履歴 '+(i?'B':'A')+' に記録　'+n.title)})
}
function download(txt,type,name){
 const url=URL.createObjectURL(new Blob([txt],{type})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function exportMenu(){
 report=D.inspect(b);
 popup('書き出し');
 option('AIへの修正依頼書',requestDoc,'比較結果とレビューをMarkdownにまとめます。自動送信はしません。');
 option('レビュー一式 JSON',saveBundle,'原稿・現在稿・メモ・マーク・比較履歴をまとめて保存。REVIEWで開けます。');
 option('原稿 JSON ／ DIRECTOR用',()=>{download(JSON.stringify({format:'aster-director/1',book:base,refs:D.refs(base,baseline)}),'application/json','Director-'+b.id+'-base.json');panel.close()},'比較に使っている原稿を保存します。');
 option('現在稿 JSON ／ DIRECTOR用',()=>{download(JSON.stringify(memo(),null,2),'application/json','Director-'+b.id+'.json');panel.close()},'全場面・章・分岐・演出設定と比較用の履歴。再編集できます。');
 option('台本テキスト',()=>{
  const lines=[b.title];
  for(const [ch,c] of b.chapters.entries()){
   lines.push('','■ '+N(ch+1)+' '+c.title+'　'+c.time+'　'+c.place);
   for(const n of Object.values(b.nodes).filter(k=>k.ch===ch)){
    lines.push('','● '+n.title+'  ['+n.id+']',...n.lines.map(l=>actorNames[l.actor]+'　'+l.text),...n.out.map(e=>'  → '+(e.label||'')+'  ['+e.to+'] '+condition(e)))
   }
  }
  download('\ufeff'+lines.join('\r\n'),'text/plain','Director-'+b.id+'.txt');panel.close()
 },'章ごとに話者、台詞、移動先をまとめます。');
 const standalone=option('試遊用 HTML',async()=>{
  standalone.disabled=true;standalone.textContent='素材を埋め込み中…';
  try{
   const book=D.clone(b),data={art:{},audio:{}};
   for(const [group,keys] of Object.entries(D.trialAssets(book)))await Promise.all(keys.map(async k=>{
    const url=media[group][k];
    if(url.startsWith('data:')){data[group][k]=url;return}
    const res=await fetch(url);if(!res.ok)throw Error();
    const blob=await res.blob();
    data[group][k]=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(blob)})
   }));
   const safe=v=>JSON.stringify(v).replace(/</g,'\\u003c');
   const out='<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+E(book.title)+'</title><style>'+document.querySelector('style').textContent+'</style><body><section id="stage"></section><div id="toast" hidden></div><div id="panel"></div><script>const seed='+safe({cast:seed.cast,play:book})+',media='+safe(data)+';\n'+document.getElementById('code').textContent+'<\/script></body></html>';
   download(out,'text/html','ASTER-'+book.id+'.html');panel.close()
  }catch{standalone.disabled=false;standalone.textContent='試遊用 HTML';ping('素材を読めませんでした。単体版でお試しください')}
 },report.errors.length?'先にエラーを修正してください。':'編集画面を出さずに冒頭から再生。画像と音楽を内蔵します。');
 standalone.disabled=!!report.errors.length
}
function files(){
 popup('台本を開く');
 if(mobile.matches)option(demo?'見本を終了':'見本を試す',()=>{panel.close();$('example').click()});
 if(mobile.matches){
  option('元に戻す',()=>{panel.close();rewind(back,ahead)}).disabled=!back.length;
  option('やり直す',()=>{panel.close();rewind(ahead,back)}).disabled=!ahead.length;
  option('操作ガイド',()=>$('help').click())
 }
 option('原稿を開く ／ DIRECTOR JSON',()=>pickFile('base'),'AIやDIRECTORで作った台本から新しくレビューを始めます。');
 option('現在稿を差し替える ／ DIRECTOR JSON',()=>pickFile('current'),'同じ作品の修正版を読み込みます。原稿とメモを残し、差分を再計算します。');
 option('レビューを再開 ／ REVIEW JSON',()=>pickFile('bundle'),'保存した原稿・現在稿・履歴とメモを読み込みます。');
 option('現在稿を次の原稿にする',rebase,'差分をゼロに戻し、メモとマークを引き継ぎます。');
 option('AI修正依頼書',requestDoc,'修正内容を確認してMarkdownで保存またはコピー。');
 option('新規の短編を作る',()=>{
  if(!confirm('この作品の原稿・現在稿・メモを1場面の新しい台本に置き換えます。必要な記録は先に「レビュー一式 JSON」で保存してください。'))return;
  panel.close();edit(()=>{
   const id=b.start,n=b.nodes[id];n.title='はじまり';n.pick=false;n.end=true;n.route='';n.pic='mio';n.ch=0;n.lines=[{id:'l0',actor:'mio',text:'聞こえますか？'}];n.out=[];b.nodes={[id]:n};b.title='新しい短編';b.chapters=b.chapters.slice(0,1);key=id;row=0;refs=[null,null]
  base=D.clone(b);notes={};baseline=D.inspect(base);$('filter').value='route'},'script')
 },'1場面から始め、場面や分岐を追加します。');
 option('見本に戻す',()=>{
  if(!confirm('表示中の原稿・現在稿・レビュー記録を初期状態に戻しますか？'))return;
  panel.close();edit(()=>{base=D.clone(seed[b.id]);baseline=D.inspect(base);const sample=demo?R.sample(base):null;notes=sample?.notes||{};b=sample?.b||D.clone(base);$('filter').value='route';key=b.id==='stars'?'mio.gift':'choose';row=0;route='mio';refs=D.refs(base,baseline)},'review')
 },'台本・メモ・マーク・比較用の履歴をリセットします。')
}


/* REVIEW_DESK */
if(seed.play){
 b=seed.play;report=D.inspect(b);refs=[null,null];key=b.start;
 const begin=()=>test(F.save(F.init(report.g)));
 document.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&e.target.tagName!=='BUTTON'){e.preventDefault();$('advance')?.click()}});
 begin();return
}
controls();faces();initDesk();
bind('undo',()=>rewind(back,ahead));bind('redo',()=>rewind(ahead,back));
bind('insert',()=>operation('insert'));bind('mute',sound);bind('prev',()=>chooseLine(row-1));bind('next',()=>chooseLine(row+1));
bind('linePlay',()=>playing?stop():animateLine(stamp>=95?0:stamp));bind('restart',()=>animateLine());
$('time').oninput=()=>{stop();stampAt(+$('time').value)};
bind('check',diagnostics);bind('compare',()=>comparison());bind('play',startMenu);
bind('files',files);bind('export',exportMenu);bind('close',()=>panel.close());
bind('minus',()=>{scale=Math.max(.65,scale-.1);flow()});bind('plus',()=>{scale=Math.min(1.5,scale+.1);flow()});
bind('fit',()=>{scale=1;flow()});
bind('wide',()=>{document.body.classList.toggle('wide');$('wide').title=document.body.classList.contains('wide')?'元に戻す':'プレビューを拡大';requestAnimationFrame(flow)});
bind('help',()=>{
 popup('操作ガイド');
 body.innerHTML='<p>レビューでは原稿を保管し、現在稿にだけ編集を反映します。テストプレイ中の「メモ」で台詞と選択順を記録できます。確定後にその場面の内容が変わると「再確認」になります。</p><p>「依頼書」で変更と影響をまとめます。AIに渡す場合は「現在稿 JSON」を添えてください。「レビュー一式 JSON」はご自身の作業の控えです。</p><p>左の顔で人物を、場面名で編集箇所を選びます。台詞を入力するとプレビューに反映されます。中央の再生は選択した台詞の4秒間の演出です。</p><p>分岐図はドラッグで移動。前後4段までを表示します。選択肢や条件の編集は「分岐」、章名・時刻・地点・カメラは「演出」から。</p><p>「テストプレイ」は選択した台詞または冒頭から開始。試遊中の A・B は場面と選択履歴を記録します。履歴比較の「両方を設定」で合流する2経路をすぐに比べられます。</p><p>変更は作品ごとにこのブラウザに自動保存します。「書き出し」で控えを作れます。元作品のセーブデータには影響しません。</p><p>Ctrl + Z　元に戻す　／　Ctrl + Shift + Z　やり直す<br>Space　演出の再生・停止　／　Esc　編集へ戻る</p>';
 option('澪の二つの返事を比べる',()=>{panel.close();if(b.id!=='stars')load('stars');if(b.nodes['mio.quiet'])select('mio.quiet',0,false);comparison(true)})
});
for(const el of all('[data-tab]'))el.onclick=()=>{tab=el.dataset.tab;original=false;clearTimeout(rebuild);report=D.inspect(b);status();preview();fields();$('fields').scrollTop=0;requestAnimationFrame(flow)};
$('book').onchange=e=>load(e.target.value);$('search').oninput=()=>list();
for(const el of all('nav button'))el.onclick=()=>page(el.dataset.page);
const map=$('flow');
map.onpointerdown=e=>{
 if(e.target.closest('button')||e.pointerType==='touch')return;
 const [x,y]=[map.scrollLeft+e.clientX,map.scrollTop+e.clientY];
 map.setPointerCapture(e.pointerId);
 map.onpointermove=p=>{map.scrollLeft=x-p.clientX;map.scrollTop=y-p.clientY};
 map.onlostpointercapture=()=>map.onpointermove=null
};
let res;window.onresize=()=>{clearTimeout(res);res=setTimeout(flow,80)};
document.addEventListener('keydown',e=>{
 if(panel.open||e.isComposing)return;
 if(run){
  if(e.key==='Escape')leave();else if(e.key.toLowerCase()==='m'&&!e.ctrlKey&&!e.metaKey)$('capture').click();
  if([' ','Enter'].includes(e.key)&&e.target.tagName!=='BUTTON'){e.preventDefault();$('advance').click()}
  return
 }
 if(e.key==='Escape'&&document.body.classList.contains('wide'))$('wide').click();
 if(['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
 if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();$('linePlay').click()}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();$(e.shiftKey?'redo':'undo').click()}
});
let id='stars';try{if(localStorage.getItem(store+'current')==='worldline')id='worldline'}catch{}
const q=new URLSearchParams(location.search);if(['worldline','stars'].includes(q.get('book')))id=q.get('book');
load(demo?'stars':id,true);
if(q.get('compare')==='1')comparison();
if(q.get('impact')==='1'){view='impact';ledger()}
if(q.get('brief')==='1')requestDoc()
})();
