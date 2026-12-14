'use strict';
const FILES={"hall": "./art/hall.webp", "mio-b": "./art/mio-b.webp", "mio": "./art/mio.webp", "reika-b": "./art/reika-b.webp", "reika": "./art/reika.webp", "sera-b": "./art/sera-b.webp", "sera": "./art/sera.webp", "music": "./night.mp3", "sheet0": "./thumbs/sheet0.webp", "sheet1": "./thumbs/sheet1.webp", "sheet2": "./thumbs/sheet2.webp", "sheet3": "./thumbs/sheet3.webp", "cut004": "./cuts/cut004.webp", "cut005": "./cuts/cut005.webp", "cut006": "./cuts/cut006.webp", "cut007": "./cuts/cut007.webp", "cut008": "./cuts/cut008.webp", "cut009": "./cuts/cut009.webp", "cut010": "./cuts/cut010.webp", "cut011": "./cuts/cut011.webp", "cut012": "./cuts/cut012.webp", "cut013": "./cuts/cut013.webp", "cut014": "./cuts/cut014.webp", "cut015": "./cuts/cut015.webp", "cut016": "./cuts/cut016.webp", "cut017": "./cuts/cut017.webp", "cut018": "./cuts/cut018.webp", "cut019": "./cuts/cut019.webp", "cut020": "./cuts/cut020.webp", "cut021": "./cuts/cut021.webp", "cut022": "./cuts/cut022.webp", "cut023": "./cuts/cut023.webp", "cut024": "./cuts/cut024.webp", "cut025": "./cuts/cut025.webp", "cut026": "./cuts/cut026.webp", "cut027": "./cuts/cut027.webp", "cut028": "./cuts/cut028.webp", "cut029": "./cuts/cut029.webp", "cut030": "./cuts/cut030.webp", "cut031": "./cuts/cut031.webp", "cut032": "./cuts/cut032.webp", "cut033": "./cuts/cut033.webp", "cut034": "./cuts/cut034.webp", "cut035": "./cuts/cut035.webp", "cut036": "./cuts/cut036.webp", "cut037": "./cuts/cut037.webp", "cut038": "./cuts/cut038.webp", "cut039": "./cuts/cut039.webp", "cut040": "./cuts/cut040.webp", "cut041": "./cuts/cut041.webp", "cut042": "./cuts/cut042.webp", "cut043": "./cuts/cut043.webp", "cut044": "./cuts/cut044.webp", "cut045": "./cuts/cut045.webp", "cut046": "./cuts/cut046.webp", "cut047": "./cuts/cut047.webp", "cut048": "./cuts/cut048.webp", "cut049": "./cuts/cut049.webp", "cut050": "./cuts/cut050.webp", "cut051": "./cuts/cut051.webp", "cut052": "./cuts/cut052.webp", "cut053": "./cuts/cut053.webp", "cut054": "./cuts/cut054.webp", "cut055": "./cuts/cut055.webp", "cut056": "./cuts/cut056.webp", "cut057": "./cuts/cut057.webp", "cut058": "./cuts/cut058.webp", "cut059": "./cuts/cut059.webp", "cut060": "./cuts/cut060.webp", "cut061": "./cuts/cut061.webp", "cut062": "./cuts/cut062.webp", "cut063": "./cuts/cut063.webp", "cut064": "./cuts/cut064.webp", "cut065": "./cuts/cut065.webp", "cut066": "./cuts/cut066.webp", "cut067": "./cuts/cut067.webp", "cut068": "./cuts/cut068.webp", "cut069": "./cuts/cut069.webp", "cut070": "./cuts/cut070.webp", "cut071": "./cuts/cut071.webp", "cut072": "./cuts/cut072.webp", "cut073": "./cuts/cut073.webp", "cut074": "./cuts/cut074.webp", "cut075": "./cuts/cut075.webp", "cut076": "./cuts/cut076.webp", "cut077": "./cuts/cut077.webp", "cut078": "./cuts/cut078.webp", "cut079": "./cuts/cut079.webp", "cut080": "./cuts/cut080.webp", "cut081": "./cuts/cut081.webp", "cut082": "./cuts/cut082.webp", "cut083": "./cuts/cut083.webp", "cut084": "./cuts/cut084.webp", "cut085": "./cuts/cut085.webp", "cut086": "./cuts/cut086.webp", "cut087": "./cuts/cut087.webp", "cut088": "./cuts/cut088.webp", "cut089": "./cuts/cut089.webp", "cut090": "./cuts/cut090.webp", "cut091": "./cuts/cut091.webp", "cut092": "./cuts/cut092.webp", "cut093": "./cuts/cut093.webp", "cut094": "./cuts/cut094.webp", "cut095": "./cuts/cut095.webp", "cut096": "./cuts/cut096.webp", "cut097": "./cuts/cut097.webp", "cut098": "./cuts/cut098.webp", "cut099": "./cuts/cut099.webp", "cut100": "./cuts/cut100.webp"};
const RECORDS=[{"id": "cut004", "name": "軌道上の展望室", "source": 6, "bg": "deck", "actors": []}, {"id": "cut005", "name": "三人の朝食", "source": 7, "bg": "coffee", "actors": []}, {"id": "cut006", "name": "二人の当直", "source": 6, "bg": "deck", "actors": ["reika", "mio"]}, {"id": "cut007", "name": "風を待つ", "source": 5, "bg": "sun", "actors": []}, {"id": "cut008", "name": "陽の昇る場所", "source": 6, "bg": "lounge", "actors": []}, {"id": "cut009", "name": "言葉の続き", "source": 6, "bg": "lounge", "actors": ["reika"]}, {"id": "cut010", "name": "朝一番の通信", "source": 6, "bg": "hangar", "actors": ["sera", "mio"]}, {"id": "cut011", "name": "第十二格納庫", "source": 6, "bg": "hangar", "actors": []}, {"id": "cut012", "name": "遠い灯台", "source": 6, "bg": "bay", "actors": ["mio"]}, {"id": "cut013", "name": "両手に花", "source": 8, "bg": "hall", "actors": ["sera", "reika"]}, {"id": "cut014", "name": "灯台の明かり", "source": 6, "bg": "bay", "actors": []}, {"id": "cut015", "name": "夕陽のなかで", "source": 6, "bg": "hangar", "actors": ["sera"]}, {"id": "cut016", "name": "青の向こう側", "source": 6, "bg": "deck", "actors": ["mio"]}, {"id": "cut017", "name": "重なる軌道", "source": 8, "bg": "hall", "actors": []}, {"id": "cut018", "name": "約束の場所", "source": 6, "bg": "lounge", "actors": ["mio", "reika", "sera"]}, {"id": "cut019", "name": "白い肩章", "source": 6, "bg": "deck", "actors": ["reika"]}, {"id": "cut020", "name": "日没まで", "source": 6, "bg": "bay", "actors": ["sera"]}, {"id": "cut021", "name": "休憩時間", "source": 6, "bg": "lounge", "actors": ["sera", "mio"]}, {"id": "cut022", "name": "出迎え", "source": 8, "bg": "hall", "actors": ["mio"]}, {"id": "cut023", "name": "帰還報告", "source": 6, "bg": "hangar", "actors": ["reika", "sera"]}, {"id": "cut024", "name": "眠らない街", "source": 6, "bg": "bay", "actors": ["reika"]}, {"id": "cut025", "name": "明日もここで", "source": 6, "bg": "deck", "actors": ["sera", "mio", "reika"]}, {"id": "cut026", "source": 3, "name": "通話待機", "second": 0.5}, {"id": "cut027", "source": 3, "name": "澪の回線", "second": 4.5}, {"id": "cut028", "source": 3, "name": "夜の通信室", "second": 5.5}, {"id": "cut029", "source": 3, "name": "周波数を合わせて", "second": 8.5}, {"id": "cut030", "source": 3, "name": "ひとりの夜", "second": 12.5}, {"id": "cut031", "source": 3, "name": "約束の時間", "second": 16.5}, {"id": "cut032", "source": 3, "name": "艦長の選択", "second": 23.5}, {"id": "cut033", "source": 3, "name": "礼華の回線", "second": 25.5}, {"id": "cut034", "source": 3, "name": "夜更けの微笑", "second": 28.5}, {"id": "cut035", "source": 3, "name": "もう一人の相手", "second": 32.5}, {"id": "cut036", "source": 3, "name": "セラの回線", "second": 33.5}, {"id": "cut037", "source": 3, "name": "格納庫から", "second": 36.5}, {"id": "cut038", "source": 3, "name": "おやすみの前に", "second": 39.5}, {"id": "cut039", "source": 6, "name": "軌道の交差", "second": 0.5}, {"id": "cut040", "source": 6, "name": "セラを探して", "second": 2.5}, {"id": "cut041", "source": 6, "name": "格納庫への誘い", "second": 5.5}, {"id": "cut042", "source": 6, "name": "最初の待ち合わせ", "second": 8.5}, {"id": "cut043", "source": 6, "name": "朝日のなかで", "second": 13.5}, {"id": "cut044", "source": 6, "name": "礼華を探して", "second": 17.5}, {"id": "cut045", "source": 6, "name": "展望室への誘い", "second": 20.5}, {"id": "cut046", "source": 6, "name": "星明かりの横顔", "second": 26.5}, {"id": "cut047", "source": 6, "name": "澪を探して", "second": 30.5}, {"id": "cut048", "source": 6, "name": "海辺への誘い", "second": 34.5}, {"id": "cut049", "source": 6, "name": "青い夜明け", "second": 38.5}, {"id": "cut050", "source": 6, "name": "静かな笑顔", "second": 43.5}, {"id": "cut051", "source": 5, "name": "水平線の灯", "second": 1.5}, {"id": "cut052", "source": 5, "name": "アステル湾", "second": 5.5}, {"id": "cut053", "source": 5, "name": "残光の帯", "second": 9.5}, {"id": "cut054", "source": 5, "name": "追いかけた光", "second": 11.5}, {"id": "cut055", "source": 5, "name": "最初の接触", "second": 15.5}, {"id": "cut056", "source": 5, "name": "呼び声", "second": 18.5}, {"id": "cut057", "source": 5, "name": "赤と白の記憶", "second": 22.5}, {"id": "cut058", "source": 5, "name": "軌道の復元", "second": 28.5}, {"id": "cut059", "source": 5, "name": "起動信号", "second": 32.5}, {"id": "cut060", "source": 5, "name": "最初の着信", "second": 39.5}, {"id": "cut061", "source": 7, "name": "交わる航路", "second": 6.5}, {"id": "cut062", "source": 7, "name": "セラの選択", "second": 10.5}, {"id": "cut063", "source": 7, "name": "薄明の航路", "second": 18.5}, {"id": "cut064", "source": 7, "name": "第一報", "second": 20.5}, {"id": "cut065", "source": 7, "name": "海峡へ", "second": 24.5}, {"id": "cut066", "source": 7, "name": "青い航跡", "second": 27.5}, {"id": "cut067", "source": 7, "name": "境界線", "second": 32.5}, {"id": "cut068", "source": 7, "name": "収束する光", "second": 36.5}, {"id": "cut069", "source": 7, "name": "港の座標", "second": 38.5}, {"id": "cut070", "source": 7, "name": "西埠頭の灯", "second": 40.5}, {"id": "cut071", "source": 7, "name": "視界の先", "second": 43.5}, {"id": "cut072", "source": 7, "name": "経過時間", "second": 47.5}, {"id": "cut073", "source": 7, "name": "二つの灯", "second": 51.5}, {"id": "cut074", "source": 7, "name": "東の回線", "second": 53.5}, {"id": "cut075", "source": 7, "name": "夜明けの珈琲", "second": 56.5}, {"id": "cut076", "source": 4, "name": "夜明け前の星", "second": 1.5}, {"id": "cut077", "source": 4, "name": "地表へ", "second": 5.5}, {"id": "cut078", "source": 4, "name": "アステル海峡", "second": 8.5}, {"id": "cut079", "source": 4, "name": "紅い境界", "second": 11.5}, {"id": "cut080", "source": 4, "name": "交差点", "second": 15.5}, {"id": "cut081", "source": 4, "name": "港湾区画", "second": 19.5}, {"id": "cut082", "source": 4, "name": "港の二択", "second": 23.5}, {"id": "cut083", "source": 4, "name": "西埠頭", "second": 28.5}, {"id": "cut084", "source": 4, "name": "灯の行方", "second": 34.5}, {"id": "cut085", "source": 2, "name": "第七ドック", "second": 0.5}, {"id": "cut086", "source": 2, "name": "展開図", "second": 2.5}, {"id": "cut087", "source": 2, "name": "機影", "second": 4.5}, {"id": "cut088", "source": 2, "name": "透過走査", "second": 6.5}, {"id": "cut089", "source": 2, "name": "構造の奥へ", "second": 8.5}, {"id": "cut090", "source": 2, "name": "浮遊する外装", "second": 10.5}, {"id": "cut091", "source": 2, "name": "一体化", "second": 13.5}, {"id": "cut092", "source": 2, "name": "バイザー", "second": 14.5}, {"id": "cut093", "source": 2, "name": "蒼い眼", "second": 15.5}, {"id": "cut094", "source": 2, "name": "メリディアン", "second": 18.5}, {"id": "cut095", "source": 1, "name": "深海の信号", "second": 0.5}, {"id": "cut096", "source": 1, "name": "反響の地形", "second": 3.5}, {"id": "cut097", "source": 1, "name": "声の輪郭", "second": 6.5}, {"id": "cut098", "source": 1, "name": "悠遠", "second": 10.5}, {"id": "cut099", "source": 1, "name": "水中の光", "second": 14.5}, {"id": "cut100", "source": 1, "name": "彼方へ", "second": 18.5}];
/* AFTERIMAGE / ASTER 08. One continuous rail for swipes, keys and the reel. */
const Archive=(()=>{
 const TAU=Math.PI*2,{abs,round,min,max,exp}=Math;
 const K=(x,a=0,b=1)=>min(b,max(x,a)),M=(a,b,t)=>a+(b-a)*t;
 const S=(x,a=0,b=1)=>{const t=K((x-a)/(b-a));return t*t*(3-2*t)};
 const E=(x,a=0,b=1)=>{const t=K((x-a)/(b-a));return t*t*t*(10+t*(6*t-15))};
 const band=(x,a,b,c,d)=>S(x,a,b)*(1-S(x,c,d)),wrap=(i,n=cast.length)=>(i%n+n)%n;
 const cast=[
  {id:'reika',short:'REIKA',en:'REIKA HOSHIMIYA',jp:'星宮 礼華',color:'#ff88b5',light:[255,113,163],
   name:'最後の乾杯',room:'艦長私室',place:"CAPTAIN’S CABIN",time:'23:48:09',eye:[.606,.236],spark:[.343,.165],
   caption:['今夜はもう、階級で呼ぶのはおしまい。','……ええ。その呼び方、好きよ。']},
  {id:'mio',short:'MIO',en:'MIO MINASE',jp:'水瀬 澪',color:'#7cefff',light:[91,223,255],
   name:'片耳ずつの夜',room:'第七通信室',place:'SIGNALS 07',time:'02:17:36',eye:[.56,.256],spark:[.255,.417],
   caption:['あの、片方、使いますか？','曲が終わっても、もう少しだけ。']},
  {id:'sera',short:'SERA',en:'SERA VALEN',jp:'セラ・ヴァレン',color:'#ffc17a',light:[255,168,77],
   name:'夕映えの特等席',room:'第十二格納庫',place:'HANGAR 12',time:'17:52:41',eye:[.4,.214],spark:[.477,.239],
   caption:['迎えに来てくれたんだ。','一番に見せたかったんだ、この空。']}
 ];
 const films=typeof RECORDS!=='undefined'?RECORDS:[...require('../plates.json'),...require('../films.json')];
 const chapter=['','PELAGIC','MERIDIAN','PRIVATE LINE','STRATEGIC THEATER','FIRST CONTACT','ORBITAL SYSTEM','INTEGRATION','AFTERIMAGE'];
 const title=['','深海の残響','機体照合','個人回線','戦略投影','初めての接触','軌道上の約束','薄明の航路','残像'];
 const tint=['','#77fddb','#8ecfff','#fda8d2','#84d7ff','#ffd9a7','#91f4ff','#c0aeff','#96dfff'];
 const locations={coffee:'展望ラウンジ',bay:'アステル湾',sun:'アステル湾',deck:'展望室',hangar:'第十二格納庫',hall:'記録室',lounge:'展望ラウンジ'};
 const number=(v,n=3)=>String(v).padStart(n,'0');
 const eventCount=cast.length;
 for(const entry of cast){entry.event=true;entry.kind='EVENT CG';entry.origin='AFTERIMAGE'}
 for(const data of films){
  const {source:k,actors:names,bg,second}=data;
  const actor=names?.length===1?cast.find(h=>h.id===names[0]):null;
  const label='STUDY '+number(k,2),place=chapter[k],kind=bg?'SCENE':'STILL';
  const jp=actor?.jp||(!bg?title[k]:locations[bg]);
  cast.push({...data,kind,origin:place,short:actor?.short??(bg?'SCENE':'LOG '+number(k,2)),room:bg?'シーン':'記録映像',jp,
   en:actor?.en??place,color:actor?.color||tint[k],spark:[.50,.33],eye:[.50,.38],place,
   time:bg?label:'00:'+number(Math.floor(second/60),2)+':'+number(Math.floor(second%60),2)})
 }
 const size=25,total=cast.length,pages=Math.ceil(total/size),pageOf=i=>Math.floor(wrap(i)/size);
 const pageIndex=(i,p)=>min(total-1,wrap(p,pages)*size+wrap(i)%size);
 const navigate=(i,delta)=>wrap(i+delta);
 const current=(q)=>q.auto?wrap(round(q.x),eventCount):wrap(round(q.x));
 function viewed(q,i){
  return i<eventCount?!!(q.mask&(3<<(i*2))):q.read?.includes(cast[i].id)
 }
 function mark(q,i,variant){
  if(i<eventCount){const old=q.mask;q.mask=inspect(q.mask,i,variant);return old!==q.mask}
  if(viewed(q,i))return false;
  q.read.push(cast[i].id);return true
 }
 function seen(q){return q.read.length+cast.slice(0,eventCount).filter((_,i)=>viewed(q,i)).length}
 function state(q){
  const id=q?.cursor, n=cast.findIndex(x=>x.id===id);
  const index=n>=0?n:Number.isInteger(q?.index)&&q.index>=0&&q.index<total?q.index:1;
  const read=Array.isArray(q?.read)?cast.slice(eventCount).filter(h=>q.read.includes(h.id)).map(h=>h.id):[];
  const grid=q?.grid===true;
  return {index,read,grid,blend:grid?1:0,flip:1,oldPage:pageOf(index),dir:1}
 }
 function select(q,i){
   q.x=q.goal=wrap(i);q.v=0;q.mix=q.variant[q.goal]||0;q.mixIndex=q.goal
 }
 function turn(q,target,dir){
  const i=wrap(q.goal),old=pageOf(i);
  q.oldPage=old;q.dir=dir||1;
  select(q,target);
  q.flip=old===pageOf(q.goal)||!q.fx.motion?1:0;
 }
 const defaults=()=>({mirror:true,space:true,glow:true,glass:true,kinetic:true,motion:true,words:true});
 function prefs(raw){
   const fx=defaults();
   for(const k of Object.keys(fx))if(typeof raw?.fx?.[k]==='boolean')fx[k]=raw.fx[k];
   return {fx,...state(raw),mask:Number.isInteger(raw?.mask)?raw.mask&63:0,
      variant:cast.slice(0,eventCount).map((_,i)=>raw?.variant?.[i]===1?1:0)}
 }
 function inspect(mask,i,v){return (mask|1<<(i*2+v))&63}
 function count(mask){return (mask&63).toString(2).split('1').length-1}
 function step(p,dt,drag=false){
   const speed=p.fx.motion?1.38:12;
   p.blend=K(p.blend+(p.grid?1:-1)*speed*dt);
   p.flip=K(p.flip+dt*(p.fx.motion?2.85:15));
   if(!drag){
    const w=p.fx.motion?11.3:54,d=p.x-p.goal,v=p.v+w*d,z=exp(-w*dt);
    p.x=p.goal+(d+v*dt)*z;p.v=(p.v-w*v*dt)*z;
    if(abs(p.x-p.goal)<.00025&&abs(p.v)<.012){p.x=p.goal;p.v=0}
   }
   const i=wrap(round(p.x));
   if(!p.want||abs(p.goal-p.x)<.045)p.open=K(p.open+(p.want?1:-1)*dt*(p.fx.motion?(p.want?1:1.48):6));
   const face=p.variant[i]||0;
   if(p.mixIndex!==undefined&&p.mixIndex!==i)p.mix=face;
   p.mixIndex=i;p.mix=K(M(p.mix,face,1-exp(-dt*19)));
   if(abs(p.mix-face)<.004)p.mix=face
 }
 // A 36 s seamless loop. Every 12 s, a different prop sends off the light pulse.
 const duration=36;
 function reel(t){
   t=K(t,0,duration);
   const n=Math.floor(t/12),q=t-n*12;
   const x=1+n+E(q,10.54,11.84);
   const open=K(min(q-2.07,(10.36-q)*1.25));
   const mix=S(q,6.48,6.82)*(1-S(q,9.75,10.33));
   return {t,x,open,mix,grid:false,blend:0,flip:1,zoom:1,ox:0,oy:0,quote:band(q,3.54,3.93,5.94,6.28)+band(q,6.93,7.28,9.04,9.46),
    signal:K((q-10.54)/1.3),px:Math.sin(t*.68)*.32,py:Math.sin(t*1.2)*.25,auto:true}
 }
 function fitted(w,h,z=1){const k=min(w/16,h/9)*z;return [k*16,k*9]}
 function pan(w,h,z,x,y){
   let [a,b]=fitted(w,h,z);const mx=max(0,(a-w)*.5),my=max(0,(b-h)*.5);
   return [K(x,-mx,mx),K(y,-my,my)]
 }
 function zoomAt(w,h,p,n,u=0,v=0){
   n=K(n,1,5);const m=n/p.zoom;
   [p.ox,p.oy]=pan(w,h,n,u+(p.ox-u)*m,v+(p.oy-v)*m);p.zoom=n
 }
 return {cast,number,current,pageOf,pageIndex,pages,total,size,eventCount,navigate,viewed,seen,mark,select,turn,K,M,S,E,band,TAU,wrap,step,prefs,inspect,count,defaults,duration,reel,fitted,pan,zoomAt}
})();
if(typeof module!=='undefined')module.exports=Archive;

