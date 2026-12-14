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
