 function signature(x,y,k){
  at(x,y,()=>{
    at(20,-2,()=>{
      for(let j=0;j<2;j++)dot(0,0,22,hue,2.4,j*PI+.3,j*PI+2.74);
      for(let n of [-1,1])path([[n*5-6,0],[n*5+4,-8],[n*5+4,8]],white);
      star(20,-10,4,hue)
    });
    save(()=>{c.transform(1,0,-.14,1,0,0);txt('RETRACE',57,-10,32,white,eng,4)});
    txt('ASTER  /  MEMORY THEATER',56,16,12.5,hue,mono,1.45)
  },k)
 }
 function tabs(){
   const y=mobile?177:51,b=mobile?264:223,hh=mobile?84:64;
   cast.forEach((p,i)=>{
    let x=X+(i-1)*b-b/2+(mobile?0:-120),id='hero'+i,z=i===idx,focus=z||on(id),h=p.color;
    let f=bevel(x+4,y-hh*.5,b-9,hh,10);
    if(focus)path(f,grad(x,y-hh*.5,x,y+hh*.5,[0,h+'05'],[1,h+'32']));
    let x0=x+10,w=mobile?78:68;
    a(focus?1:.74,()=>clip([[x0+12,y-hh*.42],[x0+w+12,y-hh*.42],[x0+w,y+hh*.42],[x0,y+hh*.42]],()=>{
      rect(x0,y-hh*.5,w+15,hh,p.color+'3b');
      portrait(art[p.id+'-portrait'],x0,y-hh*.42,w+14,hh*.84,i)
    }));
    txt(p.short,x0+w+23,y-(mobile?16:12),mobile?20:15.5,focus?h:fog,bar,2.4);
    txt(p.jp,x0+w+22,y+(mobile?13:11),mobile?19:16,focus?white:'#c4d3e3',jp,.5);
    if(s.records[s.picks[i]].star)icon('saved',x+b-22,y-16,.59,h);
    if(focus){
      let n=z?1:.5;
      line(x+6,y+hh*.5,x+(b-15)*n,y+hh*.5,h,2.2);
      if(z)flare(x+b*(.45+sin(t*1.3)*.21),y+hh*.5,83,h,.88)
    }
    hit(id,p.jp+'の回想',x,y-hh*.63,b,hh*1.26)
   })
 }
 function ring(x,y,r){
  // Two open arcs trace the clock without covering the expression.
  at(x,y,()=>{
    for(let side of [0,1]){
     const p=side===0?-.97:PI-.84,len=side===0?1.84:1.16;
     dot(0,0,r,hue+'54',1,p,p+len);dot(0,0,r+18,white+'50',1,p+.1,p+len*.74);
     for(let j=0;j<=48;j++){
      const q=p+len*j/48,b=r+(j%6?4:10);
      line(cos(q)*r,sin(q)*r,cos(q)*b,sin(q)*b,white+(j%6?'54':'ab'),j%6?.8:1.7)
     }
     const q=p+len*(.5+.22*sin(.57*t+side));
     dot(0,0,r,hue,2.3,q-.12,q);diamond(r*cos(q),r*sin(q),5,white);light(r*cos(q),r*sin(q),30,30,hue,.76)
    }
  })
 }
 function theaterArt(){
   bg('hall',W,H,1.08);
   rect(0,0,W,H,'#030a17a5');
   const area=menuArea(eid(s)),bot=area.h,x=area.x;
   const anchor=menuImage(eid(s),area);
   rect(0,0,W,bot,grad(0,0,0,bot,[0,'#010815e8'],[mobile?.22:.16,'#0208152c'],[.49,'#02081900'],[.76,mobile?'#030915c0':'#03091526'],[1,ink]));
   if(!mobile){
    rect(0,0,W,bot,grad(0,0,W,0,[0,'#030914ec'],[x/W,ink],[x/W+.105,'#030914b2'],[.54,'#04091313'],[.77,'#03091400'],[1,'#06142464']));
    rect(0,0,W,H,grad(0,0,0,H,[0,'#010514b8'],[.14,'#03091400'],[.63,'#03091400'],[.79,ink],[1,ink]));
    ring(anchor[0],anchor[1]+113,337);
    txt(num(number(eid(s))),W-72,176,36,white,bar,2,'center');line(W-73,205,W-73,268,white+'a0');
    txt(num(Memory.groups[idx].length),W-72,291,18,fog,mono,1,'center');
    for(let j=0;j<23;j++)rect(W-74,328+j*8,j%5?4:13,1.3,hue+(j%5?'88':'cd'));
    for(let j=0;j<4;j++)cross(39,165+118*j,4,hue+'a0');
    light(230,333,640,505,hue,.065)
   }else{
    rect(0,bot,W,H-bot,ink);
    rect(0,0,W,bot,grad(0,0,0,bot,[0,'#010611'],[.15,'#010714aa'],[.28,'#01071400'],[.56,'#03091400'],[.82,'#030914a8'],[1,ink]));
    if(bot>=1090)ring(anchor[0],anchor[1]+72,355)
   }
   dust()
 }
 function heroTitle(){
   const p=current(s),r=Memory.record(s),x=mobile?57:93,y=mobile?H-976:181;
   const appear=!fx.motion||s.age>.8?1:E(s.age,0,.63);
   at(x,y,()=>{
    const gap=mobile?231:172,sz=mobile?42:29;
    for(let d=0;d<2;d++){
     const id=d?'epNext':'epPrev',px=d*gap+sz*.55;
     const side=d?1:-1;
     path(bevel(px-sz*.82,-sz*.69,sz*1.64,sz*1.38,6),on(id)?hue+'52':'#06142599');
     path(bevel(px-sz*.82,-sz*.69,sz*1.64,sz*1.38,6),hue+'88',1.3,true);
     path([[px-side*sz*.12,-sz*.24],[px+side*sz*.13,0],[px-side*sz*.12,sz*.24]],white,2.4);
     hit(id,d?'次の回想':'前の回想',x+px-sz,y-sz,sz*2,sz*2)
    }
    txt(num(number(eid(s)))+' / '+num(Memory.groups[idx].length),sz*.55+gap*.5,0,mobile?26:20,hue,mono,1.8,'center');
    txt(p.tag,gap+sz*2.15,0,mobile?20:16,white,mono,2);
    const sep=mobile?91:89;
    moveLabel(p.name,-4,sep,mobile?80:min(78,485/p.name.length),white,serif,4,appear);
    const u=mobile?176:162;
    icon('rewind',12,u,.84,hue);
    txt(p.time,39,u,mobile?25:19,white,mono,1.4);
    let by=mobile?215:174;
    rect(by,u-9,1,18,hue+'88');txt(p.room,by+25,u,mobile?24:18,white,jp,2.2,undefined,500);
    txt(p.tease,-10,mobile?250:224,mobile?29:25,'#f1f7ff',serif,1.6,'left',500);
    let h=mobile?97:68,w=mobile?389:292,yy=mobile?311:284;
    let lit=on('start');
    light(.45*w,yy+.5*h,w*.96,90,hue,lit?.4:.2);
    const k=bevel(0,yy,w,h,13);
    path(k,grad(0,yy,w,yy,[0,white],[1,lit?white:hue]));
    icon('play',h*.61,yy+h*.5,mobile?1.53:1.14,ink);
    txt('回想を再生',w*.56,yy+h*.5,mobile?31:23.5,ink,jp,5,'center');
    path([[w-22,yy+h-5],[w-5,yy+h-22]],ink,1.6);
    hit('start','回想を再生',x,y+yy,w,h);
    const mx=w+14,b=bevel(mx,yy,h,h,11);
    path(b,on('mark')?hue+'44':'#041628bb');path(b,hue+'a8',1.2,true);
    icon(r.star?'saved':'mark',mx+h/2,yy+h/2,mobile?1.59:1.14,r.star?hue:white);
    hit('mark',r.star?'お気に入りを解除':'お気に入りに登録',x+mx,y+yy,h,h);
    const start=mx+h+(mobile?57:52),cy=yy+h*.5;
    for(let j=0;j<2;j++){
     let xx=start+j*(mobile?87:67),done=r.read&(1<<j);
     let id='route'+j,rad=mobile?43:31;
     if(on(id))light(xx,cy,rad*2,rad*2,hue,.45);
     hit(id,'返答'+('AB'[j])+'から再生　'+p.answers[j],x+xx-rad,y+cy-rad,2*rad,2*rad);
     diamond(xx,cy,mobile?30:22,done?hue:on(id)?'#25516b':'#0b1a2acc');diamond(xx,cy,mobile?30:22,done?hue:'#83909e',1.3);
     txt('AB'[j],xx,cy,mobile?24:17,done?ink:white,mono,0,'center');
    }
   })
 }
 function thumb(j,x,y,w,h){
  const id='ch'+j,p=current(s),f=on(id),isGate=j===3;
  const tone=isGate?'#ffce8c':hue;
  const shape=bevel(x,y,w,h,10);
  clip(shape,()=>{
    at(x,y,()=>{
      const zoom=f?1.075:1;
      if(j<2){
       bg(sceneOf(idx),w,h,zoom+(j===1?.29:0));
       if(j===1)actor(idx,w*.5,-h*.12,w/1040*zoom,0,0)
      }else if(j===4){
       shot(eid(s),0,0,w,h,1.66*zoom,.5,.47,1)
      }else shot(eid(s),0,0,w,h,(j===2?1:1.26)*zoom,.5,j===3?.49:.24,0);
      rect(0,0,w,h,grad(0,0,0,h,[0,'#02091548'],[.43,'#02091505'],[1,'#020813ed']));
      if(!f)rect(0,0,w,h,'#06142425');
      if(isGate){
       const x=w-41,y=h*.39;
       light(x,y,53,53,'#ffb779',.6);
       path([[x-16,y],[x-6,y],[x+5,y-11],[x+14,y-11]],white,2);
       path([[x-6,y],[x+5,y+11],[x+14,y+11]],white,2);
       diamond(x+13,y-11,4,white);diamond(x+13,y+11,4,white)
      }
    })
  });
  path(shape,tone+(f?'ff':isGate?'a0':'52'),f?2.5:1,true);
  path([[x+10,y],[x+53,y],[x+43,y+28],[x,y+28],[x,y+10]],f?tone:'#020d1ddb');
  txt('0'+(j+1),x+21,y+14,17,f?ink:white,mono,1,'center');
  txt(p.names[j],x+14,y+h-21,min(mobile?21:18,(w-88)/p.names[j].length-1),white,jp,1);
  txt(stamp(chapters[j]),x+w-14,y+h-20,mobile?16:15,tone,mono,.8,'right');
  if(f){line(x+3,y+h+4,x+w-10,y+h+4,hue,2);flare(x+w*.42,y+h+4,69,hue)}
  hit(id,p.names[j]+'から再生',x,y,w,h)
 }
 function index(){
   theaterArt();
   signature(mobile?39:63,mobile?67:52,mobile?.88:1);
   tabs();tools();heroTitle();
   const x=mobile?57:93,w=W-2*x,y=mobile?H-500:606;
   line(x, mobile?242:104,W-x,mobile?242:104,white+'36');
   txt('CHAPTERS',x,y,mobile?26:21,white,bar,3.8);
   txt('チャプター選択',x+(mobile?169:151),y,mobile?22:16,fog,jp,2.1);
   const record=Memory.record(s),n=(record.read&1)+(record.read>>1);
   txt('ENDINGS   0'+n+' / 02',W-x,y,mobile?20:16,hue,mono,1.4,'right');
   const pos=hot.startsWith('ch')?chapters[+hot[2]]/duration:0;
   spectrum(x,y+49,w,pos,.89,true);
   const gap=mobile?15:17,tw=(w-4*gap)/5;
   for(let j=0;j<5;j++){
    if(mobile){
     const b=j<3?(w-2*gap)/3:(w-gap)/2;
     thumb(j,x+(j<3?j:j-3)*(b+gap),y+(j<3?87:259),b,j<3?157:174)
    }else thumb(j,x+j*(tw+gap),y+87,tw,143)
   }
   if(!mobile){
    txt('I    回想一覧      /      1 – 3    人物      /      Q   E    回想切替      /      ENTER    再生      /      M    音声',x,H-30,14.5,fog,jp,1.2,'left',500);
    txt('ASTER    /    09      +      00:36',W-x,H-30,14,hue,mono,1.8,'right')
   }
 }
