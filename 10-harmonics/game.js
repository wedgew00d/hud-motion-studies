'use strict';
const FILES={"mio-b": "./art/mio-b.webp", "mio": "./art/mio.webp", "reika-b": "./art/reika-b.webp", "reika": "./art/reika.webp", "sera-b": "./art/sera-b.webp", "sera": "./art/sera.webp", "night": "./audio/night.mp3", "reply": "./audio/reply.mp3"};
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
   select('auto','自動送り',2,'OFF','ゆっくり','標準','速い')]],
  ['SOUND','サウンド','sound',[
   slider('master','マスター音量',70),slider('bgm','BGM 音量',45),slider('se','操作音量',55),
   select('track','試聴曲',0,'The Third Bell','Orbital Night'),select('tone','操作音',0,'ガラス','電子音','ベル')]],
  ['DISPLAY','映像','display',[
   slider('brightness','明るさ',100,60,130,2),slider('bloom','発光強度',54,0,100,2),
   slider('shade','周辺減光',38,0,100,2),select('theme','テーマカラー',0,'連動','シアン','ローズ','アンバー','ラベンダー'),
   select('hud','HUD 表示',2,'OFF','簡易','詳細')]],
  ['MOTION','モーション','motion',[
   toggle('motion','画面アニメーション'),slider('parallax','カメラの揺れ',35,0,100,5),
   slider('particles','光の粒子',44,0,100,2),toggle('face','表情の変化'),toggle('kinetic','文字演出')]]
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

