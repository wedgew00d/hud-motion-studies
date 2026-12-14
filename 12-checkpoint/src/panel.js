 function icon(id,x,y,k,col){
  at(x,y,()=>{
   c.lineCap='round';c.lineJoin='round';
   const l=(...v)=>path(v,col,2.1),L=(...v)=>line(...v,col,2);
   if(id==='auto'||id==='skip'){
    for(let d of id==='skip'?[-6,4]:[0])path([[-5+d,-9],[7+d,0],[-5+d,9]],col,id==='skip'?1.5:0,true);
    if(id==='auto')dot(0,0,14,col,1.45,-1,3.75)
   }
   if(id==='log'){for(let j=-1;j<=1;j++){L(-6,j*7,12,j*7);rect(-13,j*7-1.4,2.8,2.8,col)}}
   if(id==='hide'){l([-14,0],[-7,-6],[0,-8],[7,-6],[14,0],[7,6],[0,8],[-7,6],[-14,0]);dot(0,0,4,col);L(-10,11,10,-11)}
   if(id==='cfg')for(let i=-1;i<2;i++){let u=i===0?6:-5+i*2;L(-12,8*i,u-4,8*i);L(u+4,i*8,12,i*8);dot(u,i*8,3,col,1.7)}
   if(id==='fs')for(const dx of [-1,1])for(const dy of [-1,1])l([dx*4,dy*11],[dx*11,dy*11],[dx*11,dy*4]);
   if(id==='mute'){
     path([[-13,-4],[-8,-4],[-1,-10],[-1,10],[-8,4],[-13,4]],col,1.9,true);
     if(s.muted){L(4,-4,12,4);L(4,4,12,-4)}else{dot(0,0,7,col,2,-.72,.72);dot(0,0,12,col,2,-.76,.76)}
   }
   if(id==='close'){L(-9,-9,9,9);L(9,-9,-9,9)}
  },k)
 }
 const title=(str,x,y,size,col=white,font=jp,sp=1,wt=700,elapsed=age)=>{
   if(!fx.kinetic||!fx.motion||elapsed>.75)return txt(str,x,y,size,col,font,sp,'left',wt);
   let dx=0;
   for(const [i,ch] of [...str].entries()){
    const v=S(elapsed,.019*i,.24+.019*i);
    a(v,()=>txt(ch,x+dx,y+10*(1-v),size,col,font,sp,'left',wt));
    c.font=wt+' '+size+'px '+font;dx+=c.measureText(ch).width+sp
   }
 }
 function emblem(x,y,k){
   at(x,y,()=>{
     dot(0,0,24,white+'ac',1.4,.12,5.72);
     dot(0,0,30,gold,2.15,-1.32,.38);
     at(0,0,()=>{star(0,0,18,white);dot(0,0,2.8,ink)},1.06,1.12,.23);
     at(0,0,()=>dot(0,0,39,gold,2,-.17,3.07),1,.26,-.46);
     diamond(9,-29,3,gold)
   },k)
 }
 function header(){
   const [name,,location,time]=phases[n.phase],k=m?1.2:1,y=m?74:62;
   emblem(m?64:82,y,k);
   const left=m?119:138;
   if(!m){
    txt('ASTER',left,y-10,29,white,eng,5.2);txt('CHECKPOINT',left+2,y+20,13,gold,mono,4);
    line(309,y-22,293,y+22,white+'55',1.25);
   }
   const bx=m?left:336;
   txt('SCENE   '+num(n.phase+1)+'   /   04',bx,y-17*k,14.5*k,gold,mono,2);
   title(n.phase===2?routes[n.route].chapter:name,bx,y+13*k,23*k,white,jp,2.1,700,t-chapterStart);
   const rx=W-(m?306:307);
   if(!m){
     txt(n.phase===2?routes[n.route].where:location,rx-466,y+1,18,white,jp,2,'right');
     txt(time,rx-348,y,30,gold,mono,.8,'right')
   }
   button('save',m?'保存':'セーブ',rx-(m?210:308),y-(m?36:26),m?94:131,m?72:52,0,gold,m?25:20);
   button('load',m?'読込':'ロード',rx-(m?105:158),y-(m?36:26),m?94:131,m?72:52,0,ice,m?25:20);
   for(let [j,id] of ['mute','cfg','fs'].entries()){
    const cx=rx+54+j*85;
    if(hot===id)light(cx,y,61,56,gold,.38);
    icon(id,cx,y,k*1.19,hot===id?gold:white);
    hit(id,[s.muted?'音をオンにする':'消音する','設定を開く','全画面切替'][j],cx-42,y-41,84,82)
   }
   const ly=m?139:113,p=(n.phase+1)/4;
   line(47,ly,W-47,ly,white+'38');line(47,ly,47+p*(W-94),ly,gold+'ac',1.8);
   for(let j=0;j<5;j++)diamond(47+(W-94)*j/4,ly,3.3,j/4<=p?gold:white+'a5');
   flare(47+p*(W-94),ly,77,gold,.65)
 }
 function footer(){
  const k=m?1.27:1,cy=H-(m?77:49),d=m?210:165;
  if(!m){
    for(let i=0;i<20;i++)line(111+i*6,cy+4,117+i*6,cy-5,i<4?hue:white+'63',1.6);
    txt('LOG  '+String(s.path.length).padStart(3,'0'),261,cy,16,white,mono,1.6);
    if(s.read.has(n.id)&&!s.justRead)txt('既読',395,cy,17,gold,jp,2)
  }
  for(const [j,[id,label]] of [['log','ログ'],['auto','オート'],['skip','スキップ'],['hide','非表示']].entries()){
   const x=(m?X:W-100-2*d)+(j-1.5)*d,lit=s[id]===true,col=lit?gold:hot===id?hue:white;
   if(lit||hot===id){
    light(x,cy,d*.66,44,col,.26);line(x-d*.34,cy+26*k,x+d*.34,cy+26*k,col,2);
   }
   icon(id,x-13*k-label.length*10*k,cy,1.03*k,col);
   txt(label,x+17*k,cy,18.5*k,col,jp,1.5*k,'center');
   hit(id,label,x-d*.5,cy-34*k,d-1,68*k)
  }
 }
 function wrap(str,cap){
  const lines=[];
  for(let part of str.split('\n')){
   while(part.length>cap){
    let b=cap;
    if(m&&part.length<=cap*2){
      b=Math.ceil(part.length/2);
      const words=Array.from(part).map((ch,i)=>'、。！？'.includes(ch)?i+1:0).filter(i=>i>=part.length-cap&&i<=cap&&abs(i-b)<6);
      if(words.length)b=words.sort((x,y)=>abs(x-b)-abs(y-b))[0]
    }
    if('、。！？……」』'.includes(part[b]))b--;
    if('「『'.includes(part[b-1]))b--;
    lines.push(part.slice(0,b));part=part.slice(b)
   }
   lines.push(part)
  }
  return lines
 }
 function panel(){
   const speaker=cast[n.who],narr=n.who===5;
   const w=m?824:1360,x=(W-w)/2,base=H-(m?147:96);
   const size=(m?35:31)*fx.size/100,sp=1.65,cap=floor((w-(m?104:225))/(size+sp)),rows=wrap(n.text,cap);
   const leading=size*1.54,bodyH=max(m?258:138,rows.length*leading+23);
   const h=bodyH+(m?115:91),y=base-h;
   const pts=[[x,y+23],[x+23,y],[x+w*.305,y],[x+w*.305+21,y+12],[x+w,y+12],[x+w,base-28],[x+w-28,base],[x,base]];
   clip(pts,()=>{
    const g=glass.getContext('2d'),k=canvas.height/H;
    g.drawImage(canvas,x*k,y*k,w*k,h*k,0,0,glass.width,glass.height);
    a(.6,()=>c.drawImage(glass,x,y,w,h));
    const op=fx.glass*.01;
    rect(x,y,w,h,grad(x,y,x+w*.18,base,[0,opacity('#020b1d',min(.98,op+.13))],[.43,opacity('#05172b',op)],[1,opacity('#030b1b',min(.99,op+.13))]));
    rect(x,y,w,h,grad(x,y,x+w,y,[0,hue+'1e'],[.32,hue+'00'],[1,'#1f335812']));
    for(let j=x;j<x+w;j+=236)for(let b=y;b<base;b+=124)a(.38,()=>c.drawImage(grain,j,b));
    light(x+182,y,343,79,hue,.18)
   });
   path(pts,white+'63',1.25,true);
   path([[x,y+78],[x,y+24],[x+24,y],[x+w*.305,y],[x+w*.305+21,y+12],[x+w*.44,y+12]],hue,2);
   path([[x+w,base-85],[x+w,base-28],[x+w-28,base],[x+w-109,base]],hue,2.4);
   const mx=x+(m?46:60),my=y+(m?66:51);
   diamond(mx+2,my,10,hue,1.8);diamond(mx+2,my,4,white);
   const jpName=narr?'航海日誌':speaker.name;
   title(jpName,mx+32,my,m?34:28,hue,jp,3);
   const nx=mx+37+jpName.length*(m?37:31);
   if(!m||jpName.length<7)txt(narr?'LOGBOOK':speaker.en,nx+23,my+3,m?19:17,white,bar,2.4);
   if(!m){
    if(speaker.role)txt(speaker.role,x+w-267,my+1,16,fog,jp,2,'right');
    line(x+w-242,my-9,x+w-242,my+10,white+'6e');
    wave(x+w-215,my,152,18,hue,n.who,finished(s)?.26:1)
   }else wave(x+w-169,my,127,16,hue,n.who,finished(s)?.32:1);
   line(mx-9,my+(m?38:30),x+w-48,my+(m?38:30),white+'30');
   const top=my+(m?52:40)+leading/2;
   let start=0;
   save(()=>{
    c.shadowColor='#000b';c.shadowBlur=4;
    const font=fx.font?jp:serif;
    for(let [j,v] of rows.entries()){
     const visible=v.slice(0,max(0,s.seen-start)),sy=top+leading*j;
     const hl=n.accent&&v.indexOf(n.accent);
     if(fx.kinetic&&n.accent&&hl>=0){
      const a=visible.slice(0,hl),b=visible.slice(hl,hl+n.accent.length),d=visible.slice(hl+n.accent.length);
      let dx=mx;
      for(let [r,str] of [a,b,d].entries()){
       const lift=r===1&&!finished(s)&&fx.motion?-2.5:0;
       if(r===1&&str.length&&fx.motion){
        const w=str.length*(size+sp);
        light(dx+w*.5,sy,w*.84,size*1.55,gold,finished(s)?.08:.16)
       }
       txt(str,dx,sy+lift,size,r===1?gold:white,font,sp,'left',500);
       c.letterSpacing=sp+'px';dx+=c.measureText(str).width;c.letterSpacing='0px'
      }
     }else txt(visible,mx,sy,size,white,font,sp,'left',500);
     start+=v.length
    }
   });
   if(!ready(s)){
    const xx=x+w-(m?76:91),yy=base-(m?57:65);
    at(xx,yy,()=>{
     const v=finished(s),r=23,angle=v?t*.73:-PI*.5;
     dot(0,0,r,white+'58',1.3);
     dot(0,0,r,hue,2,angle,angle+(v?4.26:TAU*s.seen/length(n)));
     if(v){
      diamond(0,sin(t*3)*2,10,hue,2);diamond(0,sin(t*3)*2,4,white);
      light(0,0,37,36,hue,.34)
     }
    },m?1.21:1);
    if(!m)txt(s.skip?'SKIP':s.auto?'AUTO':n.end?'END':'NEXT',xx,yy+38,12,hue,mono,2,'center')
   }
   return y
 }
 function button(id,str,x,y,w,h,selected=false,col=ice,sz=m?29:21){
  const lit=hot===id||selected,b=bevel(x,y,w,h,13);
  path(b,lit?grad(x,y,x+w,y,[0,col],[1,white]):'#061326ed');
  path(b,lit?white:col+'93',1.6,true);
  txt(str,x+w/2,y+h/2,sz,lit?ink:white,jp,1.2,'center');
  hit(id,str,x,y,w,h)
 }
 function choices(y){
   const count=n.choice.length,w=m?782:count===3?445:620,h=m?91:84;
   const top=y-(m?count*(h+11)+25:h+39);
   for(let [j,[str]] of n.choice.entries()){
    const x=X-w/2+(m?0:(j-(count-1)/2)*(w+21));
    const id='pick'+j,sel=s.cursor===j,col=count===3?cast[j].color:gold,cy=top+(m?j*(h+11):0);
    const op=fx.motion&&fx.kinetic?S(s.wait,.045*j,.2+.045*j):1;
    a(.48+.52*op,()=>at(29*(1-op),0,()=>{
      const b=bevel(x,cy,w,h,15);
      path(b,'#041123f5');path(b,grad(x,cy,x+w,cy,[0,col+(sel?'59':'17')],[1,col+'02']));
      path(b,sel?col:col+'8e',sel?2.5:1.3,true);
      path([[x+11,cy+h-1],[x+72,cy+h-1],[x+87,cy+1],[x+15,cy+1],[x+1,cy+16],[x+1,cy+h-1]],sel?col:col+'3a');
      txt(['A','B','C'][j],x+42,cy+h/2,31,sel?ink:col,bar,1,'center');
      txt(str,x+(m?120:101),cy+h/2,m?30:count===3?21:24,white,jp,1.2);
      diamond(x+w-46,cy+h/2,10,col,1.4);if(sel){diamond(x+w-46,cy+h/2,4,white);flare(x+93,cy+h,137,col,.72)}
    }));
    hit(id,str,x,cy,w,h)
   }
 }
 function ending(){
   const y=m?H*.565:466,amount=Player.endings(s).length;
   rect(0,0,W,H,grad(0,0,0,H,[0,'#02061400'],[.38,'#02122410'],[.69,'#020d20dc'],[1,'#020717ef']));
   line(X-320,y,X+320,y,gold+'9e');star(X,y,12,gold);flare(X,y,211,gold);
   txt('A S T E R     /     E P I L O G U E    '+num(n.route*2+n.ending+1),X,y+48,18,gold,mono,1.5,'center');
   txt(n.end,X,y+120,m?57:51,white,serif,6,'center',600);
   txt('結末　'+num(amount)+' / 06',X,y+186,m?25:19,gold,jp,3,'center');
   const w=m?640:300,h=m?83:68;
   for(let [j,[key,str]] of [['again','返事を選び直す'],['route','別の相手を選ぶ'],['reset','最初から読む']].entries()){
    const x=m?X-w/2:X+(j-1)*(w+21)-w/2;
    button(key,str,x,y+238+(m?j*102:0),w,h,s.cursor===j,gold)
   }
 }
 function overlay(){
  rect(0,0,W,H,'#010616b5');
  const log=s.overlay==='log',w=m?828:1136,h=m?min(1430,H-82):804,x=X-w/2,y=Y-h/2,r=x+w,b=y+h;
  const shape=bevel(x,y,w,h,27);
  path(shape,grad(x,y,r,b,[0,'#102944f8'],[.4,'#07172bf9'],[1,'#030d21f9']));
  path(shape,ice+'84',1.4,true);
  line(x+27,y,x+w*.48,y,gold,2);
  light(x+128,y+74,277,142,ice,.15);
  txt(log?'BACKLOG':'SETTINGS',x+43,y+64,m?59:54,white,bar,3);
  txt(log?'会話履歴':'環境設定',x+(log?m?308:292:m?313:284),y+70,m?26:21,gold,jp,2);
  icon('close',r-66,y+64,m?1.7:1.26,hot==='close'?gold:white);
  hit('close','閉じる',r-111,y+18,90,90);
  line(x+42,y+121,r-42,y+121,white+'40');
  if(log){
   const list=s.path,count=5,end=list.length-s.logPage*count,start=max(0,end-count),dh=(h-(m?360:275))/count;
   txt('行を選ぶと、その場面から読み直せます。',x+46,y+157,m?23:17,fog,jp,1);
   for(let i=start;i<end;i++){
    const v=E.nodes[list[i]],sp=cast[v.who],id='jump'+i,yy=y+(m?214:185)+(i-start)*dh;
    const xx=x+41,len=w-82,hh=dh-7;
    const q=hot===id||i===list.length-1,cc=sp.color;
    path(bevel(xx,yy,len,hh,10),q?cc+'22':white+'08');
    rect(xx,yy+10,3,hh-20,cc);
    txt(num(i+1),xx+25,yy+(m?35:27),m?23:17,cc,mono,2);
    txt(sp.name||'航海日誌',xx+76,yy+(m?35:27),m?26:20,cc,jp,1.4);
    if(v.choice){
     const choice=v.choice.find(p=>p[1]===list[i+1]);
     txt(choice?'選択　'+choice[0]:'選択待ち',xx+len-19,yy+(m?35:27),m?20:16,gold,jp,.8,'right')
    }
    const lines=wrap(v.text.replaceAll('\n',m?'':'　'),m?26:45);
    for(const [j,str] of lines.entries())txt(str,xx+25,yy+(m?85:56)+j*(m?36:24),m?24.5:20,white,serif,.65,'left',500);
    hit(id,(sp.name||'航海日誌')+'　'+v.text,xx,yy,len,hh)
   }
   const h0=m?83:58,y0=b-(m?116:75);
   if(start)button('older','前の記録',x+42,y0,210,h0,0,gold);
   if(end<list.length)button('newer','次の記録',r-252,y0,210,h0,0,gold);
   txt(num(start+1)+' – '+num(end)+'  /  '+num(list.length),X,y0+h0/2,m?25:20,white,mono,1.5,'center')
  }else{
   const list=[
    ['rate','文字速度','字/秒'],['size','文字サイズ','％'],['glass','ウィンドウ濃度','％'],['font','書体',['明朝','ゴシック']],
    ['auto','自動送り',['','遅い','標準','速い']],['master','全体音量','％'],['motion','モーション'],['face','表情・瞬き'],
    ['focus','ピント・照明'],['kinetic','文字演出'],['glow','光の演出'],['bgm','BGM 音量','％']
   ];
   const dh=m?(h-355)/12:75,ww=m?w-90:(w-136)/2;
   for(const [i,[key,label,unit=['OFF','ON']]] of list.entries()){
    const xx=x+46+(m?0:(i%2)*(ww+44)),yy=y+(m?185:182)+dh*(m?i:floor(i/2)),v=fx[key];
    line(xx,yy+dh*.49,xx+ww,yy+dh*.49,white+'26');
    txt(label,xx,yy,m?26:20,white,jp,1);
    const val=Array.isArray(unit)?unit[v]:v+unit;
    txt(val,xx+ww-(m?157:117),yy,m?26:19,ice,jp,1,'center');
    const bw=m?81:60,bh=min(78,dh-5);
    for(const sign of [-1,1]){
     const cx=xx+ww-(m?157:117)+sign*(m?116:87),id=(sign===1?'plus-':'minus-')+key;
     path(bevel(cx-bw/2+1,yy-bh/2+4,bw-2,bh-8,7),hot===id?ice+'5f':ice+'14');
     line(cx-9,yy,cx+9,yy,white,2.2);if(sign>0)line(cx,yy-9,cx,yy+9,white,2.2);
     hit(id,label+'　'+val+(sign>0?'　増やす':'　減らす'),cx-bw/2,yy-bh/2,bw,bh)
    }
   }
   txt('設定はこの作品に自動保存されます',X,b-(m?154:133),m?22:17,fog,jp,1,'center');
   button('reset','最初から読む',x+46,b-(m?109:93),m?340:355,m?75:61,false,gold);
   button('close2','会話に戻る',r-46-(m?340:355),b-(m?109:93),m?340:355,m?75:61,true,ice)
  }
 }
 return function draw(state,width,height,book=null){
  W=width;H=height;X=W/2;Y=H/2;m=H>W;s=state;t=s.t;n=node(s);age=s.age;hot=s.hot;hits=[];fx=s.fx;
  hue=cast[n.who].color;
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  if(book?.open){if(book.fly)prior=null;t=book.clock;archiveScreen(book);return hits}
  scene();
  if(!s.hidden){
   header();
   if(s.over)ending();
   else{
    const y=panel();
    if(ready(s))choices(y);
    else hit('go','台詞を全文表示・次へ',0,m?137:113,W,H-(m?277:200));
    footer()
   }
   if(s.ttl>0){
    const y=m?179:157;
    path(bevel(X-234,y-26,468,52,9),'#030e22ed');
    txt(s.notice,X,y,m?25:20,gold,jp,1,'center')
   }
  }else hit('show','ウィンドウを表示',0,0,W,H);
  if(s.overlay){hits=[];overlay()}
  return hits
 }
}