function makePainter(canvas,art,surface){
 const {K,S,M,E,band,TAU,wrap,cast,count,fitted,number,pageOf,pages,size,total,viewed,seen}=Archive;
 const ring=n=>wrap(n,s.auto?Archive.eventCount:total);
 const limit=()=>s.auto?Archive.eventCount:total;
 const stamp=n=>number(n+1,s.auto?2:3);
 const {sin,cos,max,min,abs,round,floor,PI,pow,exp}=Math;
 const ink='#030914',ice='#9eeeff',fog='#b6cddd',white='#f6fbff';
 const mono='"DM Mono",monospace',bar='Barlow,sans-serif',eng='Inter,sans-serif',jp='"Yu Gothic","Hiragino Sans","Noto Sans CJK JP",sans-serif',serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';
 const c=canvas.getContext('2d',{alpha:false});
 let W,H,X,Y,mobile,s,fx,t,hero,hue,idx,hits,clock,baseW,baseH,baseY,u,slide,enter,hot;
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
   if(!op||s.film||(!s.auto&&s.open>0&&s.open<1)||s.auto&&!['demo','sound','settings','full'].includes(id))return;
   const x0=max(0,x),y0=max(0,y),w0=min(W,x+w)-x0,h0=min(H,y+h)-y0;
   if(w0>2&&h0>2)hits.push({id,name,x:x0,y:y0,w:w0,h:h0})
 }
 function four(x,y,w,h,d,col,th=2){
  for(let k of [-1,1])for(let z of [-1,1]){
   const b=x+k*w/2,l=y+z*h/2;path([[b-k*d,l],[b,l],[b,l-z*d]],col,th)
  }
 }
 // Sprite deltas are feathered once in original source coordinates.
 const regions=[[824,110],[724,148],[524,100]];
 const patch=[null,null,null];
 function alternate(i){
  if(patch[i])return patch[i];
  const pic=art[cast[i].id+'-b'];if(!pic)return null;
  let w=pic.width,h=pic.height,q=surface(w,h),m=q.getContext('2d');m.drawImage(pic,0,0);m.globalCompositeOperation='destination-in';
  for(const vertical of [false,true]){
   let g=m.createLinearGradient(0,0,vertical?0:w,vertical?h:0);
   for(const [z,col] of [[0,'transparent'],[.093,'black'],[.91,'black'],[1,'transparent']])g.addColorStop(z,col);
   m.fillStyle=g;m.fillRect(0,0,w,h)
  }
  patch[i]=q;return q
 }
 function small(i,x,y,w,h){
   const im=art['sheet'+pageOf(i)];
   if(!im){rect(x,y,w,h,'#11253d');four(x+w*.5,y+h*.5,w*.84,h*.81,9,'#759ca766',1);return}
   const n=i%size,sw=im.width/5,sh=im.height/5;
   c.drawImage(im,(n%5)*sw+.5,floor(n/5)*sh+.5,sw-1,sh-1,x,y,w,h)
 }
 function image(i,x,y,w,h,mix,src){
   const im=art[cast[i].id];if(!im){small(i,x,y,w,h);return}
   const [l,r,sw,sh]=src||[0,0,im.width,im.height];
   c.drawImage(im,l,r,sw,sh,x,y,w,h);
   const part=mix>.001?alternate(i):null;
   if(part){
    const [px,py]=regions[i],xx=x+(px-l)*w/sw,yy=y+(py-r)*h/sh;
    a(mix,()=>c.drawImage(part,xx,yy,part.width*w/sw,part.height*h/sh))
   }
 }
 let seed=8153;function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 const stars=Array.from({length:335},()=>[rand(),rand(),rand(),rand()]);
 function backdrop(){
   rect(0,0,W,H,ink);
   const k=max(W/1600,H/900)*1.055;
   const x=X-800*k+s.px*15,y=Y-450*k+s.py*8;
   if(art.hall)c.drawImage(art.hall,x,y,1600*k,900*k);
   rect(0,0,W,H,grad(0,0,0,H,[0,'#030915ee'],[.19,'#01112555'],[.58,'#02071930'],[.89,'#0207129a'],[1,'#000510f2']));
   light(X,H*.5,W*.68,H*.59,hue,.17);
   light(X,H*.712,W*.45,H*.17,hue,.25);
   for(let side of [-1,1]){
    let h=cast[ring(idx+side)],z=X+side*W*.43;
    light(z,H*.566,W*.26,H*.32,h.color,.16);
    light(z,H*.69,W*.19,H*.072,h.color,.19);
   }
   for(const [a,b,v,n] of stars){
    let xx=a*W+v*s.px*23+6*sin(clock*.24+12*n),yy=(b*H-clock*(v*3+1)+8*H)%H;if(yy<0)yy+=H;
    let f=.5+.46*sin(clock*(.4+n)+v*49);
    if(n>.948&&yy>H*.18&&yy<.94*H){light(xx,yy,12*v+4,12*v+4,hue,.7*f);star(xx,yy,1.2+v*2.45,hue)}
    else aDot(xx,yy,1+v*1.7,f*.61)
   }
   if(mobile)return;
   // Ticks are drawn in a flattened orbital plane. Fine arcs pick up the selector's hue.
   at(X,H*.722,()=>{
    for(let [r,op] of [[510,.24],[533,.36],[542,.17],[703,.34],[714,.13]]){
     a(op,()=>{c.beginPath();c.ellipse(0,0,r,r*.177,0,0,TAU);c.lineWidth=1.1;c.strokeStyle=hue;c.stroke()})
    }
    for(let i=0;i<144;i++){const th=TAU*i/144+clock*.019-s.x*.15,m=cos(th),n=sin(th)*.177,b=i%6?543:560;
     line(533*m,533*n,b*m,b*n,i%6?hue+'4a':hue+'aa',i%6?1:2);
     if(i%36===0){diamond(544*m,544*n,3,hue);light(544*m,544*n,60,8,hue,.42)}
    }
   })
 }
 function aDot(x,y,r,alpha){c.globalAlpha=alpha;rect(x,y,r,r,ice);c.globalAlpha=1}

 // Card-local u,v map to a tilted rectangle at depth. Rasterize in device-aligned columns.
 const cache=[],recent=[];
 function plate(i,mix){
   if(!cache[i]){
     if(recent.length>=7){const k=recent.shift();cache[k]=undefined}
     cache[i]={};recent.push(i)
   }
   const b=cache[i],key=mix>.5?1:0;
   if(!b.img||b.v!==key||b.src!==art[cast[i].id]||b.part!==art[cast[i].id+'-b']){
    const im=art[cast[i].id],sheet=art['sheet'+pageOf(i)];if(!im&&!sheet)return;
    const q=b.img||(b.img=surface(864,486)),m=q.getContext('2d');
    if(im)m.drawImage(im,0,0,864,486);
    else m.drawImage(sheet,i%5*256,floor(i%size/5)*144,256,144,0,0,864,486);
    const part=alternate(i);
    if(part&&key){let [x,y]=regions[i];m.drawImage(part,x*864/im.width,y*486/im.height,part.width*864/im.width,part.height*486/im.height)}
    const m2=b.floor||(b.floor=surface(288,162)),m3=m2.getContext('2d');
    m3.save();m3.clearRect(0,0,288,162);m3.translate(0,162);m3.scale(1,-1);
    m3.filter='blur(2.8px)';m3.drawImage(q,0,0,288,162);m3.restore();
    m3.save();m3.globalCompositeOperation='destination-in';
    const fade=m3.createLinearGradient(0,0,0,162);
    for(let l=0;l<=18;l++)fade.addColorStop(l/18,'rgba(0,0,0,'+(exp(-l*.34)*(1-l/18))+')');
    m3.fillStyle=fade;m3.fillRect(0,0,288,162);m3.restore();
    b.v=key;b.src=im;b.part=art[cast[i].id+'-b'];
   }
   return b.img
 }
 function layout(d){
   const j=abs(d),sg=Math.sign(d),q=E(j,0,1),z=E(enter,.12,.65);
   const float=fx.motion?sin(clock*.88+d*.9)*2.55:0;
   if(mobile){
    const k=E(j,0,.995);
    return [X+sg*(k*215+max(0,j-1)*650),M(baseY,H-215,k)+float,M(baseW,386,k),M(baseH,218,k),0]
   }
   const dx=j<1?M(775*j,720*j,q):720+(j-1)*438;
   let x=X+sg*(dx+(fx.space?0:35*q)+z*q*389)+s.px*11*(.38+q);
   let y=baseY+M(0,12,q)+float+s.py*(2+q*7);
   const w=M(baseW,(fx.space?466:548)*(1-.4*z),q),h=M(baseH,(fx.space?363:310)*(1-.4*z),q);
   return [x,y,w,h,fx.space?(sg*q*.126):0]
 }
 function pane(index,d){
  const person=cast[index],j=abs(d),side=S(j,.04,.94),cardColor=person.color,front=j<.5;
  const level=1-S(j,1.01,1.48),alpha=level*(1-(front?0:S(enter,.04,.52)));
  if(alpha<.001)return;
  const mix=front?s.mix:(s.auto?0:s.variant[index]);
  let [x,y,w,h,tilt]=layout(d);
  const mv=front?slide:0;
  if(front){
    const [fw,fh]=fitted(W,H,s.zoom);
    x=M(x,X+s.ox,mv);y=M(y,Y+s.oy,mv);w=M(w,fw,mv);h=M(h,fh,mv);tilt*=1-mv
  }
  const L=x-w/2,T=y-h/2,R=x+w/2,B=y+h/2,rise=h*tilt*.5;
  const br=(1-mv)*(front?19:12);
  const quad=(extra=0)=>[[L+br-extra,T+rise-extra],[R+extra,T-rise-extra],[R+extra,B+rise-br+extra],[R-br+extra,B+rise+extra],[L-extra,B-rise+extra],[L-extra,T+rise+br-extra]];
  const pos=(n,q)=>[L+w*n,y+(q-.5)*h*(1+tilt*(2*n-1))];
  const bank=plate(index,mix);
  if(!bank)return;
  if(fx.mirror&&!mobile&&enter<.76){
   const bottom=baseY+baseH/2+25,ground=max(B+10,bottom-(side*31));
   const refY=ground*2-B,refH=h*.77;
   a(alpha*.226*(1-S(enter,0,.44)),()=>c.drawImage(cache[index].floor,L,refY,w,refH));
   light(x,ground+4,w*.67,28,cardColor,(1-side*.38)*.4*alpha*(1-S(enter,0,.4)))
  }
  a(alpha,()=>{
    if(mv>=.9999){image(index,L,T,w,h,mix);return}
    a(1-S(enter,.48,.89),()=>{
     path(quad(10),'#010912ed');path(quad(9),cardColor+(front?'82':'48'),1.3,true);
     if(fx.glass)path(quad(5),cardColor+(front?'50':'28'),1.25,true)
    });
    clip(quad(),()=>{
     if(abs(tilt)<.003){
       image(index,L,T,w,h,mix)
     }else{
       const dx=canvas.width/W,l=round(L*dx),r=round(R*dx),stride=max(2,round(3.35*dx));
       const uu=g=>g*(1+tilt)/(1+tilt*(2*g-1));
       const scale=w/h*9/16,offset=K((1-scale)*(person.eye[0]+Math.sign(d)*.11),0,max(0,1-scale));
       for(let k=max(l,-stride);k<min(canvas.width,r);k+=stride){
        const e=min(k+stride,r),v=(k-l)/(r-l),vn=(e-l)/(r-l);
        const height=h*(1+tilt*(v+vn-1));
        c.drawImage(bank,(offset+scale*uu(v))*bank.width,0,(uu(vn)-uu(v))*scale*bank.width,bank.height,k/dx,y-height*.5,(e-k)/dx,height)
       }
     }
     a(side*(s.hover==='side'+index ? .20 : .39),()=>rect(L,T-h*.2,w,h*1.4,'#020c21'));
     if(fx.glass){
      a((1-mv)*(.08+.38*side),()=>{
       rect(L,T-60,w,h+120,grad(L,T,R,T+h*.43,[0,cardColor+'ba'],[.19,white+'33'],[.39,white+'10'],[.4,'#8ccaff24'],[.46,'#03122f00'],[1,cardColor+'82']));
       if(side>.05)for(let j=0;j<h*1.24;j+=4)rect(L,T-h*.12+j,w,1,'#9fc8fe32')
      });
      const scan=((clock*.105+index*.25+1)%1)*1.8-.4;
      const m=L+w*scan;
      a(.095*(1-mv),()=>rect(L,T-55,w,h+110,grad(m-158,T,m+98,B,[0,'#ffffff00'],[.52,'#ffffff00'],[.53,'#ffffff55'],[.65,'#ffffffde'],[.9,'#ffffff00'],[1,'#ffffff00'])), 'lighter');
     }
     if(j>.45){
       const dir=Math.sign(d),tx=mobile?x:(dir<0?49:W-49);
       a(S(j,.45,.97),()=>{
        rect(L,y,w,h*.78,grad(0,y,0,B,[0,'#01061600'],[.87,'#020c1bd3'],[1,'#020919fd']));
        if(!mobile){
         let al=dir<0?'left':'right';
         txt(stamp(index)+'   /   '+person.short,tx,B-45,18,white,eng,2.2,al);
         line(tx,B-23,tx-dir*123,B-23,cardColor,1.5);rect(tx+(dir>0?-30:0),B-25,30,4,cardColor)
        }else{txt(person.jp,tx,B-39,29,white,jp,2,'center')}
       })
     }
     if(front&&enter>0&&fx.glass){
       const scan=S(enter,.01,.46)*1.45-.21,m=L+w*scan;
       a(band(enter,0,.14,.31,.64)*.52,()=>rect(L-20,T-10,w+40,h+20,grad(m-265,T,m+112,B,[0,cardColor+'00'],[.65,cardColor+'44'],[.71,white+'99'],[.72,white+'aa'],[.75,cardColor+'22'],[1,cardColor+'00'])),'lighter')
     }
    });
    a(1-S(enter,.35,.82),()=>{
     path(quad(1.6),cardColor+(front?'fd':'8a'),front?1.8:1.3,true);
     if(!front)return;
     const v=1-S(j,.16,.49);
     a(v,()=>{
      const f=fx.glass?12:4;
      const c0=quad(f);
      for(let k of [0,1,2,3,4,5]){
       const p=c0[k],p1=c0[(k+1)%6],p0=c0[(k+5)%6];
       for(let b of [p1,p0]){
        const u=min(1,(k===1||k===4?24:13)/Math.hypot(b[0]-p[0],b[1]-p[1]));
        line(...p,M(p[0],b[0],u),M(p[1],b[1],u),white,2.7)
       }
      }
      if(fx.glass){
       for(let e=0;e<2;e++){
        const k=e===1?-1:1,x0=e?R:L,y0=e?B:T;
        path([[x0+33*k,y0-9*k],[x0+100*k,y0-9*k],[x0+92*k,y0-3*k],[x0+27*k,y0-3*k]],cardColor);
        for(let j=0;j<5;j++)line(x0+k*(102+j*7),y0-k*3,x0+k*(109+j*7),y0-k*9,cardColor,3)
       }
       for(let j=-4;j<=4;j++)for(const b of [L-6,R+6])rect(b-1,y+j*8-1,2,3,cardColor)
      }
      flare(L+w*(.16+.11*sin(clock*.54)),T-2,157,cardColor,.97);
      flare(L+w*(.77+.16*cos(clock*.47)),B+2,192,cardColor,.9);
      if(s.hover==='view')path(quad(5),white,1.65,true);
      if(enter>0){
       const [xx,yy]=pos(...person.spark);const b=band(enter,.0,.12,.21,.38);
       flare(xx,yy,318,cardColor,b);
       a(b,()=>{dot(xx,yy,128*S(enter,0,.38),white,1);dot(xx,yy,134*S(enter,0,.38),cardColor,2)})
      }
     })
    })
  });
  if(enter<.02&&!s.auto&&abs(d)<1.23){
    hit(front?'view':'side'+index,front?person.name+'を鑑賞する':person.name+'を選択',L,T,w,h);
  }
 }

 function emblem(x,y,k){
   at(x,y,()=>{
    c.beginPath();c.ellipse(0,0,40,10,-.46,-1.42,4.36);c.strokeStyle=hue;c.lineWidth=2.3;c.stroke();
    path([[-24,20],[-3,-26],[0,-26],[21,20],[13,20],[-2,-13],[-18,20]],white);
    path([[-11,14],[22,-9],[1,14]],hue);
    star(18,-19,6,white);star(-24,13,3,hue);light(18,-19,16,16,hue,.46)
   },k)
 }
 function icon(name,x,y,k=1,col=white){
   at(x,y,()=>{
    const p=(ps,width=2)=>path(ps,col,width);
    if(name==='play')path([[-7,-11],[11,0],[-7,11]],col);
    if(name==='pause'){rect(-8,-11,5,22,col);rect(3,-11,5,22,col)}
    if(name==='sound')for(let j=-3;j<=3;j++){
       let h=s.sound?(7+abs(sin(t*6+j*.86))*18)*(1-abs(j)*.12):[7,15,22,14][abs(j)];
       rect(j*4-1,-h/2,2,h,col)
    }
    if(name==='sound'&&!s.sound){line(-13,13,13,-13,ink,4);line(-13,13,13,-13,col,2)}
    if(name==='settings')for(let j=-1;j<=1;j++){
      const x=j===0?5:j===1?-3:-6;
      line(-13,j*9,x-3,j*9,col,1.8);line(x+3,j*9,13,j*9,col,1.8);dot(x,j*9,3,col,1.9)
    }
    if(name==='full'||name==='open'){
      four(0,0,25,21,7,col,2.3);
      if(name==='open')diamond(0,0,4.9,col)
    }
    if(name==='close'){line(-10,-10,10,10,col,2.3);line(-10,10,10,-10,col,2.3)}
    if(name==='plus'||name==='minus'){line(-10,0,10,0,col,2.5);if(name==='plus')line(0,-10,0,10,col,2.5)}
    if(name==='back'){p([[-3,-9],[-12,0],[-3,9]]);line(-12,0,13,0,col,2.4)}
    if(name==='pin'){dot(0,-3,8,col,2);dot(0,-3,2.6,col);p([[-6,2],[0,12],[6,2]])}
    if(name==='layers'){p([[-13,-3],[0,-11],[13,-3],[0,5],[-13,-3]]);p([[-13,3],[0,11],[13,3]])}
    if(name==='star'){star(0,0,9,col)}
   },k)
 }
 function header(){
   const k=mobile?1.28:1, y=mobile?66:55;
   if(!mobile){
    line(46,99,1554,99,grad(46,0,1554,0,[0,hue+'69'],[.5,hue+'15'],[1,hue+'64']));
    for(let l of [45,1554])rect(l-1.5,97.5,3,3,white);
    for(let i=0;i<3;i++)line(47+8*i,95,54+8*i,95,hue,1.5)
   }
   emblem(mobile?73:77,y,k);
   at(mobile?130:128,y-6,()=>{
    c.transform(1,0,-.16,1,0,0);
    txt('AFTERIMAGE',0,0,mobile?36:34,white,eng,3.2)
   });
   txt('A S T E R    /    C G   A R C H I V E',mobile?131:128,y+22,mobile?15:13.2,hue,mono);
   if(!mobile){
    const i=seen(s);
    txt('閲覧',888,y,17,fog,jp,1);
    txt(number(i)+' / '+total,948,y,18,white,mono,.4);
    for(let j=0;j<8;j++){
      let v=1070+10*j;path([[v,y+7],[v+4,y-7],[v+10,y-7],[v+6,y+7]],j<Math.ceil(i*8/total)?hue:'#375369')
    }
    line(1172,y-12,1172,y+12,'#5f7c98')
   }
   if(!s.auto)modeSwitch();
   else txt('EVENT   /   REEL',mobile?X:621,mobile?167:y,mobile?22:17,hue,mono,3,'center');
   const entries=[['demo',s.paused?'再生':s.auto?'上映中':'自動上映',s.auto&&!s.paused?'pause':'play',mobile?505:1261],['sound',s.sound?'消音':'音をオン','sound',mobile?605:1387],['settings','演出設定','settings',mobile?705:1460],['full','全画面','full',mobile?805:1532]];
   for(let [id,name,ico,x] of entries){
     let b=hot===id,active=id==='sound'&&s.sound,m=id==='demo'&&!mobile;
     if(b)light(x,y,m?130:50,48,hue,.18);
     icon(ico,x-(m?51:0),y,m?.78:mobile?1.58:1.08,b||active?hue:white);
     if(m)txt(name,x+18,y,19,b?hue:white,jp,1.5,'center');
     const w=mobile?95:m?145:65;hit(id,name,x-w/2,y-w*.0-(mobile?47:34),w,mobile?95:68);
     if(b)rect(x-w*.27,y+33,w*.54,2,hue)
   }
 }
 function arrow(x,y,dir,k=1){
   const left=dir<0,id=left?'prev':'next',b=hot===id;
   at(x,y,()=>{
     light(0,0,b?57:38,b?76:50,hue,b?.52:.15);
     path([[-7,-15],[7,0],[-7,15]],b?hue:white,3.3);
     path([[-16,-15],[-2,0],[-16,15]],hue+'88',1.2)
   },k*dir,k);
   const w=mobile?110:65;hit(id,left?'前のCG':'次のCG',x-w/2,y-60,w,120)
 }
 function stamps(cx,cy,k){
   const w=125*k,h=66*k,person=cast[idx],im=art[person.id];
   const m=s.mix>.5?1:0;
   at(cx,cy,()=>{
    icon('layers',-121,-59,.73,hue);txt('表情差分',-99,-58,16,white,jp,1.4);
    txt('0'+(m+1)+' / 02',131,-58,16,hue,mono,1.5,'right');
    for(let n=0;n<=1;n++){
     const x=-132+n*139,y=-31,b=hot==='variant'+n,selected=n===m;
     const pt=bevel(x,y,125,66,8);
     clip(pt,()=>{
      if(im)image(idx,x,y,125,66,n,[person.eye[0]*im.width-242,person.eye[1]*im.height-112,484,255]);
      if(!selected&&!b)rect(x,y,125,66,'#04132775')
     });
     path(pt,selected?hue:b?white:'#748798',selected?2.2:1.2,true);
     if(selected){rect(x+2,y+71,120,2.5,hue);light(x+62,y+70,95,9,hue,.44)}
     hit('variant'+n,person.jp+'　表情 '+(n+1),cx+(x-3)*k,cy-38*k,w+7*k,h+19*k)
    }
   },k)
 }
 function info(){
   const phone=mobile,h=hero;
   const on=1-S(abs(s.x-round(s.x)),.02,.51),shift=(round(s.x)-s.x)*128;
   const y=phone?baseY+baseH/2+104:665;
   if(phone){
     arrow(82,y+45,-1,1.46);arrow(W-82,y+45,1,1.46);
   }else{
     arrow(326,baseY,-1);arrow(W-326,baseY,1);
   }
   a(on,()=>at(X+shift,y,()=>{
     const width=max(142,h.jp.length*14+33);
     for(let side of [1,-1]){
       const r=side*width;
       line(r,0,r+side*111,0,grad(r,0,r+side*111,0,[0,hue+'af'],[1,hue+'00']));
       diamond(r,0,3.7,hue)
     }
     txt(h.jp,0,0,24,hue,jp,3,'center');txt(h.name,0,56,min(44,536/h.name.length-6),white,serif,6,'center');
     // Scene titles stay pinned to the visual axis while the panels settle around them.
   },phone?1.21:1));
   if(phone){
    txt(h.room+'   /   '+h.time,X,y+143,26,fog,jp,2,'center',400)
   }else{
    at(58,692,()=>{
     txt('MEMORY   INDEX',0,-14,15,hue,mono,2.4);
     at(-3,43,()=>{c.transform(1,0,-.12,1,0,0);txt(stamp(idx),0,0,76,white,bar,1)});
     line(121,69,136,19,'#a4c4d5',1.5);txt(number(limit(),2),150,55,34,fog,bar,2);
     for(let i=0;i<(s.auto?3:pages);i++){
       const x=225+27*i,g=i===(s.auto?idx:pageOf(idx));rect(x,59,21,4,g?hue:'#486071');if(g)light(x+11,61,43,9,hue,.41)
     }
     icon('pin',8,107,.74,hue);txt(h.room,29,108,17,white,jp,1.1);
     txt(h.time,155,108,17,fog,mono,1.2);
    })
   }
   const btnY=phone?H-485:801,btnX=X,sk=phone?1.61:1;
   if(h.event)stamps(phone?X:W-190,phone?(btnY+y+126)/2:751,phone?1.75:1);
   else at(phone?X:W-194,phone?(btnY+y+126)/2:748,()=>{
    txt(h.kind==='STILL'?'映像アーカイブ':'シーンアーカイブ',0,-33,19,hue,jp,2,'center');
    txt('STUDY  '+number(h.source,2),0,3,34,white,bar,5,'center');
    txt(h.origin,0,37,15,fog,mono,1,'center')
   },phone?1.52:1);
   at(btnX,btnY,()=>{
     const b=hot==='open'||hot==='view';
     light(0,0,256,60,hue,b?.48:.22);
     const z=bevel(-141,-30,282,60,14);
     path(z,grad(-142,0,144,0,[0,hue],[.64,b?white:'#e8fbff'],[1,hue]));
     path(bevel(-146,-35,292,70,17),b?white:hue+'97',1.1,true);
     icon('open',-79,0,.89,'#0a2844');
     txt('鑑賞する',16,0,23,'#07172e',jp,3.5,'center')
   },sk);
   hit('open','鑑賞する',btnX-151*sk,btnY-39*sk,302*sk,78*sk);
   if(!mobile){
    const y=867;
    const note=s.auto?'E V E N T    C G     /     0 1  —  0 3':'←  →   選択       I   一覧表示       '+(h.event?'V   表情差分       ':'')+'P   自動上映';
    line(45,y-17,1555,y-17,'#7fcaea33');
    txt('ASTER   /   08',48,y+5,14,'#abc6db',mono,2);
    txt(note,X,y+5,15,fog,jp,1,'center',400);
    txt(h.place,W-47,y+5,14,fog,mono,2.3,'right');
    for(let i=0;i<3;i++){
     const x=X+(i-1)*39,y=114;
     if(i===(s.auto?idx:1))star(x,y,5,hue);else diamond(x,y,3,ice+'8e');
    }
   }else{
    txt('MEMORY   '+stamp(idx)+' / '+number(limit(),2)+'     SEEN    '+seen(s)+' / '+total,X,H-53,22,fog,mono,1,'center')
   }
 }

 // A continuous parameter drives both directions of the transition.
 // Blend 0 uses the rail's exact rectangle, blend 1 the chosen contact sheet cell.
 function glyph(grid,x,y,k,col){
   at(x,y,()=>{
    if(grid){
      for(let j=0;j<9;j++)rect((j%3-1)*8-2.8,(floor(j/3)-1)*8-2.8,5.6,5.6,col)
    }else{
      rect(-8,-9,16,18,col);rect(-14,-6,3,12,col);rect(11,-6,3,12,col)
    }
   },k)
 }
 function modeSwitch(){
   const k=mobile?1.48:1,cy=mobile?160:54,cx=mobile?X:625;
   const u=E(s.blend||0,0,1);
   at(cx,cy,()=>{
    path(bevel(-188,-25,376,50,10),'#050f21e8');
    path(bevel(-188,-25,376,50,10),'#8bb5cc65',1.3,true);
    const x=-185+u*185;
    path(bevel(x,-22,185,44,8),grad(x,0,x+185,0,[0,hue+'27'],[.54,hue+'47'],[1,hue+'15']));
    line(x+2,23,x+177,23,hue,2.5);
    light(x+97,24,106,15,hue,.62);
    for(let j=0;j<2;j++){
     const id=j?'grid':'focus',label=j?'一覧':'フォーカス',on=j===Number(s.grid);
     const xx=j?92:-92,col=on?white:hot===id?hue:fog;
     glyph(j,xx-57,0,.91,on?hue:col);
     txt(label,xx+(j?-10:16),0,19,col,jp,1.1,'center');
     if(j)txt('5×5',xx+47,1,16,on?hue:col,mono,0,'center');
     hit(id,j?'一覧表示 5 × 5':'フォーカス表示',cx+(xx-92)*k,cy-30*k,184*k,60*k)
    }
   },k)
 }
 function metrics(){
   const x=mobile?35:52,tw=mobile?156:197,dx=mobile?168:212,dy=mobile?K((H-1080)/5,120,151):125;
   const y=mobile?285:166,th=mobile?dy-14:111;
   return {x,y,tw,th,dx,dy,r:x+4*dx+tw,b:y+4*dy+th}
 }
 function cellBox(m,n){return [m.x+n%5*m.dx,m.y+floor(n/5)*m.dy,m.tw,m.th]}
 function frameTile(i,x,y,w,h,lit,phase,travel=false){
   const item=cast[i],color=item.color,edge=lit?color:'#a0d8ed67';
   const pts=bevel(x,y,w,h,Math.min(w*.062,13));
   if(lit){
    light(x+w/2,y+h,w*.79,41,color,.43);
    path(bevel(x-5,y-5,w+10,h+10,13),color+'87',1.3,true)
   }
   clip(pts,()=>{
     const ratio=w/h,ratioH=ratio>16/9?w*9/16:h,dw=ratioH*16/9,dx=x+(w-dw)/2,dy=y+(h-ratioH)/2;
     if(travel||item.event||lit&&art[item.id])image(i,dx,dy,dw,ratioH,s.variant[i]||0);
     else small(i,dx,dy,dw,ratioH);
     if(!lit)rect(x,y,w,h,'#00102427');
     if(!travel){
       const k=mobile?1.25:1;
       rect(x,y+h-43*k,w,44*k,grad(x,y+h-43*k,x,y+h,[0,'#00061600'],[1,'#010919df']));
       txt(stamp(i),x+10*k,y+h-13*k,15*k,white,mono,.85);
       if(viewed(s,i)){
         path([[x+50*k,y+h-13*k],[x+54*k,y+h-9*k],[x+61*k,y+h-17*k]],color,2.4*k)
       }
       if(item.event)icon('layers',x+w-20*k,y+h-17*k,.67*k,color);
       if(lit&&fx.glass){
        const m=x+((clock*.38)%1)*w*3-w;
        rect(x,y,w,h,grad(m,y,m+83,y+h*.5,[0,'#ffffff00'],[.63,'#ffffff00'],[.66,'#e3fbff40'],[1,'#ffffff00']))
       }
     }
     if(phase<1&&fx.glass){
       const m=x+phase*w;
       rect(m-69,y,70,h,grad(m-70,0,m,0,[0,color+'00'],[1,color+'94']));
       rect(m-2,y,2,h,white)
     }
   });
   path(pts,edge,lit?2.6:1.25,true);
   if(lit){
    const b=travel?9:6;
    four(x+w/2,y+h/2,w+2*b,h+2*b,travel?27:14,white,travel?2.8:2);
    flare(x+w*(.2+.09*sin(clock*1.6)),y-3,w*.46,color,.95);
    flare(x+w*.83,y+h+3,w*.33,color,.82)
   }else{line(x+w-22,y,x+w-2,y,color,2)}
 }
 function filmstrip(m,page,stage,level,previous){
   const cursor=idx%size,delta=s.dir||1;
   for(let j=0;j<size;j++){
    const i=page*size+j;if(i>=total)break;
    if(i===idx&&stage<1&&!previous)continue;
    const [x,y,w,h]=cellBox(m,j);
    if(!previous&&stage===1)hit('slot'+i,'No. '+stamp(i)+'　'+cast[i].name+'を大きく見る',x-4,y-5,w+8,h+10);
    const d=Math.hypot(j%5-cursor%5,floor(j/5)-floor(cursor/5));
    const arrive=E(stage,.15+d*.071,.55+d*.077);
    const lag=((delta>0?j%5:4-j%5)+floor(j/5)*.54)*.065;
    const turn=E(level,lag,lag+.58);
    const show=arrive*(previous?1-turn:turn);
    if(show<.002)continue;
    const isHot=hot==='slot'+i,lighted=!previous&&(i===idx||isHot);
    const nx=x+(previous?-1:1)*delta*(1-show)*w*.56;
    const ny=y+(1-arrive)*(j<cursor?-1:1)*42;
    a(show,()=>{
      at(nx+w/2,ny+h/2,()=>{
        frameTile(i,-w/2,-h/2,w,h,lighted,show);
        if(i===idx&&!isHot)path([[-7,-h/2-6],[7,-h/2-6],[0,-h/2+1]],hue)
      },.62+.38*show,.8+.2*show)
    })
   }
 }
 function pageBar(m,page){
  const cx=(m.x+m.r)/2,y=mobile?m.b+76:818,k=mobile?1.55:1;
  const gap=62;
  const edge=(pages-1)*gap/2+70;
  at(cx,y,()=>{
   for(let i=0;i<pages;i++){
    const id='page'+i,x=(i-(pages-1)*.5)*gap,on=page===i,col=on?hue:hot===id?white:fog;
    if(on){path(bevel(x-26,-19,52,38,6),hue+'24');light(x,17,44,9,hue,.68);line(x-22,18,x+20,18,hue,2.3)}
    txt(number(i+1,2),x,0,20,col,mono,1.6,'center');
    hit(id,(i+1)+' ページへ',cx+(x-30)*k,y-29*k,60*k,58*k)
   }
   for(let j of [-1,1]){
    const id=j<0?'backPage':'nextPage';
    at(j*edge,0,()=>{path([[-5,-10],[5,0],[-5,10]],hot===id?hue:white,2.6)},j,1);
    hit(id,j<0?'前のページ':'次のページ',cx+(j*edge-30)*k,y-27*k,60*k,54*k)
   }
  },k)
 }
 function detail(m,i){
   const item=cast[i],accent=item.color;
   const x=mobile?42:1148,w=mobile?816:400,h=w*9/16;
   const y=mobile?m.b+157+max(0,H-1870)*.44:211;
   const tx=x+w/2;
   const taken=viewed(s,i);
   if(!mobile){
    line(1122,130,1122,817,'#86bed951');
    for(let j=0;j<9;j++)line(1118,140+j*82,1126,140+j*82,ice+'ae');
    txt('SELECTED   FRAME',x,141,16,accent,mono,2.4);
    txt(stamp(i)+' / '+total,x+w,141,17,white,mono,1.35,'right');
    line(x,168,x+w,168,accent+'6d');rect(x,166,53,4,accent)
   }
   light(tx,y+h*.58,w*.72,h*.83,accent,.25);
   path(bevel(x-7,y-7,w+14,h+14,15),accent+'7c',1.2,true);
   clip(bevel(x,y,w,h,12),()=>image(i,x,y,w,h,s.variant[i]||0));
   four(tx,y+h/2,w+13,h+13,20,white,2.4);
   flare(x+w*.78,y+h+6,w*.46,accent);
   const kind=item.kind==='EVENT CG'?'EVENT CG   /   2 LAYERS':item.kind+'   /   STUDY '+number(item.source,2);
   if(mobile){
    txt(item.name,x,y+h+60,38,white,serif,3);
    txt(stamp(i)+'  /  '+total,x+w,y+h+59,24,accent,mono,2,'right');
    txt(kind,x,y+h+107,20,accent,mono,1.2);
    txt('タップで拡大',x+w,y+h+107,22,fog,jp,1,'right')
   }else{
    txt(kind,x,y+h+52,16,accent,mono,1.8);
    txt(taken?'閲覧済み':'未閲覧',x+w,y+h+51,17,taken?accent:fog,jp,1,'right');
    txt(item.name,x,y+h+116,min(38,365/item.name.length-3),white,serif,3);
    txt(item.jp,x,y+h+166,22,accent,jp,2);
    line(x,640,x+w,640,'#9ddbf94a');
    txt(item.event?item.room:item.origin,x,675,17,fog,item.event?jp:mono,1.1);
    txt(item.time,x+w,675,17,white,mono,1.1,'right');
    const btnY=763;
    at(tx,btnY,()=>{
      const over=hot==='enlarge'||hot==='detail';
      light(0,0,234,61,accent,over?.45:.23);
      path(bevel(-198,-31,396,62,12),grad(-198,0,198,0,[0,accent],[.63,over?white:'#e4f9ff'],[1,accent]));
      path(bevel(-203,-36,406,72,15),accent+'cc',1.2,true);
      glyph(false,-88,0,1,'#061630');
      txt('大きく見る',17,0,23,'#061630',jp,2,'center')
    });
    hit('enlarge','選択中のCGを大きく見る',x,btnY-39,w,78)
   }
   hit('detail','プレビューを大きく見る',x,y,w,h)
 }
 function mosaic(g){
   const m=metrics(),page=pageOf(idx),preview=hot.startsWith('slot')?Number(hot.slice(4)):idx;
   const probe=cast[preview]&&pageOf(preview)===page?preview:idx;
   a(S(g,.03,.5)*.84,()=>rect(0,98,W,H-98,'#020918e6'));
   const lev=s.flip??1;
   if(lev<1&&s.oldPage!==page)filmstrip(m,s.oldPage,g,lev,true);
   filmstrip(m,page,g,lev,false);
   a(S(g,.44,.92),()=>{
     const y=mobile?237:133;
     txt('MEMORY   INDEX',m.x,y,mobile?23:17,hue,mono,2.4);
     txt(stamp(page*size)+'   —   '+number(min(total,(page+1)*size))+'    /    '+total,m.r,y,mobile?22:17,white,mono,1,'right');
     if(!mobile){
       line(255,y,m.r-330,y,'#a4dcff42');
       for(let j=0;j<3;j++)line(m.r-357+8*j,y+4,m.r-352+8*j,y-4,hue,1.8);
       line(48,851,1552,851,'#76b3e75f');
       txt('ASTER   /   08',48,875,14,fog,mono,2.4);
       txt('矢印キー   選択      Enter   大きく見る      ホイール   ページ切替      I   フォーカス',X,875,16,fog,jp,.7,'center',400);
       txt('PAGE   '+number(page+1,2)+' / '+number(pages,2),1552,875,15,hue,mono,2,'right')
     }
     pageBar(m,page);
     a(.44+.56*S(lev,.02,.89),()=>detail(m,probe))
   });
   if(g>=1)return;
   // Tile flight is anchored to the selected cell, on a reversible time axis.
   const [tx,ty,tw,th]=cellBox(m,idx%size),[sx,sy,sw,sh]=layout(0);
   const f=E(g,.025,.898),pulse=sin(PI*f);
   const x=M(sx,tx+tw*.5,f),y=M(sy,ty+th*.5,f)-pulse*(mobile?3:4);
   const w=M(sw,tw,f)+pulse*13,h=M(sh,th,f)+pulse*7;
   if(fx.kinetic&&fx.motion){
     const barY=mobile?Y:H*.69;
     a(band(g,.05,.32,.46,.82)*.9,()=>at(X,barY,()=>{
      c.transform(1,0,-.12,1,0,0);
      for(let j=0;j<7;j++){
        const z=E(g,.018*j,.41+.018*j),r=E(g,.42+j*.024,.73+j*.024),top=-140+j*40;
        clip([[-W,top],[W,top],[W,top+40],[-W,top+40]],()=>{
          txt(s.grid?'INDEX':'FOCUS',(r+z-1)*W,0,260,hue,bar,15,'center')
        })
      }
     },mobile?.84:1.44,1))
   }
   if(fx.glass){
    const v=band(g,0,.25,.55,.92);
    for(let n=3;n>=1;n--){
      const d=E(g+n*.043*(s.grid?-1:1),.025,.898);
      const xx=M(sx,tx+tw/2,d),yy=M(sy,ty+th/2,d)-sin(PI*d)*(mobile?3:4);
      a(v*.55/n,()=>path(bevel(xx-M(sw,tw,d)*.5,yy-M(sh,th,d)*.5,M(sw,tw,d),M(sh,th,d),10),hue,1.7,true))
    }
   }
   frameTile(idx,x-w/2,y-h/2,w,h,true,g<.77?K(g/.77):1,g<.93);
   flare(x-w*.5+w*E(g,.08,.86),y+h*.5+3,W*.28,hue,pulse)
 }

 // Names are split into twelve optically independent slices. Clock runs identically in reverse.
 function typography(){
    if(!fx.kinetic||enter<.12||enter>.9)return;
    const h=hero,n=h.short,b=band(enter,.12,.33,.57,.849);
    const y=Y+H*.195,x=X;
    a(.74*b,()=>rect(0,0,W,H,grad(0,Y-H*.13,0,Y+H*.4,[0,'#00051500'],[.64,'#050a20'],[1,'#010613d9'])));
    const weight=(mobile?272:294)*(n.length>4?.83:1);
    const factor=mobile?.78:1.37;
    for(let j=0;j<12;j++){
      const z=enter+.043*sin(j*.58)+j*.003,r=E(z,.14,.52),e=E(z,.58,.854);
      const dx=(1-r)*(-W*.71+320*cos(j*68))+e*(W*.84+370*sin(j*47));
      const shift=(j-6)*weight/10;
      a(band(z,.15,.375,.63,.82),()=>at(x+dx,y,()=>{
       clip([[ -W,shift-1],[W,shift-1],[W,shift+weight/10],[ -W,shift+weight/10]],()=>{
        c.transform(1,0,-.105,1,0,0);
        txt(n,0,0,weight,grad(0,-weight*.4,0,weight*.5,[0,white],[.57,'#e5fcff'],[1,hue]),bar,10+12*e,'center')
       })
      },factor,1))
    }
    const p=K((enter-.22)/.4),w=W*.42;
    a(b,()=>{
      const yy=y+weight*.45;
      line(x-w,yy,x+w,yy,hue,1);
      flare(x-w+2*w*p,yy,W*.3,hue);
      txt(h.en,x,yy+35,mobile?30:21,white,eng,mobile?4:9,'center')
    });
    for(let j=0;j<17;j++){
     const m=(enter*2+j*.729)%1;
     a(b*(.2+(j%5)*.11),()=>rect(m*W-240,y+(j-9)*19,75+j%4*40,j%3===0?2:1,hue),'lighter')
    }
 }
 function quote(){
    const b=s.quote||0;if(!fx.words||b<.002)return;
    const who=hero,scale=mobile?1.14:1;
    const y=mobile?Y+W*.36:H-108;
    a(b,()=>{
      rect(0,y-127,W,230,grad(0,y-127,0,y+97,[0,'#00040b00'],[.68,'#010718df'],[1,'#01041400']));
      txt(who.jp,X,y-41,21*scale,hue,jp,6,'center');
      txt(who.caption[s.mix>.5?1:0],X,y+12+(1-b)*7,32*scale,white,serif,mobile?1.6:3,'center');
      for(let k of [-1,1])line(X+140*k,y-41,X+k*(140+96*b),y-41,hue+'ab')
    })
 }
 function viewer(){
   const n=mobile?1.55:1,x=mobile?51:48,yy=mobile?83:57;
   if(enter<1||s.auto||s.film)return;
   hit('clean','表示を切り替える',0,0,W,H);
   const b=s.tools;if(!b)return;
   a(b,()=>{
    rect(0,0,W,yy+87,grad(0,0,0,yy+87,[0,'#020918f8'],[1,'#02091800']));
    rect(0,H-205,W,205,grad(0,H-205,0,H,[0,'#01071500'],[1,'#010816ec']));
    function ctl(id,nm,ico,x,y,w=58){
     if(hot===id)light(x,y,61,43,hue,.3);
     icon(ico,x,y,n,hot===id?hue:white);hit(id,nm,x-w*n/2,y-34*n,w*n,68*n)
    }
    ctl('exit','一覧へ戻る','back',x+6,yy);
    const x1=x+45*n;
    txt(hero.name,x1,yy-9*n,24*n,white,serif,1);
    txt(hero.en,x1,yy+21*n,13.5*n,hue,mono,2.6);
    ctl('sound','音を切り替える','sound',W-122*n,yy);
    ctl('full','全画面','full',W-52*n,yy);
    const mid=mobile?Y:H*.5;
    for(const k of [-1,1]){a(.58,()=>dot(X+(X-53*n)*k,mid,34*n,'#000913'));arrow(X+(X-53*n)*k,mid,k,1.13*n)}
    const y=H-64*n;
    ctl('minus','縮小','minus',57*n,y);
    txt(Math.round(100*s.zoom)+'%',120*n,y,20*n,white,mono,0,'center');
    hit('reset','等倍に戻す',87*n,y-27*n,67*n,55*n);ctl('plus','拡大','plus',182*n,y);
    const v=s.mix>.5?2:1;
    if(hero.event)at(W-135*n,y,()=>{
      path(bevel(-104,-26,208,52,10),hot==='switch'?hue+'66':'#071322cc');
      path(bevel(-104,-26,208,52,10),hue+'aa',1.5,true);
      icon('layers',-77,0,.8,hue);txt('表情差分   '+v+' / 2',12,0,17,white,jp,.5,'center')
    },n);
    if(hero.event)hit('switch','表情差分を切り替える',W-246*n,y-35*n,223*n,70*n);
    if(!hero.event)txt(stamp(idx)+' / '+total,W-48*n,y,21*n,white,mono,2,'right');
    txt(mobile?'タップで表示を隠す':'クリックで表示を隠す     /     ホイールで拡大     /     Esc で戻る',X,mobile?H-183:y,17*n,fog,jp,.5,'center',400)
   })
 }
 return function draw(state,w=1600,h=900){
  W=w;H=h;X=w/2;Y=h/2;mobile=H>W;s=state;
  fx=s.fx;hot=s.hover||'';t=s.t;hits=[];idx=ring(round(s.x));hero=cast[idx];hue=hero.color;
  clock=fx.motion?t:0;enter=s.open;slide=E(enter,.27,1);
  const tall=mobile?K((H-1590)/340):0;
  baseW=mobile?M(738,826,tall):883;baseH=baseW*9/16;
  baseY=mobile?M(421,474,tall):373;
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';
  c.imageSmoothingEnabled=true;
  if(slide<1){
    backdrop();
    a(S(enter,.1,.65),()=>rect(0,0,W,H,ink));
    const g=s.auto?0:s.blend||0;
    const pivot=round(s.x);
    if(g<.51){
      const queue=[-1,1,0].map(k=>pivot+k).sort((p,q)=>abs(q-s.x)-abs(p-s.x));
      a(1-S(g,.01,.41),()=>{
       for(const n of queue)if(!g||n!==pivot)pane(ring(n),n-s.x);
       a((1-S(enter,0,.26))*(s.hide?0:1),info)
      })
    }
    if(g>0)mosaic(g);
    a((1-S(enter,0,.26))*(s.hide?0:1),header);
    typography()
  }else{
   rect(0,0,W,H,'#000000');
   const [fw,fh]=fitted(W,H,s.zoom);image(idx,X+s.ox-fw/2,Y+s.oy-fh/2,fw,fh,s.mix);
   quote();viewer()
  }
  if(s.blend>0&&s.blend<1&&!s.auto)return hits.filter(b=>b.id==='grid'||b.id==='focus');
  return hits
 }
}