function makeScene(canvas,art,surface){
 const {K,ease,mix,people,tabs,palette}=Tune;
 const {max,min,PI,cos,sin,abs}=Math,TAU=PI*2;
 const c=canvas.getContext('2d',{alpha:false});
 let W,H,s,p,m,t,accent,hero,hits,preview;
 const white='#effaff',light='#acc7da',night='#031023';
 const jp='"Yu Gothic","Hiragino Kaku Gothic ProN","Noto Sans CJK JP",sans-serif',serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';
 const mono='"DM Mono",monospace',eng='Inter,sans-serif',bar='Barlow,sans-serif';
 const num=n=>String(n).padStart(2,'0'),alpha=(h,v)=>h+Math.round(255*K(v)).toString(16).padStart(2,'0');
 const at=(x,y,fn,k=1)=>{c.save();c.translate(x,y);c.scale(k,k);fn();c.restore()};
 const fade=(v,fn)=>{if(v<=0)return;c.save();c.globalAlpha*=K(v);fn();c.restore()};
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const grad=(x,y,x1,y1,...st)=>{const g=c.createLinearGradient(x,y,x1,y1);for(let [u,col] of st)g.addColorStop(u,col);return g};
 function trace(v){c.beginPath();for(const pt of v)c.lineTo(...pt)}
 function poly(v,col,l=0,close=true){
  trace(v);if(close)c.closePath();
  if(l){c.strokeStyle=col;c.lineWidth=l;c.stroke()}else{c.fillStyle=col;c.fill()}
 }
 const line=(x,y,X,Y,col,l=1)=>poly([[x,y],[X,Y]],col,l,false);
 const cut=(x,y,w,h,d=10)=>[[x+d,y],[x+w,y],[x+w,y+h-d],[x+w-d,y+h],[x,y+h],[x,y+d]];
 const clip=(vs,fn)=>{c.save();trace(vs);c.closePath();c.clip();fn();c.restore()};
 const arc=(x,y,r,col,l=0,a=0,b=TAU)=>{c.beginPath();c.arc(x,y,r,a,b);if(l){c.strokeStyle=col;c.lineWidth=l;c.stroke()}else{c.fillStyle=col;c.fill()}};
 const diamond=(x,y,r,col,l=0)=>poly([[x,y-r],[x+r,y],[x,y+r],[x-r,y]],col,l);
 function text(str,x,y,size,col=white,font=jp,spacing=0,align='left',weight=font===mono?400:700){
  c.font=weight+' '+size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;
  c.letterSpacing=spacing+'px';c.fillText(String(str),x+(align==='center'?spacing*.5:align==='right'?spacing:0),y);
  c.letterSpacing='0px'
 }
 const cache=new Map();
 function glow(x,y,w,h,col,power){
  if(!p.bloom||power<.001)return;
  if(!cache.has(col)){
   const img=surface(192,192),g=img.getContext('2d'),q=g.createRadialGradient(96,96,0,96,96,96);
   for(const [a,b] of [[0,1],[.2,.65],[.54,.2],[1,0]])q.addColorStop(a,alpha(col,b));
   g.fillStyle=q;g.fillRect(0,0,192,192);cache.set(col,img)
  }
  fade(power*p.bloom/60,()=>{c.globalCompositeOperation='lighter';c.drawImage(cache.get(col),x-w,y-h,w*2,h*2)})
 }
 function hit(id,label,x,y,w,h,key=null,choice=null){
  hits.push({id,label,x,y,w,h,key,choice})
 }
 const hot=id=>id===s.hot;
 const alts=people.map(person=>{
   const pic=art[person.id+'-b'];if(!pic)return;
   const w=pic.width,h=pic.height,img=surface(w,h),a=img.getContext('2d');
   a.drawImage(pic,0,0);a.globalCompositeOperation='destination-in';
   for(const v of [false,true]){
    const g=a.createLinearGradient(0,0,v?0:w,v?h:0);
    for(const [q,r] of [[0,0],[.09,1],[.91,1],[1,0]])g.addColorStop(q,alpha('#000000',r));
    a.fillStyle=g;a.fillRect(0,0,w,h)
   }
   return img
 });
 let seed=101;
 const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
 const dust=Array.from({length:144},()=>[random(),random(),random(),random()]);
 function picture(i){
   const h=people[i],img=art[h.id],height=m&&!s.full?856:H;
   const power=p.motion?p.parallax/100:0;
   const x=W*(m||s.full?.516:.729)+power*(24*s.px+10*sin(t*.38));
   const y=height*(m?.352:.338)+power*(20*s.py+7*cos(t*.58));
   const k=max(height/img.height,W*(s.full?1:.73)/img.width)*(m&&s.full?1:1.22+power*.048*sin(t*.52));
   const dx=K(x-img.width*k*h.eye[0],W-img.width*k,(s.full||m?0:W*.41)),dy=K(y-img.height*k*h.eye[1],height-img.height*k,0);
   c.drawImage(img,dx,dy,img.width*k,img.height*k);
   if(p.motion&&p.face&&alts[i]){
     const z=(t+.6)%6.8,smile=ease(z,3.9,4.05)*(1-ease(z,4.74,4.96));
     if(smile>0)fade(smile,()=>c.drawImage(alts[i],dx+h.offset[0]*k,dy+h.offset[1]*k,alts[i].width*k,alts[i].height*k))
   }
   if(p.brightness<100)box(0,0,W,height,alpha('#00020a',1-p.brightness/100));
   if(p.brightness>100)fade((p.brightness-100)*.013,()=>{c.globalCompositeOperation='screen';c.drawImage(img,dx,dy,img.width*k,img.height*k)});
   glow(x+225,y-60,440,482,h.color,.087);
   if(p.shade){
    const g=c.createRadialGradient(x,y,height*.13,x,y,height*.86);
    g.addColorStop(0,'#02112500');g.addColorStop(1,alpha('#010619',p.shade*.009));box(0,0,W,height,g)
   }
   box(0,0,W,180,grad(0,0,0,175,[0,'#010818ea'],[.53,'#021023a0'],[1,'#01081800']));
   const bottom=m&&!s.full?872:H;
   box(0,bottom-387,W,389,grad(0,bottom-387,0,bottom,[0,'#02081700'],[.67,'#030b1ea0'],[1,'#020a19']));
 }
 function background(){
   box(0,0,W,H,night);picture(s.i);
   if(s.old>=0&&s.sceneAge<.52&&p.motion){
    const x=mix(-260,W+50,ease(s.sceneAge,0,.5));
    clip([[x,0],[W,0],[W,H],[x+184,H]],()=>{box(0,0,W,H,night);picture(s.old)});
    line(x,0,x+184,H,white,2);line(x-13,0,x+171,H,accent,2);
    glow(x+90,H*.47,270,H,accent,.22)
   }
   if(!s.full&&!m){
     box(0,0,933,H,grad(0,0,925,0,[0,'#030c1b'],[.58,'#041326'],[.77,'#061427fb'],[.87,'#07182ddd'],[1,'#06132900']));
     poly([[0,0],[786,0],[729,H],[0,H]],grad(0,0,800,H,[0,'#051a31e8'],[.5,'#031326f0'],[1,'#020a1cf5']));
     line(785,0,728,H,accent+'40');line(791,0,734,H,white+'13');
     for(let n=0;n<78;n++){
       const y=n*11+8,x=785-y*.06333;
       line(x,y,x+(n%6?4:10),y,white+(n%6?'42':'89'))
     }
     glow(711,310,335,500,accent,.067)
   }else if(m&&!s.full)box(0,860,W,H-860,grad(0,860,0,H,[0,'#020a19'],[.4,'#081b31'],[1,'#030c1b']));
   if(!s.full){
    const y=m?862:0,w=m?W:714;
    for(let i=0;i<w;i+=49)line(i,y,i,H,'#8acaff08');
    for(let j=y;j<H;j+=49)line(0,j,w,j,'#8acaff08');
    glow(90,m?990:248,452,190,accent,.091)
   }
   for(let j=0;j<(p.motion?dust.length:0)*p.particles/100;j++){
    const [u,v,l,r]=dust[j],x=(m||s.full?0:780)+u*(m||s.full?W:820)+11*sin(t*.27+u*19);
    const y=(m&&!s.full?820:H)*((v+1-t*(.012+l*.006)%1)%1);
    if((m||s.full?Math.abs(x-W*.5)<184:Math.abs(x-1160)<218)&&y<493)continue;
    const op=.55+.29*sin(t*1.6+v*25);
    arc(x,y,.65+1.4*r,alpha(white,op));
    if(l>.5)glow(x,y,14,14,accent,op*.66)
   }
 }
 function instrument(){
   if(!p.hud||s.full)return;
   const x=m?41:828,y=m?141:155,r=W-(m?41:61),bt=m?499:568;
   for(const a of [x,r])for(const b of [y,bt]){
    const dx=a===x?1:-1,dy=b===y?1:-1;
    poly([[a,b+dy*17],[a,b],[a+dx*20,b]],white+'bf',2.2,false)
   }
   const q=m?1.17:1;
   arc(x+26,y+25,4,accent);glow(x+26,y+25,18,18,accent,.55);
   text('LIVE PREVIEW',x+42,y+25,15*q,white,bar,3);
   text('CH  /  '+num(s.i+1),r-25,y+25,14*q,white,mono,2,'right');
   if(p.hud<2)return;
   const cx=m?453:1176,cy=m?321:358,R=m?340:323;
   for(let side of [-1,1]){
    const a=side>0?0:PI;
    arc(cx,cy,R,white+'58',1,a-.54,a+.54);arc(cx,cy,R+9,accent+'64',1,a-.43,a+.43);
    const q=a+.32*sin(t*.58+side);
    arc(cx,cy,R,accent,2,q-.084,q+.084);const u=cx+cos(q)*R,v=cy+sin(q)*R;
    diamond(u,v,4.1,white);glow(u,v,28,28,accent,.64);
    for(let i=-28;i<=28;i++){
     const a1=a+i*.018,b=cos(a1),d=sin(a1),k=R+(i%7?17:26);
     line(cx+b*(R+11),cy+d*(R+11),cx+b*k,cy+d*k,white+(i%7?'6b':'c1'),i%7?1:1.55)
    }
   }
   const marks=31;
   for(let i=0;i<marks;i++)box(x+24+i*4,bt-19,i%6?1:2,i%6?6:11,accent+'a8');
   text('ASTER   /   10',r-21,bt-19,14*q,white,mono,2,'right')
 }

 function icon(kind,x,y,col=white,k=1){
  at(x,y,()=>{
   c.lineJoin='round';c.lineCap='round';
   const l=(...v)=>poly(v,col,2.05,false),L=(...v)=>line(...v,col,2.05);
   if(kind==='type'){l([-10,-6],[-10,-10],[10,-10],[10,-6]);L(0,-10,0,10);L(-4,10,4,10)}
   if(kind==='sound')for(let j=-2;j<=2;j++){const h=[4,8,12,6,3][j+2];L(j*5,-h,j*5,h)}
   if(kind==='display'){poly(cut(-12,-9,24,16,2),col,2);L(0,7,0,10);L(-6,11,6,11)}
   if(kind==='motion'){l([-11,-9],[-3,0],[-11,9]);l([-1,-9],[7,0],[-1,9]);L(12,-8,12,8)}
   if(kind==='expand'||kind==='shrink')for(let a of [-1,1])for(let b of [-1,1]){
     const z=kind==='expand'?10:4,d=14-z;l([a*z,b*d],[a*z,b*z],[a*d,b*z])
   }
   if(kind==='mute'||kind==='speaker'){
    poly([[-12,-4],[-7,-4],[-1,-10],[-1,10],[-7,4],[-12,4]],col,2);
    if(kind==='mute'){L(4,-4,12,4);L(4,4,12,-4)}
    else for(let r of [7,12])arc(0,0,r,col,2,-.68,.68)
   }
   if(kind==='reset'){arc(0,0,9.5,col,2,-2.64,2.67);l([-10,-11],[-10,-3],[-3,-3])}
   if(kind==='compare'){arc(0,0,10.3,col,2);arc(0,0,7.6,col,0,-PI/2,PI/2);L(0,-12,0,12)}
   if(kind==='save')l([-10,0],[-3,7],[10,-7]);
   if(kind==='play')poly([[-6,-9],[10,0],[-6,9]],col);
   if(kind==='pause')for(const x of [-6,2])box(x,-8,4,16,col);
   if(kind==='next')l([-4,-7],[4,0],[-4,7]);
   if(kind==='back')l([5,-7],[-4,0],[5,7])
  },k)
 }
 function btn(id,label,ico,x,y,w,h,style=0,k=1){
  const lit=hot(id),b=cut(x,y,w,h,10*k),fill=style===2;
  if(style>0||lit){
   if(fill)glow(x+w/2,y+h*.85,w*.74,37,accent,.2);
   poly(b,fill?grad(x,y,x+w,y,[0,lit?white:accent],[1,lit?accent:white]):lit?accent+'35':'#0a2036ba');
   poly(b,fill?white:lit?accent:accent+'67',1.3)
  }
  const col=fill?night:lit?accent:white;
  icon(ico,x+w/2-(label?label.length*10.5*k+11*k:0),y+h/2,col,k);
  if(label)text(label,x+w/2+16*k,y+h/2,19*k,col,jp,1.3*k,'center');
  hit(id,label||({mute:s.muted?'音をオン':'消音',fs:'全画面の切り替え',pause:s.paused?'台詞を再開':'台詞を一時停止',prev:'前の台詞',next:'次の台詞',replay:'台詞を再表示'})[id],x,y,w,h)
 }
 function head(){
  const y=m?61:57;
  if(!m){
   at(68,y,()=>{
    c.transform(1,0,-.21,1,0,0);
    for(const [i,h] of [6,15,25,13,20,9,4].entries())box(i*8,-h,4,h*2,i===2?white:accent);
    text('HARMONICS',76,-9,30,white,eng,3.65);
    text('ASTER    /    SYSTEM CONFIG',76,18,12.4,accent,mono,1.82)
   })
  }
  const x=m?29:829,w=m?213:166,h=m?79:62;
  for(let j=0;j<3;j++){
   const left=x+w*j,id='person'+j,who=people[j],q=s.i===j,col=who.color;
   const mask=[[left+12,y-h/2],[left+w-3,y-h/2],[left+w-15,y+h/2],[left,y+h/2]];
   clip(mask,()=>{
    box(left,y-h/2,w,h,'#020c1cd9');
    const img=art[who.id],f=h*(j===2?2.95:3.45),cx=left+h*.59;
    fade(q?1:hot(id)?.88:.64,()=>{
     c.drawImage(img,cx-who.eye[0]*f*1.777,y-who.eye[1]*f,f*1.777,f)
    });
    box(left,y-h/2,w,h,grad(left,y,left+w,y,[0,'#04102200'],[.26,'#04102211'],[.51,'#061126fa'],[1,q?col+'5d':'#021022f8']));
    text(who.id.toUpperCase(),left+w*.69,y,m?25:19,q?white:light,bar,2.5,'center')
   });
   poly(mask,q?col:hot(id)?white:'#b4cfea42',q?1.8:1);
   if(q){line(left+1,y+h/2,left+w-15,y+h/2,col,2.9);glow(left+w*.55,y+h/2,90,14,col,.48)}
   hit(id,who.name+'のプレビュー',left,y-h*.6,w,h*1.2)
  }
  const k=m?1.43:1.22;
  btn('mute','',s.muted?'mute':'speaker',W-(m?204:209),y-30*k,62*k,60*k,0,k);
  btn('fs','',documentFull?'shrink':'expand',W-(m?108:124),y-30*k,62*k,60*k,0,k);
  line(m?37:65,m?122:111,W-(m?37:65),m?122:111,white+'32');
  if(!m){
   for(let x=488;x<733;x+=8)line(x,57,x+4,50,x<540?accent+'ae':white+'3a',1.25);
   line(65,111,163,111,accent,2)
  }
 }
 function waveform(x,y,w,amount){
  const n=floorMin(w/5.1),h=amount*12;
  for(let j=0;j<n;j++){
   const a=j/n,v=.3+.7*sin(PI*a);
   const u=1+h*v*(.56+.44*sin(16*a-t*2))*(.52+.48*sin(a*109+t*4));
   box(x+w*a,y-u,2,2*u,alpha(accent,.44+.56*v))
  }
 }
 const floorMin=x=>Math.max(1,Math.floor(x));
 function dialogue(){
  const x=m?36:s.full?201:819,w=W-x-(m?36:s.full?201:61),h=m?212:187;
  const y=m?(s.full?H-358:525):s.full?563:599,center=x+w/2;
  const shape=cut(x,y,w,h,19);
  poly(shape,grad(x,y,x+w,y+h,[0,alpha('#021023',p.glass/100)],[1,alpha('#071b35',p.glass*.009)]));
  poly(shape,accent+'86',1.25);line(x+19,y,x+w*.265,y,accent,2.35);
  line(x+w-85,y+h,x+w-20,y+h,accent,2);
  glow(x+89,y,152,15,accent,.22);
  const nx=x+33,ny=y+(m?45:40),scale=m?1.13:1;
  const length=hero.name.length;
  text(hero.name,nx,ny,26*scale,accent,jp,3);
  text(hero.en,nx+(length*28+22)*scale,ny+3,14.5*scale,light,bar,2.6);
  waveform(x+w-192,ny,154,s.paused?.1:.94);
  const cy=y+(m?108:94),size=(m?33:28)*p.size/100;
  let left=Tune.revealed(s);
  const lines=Tune.lines(s);
  for(const [j,str] of lines.entries()){
   c.save();c.shadowColor='#000c';c.shadowBlur=6;
   const visible=str.slice(0,max(0,left)),sz=min(size,(w-109)/str.length-1);
   text(visible,nx,cy+j*(m?51:45),sz,white,p.font?jp:serif,1.3,'left',p.font?600:500);
   c.restore();left-=str.length
  }
  if(left>=0){
   const x1=x+w-37,y1=y+h-36+sin(t*4)*2.2;
   diamond(x1,y1,8.5,accent,1.7);diamond(x1,y1,3.8,white);glow(x1,y1,18,18,accent,.48)
  }
  if(p.auto&&!s.compare)line(x+1,y+h-1,x+1+(w-22)*K(s.elapsed/Tune.interval(s)),y+h-1,accent+'c1',2);
  hit('line','台詞を全文表示して読み進める',x,y,w,h);
  const v=m?1.36:1.02,b=y+h+(m?15:24),k=m?1.21:1;
  btn('replay','','reset',x,b,55*v,59*v,0,v);
  btn('pause','',s.paused?'play':'pause',x+57*v,b,55*v,59*v,0,v);
  btn('prev','','back',x+130*v,b,50*v,59*v,0,v);
  text(num(s.line+1)+' / 03',x+223*v,b+29*v,16*v,white,mono,1,'center');
  btn('next','','next',x+266*v,b,50*v,59*v,0,v);
  btn('view',s.full?'設定に戻る':'会話プレビュー',s.full?'shrink':'expand',x+w-237*k,b,237*k,59*v,1,k);
  if(s.full)hit('advance','会話を進める',0,m?132:115,W,y-(m?132:115));
 }
 function nav(x,y,w){
  const item=w/4,k=m?1.16:1;
  for(const [i,tab] of tabs.entries()){
   const id='tab'+i,sel=i===s.tab,xx=x+item*i,cx=xx+item*.5,hh=58*k;
   const b=cut(xx,y-hh*.5,item-5,hh,8),col=sel?accent:hot(id)?white:light;
   poly(b,sel?grad(xx,y-30,xx,y+29,[0,accent+'17'],[1,accent+'4d']):hot(id)?accent+'1f':'#0c243a6b');
   if(sel){
    poly(b,accent+'80',1);line(xx,y+hh*.5,xx+item-14,y+hh*.5,accent,3);glow(cx,y+hh*.5,item*.6,10,accent,.57)
   }
   icon(tab.icon,cx-(13+10.5*tab.label.length)*k,y,col,k*.93);
   text(tab.label,cx+15*k,y,19*k,sel?white:col,jp,1.5,'center');
   hit(id,tab.label+'設定',xx,y-hh*.59,item-2,hh*1.18)
  }
 }
 function heading(x,y,w,tab){
  const step=m?1.15:1,word=tab.title;
  const animated=p.motion&&p.kinetic;
  at(x-2,y,()=>{
    c.transform(1,0,-.135,1,0,0);
    let u=0;
    c.font='700 92px Barlow,sans-serif';c.letterSpacing='0px';
    for(const [i,ch] of [...word].entries()){
     const a=animated?ease(s.age,.023*i,.295+.023*i):1;
     const cw=c.measureText(ch).width+2;
     fade(a,()=>{
      if(a<1)text(ch,u+13*(1-a),-9*(1-a),92,accent,bar);
      text(ch,u-13*(1-a),22*(1-a),92,a>.85?white:accent,bar)
     });u+=cw
    }
  },step);
  const a=x+w;
  text('0'+(s.tab+1),a-78,y+3,46,accent,bar,1,'right');
  line(a-66,y+23,a-52,y-16,light+'a1',1.6);
  text('04',a-6,y+12,22,light,mono,1,'right');
  for(let j=0;j<4;j++)box(a-130+j*32,y+39,26,3,j===s.tab?accent:white+'44')
 }
 function row(f,j,x,y,w){
  const k=m?1.15:1,xx=x+(m?254:224),r=x+w,bw=r-xx;
  const v=p[f.id],selected=j===s.focus,pick=!!f.options;
  const op=p.kinetic&&p.motion?ease(s.age,.045*j,.23+.045*j):1;
  const h=m?80:72;
  const available=!(s.tab===3&&j>0&&!p.motion);
  if(selected&&available){
   box(x-14,y-h/2,w+20,h,grad(x-13,y,r,y,[0,accent+'20'],[1,accent+'02']));
   box(x-14,y-h*.32,3.3,h*.64,accent);
   glow(x-12,y,47,65,accent,.16);
   if(p.motion&&p.kinetic&&s.pulse>0){
    const pos=x-14+(w+17)*ease(1-s.pulse);
    line(pos,y-h*.48,min(pos+39,r),y-h*.48,alpha(accent,s.pulse),2.2);
    glow(pos,y-h*.48,58,13,accent,.47*s.pulse)
   }
  }
  fade((.44+.56*op)*(available?1:.43),()=>{
   text(f.label,x+11-8*(1-op),y,20*k,selected?white:'#c5d8ea',jp,1.27,'left',600);
   if(!pick){
    const len=bw-104*k,pos=(v-f.min)/(f.max-f.min),end=xx+len*pos;
    const progress=xx+(end-xx)*(.73+.27*op),high=selected||hot(f.id);
    const col=high?accent:alpha(accent,.81);
    line(xx,y,xx+len,y,white+'47',2.8*k);
    for(let n=0;n<=40;n++){
     const b=xx+len*n/40,z=n%5?3:7;
     line(b,y+6,b,y+6+z,n/40<=pos?accent+'88':light+'44',1.15)
    }
    line(xx,y,progress,y,col,3.5*k);
    glow(progress,y,55,13,accent,high?.51:.19);
    diamond(progress,y,10.5*k,night);diamond(progress,y,10.5*k,high?white:accent,1.9);diamond(progress,y,5.7*k,accent);
    const suffix=f.unit==='%'?'%':'字/秒';
    text(v,r-(suffix==='%'?31:51)*k,y-1,26*k,high?white:accent,mono,0,'right');
    text(suffix,r-2,y,15*k,light,suffix==='%'?mono:jp,.2,'right');
    if(available)hit(f.id,f.label,xx-10,y-h/2,len+20,h,f.id)
   }else{
    const count=f.options.length,step=bw/count;
    for(let i=0;i<count;i++){
     const left=xx+i*step,w=step-5,l=left+w/2,yes=v===i,id=f.id+'-'+i;
     const color=f.id==='theme'?palette[i]||hero.color:accent;
     const b=cut(left,y-21*k,w,42*k,7);
     poly(b,yes?color+'26':hot(id)?color+'18':'#081d318a');
     poly(b,yes?color:hot(id)?white:'#779cc858',yes?1.6:1);
     if(f.id==='theme'&&i>0){
       for(let a=-1;a<=1;a++)poly([[l-9+a*10,y-11],[l-2+a*10,y-11],[l+3+a*10,y+11],[l-4+a*10,y+11]],color)
     }else{
      const en=f.id==='track'||f.options[0]==='OFF'&&count===2;
      text(f.options[i],l,y, (en?17:18)*k,yes?white:light,en?eng:jp,en?.5:1,'center',yes?700:500)
     }
     if(yes)line(left+1,y+21*k,left+w-7,y+21*k,color,2.2);
     if(available)hit(id,f.label+'　'+f.options[i],left,y-h*.47,w,h*.94,f.id,i)
    }
   }
  })
 }
 function controls(){
   const x=m?45:66,w=m?810:640,y=m?902:171;
   const tab=tabs[s.tab];
   nav(x,y,w);heading(x+5,m?1014:269,w-6,tab);
   const first=m?1130:378,last=m?H-215:704,d=(last-first)/4;
   for(let j=0;j<=5;j++)line(x-10,first+d*(j-.5),x+w+3,first+d*(j-.5),white+'2a');
   for(let [j,f] of tab.rows.entries())row(f,j,x,first+j*d,w);
   const k=m?1.2:1,b=m?H-118:802,h=62*k;
   const note=s.noticeAge<1.9?s.notice:s.compare?'保存した設定をプレビュー中':Tune.dirty(s)?'未保存の変更あり':s.tab===1&&s.muted?'音量を調整すると試聴を開始します':'';
   if(note)text(note,x+1,b-25*k,15.5*k,accent,jp,1.1);
   if(s.tab===1)waveform(x+w-160,b-26*k,160,s.muted?0:p.master*p.bgm/3200);
   btn('reset','タブを初期化','reset',x-7,b,191*k,h,0,k*.95);
   btn('compare',s.compare?'調整に戻る':'保存値と比較','compare',x+w*.316,b,w*.316,h,s.compare?2:1,k*.96);
   btn('save',s.compare?'調整値を保存':'設定を保存','save',x+w*.655,b,w*.345,h,2,k)
 }
 let documentFull=false;
 return function draw(state,width,height,fullscreen=false){
   W=width;H=height;s=state;m=H>W;t=s.t;hits=[];
   p=Tune.active(s);accent=Tune.color(s);hero=people[s.i];documentFull=fullscreen;
   c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
   background();instrument();head();
   if(!s.full)controls();
   dialogue();
   if(s.compare){
    const x=m?W-275:W-288,y=m?185:204;
    poly(cut(x,y,212,40,7),accent);text('保存値と比較中',x+106,y+20,18,night,jp,2,'center')
   }
   return hits
 }
}

