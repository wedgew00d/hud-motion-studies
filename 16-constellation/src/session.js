const Voyage=(()=>{
 const F=typeof Flight!=='undefined'?Flight:require('./graph'),B=typeof Books!=='undefined'?Books:require('./books');
 const g=B.main,cap=(n,l,h)=>Math.min(h,Math.max(l,n)),wrap=(i,n)=>(i%n+n)%n;
 const read=r=>r&&Object.hasOwn(B.all,r.book)&&!(r.book===g.id&&r.at===g.start)?F.restore(B.all[r.book],r):null;
 const keys=(s,ch=s.ch)=>B.routes[s.r][ch],cast=s=>B.cast[s.r],hero=id=>B.byId[id].i;
 const visited=(s,k)=>!!s.log[k]?.length,amount=(s,arr)=>arr.filter(k=>visited(s,k)).length;
 const reached=(s,ch)=>keys(s,ch).some(k=>visited(s,k));
 const arcs=(r,c)=>g.nodes[B.routes[r][c][0]];
 function boot(raw,store,reduced=false){
   const valid=raw?.format===1?raw:{};
   const log=Object.create(null);
   for(const [k,items] of Object.entries(valid.log||{})){
    if(!Object.hasOwn(g.nodes,k)||!Array.isArray(items))continue;
    for(const item of [...items].reverse()){
      const st=read(item);if(st?.g===g&&st.n.id===k)F.mark(log,st)
    }
   }
   const keep=r=>read(r)?r:null,cur=keep(valid.current);
   const s={mode:'map',level:0,r:Math.min(B.cast.length-1,1),ch:0,k:B.routes[Math.min(B.cast.length-1,1)][0][0],variant:0,age:1,t:1,pulse:1,opAge:1,hot:'',motion:valid.motion??!reduced,
    live:null,current:cur,backup:keep(valid.backup),slots:Array.from({length:6},(_,j)=>keep(valid.slots?.[j])),
    legacy:B.legacy(store),log,readOld:new Set((Array.isArray(valid.readOld)?valid.readOld:[]).filter(k=>Object.hasOwn(B.dawn.nodes,k))),
    revision:0,muted:true,auto:false,unread:!!valid.unread,skip:false,hide:false,instant:!!valid.instant,toast:'',ttl:0,
    zoom:1,x:0,y:0,dx:0,dy:0,panX:0,panY:0,mag:1,tour:false,filter:false,panel:'',page:0,confirm:null,
    previous:null,skipWait:0,wait:0,seen:0,cursor:0,seq:0,fx:'',compare:-1,replay:null};
   if(cur?.book===g.id)locate(s,cur.at);
   return s
 }
 function pack(s){return JSON.stringify({format:1,slots:s.slots,current:s.current,backup:s.backup,log:s.log,readOld:[...s.readOld],motion:s.motion,instant:s.instant,unread:s.unread})}
 function notice(s,str){s.toast=str;s.ttl=2}
 function locate(s,id){
   const n=g.nodes[id];if(!n?.route)return;
   s.r=hero(n.route);s.ch=n.ch;s.k=id;s.variant=0
 }
 function first(s,ch){
   const arr=keys(s,ch);
   return arr.find(k=>k===s.current?.at)||arr.find(k=>visited(s,k))||arr[0]
 }
 function resetCam(s){s.mag=1;s.panX=s.panY=0;s.zoom=1;s.x=s.y=0}
 function depth(s,n){
   n=cap(n,0,2);
   if(n!==s.level){
    s.previous={level:s.level,k:s.k,r:s.r,ch:s.ch,x:s.x,y:s.y,zoom:s.zoom};
    s.level=n;s.age=0;s.pulse=0;s.variant=0;s.tour=false;s.filter=false;resetCam(s)
   }
 }
 function pick(s,r,ch,id){
   const change=r!==s.r||s.ch!==ch;
   s.r=r;s.ch=ch;s.k=id||first(s,ch);s.variant=0;s.pulse=0;s.hot='';
   if(change&&s.level===2)resetCam(s)
 }
 function current(s){
  const k=s.current?.at;
  if(s.current?.book===g.id&&g.nodes[k]?.route){locate(s,k);resetCam(s);s.pulse=0}
  else if(s.current?.book===B.dawn.id)confirm(s,s.current,'旧記録の続きに戻りますか？');
  else notice(s,'人物を選んで物語を始めてください')
 }
 function chapterKeys(s){
   const list=keys(s);return s.filter&&list.some(k=>!visited(s,k))?list.filter(k=>!visited(s,k)):list
 }
 function step(s,d){
  if(!s.level){
   let r=s.r;
   for(let j=0;j<B.cast.length;j++){
    r=wrap(r+d,B.cast.length);
    if(!s.filter||B.routes[r].flat().some(k=>!visited(s,k)))break
   }
   const cur=g.nodes[s.current?.at];pick(s,r,cur?.route===B.cast[r].id?cur.ch:0)
  }else if(s.level===1){
   let ch=s.ch;
   for(let j=0;j<B.chapters.length;j++){
     ch=wrap(ch+d,B.chapters.length);if(!s.filter||keys(s,ch).some(k=>!visited(s,k)))break
   }
   pick(s,s.r,ch)
  }else{
    const full=B.routes[s.r].flat(),arr=full.filter(k=>!s.filter||!visited(s,k));
    if(!arr.length)return notice(s,'全場面を読みました');
    let i=full.indexOf(s.k);do{i=wrap(i+d,full.length)}while(!arr.includes(full[i]));
    const k=full[i];pick(s,s.r,g.nodes[k].ch,k)
  }
 }
 function target(s){
   const r=cast(s),node=g.nodes[s.k],cur=s.current?.book===g.id&&g.nodes[s.current.at];
   const progress=cur?.route===r.id;
   const saved=s.log[s.k]?.[s.variant]||null;
   if(progress&&(!s.variant||s.level<2)&&(s.level===0||cur.id===s.k||s.level===1&&s.ch===cur.ch))return {record:s.current,label:cur.end&&visited(s,cur.id)?'結末を開く':'続きを読む'};
   if(!s.level||s.k===r.id+'.start'){
    const st=F.init(g);F.advance(st,r.id);return {record:F.save(st),label:visited(s,st.n.id)?'最初から読む':'物語を始める'}
   }
   if(saved)return {record:saved,label:node.pick?'選び直す':'ここから読む'};
   // Trace only upstream nodes; a sibling is never a valid shortcut.
   let level=[s.k];const touched=new Set(level);
   while(level.length){
    const next=[];
    for(let k of level)for(let p of g.prev.get(k)||[]){
     if(touched.has(p))continue;touched.add(p);
     if(s.log[p]&&g.nodes[p].pick){
       const candidate=s.log[p].find(r=>F.allows(g.nodes[p].out.find(e=>e.to===k),read(r)));
       if(candidate)return {record:candidate,label:'手前の選択へ'}
     }
     next.push(p)
    }
    level=next
   }
   if(progress)return {record:s.current,label:'現在地から読む'};
   const st=F.init(g);F.advance(st,r.id);return {record:F.save(st),label:'最初から読む'}
 }
 function length(s){return s.live.n.text.replaceAll('\n','').length}
 function beginLine(s){
   s.hide=false;s.age=0;s.seen=s.wait=s.cursor=s.skipWait=0;s.hot='';s.seq++;
   const st=s.live,n=st.n;
   s.wasRead=st.g===g?visited(s,n.id):s.readOld.has(n.id);
   if(!s.replay){s.current=F.save(st);s.revision++}
   if(st.g===g)locate(s,n.id);
   if(n.pick||n.end||!s.unread&&!s.wasRead)s.skip=false;
   if(n.end||n.pick)s.auto=false;
   if(s.instant||!s.motion)reveal(s)
 }
 function reveal(s){
   if(s.seen>=length(s))return;
   s.seen=length(s);
   if(s.replay)return;
   const st=s.live;
   if(st.g===g){F.mark(s.log,st);if(st.n.end&&!s.wasRead){notice(s,'新しい結末を星図に記録しました');s.fx='bell'}}
   else s.readOld.add(st.n.id);
   s.revision++
 }
 function resume(s,record,save=true){
   const st=read(record);if(!st)return notice(s,'記録を復元できません');
   if(save&&s.current&&JSON.stringify(s.current)!==JSON.stringify(record))s.backup=s.current;
   s.replay=null;s.panel='';s.tour=false;s.auto=s.skip=false;s.mode='story';s.live=st;s.previous=null;s.compare=-1;
   beginLine(s)
 }
 function map(s,toCurrent=true){
   if(toCurrent&&s.live?.g===g)locate(s,s.live.n.id);
   s.auto=s.skip=s.hide=false;s.mode='map';s.live=null;s.replay=null;s.panel='';s.confirm=null;s.previous=null;s.tour=false;
   s.age=s.pulse=0;s.hot='';s.compare=-1;resetCam(s)
 }
 function play(s){
   const record=s.log[s.k]?.[s.variant];if(!record)return;
   const final=read(record);
   const lines=final.trail.slice(1).map(({n,e})=>({n,e})).concat({n:final.n});
   s.replay={lines,index:0};s.mode='story';s.auto=s.skip=s.hide=false;s.previous=null;s.panel='';
   replayLine(s,0)
 }
 function replayLine(s,i){
   const rep=s.replay;
   if(i>=rep.lines.length)return map(s,false);
   rep.index=Math.max(0,i);const {n}=rep.lines[rep.index];
   s.live={g,n,bond:0,flags:new Set()};s.age=s.wait=0;s.seen=length(s);s.seq++
 }
 function go(s,choice){
   if(s.hide){s.hide=false;return}
   if(s.replay)return replayLine(s,s.replay.index+1);
   const n=s.live.n;
   if(s.seen<length(s)){reveal(s);return}
   if(n.end){depth(s,s.live.g===g?1:0);return map(s)}
   if(n.pick&&!choice)return;
   if(F.advance(s.live,choice))beginLine(s)
 }
 function entries(s){
  if(s.panel==='carry')return s.legacy;
  if(s.panel==='log')return s.live.trail.slice(s.live.g===g?1:0).map(({n,e})=>({label:n.pick?'返事　'+e.label:n.text.replaceAll('\n',''),record:F.prefix(s.live,n.id)})).reverse();
  if(s.panel==='ends')return g.ends.map((k)=>({label:B.byId[g.nodes[k].route].name,record:s.log[k]?.[0],k}));
  return [{label:'現在の記録',record:s.current},{label:'退避した記録',record:s.backup},...s.slots.map((record,i)=>({label:'保存 '+(i+1),record}))]
 }
 function open(s,panel){s.tour=s.auto=s.skip=false;s.panel=panel;s.page=0;s.confirm=null;s.hide=false;s.hot='';s.opAge=0}
 function confirm(s,record,label,kind='load',i=-1){s.confirm={record,label,kind,i}}
 function doConfirm(s){
  const q=s.confirm;s.confirm=null;
  if(q.kind==='save'){s.slots[q.i]=q.record;s.revision++;notice(s,'記録 '+(q.i+1)+' に保存しました')}
  else if(q.kind==='replay'){open(s,'');s.level=2;locate(s,q.record.at);play(s)}
  else {resume(s,q.record);if(q.kind==='carry'){s.compare=q.i<2?q.i:-1;notice(s,q.i<2?'旧記録を移行　／　同じ朝食の場面へ':'Study 15 の記録を読み込みました')}}
 }
 function act(s,op){
  const touring=s.tour;s.fx='tick';s.tour=false;
  if(s.confirm){
    if(op==='yes')doConfirm(s);else if(op==='no'||op==='back')s.confirm=null;
    return
  }
  if(op==='mute'){s.muted=!s.muted;return}
  if(op==='prefs'||op==='book'||op==='carry'||op==='ends')return open(s,op);
  if(s.panel){
   if(op==='back')return open(s,'');
   if(['motion','instant','unread'].includes(op)){s[op]=!s[op];s.revision++;return}
   const arr=entries(s);
   if(op==='next'||op==='prev'){s.page=wrap(s.page+(op==='next'?1:-1),Math.ceil(arr.length/6)||1);return}
   if(op.startsWith('save:')&&s.live&&!s.replay){
    const i=+op.slice(5);if(i<0||i>=6)return;
    confirm(s,F.save(s.live),s.slots[i]?'記録 '+(i+1)+' を上書きしますか？':'記録 '+(i+1)+' に保存しますか？','save',i);return
   }
   if(op.startsWith('row:')){
    const i=+op.slice(4),e=arr[i];if(!e?.record)return;
    if(s.panel==='ends')confirm(s,e.record,'この結末の航跡を再生しますか？','replay');
    else if(s.panel==='carry')confirm(s,e.record,'旧版の記録から再開しますか？','carry',i);
    else confirm(s,e.record,s.panel==='log'?'ここから読み直しますか？':'この記録を読み込みますか？')
   }
   return
  }
  if(s.mode==='story'){
   if(op==='back'&&s.hide){s.hide=false;return}
   if(op==='back'||op==='map'){if(!s.replay)depth(s,s.live.g===g?1:0);map(s,!s.replay);return}
   if(op==='hide'){s.hide=!s.hide;s.skip=s.auto=false;return}
   if(op==='go'){if(s.skip){s.skip=false;return}go(s);return}
   if(!s.hide&&op==='auto'&&(s.replay||!s.live.n.pick&&!s.live.n.end)){s.auto=!s.auto;s.skip=false;return}
   if(s.replay){if(op==='prev')replayLine(s,s.replay.index-1);return}
   if(op==='log')return open(s,'log');
   if(op==='swap'&&[0,1].includes(s.compare)){
    const i=1-s.compare;resume(s,s.legacy[i].record,false);s.compare=i;return
   }
   if(op==='retry'){
    const q=s.live.trail.findLast(e=>e.n.pick&&e.n.id!==g.start);
    if(q)resume(s,F.prefix(s.live,q.n.id));return
   }
   if(op==='skip'){
     if(!s.unread&&!s.wasRead&&!s.skip)return notice(s,'未読で停止　設定で未読スキップを変更できます');
     if(!s.live.n.pick&&!s.live.n.end){s.auto=false;s.skip=!s.skip}
     return
   }
   if(op.startsWith('answer:')){
    const e=s.live.n.out.find(e=>e.id===op.slice(7));if(s.live.n.pick&&e&&F.allows(e,s.live)){s.fx='select';go(s,e.id)}
   }
   return
  }
  if(op.startsWith('person:')){
    const r=+op.slice(7),cur=g.nodes[s.current?.at];
    if(s.r===r)depth(s,1);
    else pick(s,r,cur?.route===B.cast[r].id?cur.ch:0);
    s.fx='select'
  }else if(op.startsWith('chapter:')){
    const i=+op.slice(8);if(i===s.ch)depth(s,2);else pick(s,s.r,i)
  }else if(op.startsWith('point:')){
    const k=op.slice(6);pick(s,s.r,g.nodes[k].ch,k)
  }else if(op==='start'){
    const dest=target(s);
    if(s.current&&JSON.stringify(s.current)!==JSON.stringify(dest.record))confirm(s,dest.record,'今の位置を退避して読みますか？');
    else resume(s,dest.record)
  }else if(op==='replay')play(s);
  else if(op==='variant'){const n=s.log[s.k]?.length;if(n)s.variant=(s.variant+1)%n}
  else if(op==='next'||op==='prev'){resetCam(s);step(s,op==='next'?1:-1)}
  else if(op==='in'||op==='out'||op==='back')depth(s,s.level+(op==='in'?1:-1));
  else if(op==='world')depth(s,0);
  else if(op==='chapters')depth(s,1);
  else if(op==='events')depth(s,2);
  else if(op==='locate')current(s);
  else if(op==='center')resetCam(s);
  else if(op==='filter'){s.filter=!s.filter;if(s.filter){resetCam(s);step(s,1)}}
  else if(op==='tour'){resetCam(s);s.tour=!touring;s.tourTime=0;s.steps=0}
 }
 function tick(s,dt){
  const d=s.motion?dt:1;
  s.t+=s.motion?dt:0;s.age+=d;s.opAge+=d;s.pulse+=d;s.ttl=Math.max(0,s.ttl-dt);
  const q=1-Math.exp(-d*14);
  s.x+=(s.panX-s.x)*q;s.y+=(s.panY-s.y)*q;s.zoom+=(s.mag-s.zoom)*q;
  if(s.panel||s.confirm||s.hide)return;
  if(s.tour){
   s.tourTime+=dt;
   if(s.tourTime>=2.45){s.tourTime=0;step(s,1);s.fx='select';if(++s.steps>=[B.cast.length,B.chapters.length,B.routes[s.r].flat().length][s.level])s.tour=false}
  }
  if(s.mode!=='story')return;
  if(s.skip){
   s.skipWait+=dt;if(s.skipWait>=.14){reveal(s);go(s)}return
  }
  if(s.seen<length(s)){
   if(s.seen+dt*27>=length(s))reveal(s);else s.seen+=dt*27
  }else if(s.auto){
   s.wait+=dt;if(s.wait>1.4+.039*length(s))go(s)
  }
 }
 return {B,F,g,boot,pack,read,amount,locate,current,keys,cast,hero,visited,reached,pick,step,depth,open,entries,resetCam,act,tick,target,length,cap,wrap,notice}
})();
if(typeof module!=='undefined')module.exports=Voyage;
