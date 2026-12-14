 function reel(){
  const u=s.time,n=beat(u),k=(fx.motion?u:0),b=s.route||0;
  const photo=n>=4;
  if(!photo){
    bg(sceneOf(idx),W,H,1.02+k*.012,.36+k*.013);
    if(n>=2){
      const sc=(mobile?1.515:1.055)*(1+.022*sin(k));
      actor(idx,W*(mobile?.52:.57)+s.px*13,(mobile?H*.109:-83)+sin(k*1.6)*3,sc,0,fx.face?band(k,9.16,9.29,9.37,9.48):0);
    }
    light(X,H*.78,W*.7,H*.51,hue,.18);
    dust()
  }else{
    let z=1,ax=.56,ay=mobile?.347:.32;
    if(n<6){z=1+.1*S(k,12,18);ax=.59}
    else if(s.screen==='choice'){z=mobile?1.03:1.27;ax=mobile?.49:.714;ay=.36}
    else if(n<9){z=1.25+.17*S(k,18,27);ay=.4;ax=.51+.065*b}
    else if(n<11){z=1+.09*S(k,27,33);ax=.53}
    else{z=1.19-.15*S(k,33,36);ax=.57}
    const mix=fx.face?max(band(u,20.92,21.1,23.73,24.05),S(u,b?28.9:30, b?29.22:30.4)):0;
    shot(eid(s),0,0,W,H,z,ax+(fx.motion?s.px*.009:0),ay,mix)
  }
  if(fx.motion&&s.screen==='play'){
   for(let at of [6,12,27,33]){
    const v=band(u,at-.16,at,at,at+.55);
    a(.27*v,()=>rect(0,0,W,H,hue),'lighter');
    if(v>0)flare(W*S(u,at-.13,at+.51),H*.5,W*.48,hue,v)
   }
  }
 }
 function upper(){
   rect(0,0,W,199,grad(0,0,0,199,[0,'#020816ed'],[1,'#03091400']));
   control('exit','回想一覧へ','back',mobile?64:76,mobile?69:52,mobile?47:35);
   let x=mobile?145:140,y=mobile?67:53;
   txt(current(s).name,x,y-12,mobile?29:24,white,serif,2);
   txt('RETRACE  /  '+hero.short+(s.route==null?'':'   +   ROUTE '+'AB'[s.route]),x,y+(mobile?24:18),mobile?18:13,hue,mono,2);
   tools()
 }
 function choice(){
  const story=current(s),record=Memory.record(s),x=mobile?54:94,y=mobile?H-637:267,w=mobile?792:622,h=mobile?127:85;
  if(!mobile)rect(0,0,W,H,grad(0,0,W,0,[0,'#020a18fa'],[.22,'#030a16de'],[.48,'#02081571'],[.7,'#01102400']));
  rect(0,0,W,H,grad(0,0,0,H,[0,'#02091800'],[mobile?.45:.37,'#02091800'],[.9,mobile?'#020819ed':'#02081977'],[1,'#020812dd']));
  const ended=s.screen==='end';
  txt(ended?'MEMORY COMPLETE':'BRANCH POINT',x,y,mobile?29:23,hue,bar,5);
  const xx=x+(mobile?320:268);
  line(xx,y,x+w-103,y,hue+'88');diamond(xx,y,4,hue);
  txt(ended?'00:36':'00:18',x+w,y,mobile?24:21,white,mono,2,'right');
  if(ended){
    txt('AB'[s.route]+'  /  '+story.ends[s.route],x,y+90,mobile?62:52,white,serif,4,'left',500)
  }else{
    txt(story.ask,x-16,y+89,min(mobile?42:36,(w+10)/story.ask.length-1),white,serif,1,'left',500)
  }
  const list=ended?['分岐に戻る','回想一覧へ']:story.answers,ids=ended?['rewind','back']:['a','b'];
  for(let j=0;j<2;j++){
    const id=ids[j],focus=ids.includes(hot)?hot===id:s.pick===j;
    const yy=y+(mobile?177:159)+j*(h+18),cy=yy+h*.5;
    const b=bevel(x,yy,w,h,14),color=focus?ink:white;
    path(b,focus?grad(x,yy,x+w,yy,[0,hue],[1,white]):'#051322da');
    path(b,focus?white:hue+'aa',1.3,true);
    let ax=x+(mobile?65:52);
    if(ended)icon(j?'back':'rewind',ax,cy,mobile?1.53:1.26,color);
    else{
     diamond(ax,cy,mobile?33:24,color,1.4);
     txt('AB'[j],ax,cy,mobile?28:21,color,mono,0,'center')
    }
    txt(list[j],x+(mobile?128:104),cy,mobile?32:25,color,jp,1.6,'left',600);
    if(!ended&&record.read&(1<<j))txt('既読',x+w-32,cy,mobile?20:15,color,jp,1.5,'right');
    if(focus)flare(x+.85*w,yy+h,111,hue,.85);
    hit(id,list[j],x,yy,w,h)
  }
  txt(ended?(record.read===3?'この記憶の結末を両方見ました。':'別の返事で、もうひとつの結末へ。'):(s.jump>gate?'返答後、指定のチャプターから再生。':'ここで時間が止まります。')+(mobile?'':'　 A / B で選択'),x,y+(mobile?517:402),mobile?23:17,fog,jp,1.4,'left',500)
 }
 function playback(){
  const {speaker,line:voice}=caption(s),y=mobile?H-431:653;
  const x=mobile?59:155,w=W-2*x;
  rect(0,0,W,H,grad(0,0,0,H,[0,'#030a1400'],[mobile?.52:.47,'#030a1400'],[y/H,'#020817ca'],[1,'#020a18fd']));
  const opacity=fx.motion&&!s.paused?.3+.7*S(s.time%3,0,.18):1;
  a(opacity,()=>{
   if(speaker){
    txt(speaker,x,y,mobile?34:27,hue,jp,3);
    const left=x+speaker.length*(mobile?37:30)+32;
    line(left,y,left+94,y,hue+'a9');diamond(left+94,y,4,hue)
   }else txt('RECOLLECTION',x,y,mobile?25:19,hue,bar,3.6);
   const size=mobile?40:36;
   if(mobile&&voice.length>18){
     let l=18;
     for(let i=17;i>9;i--)if('、。！？'.includes(voice[i])){l=i+1;break}
     if('、。！？…'.includes(voice[l]))l++;
     txt(voice.slice(0,l),x,y+81,size,white,serif,1,'left',500);txt(voice.slice(l),x,y+144,size,white,serif,1,'left',500)
   }else txt(voice,x,y+(mobile?89:70),size,white,serif,1.4,'left',500)
  });
  const sy=mobile?H-195:807,by=mobile?H-93:860;
  const sx=mobile?x:94,bw=W-2*sx;
  spectrum(sx,sy,bw,s.time/duration,mobile?1.22:.89,true);
  hit('seek','回想の再生位置',sx,sy-(mobile?46:21),bw,mobile?92:42);
  const spacing=mobile?120:76,r=mobile?48:29;
  control('prev','前の台詞','prev',sx+r,by,r);
  control('pause',s.paused?'再生':'一時停止',s.paused?'play':'pause',sx+spacing+r,by,r,hue);
  control('next','次の台詞','skip',sx+spacing*2+r,by,r);
  if(!mobile){
    txt(stamp(s.time*1)+'  /  00:36',sx+260,by,18,fog,mono,1.5);
    txt(s.paused?'PAUSED':fx.manual?'MANUAL':'PLAYING',sx+506,by,17,hue,bar,2.3)
  }else txt(stamp(s.time)+'  /  00:36',W-x,y,22,fog,mono,1,'right');
  const end=W-sx;
  control('hide','表示を隠す','hide',end-r,by,r);
  const rx=end-(mobile?346:277);
  const f=on('rewind')?hue:white;
  icon('rewind',rx,by,mobile?1.55:1.1,f);
  txt('分岐へ',rx+(mobile?48:35),by,mobile?30:20,f,jp,1.8);
  if(!mobile)txt('[ R ]',rx+124,by,15,hue,mono);
  hit('rewind','分岐へ戻る',rx-32,by-r,mobile?231:212,2*r)
 }
 function player(){
  reel();
  if(s.clean){hit('restore','表示を戻す',0,0,W,H);return}
  if(s.screen==='play'){
   hit('advance','台詞を進める',0,120,W,H-(mobile?380:246));
   playback()
  }else choice();
  upper()
 }
 function draw(view,live=true){
  s=view;hero=cast[idx=s.i];hue=hero.color;fx=s.fx;hot=s.hot;t=fx.motion?s.t:0;
  const keep=hits;
  if(!live)hits=[];
  if(s.screen==='menu'||s.screen==='grid')gallery();else player();
  if(!live)hits=keep
 }
 function transition(state){
  const p=state.age/state.delay,f=E(p),sw=state.transition==='swap',rew=state.transition==='rewind';
  const back=rew||state.transition==='close';
  const x=W*(back?1-f:f),d=back?-1:1;
  const edge=x+d*111*(2*f-1);
  const prev=state.from;
  draw(state);
  clip([[edge-d*111,0],[back?0:W,0],[back?0:W,H],[edge+d*111,H]],()=>draw(prev,false));
  s=state;hero=cast[idx=s.i];hue=hero.color;
  const q=band(p,0,.28,.62,1);
  a(q,()=>{
    path([[edge-d*111,0],[edge+d*111,H]],white,2);
    for(let j of [1,3,6,10,15])line(edge-d*(111+j*7),0,edge+d*(111-j*7),H,hue+'99',1);
    light(edge,Y,W*.67,H,hue,.25);flare(x,Y,W*.38,hue,.86)
  });
  if(state.transition==='play'||rew){
   a(q,()=>{
    rect(0,0,W,H,'#030815bb');
    at(X,Y,()=>{
     c.transform(1,0,-.12,1,0,0);
     const size=mobile?117:160;
     for(let i=3;i>=0;i--)a(i?.045*(4-i):1,()=>{
       txt(rew?'REWIND':'REPLAY',d*(p-.5)*(105+i*160),-15,size,i?hue:white,bar,9+i*5,'center')
     });
    });
    spectrum(X-W*.31,Y+106,W*.62,back?1-p:p,.62);
    txt(stamp(M(prev.time,state.time,p))+'   +   '+hero.en,X,Y+161,19,hue,mono,3,'center')
   })
  }
 }
 function paint(state,w,h,turning=false){
  W=w;H=h;X=w*.5;Y=h*.5;mobile=H>W;hits=[];
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  rect(0,0,W,H,ink);
  if(turning)pageBase();
  else if(state.transition&&state.from)transition(state);else draw(state);
  return hits
 }
 paint.pageParts=pageParts;paint.warm=warm;paint.flightParts=flightParts;
 return paint
}
