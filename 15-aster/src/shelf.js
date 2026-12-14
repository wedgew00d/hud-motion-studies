 // The negatives are regenerated on demand. Only the route lives in storage.
 const frames=new Map();
 function negative(entry){
  const id=Vault.idOf(entry),key=id+'/'+fx.focus+fx.glow;
  if(frames.has(key)){
    const cached=frames.get(key);frames.delete(key);frames.set(key,cached);return cached
  }
  const safe=[c,W,H,X,Y,m,s,fx,n,t,age,hue];
  let img;
  try{
    img=surface(896,504);c=img.getContext('2d');
    c.setTransform(.56,0,0,.56,0,0);
    W=1600;H=900;X=800;Y=450;m=false;
    s={...s,path:entry.path,px:0,py:0,hidden:true,over:false,seen:999,wait:1};
    fx={...fx,motion:0};n=node(s);t=2;age=3;hue=cast[n.who].color;
    shot()
  }catch{img=null}
  finally{[c,W,H,X,Y,m,s,fx,n,t,age,hue]=safe}
  if(frames.size>=12)frames.delete(frames.keys().next().value);
  frames.set(key,img);return img
 }
 function printFrame(entry,x,y,w,h,zoom=1){
  const img=negative(entry);
  if(img){
   const z=max(w/img.width,h/img.height)*zoom,iw=w/z,ih=h/z;
   c.drawImage(img,(img.width-iw)*.5,(img.height-ih)*.32,iw,ih,x,y,w,h)
  }else{
   rect(x,y,w,h,'#10233a');emblem(x+w/2,y+h/2,.68)
  }
 }
 function fitLine(str,x,y,w,sz,col=white,font=jp,sp=1,wt=600){
  c.font=wt+' '+sz+'px '+font;
  const width=c.measureText(str).width+str.length*sp;
  if(width>w*1.17){
   while(str.length&&c.measureText(str+'…').width+str.length*sp>w)str=str.slice(0,-1);
   str+='…'
  }
  txt(str,x,y,sz*max(.855,min(1,w/max(1,width))),col,font,sp,'left',wt)
 }
 function orbit(){
   rect(0,0,W,H,grad(0,0,W*.85,H,[0,'#102638'],[.42,'#06101f'],[1,'#020713']));
   light(184,257,710,610,'#367ac1',.32);
   light(.95*W,.63*H,700,700,'#3864a9',.21);
   for(let j=0;j<3;j++){
    const r=(m?620:820)+j*19,xx=X*.46,yy=H*.73;
    dot(xx,yy,r,ice+(j===1?'19':'0d'),1.25);
    if(j===1)for(let i=0;i<220;i++){
     const rot=i*TAU/220+t*.012,dx=cos(rot),dy=sin(rot),k=i%5===0?13:5;
     line(xx+r*dx,yy+r*dy,xx+(r+k)*dx,yy+(r+k)*dy,ice+'32')
    }
   }
   for(const [u,v,r,z] of dust){
    const x=W*u,y=H*((1+v-(t*.008*z)%1)%1);
    if(z>.8)star(x,y,2.9,opacity(gold,.32+.27*sin(t+100*v)));
    else dot(x,y,.6+r,ice+'65')
   }
 }
 function archiveTop(v,saveMode){
  const left=m?38:64,y=m?68:56,by=m?134:103;
  emblem(left+30,y,m?1.06:.9);
  txt('ASTER',left+85,y-(m?16:13),m?30:25,white,eng,5.8);
  txt('CHECKPOINT',left+86,y+16,m?16:14,gold,mono,m?5.1:4.2);
  if(!m){
    line(322,36,306,78,ice+'72',1.2);
    txt(E.title,344,y,19,fog,jp,2)
  }
  const x0=m?334:845,b=m?156:197;
  for(let [i,k] of ['save','load'].entries()){
    if(v.origin==='title'&&!i)continue;
    const active=(i===0)===saveMode,bx=x0+b*i,cx=bx+b*.5;
    const col=active?gold:hot===k?white:fog;
    if(active){
     rect(bx,y-37,b,by-y+37,grad(bx,y-37,bx,by,[0,gold+'00'],[1,gold+'24']));
     line(bx,by,bx+b,by,gold,3);flare(cx,by,b*.76,gold,.48)
    }
    txt(i?'ロード':'セーブ',cx,y-8,m?30:23,col,jp,2,'center');
    txt(k.toUpperCase(),cx,y+(m?27:21),m?18:14,col,mono,3,'center');
    hit(k,i?'ロード':'セーブ',bx,y-42,b,by-y+42)
  }
  if(!m){
   icon('mute',1298,y,1.15,hot==='mute'?gold:white);hit('mute',s.muted?'音をオンにする':'消音する',1261,y-34,74,68)
  }
  button('resume',v.origin==='title'?'タイトルへ':v.origin==='pause'?'メニューへ':'会話へ  ›',W-left-(m?186:173),y-(m?38:29),m?186:173,m?76:58,false,ice,m?28:20);
  line(left,by,W-left,by,ice+'55');
  diamond(left,by,4,gold);cross(W-left,by,5,ice);
 }
 function reel(v,x,y,w,h,i,entry){
  const V=Vault,id='slot'+i,sel=v.sel===i,point=hot===id;
  const col=sel?gold:point?ice:'#819db6',badge=V.slot(v,i),p=entry&&V.info(entry);
  const u=fx.motion?S(min(v.turn,v.phase+.08),.022*i,.235+.022*i):1;
  const ft=m?min(h*.34,70):55,sh=h-ft;
  const slide=fx.motion?(1-u)*24*v.dir:0;
  const draw=()=>{
    const poly=bevel(0,0,w,h,14);
    clip(poly,()=>{
      rect(0,0,w,h,sel?'#24252c':'#0e1b2b');
      if(p){
       printFrame(entry,0,0,w,sh,1.015);
       rect(0,0,w,sh,grad(0,0,0,sh,[0,'#01091668'],[.42,'#01091600'],[1,'#020d2242']));
       if(!sel&&!point)rect(0,0,w,sh,'#08142c22');
       line(0,sh,w,sh,sel?gold:ice+'88');
       rect(0,sh,5,ft,p.col);
       fitLine(p.title,17,sh+ft*.49,w-(m?119:111),m?26:21,white,jp,1.25,700);
       txt(p.time,w-15,sh+ft*.5,m?23:18.5,sel?gold:fog,mono,0,'right');
       const short=p.n.view==='pick'||p.n.view==='duo'||p.n.view==='coffee';
       const tag=entry.lock?'保護中':v.page===7?(p.n.choice?'選択肢':'SCENE  '+num(p.n.phase+1)):V.date(entry.stamp).slice(-5);
       const tw=(entry.lock?3:v.page===7?5:3.7)*(m?23:18);
       const dy=short?sh-(m?44:36):10;
       rect(w-tw-10,dy,tw,m?36:29,'#020814bf');
       txt(tag,w-tw*.5-10,dy+(m?18:15),entry.lock||p.n.choice&&v.page===7?(m?20:16):(m?18:14.5),entry.lock?gold:white,v.page===7||entry.lock?jp:mono,.3,'center');
      }else{
       for(let j=0;j<7;j++)line(w-57+j*13,h-5,w-36+j*13,h-26,col+'45',1.5);
       cross(w/2,h*.408,16,col,2);dot(w/2,h*.408,26,col+'57',1.3);
       txt('NO DATA',w/2,h*.74,m?24:18,col,mono,3,'center')
      }
      const by=p&&['pick','duo','coffee'].includes(p.n.view)?sh-(m?45:37):0;
      path([[0,by],[98,by],[85,by+(m?45:37)],[0,by+(m?45:37)]],sel?gold:'#06111fee');
      txt(badge,45,by+(m?23:19),m?23:19,sel?ink:white,mono,1.4,'center');
      if(sel&&entry&&v.flash>0&&badge===v.mark){
       let r=h*M(-.12,1.4,S(1-v.flash,.4,1));
       rect(0,r-64,w,65,grad(0,r-64,0,r,[0,gold+'00'],[1,gold+'77']));line(0,r,w,r,white,2.6);flare(w*.5,r,w,gold,.67)
      }
    });
    path(poly,col+(sel?'ff':point?'cc':'70'),sel?2.5:1.3,true);
    if(sel){
      path([[w-40,h+5],[w-11,h+5],[w+5,h-11],[w+5,h-38]],gold,3);
      flare(w*.8+sin(t*1.4)*32,0,94,gold,.77);star(w-4,h-4,6,gold)
    }
  };
  a(.12+.88*u,()=>at(x+slide,y,draw));
  hit(id,badge+'　'+(p?p.title+'　'+p.time+(entry.lock?'　保護中':''):'空き')+(sel?'　選択中':''),x,y,w,h)
 }
 function shelfGrid(v,x,py,gy,bottom,w){
   const V=Vault,manual=v.mode==='save',ph=m?82:58;
   const sizes=[70,70,70,70,70,116,128,128],mul=w/(v.story&&!manual?594:722);
   let left=x;
   for(const [i,str] of V.labels.entries()){
     if(manual&&i>4||v.story&&i===7)break;
     const width=sizes[i]*mul,active=v.page===i,id='page'+i;
     const col=active?ice:hot===id?white:fog;
     if(active){
      path(bevel(left+2,py,width-4,ph,9),ice+'23');line(left+2,py+ph,left+width-2,py+ph,ice,2.6);
      diamond(left+width/2,py+ph,4.6,white);light(left+width/2,py+ph,95,21,ice,.44)
     }else if(i!==0)line(left,py+.29*ph,left,py+.71*ph,ice+'42');
     txt(str,left+width/2,py+ph/2,m?(i<5?30:25):(i<5?23:19),col,i<5?mono:i===7?jp:eng,1,'center');
     hit(id,i<5?'ページ '+str:str,left,py,width,ph);left+=width
   }
   if(manual){
    txt(V.two(V.occupied(v))+' / 30',left+(m?85:72),py+ph/2,m?23:19,fog,mono,.6,'center');
    button('quick','Q.SAVE',x+w-(m?204:176),py,m?204:176,ph,false,ice,m?25:19)
   }
   const gap=m?19:20,cw=(w-gap)/2,ch=(bottom-gy-gap*2)/3;
   V.list(v).forEach((entry,i)=>reel(v,x+i%2*(cw+gap),gy+floor(i/2)*(ch+gap),cw,ch,i,entry))
 }
 function hero(v,entry,x,y,w,h){
  const V=Vault,saveMode=v.mode==='save',p=V.info(entry),col=p.col;
  const u=fx.motion?S(v.glide,0,.34):1,pts=bevel(x,y,w,h,22),bottom=y+h;
  clip(pts,()=>{
   if(v.prev&&!saveMode&&u<1)printFrame(v.prev,x,y,w,h);
   a(!v.prev||saveMode?1:u,()=>printFrame(entry,x,y,w,h,1+.028*(1-u)));
   rect(x,y,w,h,grad(x,y,x,bottom,[0,'#01091652'],[.38,'#01091600'],[.58,'#0109162a'],[1,'#02091afb']));
   const code=saveMode?'NOW':V.current(v)?V.slot(v):'NOW';
   path([[x,y],[x+131,y],[x+111,y+49],[x,y+49]],gold);
   txt(code,x+61,y+25,25,ink,mono,2,'center');
   const en=p.n.route!=null&&p.n.phase===2?cast[p.n.route].en:phases[p.n.phase][1];
   txt(en,x+32,bottom-92,m?22:17,col,bar,3);
   title(p.title,x+29,bottom-45,m?49:43,white,serif,3,600,saveMode?1:v.step+.07);
   txt(p.place,x+w-30,bottom-43,m?25:20,white,jp,2,'right');
   if(!saveMode&&u<1){
    const dx=x+w*u;
    rect(dx-114,y,115,h,grad(dx-114,0,dx,0,[0,ice+'00'],[1,ice+'35']));line(dx,y,dx,bottom,ice+'df',2)
   }
  });
  path(pts,gold+'aa',1.6,true);
  path([[x-6,y+57],[x-6,y+20],[x+20,y-6],[x+80,y-6]],gold,2.6);
  path([[x+w+6,bottom-63],[x+w+6,bottom-20],[x+w-20,bottom+6],[x+w-74,bottom+6]],gold,2.6);
  flare(x+w*.25+sin(t)*37,bottom,126,gold,.6);
  for(let i=0;i<9;i++)line(x+w-94+i*8,y-4,x+w-89+i*8,y-12,i<3?gold:gold+'66',2);
  const qy=bottom+(m?44:36);
  const speaker=p.name,ls=m?23:19,sw=ls*speaker.length+29;
  path(bevel(x,qy-18,sw,36,7),col+'1b');
  txt(speaker,x+sw*.5,qy,ls,col,jp,1,'center');
  fitLine(p.line,x+sw+16,qy,w-sw-16,m?28:22,white,serif,.6,500);
  const y0=bottom+(m?112:91),l=x+48,r=x+w-48,pct=p.n.phase/3;
  const lineEnd=M(l,r,pct);
  line(l,y0,r,y0,fog+'46');line(l,y0,lineEnd,y0,gold,2);
  for(let j=0;j<=60;j++){
   const xx=M(l,r,j/60),k=j%5===0?5:2;
   if(j%20)line(xx,y0-k,xx,y0+k,j/60<pct?gold+'8d':ice+'43')
  }
  for(let j=0;j<4;j++){
   const xx=M(l,r,j/3),now=p.n.phase===j;
   diamond(xx,y0,now?10:6,ink);
   diamond(xx,y0,now?11:6,j<=p.n.phase?gold:fog,2);
   if(now){
    diamond(xx,y0,5,white);flare(xx,y0,89,gold,.9);
    dot(xx,y0,17+sin(3*t)*2,gold+'7a',1.15)
   }
   txt(phases[j][3],xx,y0+(m?36:29),m?24:18,now?gold:fog,mono,1,'center')
  }
 }
 function archiveScreen(v){
  const V=Vault,record=V.current(v),saveMode=v.mode==='save',live=V.capture(s);
  const entry=saveMode||!record?live:record;
  const x=m?38:64,w=m?824:678,y=m?259:214,h=m?K(340+(H-1500)*.27,340,462):374;
  const gy=y+h,ty=m?194:156,by=gy+(m?184:158),bh=m?84:65;
  orbit();archiveTop(v,saveMode);
  title(saveMode?'SAVE DATA':'LOAD DATA',x-2,ty,m?77:73,white,bar,2.7,700,v.phase+.045);
  const kind=saveMode?'現在のシーン':!record?'空きスロット':v.page===7?'体験用データ':V.date(record.stamp);
  const infoX=x+w;
  txt(kind,infoX,ty+(m?5:4),m?25:19.5,v.page===7?gold:ice,record&&v.page!==7&&!saveMode?mono:jp,1.6,'right');
  const edge=infoX-kind.length*(m?27:22)-27;
  if(edge>x+360){
   line(x+340,ty+3,edge,ty+3,ice+'45');diamond(edge,ty+3,4,ice)
  }
  hero(v,entry,x,y,w,h);
  const tools=v.page<5&&record,aw=tools?(m?462:383):w;
  const disabled=saveMode?record?.lock:!record;
  const label=saveMode?(record?.lock?'保護中':record?'ここに上書き':'ここにセーブ'):record?'ここから再開':'データなし';
  const poly=bevel(x,by,aw,bh,13);
  path(poly,disabled?'#182638':grad(x,by,x+aw,by,[0,'#e6b974'],[.5,hot==='primary'?white:'#ffeabf'],[1,'#edc581']));
  const col=disabled?fog:ink;
  txt(label,x+aw*.5,by+bh/2,m?30:24,col,jp,2.7,'center');
  if(!disabled){
    const xx=x+aw-49+4*sin(t*2),yy=by+bh*.5;
    path([[xx-21,yy],[xx+11,yy],[xx,yy-11]],ink,2.5);
    for(let j=0;j<6;j++)line(x+23+j*7,yy+9,x+32+j*7,yy-9,ink+(j<3?'c2':'45'),2);
    hit('primary',label,x,by,aw,bh)
  }
  if(tools){
    const size=(w-aw-26)/2;
    button('lock',record.lock?'保護解除':'保護',x+aw+13,by,record.lock?2*size+13:size,bh,false,record.lock?gold:ice,m?26:20);
    if(!record.lock)button('delete','削除',x+w-size,by,size,bh,false,rose,m?26:20)
  }
  const top=m?by+bh+28:131;
  shelfGrid(v,m?x:790,top,m?top+107:214,m?H-87:807,m?w:746);
  const fy=H-(m?42:43);
  line(x,fy-27,W-x,fy-27,ice+'45');
  const notice=v.session?'この画面を閉じるまで記録します':saveMode?'保存先を選択':v.page===7?'体験用の記録は読み取り専用です':v.page>=5?'新しい順に6件を記録':'再開する記録を選択';
  diamond(x+7,fy,6,gold,1.8);
  txt(notice,x+29,fy,m?23:18,v.session?rose:fog,jp,1.3);
  if(!m){
   txt(v.origin==='title'?'PGUP / PGDN      ESC   BACK':'F5   Q.SAVE      F9   Q.LOAD      PGUP / PGDN      ESC   BACK',W-x,fy,15.5,fog,mono,1.4,'right')
  }else{
   icon('mute',W-75,fy,1.45,hot==='mute'?gold:white);hit('mute',s.muted?'音をオンにする':'消音する',W-126,H-85,102,84)
  }
  if(v.flash>0&&v.mark===V.slot(v)&&!v.modal&&fx.motion){
    const x0=m?x:790,y0=m?top+107:214,gw=m?w:746,sp=m?19:20;
    const cw=(gw-sp)/2,ch=((m?H-87:807)-y0-2*sp)/3;
    const xx=x0+v.sel%2*(cw+sp),yy=y0+floor(v.sel/2)*(ch+sp);
    const from=m?[x+w*.5,gy]:[x+w,y+h*.52],to=m?[xx+cw*.5,yy]:[xx,yy+ch*.5];
    const ctrl=m?[from[0],to[1]-65]:[from[0]+16,to[1]];
    const pos=u=>[0,1].map(i=>M(M(from[i],ctrl[i],u),M(ctrl[i],to[i],u),u));
    const u=S(1-v.flash,0,.53);
    a(1-S(1-v.flash,.55,.93),()=>{
      for(let j=0;j<19;j++){
        const k=u-j*.021;
        if(k>0)path([pos(max(0,k-.021)),pos(k)],opacity(gold,1-j/19),2.4)
      }
      const [dx,dy]=pos(u);flare(dx,dy,119,gold,.86);star(dx,dy,8,white)
    })
  }
  if(v.timer>0&&!v.modal){
    const tw=m?602:477,b=by-2;
    a(K(v.timer*5),()=>{
     path(bevel(x+w*.5-tw*.5,b-59,tw,56,10),'#061426fa');
     txt(v.toast,x+w*.5,b-31,m?25:20,gold,jp,1,'center')
    })
  }
  if(v.modal){
    hits=[];const del=v.modal==='delete',writing=v.modal==='save';
    const w0=m?802:743,h0=m?582:480,x0=X-w0/2,y0=Y-h0/2,brand=del?rose:gold;
    rect(0,0,W,H,opacity('#01050f',fx.motion?.48+.33*S(v.phase,0,.16):.81));const border=bevel(x0,y0,w0,h0,24);
    path(border,'#0a1728');path(border,brand+'b9',1.8,true);
    line(x0+35,y0,x0+w0-35,y0,brand,3);flare(X,y0,185,brand,.7);
    const key=del?'DELETE':writing?(record?'OVERWRITE':'SAVE'):v.modal==='quickLoad'?'QUICK LOAD':'LOAD';
    const question=del?'この記録を削除しますか？':writing?(record?'ここに上書きしますか？':'ここにセーブしますか？'):'この記録から再開しますか？';
    txt(key+'   /   '+V.slot(v),X,y0+55,m?36:31,brand,bar,4,'center');
    txt(question,X,y0+116,m?39:33,white,jp,2,'center');
    const item=record||entry,q=V.info(item),mx=x0+44,my=y0+(m?183:158);
    printFrame(item,mx,my,222,125);
    four(mx+111,my+62.5,230,133,14,brand);
    txt(q.title,mx+253,my+19,m?33:28,white,serif,1.6);
    txt(q.place+'   /   '+q.time,mx+253,my+67,m?24:21,ice,jp,1);
    txt(v.page===7?'体験用データ':V.date(item.stamp),mx+253,my+106,m?22:18,fog,v.page===7?jp:mono,1);
    const msg=del?'削除すると元に戻せません':writing?(record?'上書き後　'+V.info(live).title:'この台詞から読み直せます'):'保存していない進行は失われます';
    txt(msg,X,y0+h0-(m?181:143),m?27:21,del?rose:fog,jp,1.1,'center');
    const cw=(w0-108)/2,cy=y0+h0-(m?131:104);
    button('cancel','キャンセル',mx,cy,cw,m?89:68);
    button('accept',del?'削除する':writing?(record?'上書きする':'セーブする'):'再開する',mx+cw+20,cy,cw,m?89:68,true,brand)
  }
  if(v.fly){
    hits=[];const u=S(v.fly.elapsed,0,.46);
    rect(0,0,W,H,opacity(ink,u));
    printFrame(v.fly.entry,M(x,0,u),M(y,0,u),M(w,W,u),M(h,H,u),1+.035*sin(PI*u));
    flare(X,M(y+h,H,u),W*.6,gold,sin(PI*u))
  }
 }