(async()=>{
 const $=id=>document.getElementById(id),canvas=$('screen'),stage=$('stage'),actions=$('actions');
 const {people,tabs,map,active}=Tune;
 const prefKey='aster.10.harmonics.v1';
 let saved;
 try{saved=JSON.parse(localStorage.getItem(prefKey))}catch{}
 const s=Tune.create(saved,matchMedia('(prefers-reduced-motion: reduce)').matches);
 function say(msg){$('speak').textContent=msg}
 function flash(msg){s.notice=msg;s.noticeAge=0;say(msg)}
 const surface=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 const art={};
 function load(name){
  return new Promise((resolve,reject)=>{
    const pic=new Image();
    pic.onload=()=>{art[name]=pic;resolve()};pic.onerror=()=>reject(new Error(name));pic.src=FILES[name]
  })
 }
 try{
  await Promise.all(people.flatMap(({id})=>[load(id),load(id+'-b').catch(()=>{})]));
 }catch{
  $('loadnote').textContent='プレビュー画像を読み込めませんでした';
  $('retry').hidden=false;$('retry').onclick=()=>location.reload();return
 }
 const fonts=['700 18px Inter','700 92px Barlow','400 16px "DM Mono"'];
 if(document.fonts)await Promise.race([Promise.allSettled(fonts.map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,650))]);
 const draw=makeScene(canvas,art,surface);
 let W,H,resizeNeeded=true;
 function fit(){
  const w=stage.parentElement.clientWidth,h=stage.parentElement.clientHeight;
  const tall=h>w*1.05;
  W=tall?900:1600;H=tall?Tune.K(900*h/w,1700,2080):900;
  const k=Math.min(w/W,h/H),dpr=Math.min(devicePixelRatio||1,2,1.45/k);
  stage.style.width=W*k+'px';stage.style.height=H*k+'px';
  stage.style.setProperty('--thumb',20*k+'px');
  canvas.width=Math.max(1,Math.round(W*k*dpr));canvas.height=Math.max(1,Math.round(H*k*dpr));
  resizeNeeded=false
 }
 const queueResize=()=>{resizeNeeded=true};
 addEventListener('resize',queueResize);
 document.addEventListener('fullscreenchange',queueResize);
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(queueResize).observe(stage.parentElement);
 function expand(){
  try{
   const r=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
   r?.catch(()=>flash('全画面表示を利用できません'))
  }catch{flash('全画面表示を利用できません')}
 }
 // Route music through a gain node where possible, including mobile Safari.
 let ctx,bus,current=-1,lastTone=-1;
 const songs=['reply','night'].map(k=>{
  const a=new Audio();a.preload='none';a.loop=true;a.src=FILES[k];return a
 });
 function audio(){
  const p=active(s);
  if(s.muted||document.hidden){
   songs.forEach(a=>a.pause());return
  }
  if(!ctx){
   try{
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    bus=ctx.createGain();bus.connect(ctx.destination);
    for(const song of songs)ctx.createMediaElementSource(song).connect(bus)
   }catch{bus=null}
  }
  if(ctx?.state==='suspended')ctx.resume().catch(()=>{});
  const v=p.master*p.bgm*.0001;
  if(current!==p.track){songs[current]?.pause();current=p.track}
  const track=songs[current];
  if(bus)bus.gain.setTargetAtTime(v,ctx.currentTime,.025);else track.volume=v;
  if(track.paused)track.play().catch(e=>{
   if(current===p.track&&e.name!=='AbortError'&&!s.muted&&!document.hidden){
    s.muted=true;flash('試聴するには音をオンにしてください')
   }
  })
 }
 function tone(ok=false,soft=false){
  if(!ctx||s.muted||document.hidden)return;
  const t=ctx.currentTime,p=active(s);
  if(soft&&t-lastTone<.075)return;
  lastTone=t;
  const [type,hz,duration]=[['sine',1108,.14],['triangle',554,.1],['sine',739,.47]][p.tone];
  const vol=.12*p.master*p.se*.0001*(soft?.55:1);
  if(!vol)return;
  const notes=ok?[1,1.25,1.5]:[1];
  for(const [i,n] of notes.entries())for(const f of (p.tone===2?[1,2.52]:[1])){
   const a=ctx.createOscillator(),g=ctx.createGain(),b=t+i*.054;
   a.type=type;a.frequency.setValueAtTime(hz*f*n,b);
   if(p.tone===1)a.frequency.linearRampToValueAtTime(hz*1.5*n,b+.05);
   g.gain.setValueAtTime(.00001,b);g.gain.linearRampToValueAtTime(vol/f,b+.005);
   g.gain.exponentialRampToValueAtTime(.00001,b+duration);
   a.connect(g).connect(ctx.destination);a.start(b);a.stop(b+duration+.01)
  }
 }
 function apply(key,value,soft=false){
  Tune.edit(s,key,value);s.noticeAge=5;
  if(s.tab===1)s.muted=false;
  audio();tone(false,soft);changed=true
 }
 function save(){
   let msg='設定を保存しました';
   const value=Tune.save(s);
   try{localStorage.setItem(prefKey,value)}catch{msg='この画面を閉じるまで保持します'}
   flash(msg);window.dispatchEvent(new CustomEvent('aster:config',{detail:JSON.parse(value)}))
 }
 function act(id){
  changed=true;
  if(id==='save')save();
  else if(id==='reset'){Tune.reset(s);flash('このタブを初期値に戻しました')}
  else if(id==='compare'){s.compare=!s.compare;s.noticeAge=5;say(s.compare?'保存値と比較中':'調整中の値に戻りました')}
  else if(id==='mute')s.muted=!s.muted;
  else if(id==='fs')expand();
  else if(id==='replay')Tune.repeat(s);
  else if(id==='pause')s.paused=!s.paused;
  else if(id==='prev'||id==='next')Tune.next(s,id==='prev'?-1:1);
  else if(id==='view')s.full=!s.full;
  else if(id==='line'||id==='advance'){
   if(Tune.revealed(s)<Tune.length(s))s.elapsed=(Tune.length(s)+.001)/active(s).rate;
   else Tune.next(s)
  }
  else if(id.startsWith('tab')){Tune.category(s,Number(id.slice(3)));s.noticeAge=5}
  else if(id.startsWith('person'))Tune.change(s,Number(id.slice(6)));
  audio();tone(id==='save')
 }
 let changed=true,layout='',elements=new Map(),lastSpoken='';
 function select(f){
  const i=tabs[s.tab].rows.indexOf(f);
  if(i>=0&&s.focus!==i){s.focus=i;changed=true}
 }
 function control(h){
  const f=map.get(h.key),slider=f&&!f.options;
  const a=document.createElement(slider?'input':'button');
  if(slider){
   Object.assign(a,{type:'range',min:f.min,max:f.max,step:f.step});
   a.oninput=()=>apply(h.key,a.valueAsNumber,true);
  }else a.onclick=()=>f?apply(h.key,h.choice):act(h.id);
  a.onpointerenter=()=>{s.hot=h.id;changed=true};
  a.onpointerleave=()=>{if(s.hot===h.id)s.hot='';changed=true};
  if(f)a.onfocus=()=>select(f);
  a.id='ui-'+h.id;
  return a
 }
 function sync(hits){
  const sig=[W,H,s.tab,s.full,s.tab===3&&active(s).motion].join('/');
  if(layout!==sig){
   layout=sig;
   const keep=new Set(hits.map(v=>v.id));
   for(let [id,a] of elements)if(!keep.has(id)){a.remove();elements.delete(id)}
   for(let [n,h] of hits.entries()){
    let a=elements.get(h.id);
    if(!a){a=control(h);elements.set(h.id,a)}
    if(actions.children[n]!==a)actions.insertBefore(a,actions.children[n]||null);
    Object.assign(a.style,{left:h.x/W*100+'%',top:h.y/H*100+'%',width:h.w/W*100+'%',height:h.h/H*100+'%'})
   }
  }
  const pref=active(s);
  for(const h of hits){
   const a=elements.get(h.id);
   if(a.getAttribute('aria-label')!==h.label)a.setAttribute('aria-label',h.label);
   const f=map.get(h.key);
   if(f&&!f.options){
    if(a.valueAsNumber!==pref[h.key])a.value=pref[h.key];
    const v=pref[h.key]+f.unit;
    if(a.getAttribute('aria-valuetext')!==v)a.setAttribute('aria-valuetext',v)
   }
   const on=f&&f.options?pref[h.key]===h.choice:h.id.startsWith('tab')?'tab'+s.tab===h.id:
     h.id.startsWith('person')?'person'+s.i===h.id:({compare:s.compare,pause:s.paused,mute:s.muted,view:s.full})[h.id];
   if(on!==undefined&&a.getAttribute('aria-pressed')!==String(on))a.setAttribute('aria-pressed',on)
  }
  const line=people[s.i].name+'　'+Tune.lines(s).join('');
  if(lastSpoken!==line){lastSpoken=line;say(line)}
 }
 stage.addEventListener('pointermove',e=>{
  const b=stage.getBoundingClientRect();
  s.tx=(e.clientX-b.left)/b.width-.5;s.ty=(e.clientY-b.top)/b.height-.5
 });
 stage.addEventListener('pointerleave',()=>{s.tx=s.ty=0});
 addEventListener('keydown',e=>{
  const k=e.key.toLowerCase();
  if(e.altKey||e.isComposing||((e.ctrlKey||e.metaKey)&&k!=='s'))return;
  if((k===' '||k==='enter')&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible'))return;
  const dir=k==='arrowleft'||k==='arrowup'||k==='q'?-1:1;
  if(/^arrow/.test(k)){
    if(s.full)act(dir<0?'prev':'next');
    else{
     const list=tabs[s.tab].rows,n=s.tab===3&&!active(s).motion?1:list.length;
     if(s.focus>=n)s.focus=0;
     if(k==='arrowup'||k==='arrowdown'){
      s.focus=Tune.wrap(s.focus+dir,n);changed=true
     }else{
      const f=list[s.focus];
      apply(f.id,active(s)[f.id]+dir*f.step,true)
     }
     const f=list[s.focus];elements.get(f.options?f.id+'-'+active(s)[f.id]:f.id)?.focus({preventScroll:true})
    }
  }else if(!s.full&&(k==='e'||k==='q'))act('tab'+Tune.wrap(s.tab+dir,4));
  else if(/^[1-3]$/.test(k))act('person'+(Number(k)-1));
  else if(k==='escape'){
   if(s.full)act('view');else if(s.compare)act('compare');else return
  }else{
   const op=({' ': 'pause',enter:'line',h:'view',c:'view',r:'replay',m:'mute',f:'fs',v:'compare',s:'save'})[k];
   if(!op||s.full&&op==='save')return;
   if(!e.repeat)act(op)
  }
  e.preventDefault()
 });
 let last=0;
 document.addEventListener('visibilitychange',()=>{last=0;audio();changed=true});
 function render(now){
  const dt=last?Math.min(.12,(now-last)/1000):0;
  const quiet=s.age>.46&&s.sceneAge>.54&&Tune.revealed(s)===Tune.length(s);
  if(last&&quiet&&!changed&&!resizeNeeded&&dt<.032){requestAnimationFrame(render);return}
  if(resizeNeeded)fit();
  last=now;Tune.tick(s,dt);
  sync(draw(s,W,H,!!document.fullscreenElement));
  changed=false;requestAnimationFrame(render)
 }
 render(performance.now());$('loading').hidden=true;
})();
