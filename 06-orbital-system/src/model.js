/* ORBITAL SYSTEM. Positions in deck metres. The same projection drives rendering and picking. */
const Orbital=(()=>{
 const {abs,cos,sin,PI,exp,min,max,round}=Math,TAU=PI*2,R=4.35;
 const K=(v,a=0,b=1)=>max(a,min(b,v)),M=(a,b,v)=>a+(b-a)*v;
 const S=(v,a=0,b=1)=>{const t=K((v-a)/(b-a));return t*t*(3-2*t)};
 const O=(v,a=0,b=1)=>1-(1-K((v-a)/(b-a)))**4;
 const band=(t,a,b,c,d)=>S(t,a,b)*(1-S(t,c,d));
 const wrap=i=>(i%3+3)%3;
 const crew=[
  {key:'reika',jp:'星宮 礼華',name:'REIKA',en:'REIKA HOSHIMIYA',role:'艦隊指揮官',job:'COMMAND',id:'C–01',hue:'#ff86ae',tint:'#4e193a',site:'艦橋ラウンジ',zone:'BRIDGE LOUNGE',room:'lounge',dock:'A1',
   contact:['あなたの分も、コーヒーを淹れたわ。','今朝は、どちらの席がいい？'],
   again:[['あなたの隣、私の席にしておいたわ。','……もう一度、そうしてほしいって言って？'],['今日は、私から目を逸らしたりしないわ。','それとも、今朝は隣に座ってみる？']],
   choices:['礼華の隣に座りたい','向かいで、顔を見ながら話したい'],
   replies:[['……私の椅子を少し、そちらに寄せてもいい？','ほら、窓に映る私たち。思ったより、お似合いね。'],['それなら、私が先に目を逸らしたら負けね。','……ずるいわ。そんな顔で笑うなんて。']],
   end:['肩を並べて飲むコーヒー','窓辺のにらめっこ']},
  {key:'mio',jp:'水瀬 澪',name:'MIO',en:'MIO MINASE',role:'通信技師',job:'SIGNALS',id:'S–07',hue:'#78edff',tint:'#073b59',site:'第七観測窓',zone:'OBSERVATORY',room:'bay',dock:'B7',
   contact:['あの鈴の音、今朝も二回、聞こえたんです。','ここからなら、灯台の光も一緒に見られますよ。'],
   again:[['長いコード、見つけたんですけど……。','やっぱり、昨日の短いのでいいですか？'],['灯台、私たちの合図を覚えたみたい。','ほら、こっちが鳴らす前に、もう二回。']],
   choices:['片方のイヤホン、貸してくれる？','今度はこっちから、返事をしよう'],
   replies:[['あ、コード、短いですね。もう少しこっちに……。','……三つ目の音は、私の心臓です。たぶん。'],['一回、二回。……あっ、見ました？','灯台も二回、光りました。私たちに、ですよね。']],
   end:['ふたりで聴いた三つ目の音','灯台からの返事']},
  {key:'sera',jp:'セラ・ヴァレン',name:'SERA',en:'SERA VALEN',role:'テストパイロット',job:'FLIGHT',id:'F–12',hue:'#ffb765',tint:'#582715',site:'第十二格納庫',zone:'HANGAR TWELVE',room:'hangar',dock:'C2',
   contact:['おかえりって言ってくれるんでしょ？','格納庫、もうすぐ天井が開くよ。急いで！'],
   again:[['あのさ。着陸して、一番に思ったんだ。','また、あんたの「おかえり」が聞けるって。'],['今日は毛布も持ってきたよ。一枚だけ。','……二枚あったら、離れて座っちゃうじゃん。']],
   choices:['おかえり、セラ。迎えに来たよ','特等席、ちゃんと空けてある？'],
   replies:[['……ただいま。あれ、あたし、変な顔してる？','その一言で、やっと帰ってきたって感じ。'],['ほら、ここ。あたしのジャケット、半分貸したげる。','眩しいね。……あとちょっと、このままでいよっか。']],
   end:['ただいまと言える場所','格納庫の特等席']}
 ];
 const invitation=(i,n)=>crew[i].again[n]||crew[i].contact;
 const defaults=()=>({spatial:true,camera:true,glass:true,mirror:true,glow:true,face:true,hud:true});
 const validLog=x=>Array.from({length:3},(_,i)=>[0,1].includes(x?.[i])?x[i]:-1);
 function fresh(log){
  return {t:0,focus:1,orbit:1,speed:0,phase:0,mode:'select',choice:0,travel:0,open:0,marks:validLog(log),px:0,py:0,drag:false,fx:defaults()}
 }
 function target(p){return wrap(p.focus)}
 function update(p,dt){
  const n=wrap(round(p.orbit));p.t+=dt;p.phase+=dt;
  // Exact integration of a critically damped spring. Re-target without resetting velocity.
  if(!p.drag){
   const w=p.fx.camera?8.8:62,d=p.orbit-p.focus,v=p.speed+w*d,e=exp(-dt*w);
   p.orbit=p.focus+(d+v*dt)*e;p.speed=(p.speed-w*v*dt)*e
  }
  if(abs(p.orbit-p.focus)<.0002&&abs(p.speed)<.007&&!p.drag){p.orbit=p.focus;p.speed=0}
  const rate=(p.fx.camera?1:4)*dt;
  if(p.mode==='select'){
   p.open=K(p.open-rate*1.07);p.travel=K(p.travel-rate*1.5)
  }else{
   p.open=K(p.open+rate*.91);
   if(p.mode==='arrive'){
    p.travel=K(p.travel+rate*.76);
    if(p.travel===1)p.marks[target(p)]=p.choice
   }else p.travel=K(p.travel-rate*1.47)
  }
  return n!==wrap(round(p.orbit))
 }
 function step(p,dir){
  if(p.mode!=='select'||p.open>.1)return false;
  p.focus+=dir;p.phase=0;p.drag=false;return true
 }
 function pick(p,i){
  if(!Number.isInteger(i)||i<0||i>2)return false;
  const d=wrap(i-target(p));return d===0?enter(p):step(p,d===1?1:-1)
 }
 function enter(p){
  if(p.mode==='select'&&!p.drag&&p.open<.09){
   p.mode='link';p.phase=0;p.choice=p.marks[target(p)]===1?1:0;return true
  }
  if(p.mode==='link')return reply(p,p.choice);
  if(p.mode==='arrive'&&p.travel===1)return back(p,true);
  return false
 }
 function reply(p,i){
  if(p.mode!=='link'||p.open<.92||p.travel>.08||!(i===0||i===1))return false;
  p.choice=i;p.mode='arrive';p.phase=0;return true
 }
 function back(p,home=false){
  if(p.mode==='select')return false;
  p.mode=p.mode==='arrive'&&!home?'link':'select';p.phase=0;return true
 }
 function camera(p){
  const dolly=S(p.open,0,1),v=S(p.travel,.06,1),motion=p.fx.camera?1:0;
  const sway=motion*(1-v),x=1.706*dolly-.57*v+sway*(p.px*.245+.044*sin(p.t*.68)),z=17.2-3.26*dolly-1.42*v+motion*(.07*cos(p.t*.52)+1.16*(1-S(p.t,0,1.4)));
  const y=2.078-.186*dolly-.29*v+sway*(p.py*.14+.025*sin(p.t*.8));
  const ang=sway*(p.px*-.012+.024*sin(dolly*PI));
  const ca=cos(ang),sa=sin(ang),F=2320,cy=343+13*dolly;
  function project(X,Y,Z){
   let dx=X-x,dz=z-Z,q=F/max(.05,dz*ca+dx*sa);
   return [800+(dx*ca-dz*sa)*q,cy+(y-Y)*q,q]
  }
  function panel(i){
   let a=(i-p.orbit)*TAU/3,c=cos(a),s=sin(a);
   const fade=S(c,-.5,1),active=S(c,.04,.99);
   let X=R*s,Z=R*c;
   if(!p.fx.spatial){
     X=2.63*s/.866;Z=4.18-(1-fade)*.7
   }
   const moving=i===target(p),q=moving?dolly:0,d=moving?v:0;
   const yaw=(p.fx.spatial?-.61*s:0)-q*.082;
   const k=p.fx.spatial?1+.046*(1-fade):.83+.17*fade;
   const h=.115+.048*fade+.048*sin(i*2.7+p.t*1.36)*motion+.08*(1-active)-.09*q-.33*d;
   const W=k*(2.42+.13*q),H=k*(3.13-.32*q);
   const coord=(u,w,b=0,reflection=false)=>{
     const left=(u-.5)*W;
     return project(X+left*cos(yaw)+b*sin(yaw),(reflection?-1:1)*(h+H*(1-w)),Z-left*sin(yaw)+b*cos(yaw))
   };
   const alpha=(moving?1:1-S(dolly,.05,.65))*(1-d);
   return {i,X,Z,W,H,h,alpha,c,fade,active,q,d,coord,center:coord(.5,.5),corners:[coord(0,0),coord(1,0),coord(1,1),coord(0,1)]}
  }
  const panels=[0,1,2].map(panel).sort((a,b)=>a.Z-b.Z);
  return {x,y,z,ang,dolly,v,project,panels}
 }
 function inside(points,x,y){
   let flag=false;
   for(let i=0,j=points.length-1;i<points.length;j=i++){
    let a=points[i],b=points[j];
    if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])flag=!flag
   }return flag
 }
 return {TAU,K,M,S,O,band,wrap,crew,invitation,validLog,defaults,fresh,target,update,step,pick,enter,reply,back,camera,inside}
})();
