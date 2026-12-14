 // ASTER / collected frames and recordings share the same browsing controls.
 function drawAlbum(h){
   const b=h.album,list=b.cards,idx=b.index,row=list[idx],memory=b.kind==='memory',isGrid=b.view==='grid';
   const colFor=r=>r.person===3?gold:cast[r.person].color;
   const col=colFor(row),pad=m?38:62,opened=list.filter(u=>u.open).length;
   t=h.time;age=b.age;
   const sweep=fx.motion&&fx.kinetic?S(b.age,0,.39):1;
   const backLabel=b.back==='title'?'タイトルへ':b.back==='game'?'結末へ':'メニューへ';
   function toolbar(label){
    const y=m?70:57;
    rect(0,0,W,y*2.3,grad(0,0,0,y*2.3,[0,'#020818fd'],[1,'#03091500']));
    emblem(pad+25,y,m?1.12:.97);
    txt(label,pad+76,y,m?45:42,white,bar,4.6);
    const sub=memory?'回想モード':'CGギャラリー';
    if(!m)txt(sub,428,y+4,21,col,jp,3);
    button('return',backLabel,W-pad-(m?207:188),y-(m?41:30),m?207:188,m?82:60,false,ice);
    button('layout',isGrid?'個別表示':'一覧表示',W-pad-(m?427:398),y-(m?41:30),m?205:189,m?82:60,true,col);
    line(pad,y*2,W-pad,y*2,white+'46');flare(pad+245,y*2,162,col,.72);
   }
   function tile(r,j,x,y,w,height,large){
    const id='item'+j,active=j===idx,lit=active||hot===id,ink2=colFor(r);
    const pts=bevel(x,y,w,height,m?16:13),k=r.person;
    clip(pts,()=>{
      rect(x,y,w,height,'#0a1730');
      if(r.open){
       const image=art[r.art],eye=k===3?memory?[.66,.26]:[.50,.27]:cast[k].eye;
       const zoom=max(w/image.width,height/image.height)*(k===3?1:large?1.25:1.59);
       const iw=image.width*zoom,ih=image.height*zoom;
       c.drawImage(image,x+K(w*.5-iw*eye[0],w-iw,0),y+K(height*.34-ih*eye[1],height-ih,0),iw,ih)
      }else{
       if(k!==3)a(.45,()=>portrait(k,x,y,w,height,1.12));
       else a(.58,()=>dial(x+w*.5,y+height*.5,120,gold));
       rect(x,y,w,height,ink2+'17');
       for(let d=0;d<height;d+=5)rect(x,y+d,w,1,ink+'8e');
       const u=x+w/2,v=y+height*.41;
       dot(u,v,large?35:20,'#020919bc');
       diamond(u,v,large?21:12,ink2,2);diamond(u,v,4,ink2)
      }
      rect(x,y,w,height,grad(0,y,0,y+height,[0,ink+'3d'],[.37,ink+'00'],[.76,ink+'9e'],[1,ink+'fd']));
      if(large&&r.open)rect(x,y,w,50,grad(0,y,0,y+50,[0,ink+'d2'],[1,ink+'00']));
      if(!lit&&!large)rect(x,y,w,height,ink+'4a');
      const label=j===6?'EX':num(j+1);
      path([[x,y],[x+78,y],[x+61,y+39],[x,y+39]],lit?ink2:'#031026ee');
      txt(label,x+32,y+20,21,lit?ink:ink2,mono,1,'center');
      if(large){
       txt(r.name,x+22,y+height-(m?46:42),m?30:26,white,serif,2);
       txt(r.open?(memory?'REPLAY':'VIEW'):'LOCKED',x+w-18,y+24,m?19:16,ink2,mono,1.4,'right');
       if(memory&&j<6)txt(j%2?'B':'A',x+w-28,y+height-37,25,ink2,bar,1,'right')
      }else if(!m||list.length===4){
       txt(r.name,x+w*.5,y+height-23,m?20:18,white,jp,.6,'center')
      }else if(j<6)txt(j%2?'B':'A',x+w*.5,y+height-22,25,ink2,mono,1,'center');
      if(active&&sweep<1){
       const px=x+sweep*w;
       rect(px-44,y,44,height,grad(px-44,0,px,0,[0,ink2+'00'],[1,ink2+'a5']));line(px,y,px,y+height,white,2)
      }
    });
    path(pts,lit?ink2:ink2+'6b',lit?2.6:1.4,true);
    if(active){line(x,y+height+6,x+w-16,y+height+6,ink2,2);flare(x+w*.48,y+height+6,114,ink2,.87)}
    hit(id,(j===6?'特別回想':num(j+1))+'　'+r.name+(r.open?'':'　未解放'),x,y,w,height)
   }
   if(b.view==='replay'){
    // Temporarily use the actor camera and the dialogue panel. No tick or save of this proxy.
    n=b.lines[b.line];s={...s,path:[n.id||E.start],skip:false,auto:b.auto,seen:999,age,over:false};
    hue=palette[fx.theme]||cast[n.who].color;
    shot();panel();
    const top=m?66:54;
    rect(0,0,W,top*3,grad(0,0,0,top*3,[0,'#010816ef'],[1,'#02091800']));
    txt(idx===6?'05:01   /   EXTRA':'REPLAY    /    '+num(idx+1),pad,top-12,m?24:18,col,mono,3.3);
    txt(row.name,pad,top+30,m?34:27,white,serif,2.5);
    button('return','回想を閉じる',W-pad-246,top-(m?33:26),246,m?86:60,false,col);
    const y=H-(m?116:79),hh=m?85:59;
    button('prev','前の台詞',pad,y,m?184:167,hh,false,col);
    if(fx.auto)button('autoPlay',b.auto?'自動中':'自動',pad+(m?200:183),y,m?141:128,hh,b.auto,col);
    txt(num(b.line+1)+' / '+num(b.lines.length),m?485:X,y+hh/2,m?24:20,col,mono,1.8,'center');
    const caption=b.line+1===b.lines.length?'回想を終える':'次の台詞';
    button('next',caption,W-pad-(m?231:214),y,m?231:214,hh,true,col);
    hit('play','回想を進める',0,top*2.1,W,y-top*2.1);
    return
   }
   if(b.view==='photo'){
    const pic=art[row.art],scale=min(W/pic.width,H/pic.height)*[1,1.75,2.75][b.zoom||0];
    const w=pic.width*scale,hh=pic.height*scale;
    const cx=max(0,w-W),cy=max(0,hh-H);
    rect(0,0,W,H,ink);
    c.drawImage(pic,(W-w)*.5-cx*K(h.px*1.45,-.5,.5),(H-hh)*.5-cy*K(h.py*1.45,-.5,.5),w,hh);
    if(b.hidden){hit('clean','操作を表示',0,0,W,H);return}
    const y=H-(m?136:99),bh=m?93:65;
    rect(0,y-115,W,H-y+115,grad(0,y-115,0,H,[0,ink+'00'],[1,ink+'ef']));
    const names=[['prev','‹ 前へ'],['zoom',['全体','175%','275%'][b.zoom||0]],['clean','非表示'],['next','次へ ›'],['return','戻る']];
    const bw=m?153:184,step=bw+16;
    for(const [j,[key,label]] of names.entries())button(key,label,X+(j-2)*step-bw/2,y,bw,bh,j===4,col);
    if(!m)txt(row.name,pad,y+bh/2,24,white,serif,2);
    hit('play','操作を隠す',0,0,W,y);
    return
   }
   rect(0,0,W,H,ink);
   if(isGrid){
     cover('deck',X,Y,.5,.5,1.06,.7);rect(0,0,W,H,'#030b1ed9');
     a(.36,()=>dial(W-192,H*.52,m?362:433,col));
     const cols=m?2:memory?3:2,rows=memory?(m?4:3):2;
     b.cols=cols;
     const y=m?211:165,bt=H-(m?175:127),gap=m?22:23;
     const w=(W-pad*2-gap*(cols-1))/cols,hh=(bt-y-gap*(rows-1))/rows;
     list.forEach((r,j)=>{
       const k=floor(j/cols),xx=pad+(j%cols)*(w+gap),yy=y+k*(hh+gap);
       tile(r,j,xx,yy,j===6?W-pad*2:w,hh,true);
     })
   }else{
     const i=row.person,solo=i!==3;
     if(row.open){
      const eye=solo?cast[i].eye:memory?[.66,.26]:[.51,.28];
      cover(row.art,m?X:1069,m?H*.238:266,...eye,(m?1.005:1.19)+.04*(1-sweep)+.008*sin(t*.42),0)
     }else{
      cover(solo?routes[i].bg:'deck',X,Y,.52,.48,1.03,.9);
      rect(0,0,W,H,'#010a1d89');
      light(m?X:1082,296,750,748,col,.32);
      if(solo)actor(i,m?X:1082,m?H*.271:295,m?1.01:1.13,1,0);
      else a(.8,()=>dial(m?X:1082,m?H*.276:357,m?210:234,col))
     }
     if(!m)rect(0,0,W,H,grad(0,0,W,0,[0,'#040c1dfc'],[.209,'#051024df'],[.38,'#04122b94'],[.61,'#02091700']));
     const y=m?H-334:H-264,th=m?139:154,anchor=m?y-490:171;
     rect(0,0,W,H,grad(0,0,0,H,[0,ink+'00'],[m?.31:.45,ink+'00'],[m?.55:.77,'#020a1bed'],[1,'#020818']));
     a(.34,()=>dial(pad+129,anchor+145,m?226:242,col));
     const lead=idx===6?'05:01  /  SPECIAL':(memory?'RECORD  ':'FRAME  ')+num(idx+1)+'   /   '+(solo?'04:59':'05:00');
     txt(lead,pad+7,anchor+31,m?26:20,col,mono,3);
     line(pad+6,anchor+66,pad+(m?670:551),anchor+66,col+'86');
     star(pad+9,anchor+66,8,col);flare(pad+54+284*sweep,anchor+66,110,col,.6);
     title(row.name,pad+2,anchor+(m?144:131),m?62:50,white,serif,4,600,b.age+.07);
     txt(solo?cast[i].en:'A S T E R    /    E N S E M B L E',pad+6,anchor+(m?218:194),m?28:21,col,bar,4);
     const str=row.open?row.line:row.hint;
     txt(str,pad+6,anchor+(m?294:253),m?33:25,white,jp,1.3);
     const by=y-(m?142:126),bh=m?95:74;
     button('prev','‹',pad,by,m?120:89,bh,false,col,m?48:37);
     const xx=pad+(m?137:108),bw=m?550:341;
     if(row.open)button('play',memory?'回想を再生　▷':'原画を表示　＋',xx,by,bw,bh,true,col,m?32:24);
     else{
       path(bevel(xx,by,bw,bh,12),'#081324c9');path(bevel(xx,by,bw,bh,12),col+'71',1.5,true);
       txt('未解放',xx+bw/2,by+bh/2,m?32:25,fog,jp,6,'center')
     }
     button('next','›',xx+bw+(m?17:19),by,m?120:89,bh,false,col,m?48:37);
     const gap=m?10:16,ww=(W-2*pad-(list.length-1)*gap)/list.length;
     list.forEach((r,j)=>tile(r,j,pad+j*(ww+gap),y,ww,th,false))
   }
   toolbar(memory?'MEMORIES':'GALLERY');
   const fy=H-(m?83:53),numUnlocked=memory?b.lib.memory.filter(Boolean).length:opened;
   txt(num(numUnlocked)+' / '+(memory?'06':'04'),pad,fy,m?38:31,col,mono,1);
   txt(memory?'結末':'収集済み',pad+(m?207:173),fy,m?26:19,white,jp,2);
   if(b.lib.complete)button('extras',memory?'制作資料　回想 36':'制作資料　CG 100',W-pad-(m?356:264),fy-(m?42:28),m?356:264,m?84:56,false,gold);
   else txt(isGrid?'選択して詳細を表示':memory?'全結末で特別回想を受信':'本編で見た場面を収録',W-pad,fy,m?24:19,fog,jp,1.4,'right')
 }
