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
