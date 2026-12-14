 function viewport(v){
   const d=hero,im=art[d.room],q=S(v,0,.88);
   const x=M(803,0,q),y=M(276,0,q),w=M(683,1600,q),h=M(176,900,q),pts=bevel(x,y,w,h,21*(1-q));
   const srcHeight=im.width*h/w,crop=[.51,.68,.37][fav],sy=(im.height-srcHeight)*crop;
   clip(pts,()=>{
    c.drawImage(im,0,sy,im.width,srcHeight,x,y,w,h);
    a(1-q,()=>{
     box(x,y,w,h,grad(x,0,x+w,0,[0,'#021025db'],[.6,'#0614273a'],[1,'#050f201a']));
     box(x,y,w,h,grad(0,y,0,y+h,[0,'#00061700'],[1,'#05102569']));
     text(d.dock,x+32,y+60,67,white,cond,1);
     text(d.site,x+35,y+116,23,white,jp,2);
     text(d.zone,x+35,y+148,14,d.hue,mono,2.22);
     const u=x+w*.74,b=y+h*.58;
     arc(u,b,5,white,0);arc(u,b,13,d.hue,1.8);plus(u,b,21,d.hue);
     const k=t*.55%1;a(1-k,()=>arc(u,b,15+42*k,d.hue,1.54));flare(u,b,113,d.hue,.82);
     if(fx.hud){
      L(u+15,b-15,u+47,b-47,d.hue);L(u+47,b-47,u+140,b-47,d.hue);
      text('DEST  /  '+d.dock,u+54,b-62,13,white,mono,1.25);
      const z=t*.40%1;box(x+z*w,y,1,h,d.hue+'a0');
      for(let j=0;j<26;j++)box(x+w-8-4*j,y+h-12,1.4,4+(j%5===0?9:0),d.hue)
     }
    })
   });
   a(1-q,()=>path(pts,d.hue+'ab',1.4,true))
 }
 function connect(){
   const c0=hero.hue,o=cam.dolly,v=cam.v;
   const U=O(o,.19,.93),d=cam.panels.find(k=>k.i===fav);
   const x=771+108*(1-U);
   const [lx,ly]=d.coord(.98,.34);
   a(S(o,.2,.63)*(1-S(v,0,.63)),()=>{
    if(fx.hud){
     const wire=[[lx,ly],[lx+26,ly],[x+12,ly-44],[x+94,ly-44]];
     path(wire,c0,1.3);disc(lx,ly,4,c0);flare(lx,ly,87,c0,.72)
    }
    const framing=bevel(x,112,747,705,28);
    poly(framing,grad(x,120,x+660,812,[0,'#07182eeb'],[.4,'#030d20db'],[1,'#051323f4']));
    if(fx.glass)clip(framing,()=>{
      box(x,112,747,703,grad(x-80,0,x+724,420,[0,c0+'1a'],[.52,c0+'05'],[.525,c0+'13'],[1,c0+'01']));
      box(x+3,113,8,695,c0+'1c')
    });
    path(framing,c0+'7a',1.25,true);
    path([[x,195],[x,140],[x+28,112],[x+173,112]],c0,2.5);
    box(x+638,113,98,4,c0);
    a(S(o,.44,.9),()=>at(x-771,0,()=>{
      text('PRIVATE LINK',804,158,17,c0,mono,3.4);
      text(hero.jp,803,219,45,white,jp,3,'left',700);
      if(fx.hud){
       text('CH. '+hero.id,1482,155,14,cold,mono,2,'right');
       for(let j=0;j<51;j++){
        const x=1252+4.6*j,k=(sin(33*t+j*63)+cos(t*14+j*.35)+2)*5;
        const h=2+(p.phase<4.3?1:.24)*k*(.52+sin(PI*j/51));
        box(x,219-h,2.5,2*h,c0)
       }
      }
      if(v===0)viewport(0);
      const lines=Orbital.invitation(fav,p.marks[fav]);
      for(let j=0;j<2;j++){
       const k=S(o,.51+.135*j,.86+.12*j);a(k,()=>text(lines[j],810,507+j*42+6*(1-k),24,white,jp,.56))
      }
      for(let j of [0,1]){
        let hot=p.choice===j;
        const y=605+j*87,b=bevel(804,y,680,71,14);
        poly(b,hot?c0:'#0d2236f1');path(b,hot?white:c0+'a6',1.32,true);
        const fg=hot?black:white;
        text('AB'[j],843,y+35,29,hot?black:c0,cond,0,'center');
        L(874,y+16,874,y+55,hot?black+'72':c0+'52');
        text(hero.choices[j],902,y+35,23,fg,jp,1,'left',600);
        path([[1440,y+27],[1450,y+35],[1440,y+43]],hot?black:c0,1.9);
        if(p.mode==='link'&&p.open>=.92&&p.travel<=.08)hit('choice'+j,b,hero.choices[j])
      }
      text('REPLY    /    02',805,789,13,cold,mono,2);
      text('返事を選んで移動',1486,789,15,cold,jp,2,'right')
    }))
   })
 }
 function destination(){
  const d=hero,v=cam.v,col=d.hue,u=S(v,.14,.9);
  viewport(v);
  const bar=O(v,.24,1);
  a(bar,()=>{
    box(0,0,1600,900,grad(0,0,1600,0,[0,'#030b18ac'],[.33,'#0b0c200e'],[1,'#03071718']));
    box(0,0,1600,900,grad(0,0,0,900,[0,'#04071c9f'],[.19,'#01081700'],[.65,'#01081700'],[1,'#010712e0']))
  });
  const aim=cam.panels.find(k=>k.i===fav).center;
  const eye=M(aim[0],453,u),s=M(.625,.774,u);
  const elapsed=p.phase-(p.fx.camera?1.316:.329);
  const smile=p.mode==='arrive'?B(elapsed,.29,1,1.77,2.13)+B(elapsed,3.98,4.5,5.02,5.62):0;
  const speak=elapsed>0&&elapsed<4.9?K(.3+.4*sin(t*24)+.15*cos(t*34)):0;
  a(S(v,.18,.74),()=>person(fav,eye,90-38*u+(fx.face?3*sin(1.35*t):0),s,smile,speak));
  const z=O(v,.56,1);
  a(z,()=>at(0,65*(1-z),()=>{
    box(0,553,1600,348,grad(0,553,0,900,[0,'#01051000'],[.55,'#000812d4'],[1,'#010612fa']));
    const x=760;
    box(x,589,67,3,col);L(x+67,590,1492,590,col+'91');
    glow(x+90,719,702,318,'#0a1831',.26);
    poly(bevel(x-24,590,785,260,15),grad(745,680,1517,624,[0,'#030c1ad7'],[.7,'#030b18b0'],[1,'#020b184d']));
    text(d.jp,x+8,642,31,col,jp,3,'left',700);
    text(d.id+'    /    '+d.zone,1487,640,15,col,mono,2,'right');
    const lines=d.replies[p.choice];
    for(let j=0;j<2;j++){
     const alpha=j===0?1:S(elapsed,1.5,1.97);
     a(alpha,()=>text(lines[j],x+7,706+j*47+5*(1-alpha),26,white,jp,.4))
    }
    if(!options.film&&!options.auto){
     let button=bevel(1234,789,264,56,13);
     poly(button,options.hover==='home'?col+'65':col+'16');path(button,col+'cd',1.35,true);
     text('待ち合わせに戻る',1367,817,19,white,jp,2,'center',600);
     hit('home',button,'待ち合わせに戻る')
    }
    if(fx.hud){
     text('05:00     /     '+d.dock,75,753,16,col,mono,2.4);
     text(d.site,73,806,35,white,jp,4,'left',700);
     L(74,845,513,845,grad(74,845,513,845,[0,col],[1,col+'00']))
    }
  }));
  const light=sin(PI*v)**4;
  glow(833,399,1210,940,col,.56*light);flare(780,466,1546,col,light)
 }