(()=>{
 const A=Archive, {K,wrap,zoomAt}=A, $=id=>document.getElementById(id);
 const stage=$('stage'),canvas=$('screen'),actions=$('actions'),dialog=$('settings'),film=$('film'),dock=$('dock');
 const key='aster.study08.afterimage.v1',art={},buttons=new Map();
 const surface=(width,height)=>Object.assign(document.createElement('canvas'),{width,height});
 const paint=makePainter(canvas,art,surface);
 let saved;try{saved=JSON.parse(localStorage.getItem(key))}catch{}
 const p=A.prefs(saved);
 if(location.hash==='#grid'||location.hash==='#focus'){p.grid=location.hash==='#grid';p.blend=+p.grid}
 if(!saved&&matchMedia('(prefers-reduced-motion: reduce)').matches){p.fx.motion=false;p.fx.kinetic=false}
 Object.assign(p,{x:p.index,goal:p.index,v:0,t:0,open:0,want:false,mix:p.variant[p.index]||0,tools:1,px:0,py:0,zoom:1,ox:0,oy:0,auto:false,hover:'',sound:false});
 let barHits=[],W=1600,H=900,ready=false,last=0,lastDraw=0,prevScene=-1,dirty=true,card=null,dx=0,dy=0,show=true,until=0,toast,clock=0,speed=1,paused=false,hideTimer,drag=false;
 const active=()=>wrap(Math.round(p.x));
 function store(){
  try{localStorage.setItem(key,JSON.stringify({index:wrap(p.goal),cursor:A.cast[wrap(p.goal)].id,grid:p.grid,read:p.read,mask:p.mask,fx:p.fx,variant:p.variant}))}catch{}
 }
 function note(msg){
  $('notice').textContent=msg;$('notice').hidden=false;clearTimeout(toast);
  toast=setTimeout(()=>$('notice').hidden=true,1650)
 }
 function fit(){
  const a=document.documentElement.clientWidth,b=document.documentElement.clientHeight;
  const tall=b>a*1.12;
  W=tall?900:1600;H=tall?K(900*b/a,1690,2060):900;
  let scale=Math.min(a/W,b/H);
  stage.style.width=W*scale+'px';stage.style.height=H*scale+'px';
  const ratio=Math.min(W===900?1.45:1.6,scale*(devicePixelRatio||1));
  canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);
  [p.ox,p.oy]=A.pan(W,H,p.zoom,p.ox,p.oy);dirty=true
 }
 window.addEventListener('resize',fit);fit();
 // Native audio starts only on an explicit input. Scrubbing and focus loss don't leave orphan audio.
 const song=new Audio();song.preload='none';song.loop=true;song.volume=.71;song.src=FILES.music;
 let ac;
 function playAudio(sync=false){
  $('mute').textContent=p.sound?'消音':'音をオン';dirty=true;
  if(!p.sound||document.hidden||dialog.open||p.auto&&paused){song.pause();return}
  song.playbackRate=p.auto?speed:1;
  if(sync&&p.auto)try{song.currentTime=clock%36}catch{}
  if(song.paused)song.play().catch(err=>{
   if(err.name==='AbortError')return;
   p.sound=false;$('mute').textContent='音をオン';note('音をオンにできませんでした。もう一度お試しください。')
  })
 }
 function sound(){
  p.sound=!p.sound;
  if(p.sound)try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume().catch(()=>{})}catch{}
  playAudio(true);if(p.sound)tick(1)
 }
 function tick(strength=0){
  if(!p.sound||!ac||ac.state!=='running'||p.auto)return;
  const t=ac.currentTime;
  for(let j=0;j<=strength;j++){
   const n=t+.057*j,o=ac.createOscillator(),g=ac.createGain();
   o.frequency.value=[659.25,987.77,1318.51][j];g.gain.setValueAtTime(0,n);
   g.gain.linearRampToValueAtTime(.044-.009*j,n+.006);g.gain.exponentialRampToValueAtTime(.0001,n+.25+j*.075);
   o.connect(g).connect(ac.destination);o.start(n);o.stop(n+.50)
  }
 }
 const fxRows={space:['パネルの遠近感','DEPTH'],mirror:['床の映り込み','MIRROR'],glass:['ガラスの反射光','GLASS'],glow:['光芒と発光','GLOW'],kinetic:['文字のモーション','TYPE'],motion:['一覧の動きと視差','MOTION'],words:['自動上映の台詞','SUBTITLE']};
 for(const [id,[label,tag]] of Object.entries(fxRows)){
   const el=document.createElement('label');el.className='row';
   el.innerHTML='<b>'+label+'</b><span>'+tag+'</span><input type="checkbox" id="fx-'+id+'">';
   el.lastChild.checked=p.fx[id];
   el.lastChild.onchange=ev=>{p.fx[id]=ev.target.checked;dirty=true;store();tick()};
   $('switches').append(el)
 }
 $('resetFx').onclick=()=>{p.fx=A.defaults();for(const id in fxRows)$('fx-'+id).checked=true;dirty=true;store();tick(1)};
 $('close').onclick=$('done').onclick=()=>dialog.close();
 dialog.onclose=()=>{last=0;playAudio(true);dirty=true};
 dialog.onclick=e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}};
 function settings(){dialog.showModal();playAudio();$('close').focus()}
 function wake(time=2700){show=true;until=performance.now()+time;dirty=true}
 function expose(){
   dock.classList.remove('dim');clearTimeout(hideTimer);
   if(!paused)hideTimer=setTimeout(()=>{if(!dock.matches(':hover')&&!dock.contains(document.activeElement))dock.classList.add('dim')},2300)
 }
 function syncBar(){
  $('pause').textContent=paused?'▶':'Ⅱ';$('pause').setAttribute('aria-label',paused?'再生':'一時停止');
  $('stamp').textContent=clock.toFixed(2).padStart(5,'0')+' / 36';
  $('scrub').value=clock
 }
 function demo(){
  p.auto=!p.auto;clock=0;paused=false;last=0;p.hover='';dirty=true;
  film.hidden=!p.auto;actions.hidden=p.auto;
  if(p.auto){
   p.want=false;p.open=0;p.x=p.goal;p.v=0;p.zoom=1;p.ox=0;p.oy=0;p.mix=p.variant[active()]||0;
   syncBar();expose()
  }else{clearTimeout(hideTimer);wake()}
  playAudio(true)
 }
 function pause(b=!paused){
  paused=b;last=0;dirty=true;expose();playAudio(true);syncBar()
 }
 function seek(n){clock=K(n,0,36);pause(true)}
 $('scrub').oninput=e=>seek(+e.target.value);
 $('pause').onclick=e=>{pause();e.currentTarget.blur()};
 $('mute').onclick=e=>{sound();e.currentTarget.blur();expose()};
 $('stop').onclick=demo;
 $('rate').onchange=e=>{speed=parseFloat(e.target.value);e.target.blur();playAudio(true);expose()};
 film.onpointermove=expose;
 film.onpointerdown=e=>{
   if(e.target!==film){expose();return}
   const [x,y]=point(e);
   const header=barHits.find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h);
   if(header){
    ({demo:()=>pause(),sound,settings,full:fullscreen})[header.id]();return
   }
   if(!dock.classList.contains('dim')&&!paused){clearTimeout(hideTimer);dock.classList.add('dim')}
   else expose()
 };
 dock.onfocusin=expose;dock.onpointerleave=expose;
 function hideTools(){show=false;until=0;dirty=true}
 function zoom(n,x=0,y=0){zoomAt(W,H,p,n,x,y);wake()}
 // Pages share a single cursor with the focused view. Switching never reorders the data.
 function mode(grid,target=wrap(p.goal)){
  if(p.auto||p.open||p.want)return;
  if(grid===p.grid&&target===active())return;
  A.select(p,target);p.flip=1;p.grid=grid;p.hover='';dirty=true;
  tick(2);store();warm()
 }
 function selectCell(n,d=1){
   p.hover='';A.turn(p,n,d);tick();store();dirty=true;warm()
 }
 function page(n){
   if(!p.grid||p.auto)return;
   const old=A.pageOf(p.goal);
   if(wrap(n,A.pages)===old)return;
   selectCell(A.pageIndex(p.goal,n),Math.sign(n-old))
 }
 function change(n){
  tick();p.goal+=n;
  if(p.want||p.open>0){p.goal=Math.round(p.goal);p.x=p.goal;p.v=0;zoom(1);p.mix=p.variant[active()]||0}
  store();dirty=true
 }
 function variation(n){
  const i=active();if(!A.cast[i].event)return;p.variant[i]=n??1-p.variant[i];tick(1);store();dirty=true;if(p.want)wake()
 }
 function toggleView(to=!p.want){
  if(to===p.want||p.grid||p.blend>0)return;
  zoom(1);tick(to?2:0);p.want=to;p.goal=Math.round(p.goal);p.hover='';wake(4100)
 }
 async function fullscreen(){
  try{
   if(document.fullscreenElement)await document.exitFullscreen();
   else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
   else if(document.documentElement.webkitRequestFullscreen)document.webkitFullscreenElement?document.webkitExitFullscreen():document.documentElement.webkitRequestFullscreen();
   else throw Error()
  }catch{note('この表示では全画面にできません。外部ブラウザでお試しください。')}
 }
 function action(id){
  if(!id||dialog.open||p.auto)return;
  dirty=true;
  if(id==='grid'||id==='focus'){mode(id==='grid');return}
  if(id.startsWith('slot')){mode(false,Number(id.slice(4)));return}
  if(id.startsWith('page')){page(Number(id.slice(4)));return}
  if(id.startsWith('side')){
    const to=Number(id.slice(4));
    change(wrap(to-wrap(p.goal)+Math.floor(A.total/2))-Math.floor(A.total/2));return
  }
  const calls={
   enlarge:()=>mode(false),detail:()=>mode(false),backPage:()=>page(A.pageOf(p.goal)-1),nextPage:()=>page(A.pageOf(p.goal)+1),
   prev:()=>change(-1),next:()=>change(1),open:()=>toggleView(true),view:()=>toggleView(true),exit:()=>toggleView(false),
   variant0:()=>variation(0),variant1:()=>variation(1),switch:()=>variation(),full:fullscreen,
   minus:()=>zoom(p.zoom/1.35),plus:()=>zoom(p.zoom*1.35),reset:()=>zoom(1),
   clean:()=>show?hideTools():wake(4800),settings,demo,sound
  };calls[id]?.()
 }
 function syncActions(hits){
   const list=new Set();
   for(const {id,name,x,y,w,h} of hits){
    list.add(id);let el=buttons.get(id);
    if(!el){
      el=document.createElement('button');el.dataset.cmd=id;
      el.onclick=e=>{if(!e.detail)action(id)};
      el.onfocus=()=>{if(el.matches(':focus-visible')){p.hover=id;dirty=true;if(p.want)wake(7000)}};
      actions.append(el);buttons.set(id,el)
    }
    if(el.getAttribute('aria-label')!==name)el.setAttribute('aria-label',name);
    if(id==='grid'||id==='focus')el.setAttribute('aria-pressed',String(p.grid===(id==='grid')));
    if(id.startsWith('slot')||id.startsWith('page'))el.setAttribute('aria-current',String(id==='slot'+active()||id==='page'+A.pageOf(p.goal)));
    el.className=id==='clean'&&p.zoom>1?'panning':'';
    const box='left:'+x/W*100+'%;top:'+y/H*100+'%;width:'+w/W*100+'%;height:'+h/H*100+'%';
    if(el._box!==box){el.style.cssText=box;el._box=box}
   }
   for(const [id,el] of buttons)if(!list.has(id)){el.remove();buttons.delete(id)}
 }
 function paintFrame(now){
   requestAnimationFrame(paintFrame);if(document.hidden)return;
   const elapsed=last?(now-last)*.001:0;last=now;
   const dt=K(elapsed,0,.09);
   if(dialog.open&&!dirty)return;
   if(p.auto){
    if(!paused&&!dialog.open){
      clock=(clock+elapsed*speed)%36;
      if(p.sound&&!song.paused&&song.readyState>=3&&Math.abs(song.currentTime-clock)>.24)try{song.currentTime=clock}catch{}
      syncBar()
    }else if(!dirty)return
   }else{
    if(!dialog.open){
      p.t+=dt;
      const prior=p.open,priorMix=p.mix,priorTools=p.tools,priorGrid=p.blend,priorPage=p.flip;
      A.step(p,dt,drag);
      if(p.open===1&&until&&now>until&&!drag)hideTools();
      p.tools=K(p.tools+(show?dt:-dt)*6);
      if(p.open===1&&p.want&&(p.mix===0||p.mix===1)){
        if(art[A.cast[active()].id]&&A.mark(p,active(),p.mix))store()
      }
      p.px=A.M(p.px,p.fx.motion?dx:0,1-Math.exp(-dt*6));
      p.py=A.M(p.py,p.fx.motion?dy:0,1-Math.exp(-dt*6));
      let stable=priorGrid===p.blend&&priorPage===p.flip&&p.open===prior&&priorMix===p.mix&&priorTools===p.tools&&p.goal===p.x&&!drag;
      if(stable&&!dirty){
       if(p.open===1&&(!p.tools||!p.sound))return;
       if(!p.fx.motion&&!p.sound&&Math.abs(p.px)+Math.abs(p.py)<.0001)return;
       if(now-lastDraw<1000/40)return
      }
    }
   }
   const s=p.auto?{...p,...A.reel(clock),paused}:p, who=A.current(s);
   if(!p.auto)warm();
   if(who!==prevScene){
    document.documentElement.style.setProperty('--accent',A.cast[who].color);
    canvas.setAttribute('aria-label',A.cast[who].jp+'「'+A.cast[who].name+'」');prevScene=who
   }
   const items=paint(s,W,H);lastDraw=now;dirty=false;
   if(!p.auto)syncActions(items);else barHits=s.open<.12?items:[]
 }
 const points=new Map();let fingers=null;
 function point(e){
   const r=stage.getBoundingClientRect();return [(e.clientX-r.x)*W/r.width,(e.clientY-r.y)*H/r.height]
 }
 function pinch(){
   const [[x,y],[a,b]]=[...points.values()];return {x:(x+a)/2-W/2,y:(y+b)/2-H/2,d:Math.max(1,Math.hypot(x-a,y-b))}
 }
 function moveZoom(x,y){[p.ox,p.oy]=A.pan(W,H,p.zoom,x,y);dirty=true}
 actions.onpointerdown=e=>{
   if(e.button!==0||p.auto||!ready)return;
   const [x,y]=point(e),id=e.target.dataset.cmd;
   if(points.size>=2)return;
   e.preventDefault();actions.setPointerCapture(e.pointerId);points.set(e.pointerId,[x,y]);
   if(points.size>1){
    if(p.open===1){fingers=pinch();card=null;drag=false}
    return
   }
   card={id,x,y,x0:p.x,ox:p.ox,oy:p.oy,moved:false,pointer:e.pointerId,u:x,t:e.timeStamp,v:0}
 };
 actions.onpointermove=e=>{
   const [x,y]=point(e);
   if(!points.has(e.pointerId)){
    const id=e.target.dataset.cmd||'';
    if(p.hover!==id){p.hover=id;dirty=true}
    dx=x/W*2-1;dy=y/H*2-1;
    if(p.open===1&&e.pointerType==='mouse'&&e.movementX**2+e.movementY**2>2)wake();
    return
   }
   points.set(e.pointerId,[x,y]);
   if(fingers&&points.size===2){
     const z=pinch();zoom(p.zoom*z.d/fingers.d,fingers.x,fingers.y);moveZoom(p.ox+z.x-fingers.x,p.oy+z.y-fingers.y);fingers=z;return
   }
   if(!card||card.pointer!==e.pointerId)return;
   const d=x-card.x,b=y-card.y;
   if(!card.moved&&Math.hypot(d,b)<(W===900?16:8))return;
   card.moved=true;
   if(p.open===0&&!p.want&&!p.grid&&!p.blend){
    const dist=W*.525;
    p.x=card.x0-K(d/dist,-1.05,1.05);p.v=0;drag=true;
    const dt=Math.max(5,e.timeStamp-card.t);
    card.v=A.M(card.v,1000*(card.u-x)/dt/dist,.56);card.u=x;card.t=e.timeStamp
   }else if(p.open===1&&card.id==='clean'&&p.zoom>1)moveZoom(card.ox+d,card.oy+b)
 };
 actions.onpointerleave=()=>{p.hover='';dx=dy=0;dirty=true};
 function release(e,cancel=false){
  if(!points.has(e.pointerId))return;
  points.delete(e.pointerId);fingers=null;
  if(!card||card.pointer!==e.pointerId)return;
  const [x,y]=point(e);
  if(drag){
    const a0=Math.round(card.x0),speed=cancel||e.timeStamp-card.t>140?0:K(card.v,-3.4,3.4);
    p.goal=cancel?a0:K(Math.round(p.x+.14*speed),a0-1,a0+1);p.v=speed;drag=false;store();tick()
  }else if(!cancel){
    if(!card.moved)action(card.id);
    else if(p.grid&&Math.abs(x-card.x)>W*.085&&Math.abs(x-card.x)>Math.abs(y-card.y))page(A.pageOf(p.goal)+(x<card.x?1:-1));
    else if(p.open===1&&p.zoom===1&&Math.abs(x-card.x)>W*.1&&Math.abs(x-card.x)>Math.abs(y-card.y))change(x<card.x?1:-1)
  }
  card=null;dirty=true
 }
 actions.onpointerup=e=>release(e);
 actions.onpointercancel=e=>release(e,true);
 actions.onlostpointercapture=e=>release(e,true);
 let wheelTime=-1000;
 actions.addEventListener('wheel',e=>{
  if(p.grid&&!p.auto){
    e.preventDefault();const amount=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
    if(e.timeStamp-wheelTime>360&&Math.abs(amount)>.9){
     page(A.pageOf(p.goal)+Math.sign(amount));wheelTime=e.timeStamp
    }
    return
  }
  if(p.open<1)return;
  e.preventDefault();const [x,y]=point(e);
  zoom(p.zoom*Math.exp(-K(e.deltaY*(e.deltaMode===1?.025:.0017),-.55,.55)),x-W/2,y-H/2)
 },{passive:false});
 document.addEventListener('keydown',e=>{
  if(!ready||dialog.open||e.metaKey||e.altKey||e.ctrlKey||points.size)return;
  const k=e.key.toLowerCase(),keyName=e.target.tagName;
  if(keyName==='SELECT'&&!['escape','p','m'].includes(k))return;
  if(keyName==='INPUT'&&!['escape','p','m',' ','arrowleft','arrowright'].includes(k))return;
  if((k==='enter'||k===' ')&&keyName==='BUTTON'&&e.target.matches(':focus-visible'))return;
  if(e.repeat&&!['arrowright','arrowleft','arrowup','arrowdown','+','-','='].includes(k))return;
  if(k==='m')sound();
  else if(k==='f')fullscreen();
  else if(k==='p')demo();
  else if(k==='c')settings();
  else if(k==='i'&&!p.auto&&!p.want&&!p.open)mode(!p.grid);
  else if(p.grid&&!p.auto&&['arrowright','arrowleft','arrowup','arrowdown','pageup','pagedown','home','end','1','2','3','4','enter',' ','escape'].includes(k)){
   const d={arrowleft:-1,arrowright:1,arrowup:-5,arrowdown:5}[k];
   if(d){if(keyName==='BUTTON')e.target.blur();selectCell(A.navigate(p.goal,d),Math.sign(d))}
   else if(k==='pageup'||k==='pagedown')page(A.pageOf(p.goal)+(k==='pageup'?-1:1));
   else if(k==='home'||k==='end')selectCell(k==='home'?0:A.total-1,k==='home'?-1:1);
   else if(/^[1-4]$/.test(k))page(Number(k)-1);
   else mode(false)
  }
  else if(k==='escape'){if(p.auto)demo();else if(p.want)toggleView(false);else return}
  else if(k==='arrowleft'||k==='arrowright'){
    const dir=k==='arrowleft'?-1:1;
    if(p.auto){$('scrub').blur();seek(clock+dir*(e.shiftKey?1:1/24))}
    else change(dir)
  }else if(k===' '&&p.auto)pause();
  else if(['g','r','t'].includes(k)){
    const id={g:'glow',r:'mirror',t:'kinetic'}[k];
    $('fx-'+id).click();note(fxRows[id][0]+(p.fx[id]?'　ON':'　OFF'))
  }else if(!p.auto){
   if(k==='v')variation();
   else if(k==='enter'||k===' ')toggleView();
   else if('123'.includes(k)&&k.length===1){
     A.select(p,Number(k)-1);zoom(1);store();tick();dirty=true
   }
   else if(p.open===1&&['+','=','-','0','h'].includes(k))action(({'+':'plus','=':'plus','-':'minus','0':'reset',h:'clean'})[k]);
   else return
  }else return;
  e.preventDefault()
 });
 document.addEventListener('visibilitychange',()=>{last=0;playAudio(true);dirty=true});
 window.addEventListener('pagehide',()=>song.pause());
 window.addEventListener('pageshow',()=>{last=0;if(ready)playAudio(true)});
 // Only keep nearby full-size images. Pending loads share the same priority queue.
 const pending=new Set(),recent=[],retryAfter=new Map();let desired=[],previous='';
 function pump(){
  while(pending.size<3){
   const id=desired.find(k=>!art[k]&&!pending.has(k)&&!(performance.now()<(retryAfter.get(k)||0)));
   if(!id)return;
   pending.add(id);
   picture(id).then(()=>{
    if(!desired.includes(id)){delete art[id];return}
    retryAfter.delete(id);recent.push(id);
    while(recent.length>5){
     const pos=recent.findIndex(k=>!desired.includes(k));if(pos<0)break;
     const [stale]=recent.splice(pos,1);delete art[stale]
    }
    dirty=true
   }).catch(()=>{
    retryAfter.set(id,performance.now()+8000);
    if(A.cast[active()].id===id)note('サムネイルで表示中です。画像の読み込みを再試行します。')
   }).finally(()=>{pending.delete(id);pump()})
  }
 }
 function warm(){
   const i=active(),probe=p.grid&&p.hover.startsWith('slot')?Number(p.hover.slice(4)):i;
   const code=i+'-'+probe;
   if(code===previous&&!retryAfter.size)return;
   previous=code;
   desired=[...new Set([i,probe,wrap(i-1),wrap(i+1)])].filter(n=>n>=A.eventCount&&A.cast[n]).map(n=>A.cast[n].id);
   pump()
 }
 function picture(name){
  return new Promise((ok,bad)=>{
   const im=new Image();im.decoding='async';
   const timeout=setTimeout(()=>bad(Error(name)),18000);
   im.onload=()=>{clearTimeout(timeout);art[name]=im;ok()};
   im.onerror=()=>{clearTimeout(timeout);bad(Error(name))};im.src=FILES[name]
  })
 }
 $('retry').onclick=()=>location.reload();
 async function boot(){
  try{
    const names=Object.keys(FILES).filter(k=>k!=='music'&&!k.startsWith('cut'));
    let n=0;
    await Promise.all([Promise.all(names.map(async name=>{
      try{await picture(name)}catch{await picture(name)}
      $('loadnote').textContent='ASTER   /   '+A.number(++n,2)+'   —   '+names.length
    })),Promise.race([Promise.all(['700 20px Inter','400 20px "DM Mono"','700 42px Barlow'].map(v=>document.fonts?.load(v))).catch(()=>{}),new Promise(r=>setTimeout(r,1200))])]);
    warm();fit();syncActions(paint(p,W,H));ready=true;$('loading').hidden=true;
    requestAnimationFrame(paintFrame)
  }catch(error){
    console.error(error);$('loadnote').textContent='読み込みに失敗しました。ブラウザで開き直してください。';$('retry').hidden=false
  }
 }
 boot()
})();
