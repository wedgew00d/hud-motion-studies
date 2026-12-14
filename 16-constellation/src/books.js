const Books=(()=>{
 const F=typeof Flight!=='undefined'?Flight:require('./graph');
 const cast=typeof Nights!=='undefined'?Nights:require('./stories');
 const old=typeof Episode!=='undefined'?Episode:require('./legacy');
 const chapters=['夜の招待','預かりもの','消灯','暗闇の問い','静けさ','心の距離','次の約束','薄明','最後の一言','星を返す朝'];
 const clock=['04:52','04:53','04:54','04:55','04:56','04:57','04:58','04:59','04:59','05:00'];
 function write(people){
  const nodes={},start='night';
  nodes[start]={id:start,title:'星を返す夜',text:'消灯まであと一分。誰と過ごそう。',pick:true,out:people.map(r=>({id:r.id,label:r.name,to:r.id+'.start'}))};
  for(const r of people){
   const key=id=>r.id+'.'+id;
   function scene(id,ch,title,line,to,more={}){
    let speaker=r.name;if(line.startsWith('+'))speaker='航海日誌';if(line.startsWith('>'))speaker='俺';
    const text=line.replace(/^[+>]/,'');
    const out=typeof to==='string'?[{to:key(to)}]:to.map(e=>({...e,to:key(e.to)}));
    nodes[key(id)]={id:key(id),route:r.id,ch,title,text,speaker,out,...more}
   }
   function question(id,ch,ask,branch,actions,target){
    const out=actions.map(([name,flag,add],i)=>{
     const [label,line]=branch[i],to=id+'.'+name;
     scene(to,ch,label,line,target,{sort:i});return {id:name,label,flag,add,to}
    });
    scene(id,ch,chapters[ch],ask,out,{pick:true})
   }
   scene('start',0,r.chapter,r.start,'gift');
   question('gift',1,r.ask,r.first,[['keep','token',1],['stay','stay',0]],'dark');
   scene('dark',2,chapters[2],r.meet,'ask');
   question('ask',3,r.ask2,r.second,[['close','close',1],['look','look',0],['listen','listen',0]],'quiet');
   scene('quiet',4,chapters[4],r.quiet,[{if:{min:2},to:'confide'},{to:'wait'}]);
   scene('confide',5,'打ち明け話',r.trust[0],'promise',{sort:0});
   scene('wait',5,'短い沈黙',r.trust[1],'promise',{sort:1});
   question('promise',6,r.ask3,r.third,[['yes','pledge',1],['later','later',0]],'sun');
   scene('sun',7,chapters[7],r.wake,'last');
   const finals=[['light',null,''],['near',{min:1},'親密度 1 以上'],['vow',{has:'pledge'},'第7章で約束する'],['secret',{min:2,has:'token'},r.token+' ＋ 親密度 2']];
   const options=finals.map(([id,cond,hint],i)=>{
    const [label,title,line]=r.ends[i],to='ending.'+id;
    scene(to,9,title,line,[],{end:true,sort:i});
    return {id,label,to,if:cond,hint}
   });
   scene('last',8,chapters[8],r.last,options,{pick:true})
  }
  return F.compile({id:'stars',rev:1,start,nodes})
 }
 // The ASTER reader supports the published v1 saves. Both answers now share
 // a single dawn node per heroine. Only the previously chosen promise follows.
 function bridge(old){
  const nodes={},alias={};
  for(const orig of Object.values(old.nodes)){
    const {id,who,phase,choice,route,focus}=orig,i=route??focus;
    const stem='r'+i+'.';
    let k=id,out=orig.next?[{to:orig.next}]:[];
    if(choice)out=choice.map(([label,to],j)=>({id:to,label,to,flag:route!=null&&j===1?'second':''}));
    if(id==='cup')out=[{to:'cup.add'}];
    if(orig.next?.endsWith('.dawn'))out=[{to:stem+'join'}];
    if(id.endsWith('.dawn')){
      k=stem+'join';alias[id]=k;
      out=[{if:{has:'second'},to:stem+'1.promise'},{to:stem+'0.promise'}]
    }
    const title=orig.end||(phase===2?old.routes[i].chapter:old.phases[phase][0]);
    const name=old.cast[who].name||'航海日誌';
    nodes[k]={id:k,title,route:cast[i].id,ch:[0,2,6,9][phase],text:orig.text,speaker:name,pick:!!choice,out,end:!!orig.end,art:phase===3?'coffee':cast[i].id}
  }
  nodes['cup.add']={...nodes.cup,id:'cup.add',text:'冷めてしまう前に、四つ目の椅子を引いておきましょう。',out:[{to:'tease'}]};
  return F.compile({id:'dawn',rev:2,start:old.start,nodes,alias})
 }
 const main=write(cast),dawn=bridge(old),all={stars:main,dawn};
 main.ends=Object.keys(main.nodes).filter(k=>main.nodes[k].end);
 cast.forEach((r,i)=>r.i=i);
 const byId=Object.fromEntries(cast.map((r,i)=>[r.id,{...r,i}]));
 const routes=cast.map(r=>chapters.map((_,ch)=>Object.keys(main.nodes).filter(k=>main.nodes[k].route===r.id&&main.nodes[k].ch===ch).sort((a,b)=>Number(!!main.nodes[b].pick)-Number(!!main.nodes[a].pick))));
 function proof(j){
  const path=[old.start];let n=old.nodes[old.start];
  while(!n.id.endsWith('dawn')){
    const to=n.next||n.choice[n.id==='call'?1:j][1];path.push(to);n=old.nodes[to]
  }
  return {v:1,episode:old.id,path}
 }
 function legacy(storage){
  const list=[],add=(label,r)=>{
   const record=F.migrate(old,dawn,r);
   if(record)list.push({label,record})
  };
  add('検証 A　澪・録音を残す',proof(0));add('検証 B　澪・耳もとで聞く',proof(1));
  function read(key){try{return JSON.parse(storage?.getItem('aster.15.'+key+'.v1'))}catch{return null}}
  const previous=read('progress');
  if(previous?.episode===old.id)add('Study 15　つづきから',{v:1,episode:old.id,path:previous.path});
  const slots=read('slots');
  for(const [name,tag,n] of [['manual','手動',30],['auto','AUTO',6],['quick','QUICK',6]]){
   for(let i=0;i<n;i++)add('Study 15　'+tag+' '+(i+1),slots?.[name]?.[i])
  }
  return list
 }
 return {old,main,dawn,write,bridge,cast,byId,routes,chapters,clock,all,proof,legacy}
})();
if(typeof module!=='undefined')module.exports=Books;
