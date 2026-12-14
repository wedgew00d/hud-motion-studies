 function badge(x,y,s,col){
  at(x,y,()=>{
    star(0,0,25,col);arc(0,0,16,col,1.3,2.9,6.1);arc(0,0,16,col,1.3,.3,1.66);
    save(()=>{c.rotate(-.52);c.beginPath();c.ellipse(0,0,29,5,0,.26,6.48);c.strokeStyle=col;c.lineWidth=1.72;c.stroke()});
    disc(21,-15,2.7,white)
  },s)
 }
 function header(){
  const q=cam.dolly,v=cam.v,col=hero.hue;
  box(0,0,1600,154,grad(0,0,0,154,[0,'#010616a8'],[1,'#01091500']));
  a(1-S(q,0,.43),()=>{
   badge(82,68,1.28,white);text('ORBITAL SYSTEM',134,53,34,white,cond,2.1);
   text('06     /     R E N D E Z V O U S',136,88,13,ice,mono,1.1);
   if(fx.hud){
    const w=90;L(540,68,628,68,'#87ceec66');L(972,68,1060,68,'#87ceec66');
    for(let i=0;i<12;i++)for(let side of [-1,1])box(800+side*(177+i*8),66-i%5,1.12,i%5+2,ice+'88');
    text('待  ち  合  わ  せ',800,66,22,white,jp,4,'center',600)
   }
  });
  if(q>.01)a(S(q,.35,.82),()=>{
   const pts=bevel(41,33,182,59,11);
   poly(pts,'#061422d9');path(pts,col+'ae',1.1,true);
   path([[84,50],[72,62],[84,74]],col,2.3);text('戻る',108,62,21,white,jp,3);
   text('BACK',167,63,12,col,mono,1);
   hit('back',pts,'戻る');
  });
  if(options.film)text('ASTER    /    06',1541,64,16,cold,mono,2.2,'right');
  if(fx.hud){
   const n=v>.67?'05 : 00':'04 : 53';text('SHIP TIME',1201,64,13,cold,mono,2,'right');
   text(n,1230,62,29,white,cond,2);
   L(1316,43,1316,81,'#a4c7ec66')
  }
 }
 function control(x,kind){
  const co=options.hover===kind?white:ice;
  at(x,65,()=>{
   const center=kind==='enter';if(center)return;
   if(kind==='sound'){
    for(let i=-2;i<3;i++){let z=options.sound?5+10*abs(sin(t*4+2*i)):2+(i===0?2:0);L(i*6,z,i*6,-z,co,2.7)}
    if(!options.sound)L(-12,11,12,-11,white,1.85)
   }
   if(kind==='settings'){
    for(let i=0;i<3;i++){
     const u=i===1?6:-5,y=-11+11*i;
     L(-14,y,u-5,y,white,1.6);L(u+5,y,14,y,white,1.6);arc(u,y,3.8,co,1.7)
    }
   }
   if(kind==='full')for(let j of [1,-1])for(let i of [1,-1])path([[6*i,13*j],[13*i,13*j],[13*i,6*j]],white,1.85);
  });
  hit(kind,rect(x-33,24,66,82),{sound:'音',settings:'演出設定',full:'全画面'}[kind])
 }
 function nav(){
   const col=hero.hue,pulse=.5+.5*sin(t*2.14);
   box(0,744,1600,157,grad(0,744,0,900,[0,'#03071800'],[.66,'#020912be'],[1,'#010710ed']));
   const pts=bevel(636,777,328,67,15);
   poly(pts,'#031521f1');poly(pts,grad(636,777,946,842,[0,col+'3a'],[.68,col+'0e'],[1,col+'39']));
   a(options.hover==='enter'?.25:.05*pulse,()=>poly(pts,col));
   path(pts,col,1.8,true);L(663,777,776,777,white,2);L(805,844,925,844,col,2);
   for(let j=0;j<3;j++)arc(685,812,(j+1)*6,col,1.7,-.91,.91);
   disc(685,812,2.4,white);
   text('通信を開く',736,810,24,white,jp,3.45,'left',650);
   path([[905,802],[914,811],[905,820]],col,2);
   hit('enter',pts,'通信を開く');
   for(let s of [-1,1]){
    const x=800+s*236,y=810;
    const b=bevel(x-38,y-34,76,68,11),name=s<0?'left':'right';
    poly(b,'#061524bd');path(b,options.hover===name?white:ice+'83',1.3,true);
    path([[x-s*6,y-13],[x+s*7,y],[x-s*6,y+13]],white,2.5);hit(name,b,s<0?'前の人':'次の人')
   }
   if(fx.hud){
    text('CREW   /   LINK',57,788,16,ice,mono,2.4);text('0'+(fav+1),56,837,54,white,cond,2.6);
    text('/   03',126,849,17,cold,mono,1.4);L(204,841,360,841,'#78aecc7a');
    for(let i=0;i<3;i++){box(204+i*54,838,47,4,i===fav?col:'#3a566b')}
    if(options.film||options.auto)text('相手を選択',1552,801,18,white,jp,2.6,'right');
    else{
     let d=bevel(1352,760,198,55,10);poly(d,options.hover==='demo'?'#174656dd':'#071725ce');path(d,ice+'91',1,true);
     poly([[1374,778],[1388,787],[1374,796]],col);text('自動上映',1402,788,18,white,jp,1.5);text('P',1530,788,16,col,mono,0,'right');hit('demo',d,'自動上映')
    }
    text('DRAG    /    TAP    /    ←   →',1552,839,14,cold,mono,1.5,'right')
   }
   for(let i=0;i<3;i++){let m=800+31*(i-1);if(i===fav)star(m,872,8,col);else disc(m,872,2.5,'#adbfc9')}
 }
 function particles(back){
  if(!fx.glow)return;
  a(.74,()=>{
   for(let i=back?0:148;i<(back?148:270);i++){
    let [b,d,r,z]=motes[i],depth=back?-3:6+z*3;
    const y=(d*5+t*(.025+.061*z))%5,pt=cam.project((b-.5)*(back?18:8)+.19*sin(t*.4+i),y,depth);
    if(pt[0]<0||pt[0]>1600||pt[1]<0||pt[1]>900)continue;
    const v=(.36+.31*sin(t+i))*sin(y/5*PI),rad=r*r*(back?1.54:2.18)+.25;
    if(v<.12)continue;
    a(v,()=>{disc(pt[0],pt[1],rad,i%4===0?gold:ice);if(z>.86)glow(pt[0],pt[1],rad*7,rad*7,hero.hue,.55)})
   }
  },'lighter')
 }
 function plan(){
   at(cam.v>.42?1208:21,128,()=>{
    const scale=12.2,x=176,y=99,P=(X,Z)=>[x+scale*X,y+scale*Z];
    const b=bevel(0,0,352,396,17);poly(b,'#020b18f4');path(b,ice+'85',1,true);
    text('TOP VIEW',18,25,17,white,mono,1.5);text('D  /  OFF',329,25,12,ice,mono,1.5,'right');
    const o=P(cam.x,cam.z),u=1600/2/2320,z=cam.z+4.35;
    let tri=[o,P(cam.x+z*(cam.ang-u),-4.35),P(cam.x+z*(cam.ang+u),-4.35)];
    poly(tri,'#395d782d');path(tri,ice+'87',1,true);
    for(let i=-4;i<=4;i++){
      const n=P(i,0);L(n[0],y-4,n[0],y+4,ice+'6f')
    }
    arc(x,y,scale*4.35,'#435975',1.24);plus(x,y,6,ice);
    for(let F of cam.panels){
      const [X,Z]=P(F.X,F.Z),h=crew[F.i];L(X-14,Z,X+14,Z,h.hue,3);
      disc(X,Z,4,h.hue);
      text(h.name,X+(X>=x?22:-22),Z,13,h.hue,mono,.8,X>=x?'left':'right')
    }
    poly([[o[0],o[1]-8],[o[0]-9,o[1]+8],[o[0]+9,o[1]+8]],gold);
    text('CAM',o[0]+19,o[1]+5,13,gold);
    const surf=cam.panels.find(k=>k.i===fav);
    text('ΔZ     '+(cam.z-surf.Z).toFixed(2)+' m',18,350,15,cold);
    text('SCALE  '+(surf.center[2]/180.55).toFixed(3)+' ×',18,376,15,cold);
    text((options.rate||0)+' FPS',326,350,15,hero.hue,mono,0,'right');
    text(canvas.width+' × '+canvas.height,326,376,15,white,mono,0,'right')
   },cam.v>.42?1:1-.355*cam.dolly)
 }
