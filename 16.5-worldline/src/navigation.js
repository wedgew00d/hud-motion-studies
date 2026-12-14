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
