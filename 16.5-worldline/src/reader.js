 function story(){
  const st=s.active,n=st.n,[i,str]=V.line(s),r=cast[i],tone=r?.color||gold,rep=s.replay;
  const chapter=C[n.ch],fin=s.row===n.lines.length-1&&V.full(s),choose=fin&&n.pick&&!rep;
  const u=s.motion?1-S(s.age,0,.71):0,base=H-(m?399:250),x=m?33:62;
  const actor=cast.find(a=>a.id===n.pic);
  if(actor?.i>=3&&!m){
   photo('deck',0,0,W,H);frame(actor,675,0,925,H,1.03+.025*u,.49,.31);
   rect(600,0,375,H,grad(600,0,975,0,[0,black],[1,black+'00']))
  }else if(actor&&!m){
   const width=W*1.22,dx=K(1039-width*actor.eye[0],W-width,0);
   frame(actor,dx,0,width,H,1.017+u*.022,.5,.32)
  }else photo(n.pic,0,0,W,H,1.032+.013*cos(t*.39)+.014*u,m?.49:.5,.29);
  rect(0,0,W,H,grad(0,0,0,H,[0,black+'ed'],[.24,black+'00'],[.54,black+'00'],[.87,black+'db'],[1,black]));
  if(!m)rect(0,0,W*.53,H,grad(0,0,W*.53,0,[0,black+'d1'],[1,black+'00']));
  if(s.hide){hit('go','表示を戻す',0,0,W,H);return}
  if(!choose)hit('go',fin&&n.end?'航路へ戻る':V.full(s)?'次へ':'全文表示',0,113,W,H-204);
  const bh=m?75:57;
  button('map',rep?'回想終了':'航路へ',x,27,m?195:135,bh,false,tone);
  button('menu','記録・設定',x+(m?213:150),27,m?222:165,bh);
  stamp('mute',W-158,60,m?1.18:1);stamp('fs',W-60,60,m?1.18:1);
  const info=rep?'REPLAY    '+num(s.index+1)+' / '+num(rep.length):'CH. '+num(n.ch+1)+'    /    '+chapter.time;
  txt(info,x,m?157:138,m?26:21,tone,mono,2.5);
  type(n.end?'明け方の航路':n.title,x,m?211:185,m?40:34,white,serif,2,s.age+.1);
  if(!m)txt('W O R L D L I N E      /      '+chapter.code,W-233,59,17,white,mono,1.3,'right');
  if(!choose){
   const yy=m?287:274;
   for(let [j,id] of n.people.entries()){
    const xx=x+28+j*(m?87:81),rad=i===id?35:26;
    a(i===id?1:.74,()=>medallion(cast[id],xx,yy,rad));
    if(i===id){dot(xx,yy,rad+6,tone,2,-1.6+t*.4,3.16+t*.4);flare(xx,yy+rad,89,tone,.84)}
   }
  }
  if(choose){
   const gap=m?101:78,w=m?834:635;
   for(const [j,e] of n.out.entries()){
    const y=base-18-gap*(n.out.length-j);
    if(F.allows(e,st))button('answer:'+e.id,num(j+1)+'　'+e.label,x,y,w,gap-12,false,tone,m?34:26);
    else{
     path(bevel(x,y,w,gap-12,14),black+'e7');lock(x+39,y+(gap-12)/2,gold,1.2);
     fit(e.hint,x+84,y+(gap-12)/2,w-111,m?28:21,fog)
    }
   }
  }
  if(rep&&fin&&rep[s.index].e?.label){
   const h=m?96:77;
   rect(x,base-h-18,m?831:659,h,black+'db');
   fit('記録した返事　／　'+rep[s.index].e.label,x+19,base-h/2-18,m?777:601,m?31:23,gold)
  }
  if(fin&&n.end){
   const y=base-(m?228:181);
   rect(0,y-15,m?W:722,base-y+15,grad(0,0,m?W:722,0,[0,black+'e0'],[1,black+'00']));
   type(n.title,x,y+18,m?54:47,gold,serif,5,s.age);
   if(!rep){
    button('retry','返事を選び直す',x,base-(m?123:94),m?444:315,m?93:65,false,gold);
    button('finish','航路に戻る',m?501:399,base-(m?123:94),m?354:240,m?93:65,true,tone)
   }
  }
  const b=32;
  path(bevel(b,base,W-2*b,H-base-18,17),grad(0,base,0,H,[0,'#061126ed'],[1,black+'f5']));
  line(b+17,base,W-b,base,tone+'bd');line(b+17,base,b+248,base,tone,3);
  flare(114+u*163,base,184,tone,.92);
  const lx=m?66:107,yy=base+(m?56:41);
  txt(r?.name||(i===-2?'当直士官':'航海日誌'),lx,yy,m?37:28,tone,jp,2.1);
  txt(chapter.place+'     '+num(s.row+1)+' / '+num(n.lines.length),W-lx,yy,m?24:20,fog,jp,.7,'right');
  const lines=wrap(str,m?20:41);
  let seen=floor(s.seen);
  lines.forEach((l,j)=>{
   if(seen>0)txt(l.slice(0,seen),lx,base+(m?126:98)+j*(m?48:41),m?34:29,white,jp,1,'left',500);
   seen-=l.length
  });
  if(V.full(s)&&!choose)diamond(W-lx-8,H-(m?143:104)+4*sin(t*3),8,tone);
  const nav=rep?[['earlier','上一幕'],['auto',s.auto?'停止':'自動'],['hide','非表示']]:[['auto',s.auto?'停止':'自動'],['hide','非表示']];
  for(let [j,[id,label]] of nav.entries()){
   if(id==='auto'&&!rep&&(choose||n.end&&fin))continue;
   const w=m?182:157,x=W-lx-(nav.length-j)*w;
   const y=H-(m?70:56);
   if(s[id]||hot===id)rect(x,y-29,w-5,58,tone+'2d');
   if(id!=='earlier')icon(id,x+30,y,m?1.24:1,tone);
   center(label,x+w*.61,y,m?28:21,white);
   hit(id,label,x,y-(m?38:32),w,m?76:64)
  }
  if(!m)txt(rep?'PLAYBACK    /    READ ONLY':'LOG   '+num(Object.keys(s.log).length)+'   /   '+num(Object.keys(N).length)+'      '+(read(s,n.id)?'READ':'LIVE'),lx,H-56,16,dim,mono,2)
 }
 function detail(){
   const show=!hidden(s.k)&&read(s,s.k);
   const x=m?55:394,y=m?H*.24:191,w=m?790:803,h=m?450:400;
   const phase=s.motion?S(s.change,0,.37):1;
   a(phase,()=>{
    rect(x-7,y-45,w+14,h+138,black+'ed');line(x,y-45,x+w,y-45,sky,2.7);
    photo(hidden(s.k)?chapter.pic:now.pic,x,y,w,h,1.025+.065*(1-phase));
    rect(x,y,w,h,grad(0,y,0,y+h,[0,black+'11'],[.48,black+'00'],[1,black+'ee']));
    txt('SCENE    /    '+chapter.code,x+8,y-23,m?22:18,ice,mono,2);
    txt(show?'ARCHIVED':'PREVIEW',x+w-9,y-23,m?21:17,gold,mono,2,'right');
    type(nameOf(s.k),x+21,y+h-46,m?42:36,white,jp,2);
    const caption=show?now.lines[0][1]:hidden(s.k)?'この場面の内容は、到達した後に表示されます。':chapter.summary;
    fit(caption,x+18,y+h+44,w-36,m?28:22,fog);
    button('also.out','閉じる',x+w-141,y+13,125,55,false,ice,m?26:21);
    flare(x+224,y-45,124,ice)
   })
 }
 function menu(){
  hits=[];rect(0,0,W,H,black+'d9');
  const w=m?842:998,h=m?1360:838,x=X-w/2,y=Y-h/2,l=x+47,b=w-94;
  path(bevel(x,y,w,h,24),'#06142bf9');path(bevel(x,y,w,h,24),ice+'99',1,true);
  txt('記録・設定',l,y+(m?87:65),m?47:37,white,jp,4);
  button('back','戻る',x+w-203,y+(m?46:31),157,m?79:63);
  const d=m?124:85;
  for(const [i,[id,title,obj]] of [['current','現在地',s.current],['prevSave','退避先',s.prev],['slot','手動記録',s.slot]].entries()){
   const yy=y+(m?176:126)+i*d,sz=m?27:22;
   rect(l,yy,b,d-9,hot===id?'#1c3b55':'#11283e');
   const n=N[obj?.r.at];
   txt(title,l+17,yy+(d-9)/2,sz,ice);
   if(n){
    fit('CH '+num(n.ch+1)+'　'+(read(s,n.id)?n.title:C[n.ch].title)+'　'+(obj.line+1)+' / '+n.lines.length,l+(m?175:171),yy+(d-9)/2,b-(m?316:336),sz,white);
    if(!s.replay)button(id,'読込',l+b-136,yy+7,124,d-23,false,sky,m?27:22)
   }else txt('記録なし',l+185,yy+(d-9)/2,sz,dim)
  }
  const yy=y+(m?560:393);
  if(s.current&&!s.replay)button('save','現在地を手動保存',l,yy,b*.54,m?93:67,false,gold);
  button('resetView','全体図へ戻る',l+b*.56,yy,b*.44,m?93:67,false,ice);
  const opts=[['motion','モーション'],['detail','地形の詳細表示'],['instant','台詞の即時表示']];
  for(let [i,[op,title]] of opts.entries()){
   const y0=y+(m?681:477)+i*(m?102:67);
   txt(title,l,y0+(m?43:29),m?33:25,white);
   button(op,s[op]?'ON':'OFF',l+b*.64,y0,b*.36,m?84:58,s[op],ice);hits.at(-1).name=title+' '+(s[op]?'ON':'OFF')
  }
  const divider=y+(m?990:685);
  line(l,divider,l+b,divider,ice+'50');
  for(const [i,[op,title]] of [['invertX','左右ドラッグ'],['invertY','上下ドラッグ']].entries()){
   const xx=l+(m?0:i*(b*.5+21)),yy=divider+(m?24+i*102:19);
   const value=s[op]?'反転':'通常';
   txt(title,xx,yy+(m?42:29),m?33:25,white);
   button(op,value,xx+(m?b*.64:230),yy,m?b*.36:b*.5-251,m?84:58,s[op],gold,m?32:25);
   hits.at(-1).name=title+' '+value
  }
  fit('記録はこのブラウザに保存。回想とツアーは進行に影響しません。',l,y+h-(m?121:40),b,m?24:19,fog);
  if(m)txt('全体図で二本指を広げると拡大できます。',l,y+h-70,24,ice)
 }
 function confirmBox(){
  hits=[];rect(0,0,W,H,black+'e9');
  const x=X-399;
  path(bevel(x,Y-164,798,328,23),'#0a1b31');path(bevel(x,Y-164,798,328,23),gold,1.5,true);
  center('WORLDLINE    /    CONFIRM',X,Y-104,21,gold,mono,2.1);
  fit(s.confirm.title,X,Y-34,725,m?35:31,white,jp,1,'center');
  button('no','キャンセル',x+48,Y+36,333,81);button('yes','決定',X+20,Y+36,333,81,true,gold)
 }
