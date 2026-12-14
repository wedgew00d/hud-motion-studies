// HARMONICS v0.1.0 · the configuration object stores only values for the game.
const Tune=(()=>{
 const K=(v,l=0,h=1)=>Math.max(l,Math.min(h,v)),mix=(a,b,p)=>a+(b-a)*p,wrap=(v,n)=>(v%n+n)%n;
 const ease=(x,start=0,end=1)=>{const u=K((x-start)/(end-start));return u*u*(3-2*u)};
 const people=[
  {id:'reika',name:'星宮 礼華',en:'REIKA HOSHIMIYA',color:'#ff94b2',eye:[.606,.236],offset:[824,110],lines:[
   ['艦内放送は、もう終わったわ。','ここからは二人だけの時間よ。'],
   ['窓に映ったあなたの顔、','さっきから、よく見えてるの。'],
   ['ねえ。グラスを置いたら、','もう一度、名前で呼んで。']]},
  {id:'mio',name:'水瀬 澪',en:'MIO MINASE',color:'#76eeff',eye:[.56,.256],offset:[724,148],lines:[
   ['片方、使いますか？','この曲、一緒に聴きたくて。'],
   ['……あ、聞こえました？','曲の奥に、小さな鈴の音。'],
   ['もう一度、最初から。','今度は、目を閉じてみてください。']]},
  {id:'sera',name:'セラ・ヴァレン',en:'SERA VALEN',color:'#ffc27a',eye:[.4,.214],offset:[524,100],lines:[
   ['おかえり。……へへっ、','今日はあたしが先に言えた。'],
   ['ほら、ここ。夕陽が沈むまで、','この特等席は二人のもの。'],
   ['明日も一緒に見ようよ。','約束したからな、絶対だぞ。']]}
 ];
 const slider=(id,label,init,min=0,max=100,step=1,unit='%')=>({id,label,init,min,max,step,unit});
 const select=(id,label,init,...options)=>({id,label,init,options,min:0,max:options.length-1,step:1});
 const toggle=(id,label)=>select(id,label,1,'OFF','ON');
 const tabs=[
  ['DIALOGUE','テキスト','type',[
   slider('rate','文字速度',24,4,60,2,'字/秒'), slider('size','文字サイズ',100,80,130,5),
   slider('glass','ウィンドウ濃度',76,12,100,2), select('font','書体',0,'明朝体','ゴシック'),
   select('auto','自動送り',2,'OFF','ゆっくり','標準','速い'),select('unread','未読スキップ',0,'OFF','ON')]],
  ['SOUND','サウンド','sound',[
   slider('master','マスター音量',70),slider('bgm','BGM 音量',45),slider('se','操作音量',55),
   select('track','試聴曲',0,'The Third Bell','Orbital Night'),select('tone','操作音',0,'ガラス','電子音','ベル')]],
  ['DISPLAY','映像','display',[
   slider('brightness','明るさ',100,60,130,2),slider('bloom','発光強度',54,0,100,2),
   slider('shade','周辺減光',38,0,100,2),select('theme','テーマカラー',0,'連動','シアン','ローズ','アンバー','ラベンダー'),
   select('hud','HUD 表示',2,'OFF','簡易','詳細')]],
  ['MOTION','モーション','motion',[
   toggle('motion','画面アニメーション'),slider('parallax','カメラの揺れ',35,0,100,5),
   slider('particles','光の粒子',44,0,100,2),toggle('face','表情の変化'),toggle('kinetic','文字演出'),toggle('focus','ピント・照明')]]
 ].map(([title,label,icon,rows])=>({title,label,icon,rows}));
 const schema=tabs.flatMap(t=>t.rows),map=new Map(schema.map(f=>[f.id,f]));
 const palette=['','#76eeff','#ff94b2','#ffc27a','#c0acff'];
 const clean=(f,v)=>K(f.min+Math.round((v-f.min)/f.step)*f.step,f.min,f.max);
 function read(raw){
  const out={};
  for(const f of schema)out[f.id]=Number.isFinite(raw?.[f.id])?clean(f,raw[f.id]):f.init;
  return out
 }
 const defaults=()=>read(null);
 function create(raw,reduced=false){
  const prefs=read(raw?.prefs);
  if(!raw?.prefs&&reduced){prefs.motion=0;prefs.auto=0}
  const who=people.findIndex(p=>p.id===raw?.person);
  return {draft:{...prefs},saved:{...prefs},i:who<0?1:who,tab:0,focus:0,t:0,age:0,sceneAge:5,old:-1,
   line:0,elapsed:0,compare:false,full:false,muted:true,hot:'',px:0,py:0,tx:0,ty:0,pulse:0,notice:'',noticeAge:5,paused:false}
 }
 const active=s=>s.compare?s.saved:s.draft;
 const color=s=>palette[active(s).theme]||people[s.i].color;
 const dirty=s=>schema.some(f=>s.draft[f.id]!==s.saved[f.id]);
 const serialize=s=>JSON.stringify({version:1,person:people[s.i].id,prefs:read(s.draft)});
 const save=s=>{s.saved={...s.draft};s.compare=false;return serialize(s)};
 const lines=s=>people[s.i].lines[s.line];
 const length=s=>lines(s).join('').length;
 const revealed=s=>Math.min(length(s),Math.floor(s.elapsed*active(s).rate));
 const interval=s=>length(s)/active(s).rate+[Infinity,6,3.6,1.6][active(s).auto];
 function repeat(s){s.elapsed=0;s.paused=false}
 function next(s,step=1){s.line=wrap(s.line+step,3);repeat(s)}
 function edit(s,id,val){
  const f=map.get(id);if(!f||!Number.isFinite(val))return;
  s.compare=false;s.draft[id]=clean(f,val);s.pulse=1;
  const row=tabs[s.tab].rows.indexOf(f);if(row>=0)s.focus=row;
  if(id==='rate'||id==='auto')repeat(s);
  if(id==='motion'&&!val){s.sceneAge=s.age=4;s.px=s.py=0}
  if(id==='kinetic'&&val)s.age=0
 }
 function category(s,k){
  k=wrap(k,tabs.length);if(s.tab===k)return;
  s.tab=k;s.age=0;s.focus=0;s.hot=''
 }
 function change(s,k){
  if(!people[k]||s.i===k)return;
  s.old=s.i;s.i=k;s.sceneAge=0;s.line=0;repeat(s)
 }
 function reset(s){
  s.compare=false;for(const f of tabs[s.tab].rows)s.draft[f.id]=f.init;
  s.pulse=1;if(s.tab===0)repeat(s)
 }
 function tick(s,dt){
  const p=active(s);
  const k=1-Math.exp(-7*dt);
  if(s.tab===3&&!p.motion)s.focus=0;
  s.noticeAge+=dt;s.pulse=Math.max(0,s.pulse-dt*2.6);
  if(p.motion){
   s.t+=dt;s.age+=dt;s.sceneAge+=dt;
   s.px=mix(s.px,s.tx,k);s.py=mix(s.py,s.ty,k)
  }else{s.age=s.sceneAge=4;s.px=s.py=0}
  // Hold the current line for a visual A/B comparison, even at fast auto speeds.
  if(!s.paused){
   if(!s.compare||revealed(s)<length(s))s.elapsed+=dt;
   if(!s.compare&&s.elapsed>=interval(s))next(s)
  }
 }
 return {K,mix,ease,wrap,people,tabs,schema,map,read,defaults,create,active,color,dirty,serialize,save,lines,length,revealed,interval,repeat,next,edit,category,change,reset,tick,palette}
})();
if(typeof module!=='undefined')module.exports=Tune;
