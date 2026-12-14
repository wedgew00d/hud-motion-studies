 function head(){
   const h=m?168:99;
   rect(0,0,W,h,grad(0,0,0,h,[0,black],[1,black+'4e']));
   emblem(62,49,.9);
   txt('WORLDLINE',118,40,m?44:43,white,bar,4);
   txt('ASTER    /    最後の灯台',120,78,m?18:16,ice,jp,2.3);
   line(37,h,W-37,h,ice+'65');line(37,h,163,h,sky,2.4);
   if(!s.tour){
    for(const [i,name] of ['時系列','人物別'].entries()){
     const id=i?'people':'time',x=m?36+215*i:506+i*181,y=m?135:52,w=m?207:176;
     const on=!!i===(s.who>=0);
     if(on||id===hot)rect(x,m?104:12,w,m?63:86,grad(0,8,0,h,[0,ice+'00'],[1,ice+(on?'2b':'0f')]));
     if(on){line(x,h,x+w,h,sky,3);flare(x+w*.52,h,107,sky,.72)}
     center(name,x+w*.5,y,m?29:23,on?white:fog,jp,4);
     hit(id,name,x,y-(m?33:37),w,m?66:74)
    }
    button('tour','航路ツアー',m?501:1006,m?103:23,m?179:164,m?61:54,false,ice,m?26:21);
    button('trace','航跡再生',m?694:1184,m?103:23,m?168:141,m?61:54,false,gold,m?26:21)
   }else{
    const q=s.tour;
    txt(q.track?'FLIGHT LOG':'CINEMATIC TOUR',m?49:585,m?134:49,m?24:22,gold,mono,4);
    const p=(q.index+q.elapsed/q.duration)/q.order.length;
    line(37,h,37+(W-74)*p,h,gold,3);flare(37+(W-74)*p,h,112,gold)
   }
   if(!s.tour)button('menu','記録・設定',m?471:1341,m?20:23,m?215:133,m?66:54,false,ice,m?27:19);
   stamp('mute',m?746:1514,50,m?1.17:.9);stamp('fs',m?838:1572,50,m?1.17:.83)
 }
 function telemetry(){
  if(!s.detail)return;
  for(let dir of [1,-1]){
    const x=dir===1?19:W-19;
    for(let j=0;j<82;j++){
     const y=(m?192:133)+j*(m?(H*.6-192)/82:6.5);
     line(x,y,x+dir*(j%10===0?13:j%5===0?8:3),y,ice+'64')
    }
  }
  if(!m){
    const x=473,y=124;
    for(let i=0;i<=100;i++){
     const l=x+i*6.2;
     line(l,y,l,y+(i%10?4:10),ice+(i%10?'55':'ac'));
     if(i%20===0)center(num((360+round(lens.yaw*57)+i-50)%360),l,y+23,12,fog,mono,1)
    }
    path([[772,119],[792,119],[782,130]],gold);
    txt('AZ   '+((360+lens.yaw*57.296)%360).toFixed(1)+'°     /     ALT   '+round(lens.dist)+' M',47,676,14,ice,mono,1.75);
    for(let i=0;i<84;i++)rect(48+i*3.4,692-(i%5?3:6),1.35,i%5?3:6,i<lens.dist*.043?sky:dim+'62')
  }
 }
 function leader(points,tone,progress){
   const n=points.length-1;
   for(let i=0;i<n;i++){
    const [x,y]=points[i],[u,v]=points[i+1],p=K(progress*n-i);
    if(p===0)break;
    const a=M(x,u,p),b=M(y,v,p);
    line(x,y,a,b,tone+'ab',1.3);
    if(p<1)flare(a,b,40,tone,.7)
   }
 }
 function dossier(tip){
   if(s.layer===2)return;const q=s.tour,local=s.layer>0||q?.track;
   const collapse=m&&!q;
   if(collapse&&s.who>=0)return;
   const x=m?44:52,y=m?212:s.who>=0&&!q?238:164,w=m?236:q?328:274,h=m?123:q?170:138;
   const active=s.motion?S(s.change,0,.49):1;
   let key=local&&!hidden(s.k)?now.pic:chapter.pic;
   if(s.who>=0&&!q&&!local)key=cast[s.who].id;
   if(tip&&!m){
    const [u,v]=tip;
    const orient=u<x+w?x+w*.65:x+w;
    if(v>y+h||u>x+w)
     leader([[orient,y+h],[orient+41,y+h+41],[u-51,y+h+41],[u-14,v-13]],gold,K(active*1.16))
   }
   const title=q?'ARCHIVE  /  '+num(chapter.i+1):'CH  '+num(chapter.i+1)+'   /   '+chapter.code;
   rect(x-5,y-37,w+10,h+82,black+'93');
   txt(title,x,y-18,m?20:16,ice,mono,1.7);
   diamond(x+w-8,y-18,5.3,gold);
   clip(bevel(x,y,w,h,0),()=>{
    photo(key,x,y,w,h,1.03+.094*(1-active),.54,.38);
    if(s.detail)for(let i=0;i<h;i+=4)rect(x,y+i,w,1,'#00132f28');
    if(active<1){rect(x,y+h*active,w,h*(1-active),black+'75');flare(x+w*.46,y+h*active,w*.76,ice,.97)}
   });
   for(let i of [0,1])for(let j of [0,1]){
     const a=x+i*w,b=y+j*h;
     path([[a,b+(j?-11:11)],[a,b],[a+(i?-18:18),b]],white,1.9)
   }
   const label=s.who>=0&&!q&&!local?cast[s.who].name:chapter.place;
   fit(label,x,y+h+24,w*.64,m?24:20,white,jp,1.6);
   txt(chapter.time,x+w-4,y+h+24,m?20:16,gold,mono,1.5,'right');
   if(!m&&s.detail&&s.who<0){
     line(x,y+h+48,x+128,y+h+48,fog+'8f');
     txt('A  '+(34+chapter.y*.0018).toFixed(4)+'  N',x,y+h+62,12,ice,mono,1.2);
     txt('B  '+(129+chapter.x*.0016).toFixed(4)+'  E',x,y+h+79,12,ice,mono,1.2);
     for(let j=0;j<25;j++)rect(x+144+j*3.5,y+h+52,2,4+sin(.8*t+j*.3)**2*14,ice+'7c')
   }
 }
 function portraits(){
  if(s.who<0||s.layer===2)return;
  const y=m?236:158,step=m?137:184,x=m?99:127;
  rect(28,y-(m?60:49),m?844:1153,m?156:100,grad(0,y-47,0,y+93,[0,black+'5c'],[.4,black+'e9'],[1,black+'00']));
  for(let r of cast){
    const xx=x+r.i*step,on=r.i===s.who,id='who:'+r.i;
    medallion(r,m?xx:xx-42,y,m?43:31);
    if(on||id===hot){dot(m?xx:xx-42,y,m?49:37,r.color,2.4);flare(m?xx:xx-42,y+(m?49:37),72,r.color)}
    if(m)center(r.name.split(' ').at(-1).split('・')[0],xx,y+74,25,on?r.color:white);
    else{txt(r.en,xx+4,y-16,16,r.color,mono,1);fit(r.name,xx+4,y+13,109,20,on?r.color:white)}
    hit(id,r.name,x+r.i*step-step*.5,y-(m?61:43),step,m?151:90)
  }
 }
 function rail(){
  const local=s.layer>0,list=local?V.visible(s,chapter.i):C.map(c=>c.i);
  const pos=local?s.k:chapter.i,top=m?H-561:189;
  const w=m?826/list.length:242;
  if(!m){
   txt(local?'SCENE   INDEX':'CHAPTER   INDEX',1308,148,19,ice,mono,2);
   line(1307,166,1556,166,ice+'86');
   if(local)button('overview','全章へ',1302,604,241,55,false,sky)
  }
  for(const [j,i] of list.entries()){
   const x=m?37+j*w:1302,y=m?top:top+j*(local?90:51);
   const on=i===pos,id=(local?'event:':'ch:')+i,passed=local?read(s,i):visited(s,i);
   const ok=local||people.includes(i);
   a(!ok?.35:1,()=>{
    const tone=on?gold:passed?ice:dim;
    if(on||hot===id){
     rect(x,y,w-2,m?72:local?77:49,grad(x,0,x+w,0,[0,tone+'40'],[1,tone+'0c']));
     rect(x,y,m?w-1:3,m?3:local?77:48,tone);flare(x+12,y,65,tone,.6)
    }
    if(m){
     center(local?nameOf(i):num(i+1),x+w/2,y+34,local?min(26,(w-20)/nameOf(i).length):29,tone,local?jp:mono,1);
     if(passed)diamond(x+w/2,y+63,4,gold)
    }else{
     diamond(x+17,y+24,5,tone,passed||on?0:1.35);
     if(local){
      txt('LOG  '+num(j+1),x+38,y+23,15,tone,mono,1);
      fit(nameOf(i),x+38,y+54,195,21,on?gold:white)
     }else{
      txt(C[i].time,x+34,y+25,15,tone,mono);
      fit(C[i].title,x+99,y+25,143,20,on?gold:white,jp,.6)
     }
    }
    if(ok)hit('rail.'+id,local?nameOf(i):'第'+(i+1)+'章 '+C[i].title,x,y,w,m?74:local?84:49)
   })
  }
  if(!m&&!local){
   line(1305,606,1548,606,ice+'5c');
   txt('SCENES    '+num(Object.keys(s.log).length)+' / '+Object.keys(N).length,1311,627,15,fog,mono,1.1);
   txt('ENDINGS   '+num(B.ends.filter(k=>read(s,k)).length)+' / 04',1311,652,15,fog,mono,1.1)
  }
 }
 function dashboard(){
   const h=m?589:188,y=H-h,x=m?43:58,local=s.layer>0;
   rect(0,y-67,W,h+67,grad(0,y-67,0,H,[0,black+'00'],[.22,black+'ea'],[1,black]));
   line(38,y,W-38,y,ice+'75');line(38,y,285,y,gold,2.8);
   const v=y+(m?139:33);
   const code=local?'SCENE   '+num(groups[now.ch].indexOf(s.k)+1):'CHAPTER   '+num(chapter.i+1);
   txt(code+'     /     '+chapter.code,x,v,m?24:18,gold,mono,2.3);
   const title=local?nameOf(s.k):chapter.title;
   type(title,x,v+(m?67:53),m?50:min(45,406/title.length),white,serif,m?3:2.7);
   let desc=local?hidden(s.k)?'未観測の分岐。手前の選択からたどれます。':now.pick?'この場面で返事を選びます。':read(s,s.k)?now.lines[0][1]:chapter.summary:chapter.summary;
   const hist=V.restore(V.record(s,s.k)),n=s.log[s.k]?.length;
   if(local&&hist?.answers.length)desc=hist.trail.filter(o=>o.n.pick).map(o=>o.e.label).join('  /  ');
   fit(desc,x,v+(m?132:111),m?809:741,m?26:21,local&&hist?gold:fog,jp,.8);
   const team=local?now.people:[...new Set(groups[chapter.i].flatMap(k=>N[k].people))];
   if(!m){
    const xx=545;
    txt('CHANNEL',xx,y+34,15,ice,mono,2.3);
    for(let [i,r] of team.entries())medallion(cast[r],xx+22+i*53,y+84,24)
   }else{
    for(let [i,r] of team.entries())medallion(cast[r],811-i*62,v,28)
   }
   const bx=m?43:872,by=m?H-282:y+24,bw=m?813:677;
   const size=m?80:53;
   const opts=[['prev','前'],['next','次'],['locate','現在地'],['overview','全体'],[s.layer===2?'out':'in',s.layer===0?'場面へ':s.layer===1?'詳細へ':'場面へ']];
   const widths=m?[99,99,173,155,235]:[80,80,138,130,209];let mx=bx;
   for(let [i,[id,txt]] of opts.entries()){button(id,txt,mx,by,widths[i],size,false,ice,m?29:21);mx+=widths[i]+(m?13:10)}
   const top=by+size+(m?20:15),rh=m?97:66;
   button('start',V.dest(s)[1],bx,top,bw*.533,rh,true,gold,m?35:25);
   if(local&&n>1){
    button('variant','履歴 '+(s.variant+1)+'/'+n,bx+bw*.555,top,bw*.214,rh,false,ice,m?22:18);
    button('replay','回想',bx+bw*.79,top,bw*.21,rh,false,ice)
   }else if(n)button('replay','ここまで回想',bx+bw*.555,top,bw*.445,rh,false,sky);
   else button(s.who<0?'also.people':'also.time',s.who<0?'人物から探す':'時系列に戻る',bx+bw*.555,top,bw*.445,rh,false,sky);
   if(m)center('ピンチで拡大　／　ドラッグで回転　／　同じ地点を選んで詳細へ',X,H-37,21,dim);
   else txt('DRAG  回転    /    WHEEL  拡大    /    ESC  戻る',836,685,15,ice,jp,1)
 }
 function cinema(){
  const q=s.tour,y=H-(m?422:217);
  rect(0,y-45,W,H-y+45,grad(0,y-45,0,H,[0,black+'00'],[.43,black+'dd'],[1,black]));
  const text=q.track?now.lines[0][1]:chapter.summary;
  const title=q.track?now.title:chapter.title;
  type(title,61,y+51,m?49:43,white,serif,4);
  fit(text,63,y+122,m?760:881,m?32:25,white);
  const yy=m?H-171:H-139;
  for(const [i,[id,l]] of [['prev','前'],['pause',q.paused?'再開':'一時停止'],['next','次'],['stop','終了']].entries()){
    button(id,l,(m?53:966)+i*(m?201:144),yy,m?185:134,m?92:66,false,i===3?gold:ice)
  }
 }
 function mapView(){
  const pos=drawMap();telemetry();dossier(pos);
  if(s.tour)cinema();else{if(s.layer===2){hits=[];detail()}portraits();dashboard();rail()}
  head()
 }
