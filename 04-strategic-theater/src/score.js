/* STRATEGIC THEATER   04    All distances are internal chart units. */
const Theater=(()=>{
 const {mix,smooth:S,clamp:K,out:O,band:B}=Motion;
 const R=1800,W=1600,H=900,F=1260, length=36, decision=24;
 const chapters=[['01','ORBIT','全球',0,2.65],['02','STRAIT','海峡',5.3,11.4],['03','HARBOR','港湾',15.6,22.6],['04','RELAY','中継',24,30.95]];
 const sites=[[-3.43,-.49,.09],[2.7,-2.08,.12]];
 // Anchors on the pier, headlands and urban blocks, checked against the coast field.
 const shelters=[[1.46,-2.3],[3.77,-2.33],[2.39,.86],[5.66,.24],[.36,.37],[5.34,-4.35],
   [1.72,1.65],[3.52,1.85],[5.89,1.78],[6.52,-2.75],[4.56,2.57],[-1.77,.68]];
 const branches=[
  {id:'A',jp:'西埠頭の船灯',en:'WEST PIER',tag:'PIER   07',result:'避難船を発見',desc:'セラが船からの応答を確認。乗員48人の現在地を共有した。',metric:'48',unit:'PEOPLE LOCATED',who:2},
  {id:'B',jp:'東側の非常回線',en:'EAST RELAY',tag:'NODE   12',result:'非常回線が復旧',desc:'澪が中継局を再接続。市内12か所の避難所が通信圏に戻った。',metric:'12',unit:'SHELTERS ONLINE',who:1}];
 const cast=[['REIKA','HOSHIMIYA','星宮 礼華','艦隊指揮官','reika'],['MIO','MINASE','水瀬 澪','通信技師','mio'],['SERA','VALEN','セラ・ヴァレン','テストパイロット','sera']];
 const lines=[
  [0,4.86,0,'夜明けまで、あと七分。','アステルからの定時連絡が途絶えたわ。'],
  [5.08,9.37,0,'最後に受信したのは、この海峡の南岸。','灯台の識別信号、Ａ０７よ。'],
  [9.53,14.46,1,'赤い帯は磁気嵐です。','このままだと、湾全体が通信圏から外れます。'],
  [14.72,19.36,2,'こちらセラ、灯台が見えた！','……待って。海のほうでも、何か光ったよ。'],
  [19.58,24.0,0,'西埠頭の船灯と、東の非常回線。','中継機は一機よ。どちらを先につなぐ？']
 ];
 const tail=[
  [[24,27.7,2,'西に回るね。……ほら、また光った。','こっちの灯りに合わせてる！'],[27.8,32.18,2,'応答あり！　避難船に四十八人。','大丈夫、みんな無事だよ。'],[32.25,36,0,'座標を受け取ったわ。','船の明かり、もう消していいと伝えて。']],
  [[24,27.7,1,'東の中継局につなぎます。','一か所、二か所……まだ増えています。'],[27.8,32.18,1,'十二の避難所、すべて応答あり。','今、海のほうからも呼びかけが！'],[32.25,36,0,'これで街の声が聞こえる。','次は、あの小さな光を迎えに行きましょう。']]
 ];
 function caption(t,b=0){
   const a=t<decision?lines:tail[b];return a.find(x=>t>=x[0]&&t<x[1])||a.filter(x=>t>=x[0]).at(-1)||a[0]
 }
 function sample(time,b=0,manual=null){
   let t=K(time,0,length),m=S(t,4.03,8.82),z=S(t,14.49,19.54),q=S(t,24,30.6),y=S(t,31.55,35.98),focus=sites[b];
   const ln=Math.log;
   let d=Math.exp(mix(mix(ln(4520)-.024*t,ln(237)-.049*(t-9),m),ln(15.4)-.042*(t-19)-q*.115+y*1.19,z));
   let el=mix(mix(1.325-.032*t,.71-.031*(t-9),m),.54+.065*Math.sin(t*.39)+q*.17+y*.22,z);
   let turn=mix(mix(-.61+.118*t,.18+.064*(t-9),m),-.63+.128*(t-20)-(b?.82:.32)*q-.49*y,z);
   let cx=-.035*d*(1-z)+focus[0]*q*(1-y*.87),cy=-.095*d*m*(1-z)-1.22*z+q*(focus[1]+1.22)*(1-y*.71);
   if(manual){turn+=manual.yaw;el=K(el+manual.pitch,.31,1.55);d*=Math.exp(manual.log);cx+=manual.x||0;cy+=manual.y||0}
   const az=Math.cos(turn),ax=Math.sin(turn),ce=Math.cos(el),se=Math.sin(el);
   const rt=[az,ax,0],up=[-ax*se,az*se,ce],eye=[ax*ce,-az*ce,se];
   const px=715+32*Math.sin(t*.25)-39*z,py=mix(375,439,m)+z*4-23*q;
   const cam=[cx+eye[0]*d,cy+eye[1]*d,eye[2]*d];
   const point=(x,y,h=0)=>{
     const r=R+h,c=r*Math.cos(y/R);
     return [c*Math.sin(x/R),r*Math.sin(y/R),h-2*r*(Math.sin(y/R*.5)**2+Math.cos(y/R)*Math.sin(x/R*.5)**2)]
   };
   function project(x,y,h=0){
     const a=point(x,y,h),dx=a[0]-cam[0],dy=a[1]-cam[1],dz=a[2]-cam[2],depth=-(dx*eye[0]+dy*eye[1]+dz*eye[2]);
     const scale=F/Math.max(1e-4,depth);
     return [px+scale*(dx*rt[0]+dy*rt[1]),py-scale*(dx*up[0]+dy*up[1]+dz*up[2]),scale,depth]
   }
   let c=chapters.filter(k=>k[3]<=t).length-1;
   const city=1-S(d,16,48),swell=S(t,7.1,11.7),front=62+18*S(t,9.1,16.2)+7*S(t,16,27);
   return {t,b,d,el,turn,cam,rt,up,eye,px,py,project,point,city,swell,front,chapter:c,hero:caption(t,b)[2],line:caption(t,b),q}
 }
 return {R,W,H,F,length,decision,chapters,sites,shelters,cast,branches,caption,sample}
})();
