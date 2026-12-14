 function story(){
   const st=s.live,n=st.n,old=st.g!==g,r=B.byId[n.route],col=r.color,rep=s.replay,full=s.seen>=V.length(s);
   const base=m?H-409:628,fade=s.motion?1-S(age,0,.58):0,wide=art[n.art||r.id]&&r.i<3;
   const left=m||wide?0:770;
   if(!wide&&!m){a(.54,()=>planet(380,422,1.44));line(left-2,0,left-2,H,col+"5f");flare(left,502,288,col,.86)}
   if(wide&&!m&&n.art!=='coffee'){
    const pic=art[r.id],w=W*1.23,xx=K(1020-r.eye[0]*w,W-w,0);
    frame(r,xx,0,w,H,1+.015*sin(.35*t)+.02*fade,.53,.33)
   }else frame(r,left,0,W-left,H,1.03+sin(.39*t)*.009+fade*.025,.52,m?.294:.33,n.art==='coffee'?'coffee':'');
   if(!m)rect(left,0,W-left,H,grad(left,0,W,0,[0,wide?'#02071aca':'#03091b'],[wide?.5:.31,ink+'29'],[1,ink+'00']));
   rect(0,0,W,H,grad(0,0,0,H,[0,ink+'e9'],[.2,ink+'00'],[.49,ink+'00'],[.8,ink+'92'],[1,ink+'fc']));
   if(s.hide){hit('go','表示を戻す',0,0,W,H);return}
   if(!n.pick||!full||rep)hit('go',rep?'航跡を進める':full?'次へ':'全文を表示',0,114,W,H-215);
   const x=m?36:58;
   button('map',rep?'再生終了':'星図へ',x,28,m?180:132,m?77:57,false,col);
   if(!rep)button('book','記録',m?233:207,28,m?140:111,m?77:57);
   button('prefs','設定',m?389:333,28,m?140:111,m?77:57);
   stamp('mute',W-156,m?65:56,m?1.21:1);stamp('fs',W-61,m?65:56,m?1.21:1);
   if(!m)txt(old?'ASTER   /   SAVE  01 → 02':'CONSTELLATION     /     '+r.sign+'     /     '+B.clock[n.ch],W-236,58,19,col,mono,2,'right');
   const h=m?162:144;
   const meta=rep?'REPLAY   /   '+num(rep.index+1)+'   OF   '+num(rep.lines.length):old?'ASTER   /   15':'CHAPTER  '+num(n.ch+1)+'    /    '+r.sign;
   txt(meta,x,h,m?25:21,col,mono,2.8);
   type(old?'もう一つの朝':n.end?'星を返す朝':B.chapters[n.ch],x,h+(m?62:52),m?44:40,white,serif,4,age);
   if(!rep&&!old){
    const yy=h+(m?127:113),w=m?424:471;
    rect(x-13,yy-27,w,55,grad(x,0,x+w,0,[0,dark+'cd'],[1,dark+'00']));
    for(let i=0;i<3;i++){diamond(x+14+i*33,yy,10,col,1.6);if(st.bond>i){diamond(x+14+i*33,yy,7,gold);light(x+14+i*33,yy,25,25,col,.9)}}
    txt([st.flags.has('token')?r.token:'',st.flags.has('pledge')?'約束':''].filter(Boolean).join('　／　')||'親密度',x+112,yy,m?24:21,white)
   }
   if(old){
     const picked=st.trail.filter(({n})=>n.pick).at(-1);
     if(picked)fit('返事　'+picked.e.label,x,h+118,m?627:555,m?28:24,gold);
     if([0,1].includes(s.compare))button('swap',(s.compare?'記録 A':'記録 B')+'　朝食を比較',x,m?(n.end?base-358:base-144):h+163,m?425:290,m?80:59,false,gold)
   }
   const bx=m?29:66,bw=W-2*bx;
   path(bevel(bx,base,bw,H-base-13,21),grad(0,base,0,H,[0,'#05132bea'],[.6,'#030a1bf4'],[1,'#050b19ee']));
   line(bx+21,base,W-bx,base,col+'99');line(bx+21,base,bx+297,base,col,3);
   flare(bx+82+fade*228,base,185,col,.96);
   const lx=bx+(m?34:61);
   txt(n.speaker,lx,base+(m?58:43),m?36:30,col,jp,2);
   const code=old?'ARCHIVE   15':n.end?'END   '+num(n.sort+1):r.place;
   txt(code,W-lx,base+(m?58:43),m?24:19,fog,jp,1.4,'right');
   const lines=wrap(n.text,m?20:41);let seen=floor(s.seen);
   for(const [i,l] of lines.entries()){
    if(seen>0)txt(l.slice(0,seen),lx,base+(m?(lines.length>3?109:129):102)+i*(m?(lines.length>3?40:48):43),m?(lines.length>3?31:34):30,white,jp,1.2,'left',500);
    seen-=l.length
   }
   if(full&&(!n.pick||rep))star(W-lx-6,H-(m?127:99)+sin(t*4)*3,9,col);
   if(full&&n.pick&&!rep){
    const gap=m?103:79,width=m?W-86:588;
    for(const [i,e] of n.out.entries()){
     const y=base-22-(n.out.length-i)*gap,off=!F.allows(e,st);
     if(off){path(bevel(x,y,width,gap-11,9),'#060d20dd');lock(x+41,y+(gap-11)/2,gold,1.13);fit(e.hint,x+86,y+(gap-11)/2,width-117,m?30:22,fog)}
     else button('answer:'+e.id,num(i+1)+'　'+e.label,x,y,width,gap-11,false,col,m?34:24)
    }
   }else if(rep){
    const ans=rep.lines[rep.index].e;
    if(n.pick&&ans)button('go','選んだ返事　／　'+ans.label,x,base-128,m?W-2*x:613,m?90:77,true,col)
   }
   if(n.end&&full){
    const yy=base-(m?238:182);
    rect(0,yy-29,m?W:795,base-yy+29,grad(0,0,m?W:795,0,[0,dark+'de'],[1,dark+'00']));
    type(n.title,x,yy+29,m?55:49,gold,serif,3,age);
    if(!rep){button('retry','返事を選び直す',x,base-(m?121:89),m?462:335,m?93:65,false,gold);
     button('go','星図に戻る',m?530:412,base-(m?121:89),m?320:229,m?93:65,true,col)}
   }
   const opts=rep?[['prev','一つ前'],['auto',s.auto?'停止':'自動'],['hide','非表示']]:[['log','履歴'],['auto',s.auto?'停止':'自動'],['skip',s.skip?'停止':'スキップ'],['hide','非表示']];
   const bw2=m?194:159;
   for(let [i,[id,str]] of opts.entries()){
    if(!rep&&(n.pick||n.end)&&['auto','skip'].includes(id))continue;
    const u=W-bx-23-(opts.length-i)*bw2,z=H-(m?65:52);
    if(s[id]||hot===id)rect(u,z-29,bw2-6,58,col+'2e');
    if(id!=='prev')icon(id,u+28,z,m?1.18:1.01,col);
    center(str,u+bw2*.6,z,m?27:20,white);
    hit(id,str,u,z-(m?41:30),bw2,m?82:60)
   }
   if(!m)txt('ASTER   /   '+(rep?'FLIGHT RECORDER':s.wasRead?'READ':'NEW')+'      '+(s.auto?'AUTO':s.skip?'SKIP':''),lx,H-52,16,fog,mono,2.6)
 }
 function panel(){
   hits=[];rect(0,0,W,H,'#010719dd');
   const w=m?852:1096,h=m?1322:807,x=X-w/2,y=(H-h)/2,f=x+46,z=w-92;
   path(bevel(x,y,w,h,27),'#071328fa');path(bevel(x,y,w,h,27),ice+'80',1.5,true);
   const labels={book:['航行記録','SAVE  /  LOAD'],prefs:['設定','PREFERENCES'],log:['会話履歴','BACKLOG'],ends:['結末一覧','ENDINGS'],carry:['旧記録を読む','ASTER   /   V1 → V2']};
   const key=s.panel,[title,en]=labels[key];
   const l=y+(m?90:65);
   type(title,f,l,m?49:41,white,jp,3,s.opAge);
   txt(en,f,l+(m?64:47),m?23:17,ice,mono,3);
   button('back','戻る',x+w-(m?216:185),l-33,m?172:143,m?84:63);
   line(f,y+(m?202:142),x+w-46,y+(m?202:142),ice+'63');
   if(key==='prefs'){
     for(let [i,[id,label,note]] of [['motion','モーション','星図の動きと文字の演出'],['instant','台詞の即時表示','タップを待たずに全文表示'],['unread','未読スキップ','選択肢と結末では必ず停止']].entries()){
       const u=y+(m?309:219)+i*(m?187:109);
       txt(label,f,u,m?36:29);txt(note,f,u+(m?55:39),m?24:19,fog);
       button(id,label+'　'+(s[id]?'ON':'OFF'),f+.595*z,u-22,z*.405,m?85:67,s[id],ice)
     }
     const notes=['星図で人物をもう一度選ぶと章へ進みます。','拡大はピンチかホイール。ドラッグで移動。','航跡の再生中は本編の記録を保ちます。','手動保存は本編の「記録」から。','旧記録は元のデータを変更しません。'];
     notes.forEach((str,i)=>txt(str,f,y+(m?921:573)+i*(m?61:38),m?27:21,i===0?gold:fog));
     return
   }
   const list=V.entries(s),pages=max(1,Math.ceil(list.length/6)),offset=s.page*6;
   for(const [idx,e] of list.slice(offset,offset+6).entries()){
     const i=idx+offset,u=y+(m?227:158)+idx*(m?146:86),bh=m?133:78,can=key==='book'&&i>=2&&!!s.live&&!s.replay;
     const k='row:'+i,st=e.record?V.read(e.record):null;
     const wd=can?z-(m?158:161):z;
     rect(f,u,wd,bh,st?hot===k?'#214760':'#10263f':'#0a1c32');
     const r=st?.n.route?B.byId[st.n.route]:null;
     const tone=r?.color||fog;
     if(st){
      if(r)medallion(r,f+(m?61:46),u+bh/2,m?44:30);
      hit(k,e.label+'　'+st.n.title,f,u,wd,bh)
     }else if(key==='ends')lock(f+(m?61:46),u+bh/2,fog);
     else diamond(f+(m?61:46),u+bh/2,11,fog,1.5);
     const xx=f+(m?126:96),tx=wd-(xx-f)-12;
     let sub=st?(st.g===g?'CH '+num(st.n.ch+1):'ASTER')+'　'+(r?.name||'')+'　'+st.n.title:key==='ends'?'未開放':'空きスロット';
     if(key==='ends'&&st)sub=st.n.title+'　／　航跡を再生';
     fit(e.label.length>24?e.label.slice(0,23)+'…':e.label,xx,u+bh*.32,tx,m?31:23,st?white:fog);
     fit(sub,xx,u+bh*.7,tx,m?23:17,tone);
     if(can){button('save:'+(i-2),'保存',f+z-143,u,143,bh,false,gold);hits.at(-1).name='記録 '+(i-1)+' に保存'}
   }
   if(pages>1){
    button('prev','前へ',f,y+h-(m?143:105),m?193:178,m?87:65);
    button('next','次へ',f+z-(m?193:178),y+h-(m?143:105),m?193:178,m?87:65);
    center(num(s.page+1)+'   /   '+num(pages),X,y+h-(m?99:73),m?30:23,white,mono,2)
   }else if(key==='carry'){
     const notes=['A・B は澪の二つの返事を残したサンプルです。','朝食の場面で「朝食を比較」を押すと切り替わります。','同じサイトに保存された旧版の記録もここに表示します。'];
     if(list.length<=3)notes.forEach((v,i)=>fit(v,f,y+h-(m?358:187)+i*(m?63:43),z,m?27:21,i?fog:gold))
   }else if(!list.length)center('まだ履歴はありません',X,Y,30,fog)
 }
 function modal(){
   hits=[];rect(0,0,W,H,'#020611d3');
   const w=790,x=X-w/2;
   path(bevel(x,Y-154,w,308,29),'#091931');path(bevel(x,Y-154,w,308,29),gold,1.7,true);
   center('C O N F I R M',X,Y-103,21,gold,mono,3);
   fit(s.confirm.label,X,Y-36,w-82,m?35:31,white,jp,1,'center');
   button('no','キャンセル',x+50,Y+34,320,83);
   button('yes','決定',X+25,Y+34,320,83,true,gold)
 }
 return function draw(state,width,height){
   s=state;W=width;H=height;X=W/2;Y=H/2;m=W<H;age=s.age;t=s.t;hot=s.hot;hits=[];fx={glow:true,bloom:54};
   c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
   field=s.field={x:0,y:m?201:105,w:m?W:1051,h:m?min(H*.51-145,778):662};
   background();
   if(s.mode==='story')story();else atlas();
   if(s.panel)panel();
   if(s.confirm)modal();
   if(s.ttl>0&&!s.confirm)a(min(1,s.ttl*3),()=>{
    const y=m?H*.39:110,w=m?809:728;
    path(bevel(X-w/2,y,w,74,19),dark+'f8');line(X-w/2+20,y,X+w/2,y,gold,2);
    fit(s.toast,X,y+37,w-47,m?26:21,gold,jp,1,'center')
   });
   return hits
 }
}
