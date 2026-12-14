 function icon(kind,x,y,col=white,k=1){
  at(x,y,()=>{
   c.lineJoin='round';c.lineCap='round';
   const l=(...v)=>poly(v,col,2.05,false),L=(...v)=>line(...v,col,2.05);
   if(kind==='type'){l([-10,-6],[-10,-10],[10,-10],[10,-6]);L(0,-10,0,10);L(-4,10,4,10)}
   if(kind==='sound')for(let j=-2;j<=2;j++){const h=[4,8,12,6,3][j+2];L(j*5,-h,j*5,h)}
   if(kind==='display'){poly(cut(-12,-9,24,16,2),col,2);L(0,7,0,10);L(-6,11,6,11)}
   if(kind==='motion'){l([-11,-9],[-3,0],[-11,9]);l([-1,-9],[7,0],[-1,9]);L(12,-8,12,8)}
   if(kind==='expand'||kind==='shrink')for(let a of [-1,1])for(let b of [-1,1]){
     const z=kind==='expand'?10:4,d=14-z;l([a*z,b*d],[a*z,b*z],[a*d,b*z])
   }
   if(kind==='mute'||kind==='speaker'){
    poly([[-12,-4],[-7,-4],[-1,-10],[-1,10],[-7,4],[-12,4]],col,2);
    if(kind==='mute'){L(4,-4,12,4);L(4,4,12,-4)}
    else for(let r of [7,12])arc(0,0,r,col,2,-.68,.68)
   }
   if(kind==='reset'){arc(0,0,9.5,col,2,-2.64,2.67);l([-10,-11],[-10,-3],[-3,-3])}
   if(kind==='compare'){arc(0,0,10.3,col,2);arc(0,0,7.6,col,0,-PI/2,PI/2);L(0,-12,0,12)}
   if(kind==='save')l([-10,0],[-3,7],[10,-7]);
   if(kind==='play')poly([[-6,-9],[10,0],[-6,9]],col);
   if(kind==='pause')for(const x of [-6,2])box(x,-8,4,16,col);
   if(kind==='next')l([-4,-7],[4,0],[-4,7]);
   if(kind==='back')l([5,-7],[-4,0],[5,7])
  },k)
 }
 function btn(id,label,ico,x,y,w,h,style=0,k=1){
  const lit=hot(id),b=cut(x,y,w,h,10*k),fill=style===2;
  if(style>0||lit){
   if(fill)glow(x+w/2,y+h*.85,w*.74,37,accent,.2);
   poly(b,fill?grad(x,y,x+w,y,[0,lit?white:accent],[1,lit?accent:white]):lit?accent+'35':'#0a2036ba');
   poly(b,fill?white:lit?accent:accent+'67',1.3)
  }
  const col=fill?night:lit?accent:white;
  icon(ico,x+w/2-(label?label.length*10.5*k+11*k:0),y+h/2,col,k);
  if(label)text(label,x+w/2+16*k,y+h/2,19*k,col,jp,1.3*k,'center');
  hit(id,label||({mute:s.muted?'音をオン':'消音',fs:'全画面の切り替え',pause:s.paused?'台詞を再開':'台詞を一時停止',prev:'前の台詞',next:'次の台詞',replay:'台詞を再表示'})[id],x,y,w,h)
 }
 function head(){
  const y=m?61:57;
  if(!m){
   at(68,y,()=>{
    c.transform(1,0,-.21,1,0,0);
    for(const [i,h] of [6,15,25,13,20,9,4].entries())box(i*8,-h,4,h*2,i===2?white:accent);
    text('HARMONICS',76,-9,30,white,eng,3.65);
    text('ASTER    /    SYSTEM CONFIG',76,18,12.4,accent,mono,1.82)
   })
  }
  const x=m?29:829,w=m?213:166,h=m?79:62;
  for(let j=0;j<3;j++){
   const left=x+w*j,id='person'+j,who=people[j],q=s.i===j,col=who.color;
   const mask=[[left+12,y-h/2],[left+w-3,y-h/2],[left+w-15,y+h/2],[left,y+h/2]];
   clip(mask,()=>{
    box(left,y-h/2,w,h,'#020c1cd9');
    const img=art[who.id],f=h*(j===2?2.95:3.45),cx=left+h*.59;
    fade(q?1:hot(id)?.88:.64,()=>{
     c.drawImage(img,cx-who.eye[0]*f*1.777,y-who.eye[1]*f,f*1.777,f)
    });
    box(left,y-h/2,w,h,grad(left,y,left+w,y,[0,'#04102200'],[.26,'#04102211'],[.51,'#061126fa'],[1,q?col+'5d':'#021022f8']));
    text(who.id.toUpperCase(),left+w*.69,y,m?25:19,q?white:light,bar,2.5,'center')
   });
   poly(mask,q?col:hot(id)?white:'#b4cfea42',q?1.8:1);
   if(q){line(left+1,y+h/2,left+w-15,y+h/2,col,2.9);glow(left+w*.55,y+h/2,90,14,col,.48)}
   hit(id,who.name+'のプレビュー',left,y-h*.6,w,h*1.2)
  }
  const k=m?1.43:1.22;
  btn('mute','',s.muted?'mute':'speaker',W-(m?204:209),y-30*k,62*k,60*k,0,k);
  btn('fs','',documentFull?'shrink':'expand',W-(m?108:124),y-30*k,62*k,60*k,0,k);
  line(m?37:65,m?122:111,W-(m?37:65),m?122:111,white+'32');
  if(!m){
   for(let x=488;x<733;x+=8)line(x,57,x+4,50,x<540?accent+'ae':white+'3a',1.25);
   line(65,111,163,111,accent,2)
  }
 }
 function waveform(x,y,w,amount){
  const n=floorMin(w/5.1),h=amount*12;
  for(let j=0;j<n;j++){
   const a=j/n,v=.3+.7*sin(PI*a);
   const u=1+h*v*(.56+.44*sin(16*a-t*2))*(.52+.48*sin(a*109+t*4));
   box(x+w*a,y-u,2,2*u,alpha(accent,.44+.56*v))
  }
 }
 const floorMin=x=>Math.max(1,Math.floor(x));
 function dialogue(){
  const x=m?36:s.full?201:819,w=W-x-(m?36:s.full?201:61),h=m?212:187;
  const y=m?(s.full?H-358:525):s.full?563:599,center=x+w/2;
  const shape=cut(x,y,w,h,19);
  poly(shape,grad(x,y,x+w,y+h,[0,alpha('#021023',p.glass/100)],[1,alpha('#071b35',p.glass*.009)]));
  poly(shape,accent+'86',1.25);line(x+19,y,x+w*.265,y,accent,2.35);
  line(x+w-85,y+h,x+w-20,y+h,accent,2);
  glow(x+89,y,152,15,accent,.22);
  const nx=x+33,ny=y+(m?45:40),scale=m?1.13:1;
  const length=hero.name.length;
  text(hero.name,nx,ny,26*scale,accent,jp,3);
  text(hero.en,nx+(length*28+22)*scale,ny+3,14.5*scale,light,bar,2.6);
  waveform(x+w-192,ny,154,s.paused?.1:.94);
  const cy=y+(m?108:94),size=(m?33:28)*p.size/100;
  let left=Tune.revealed(s);
  const lines=Tune.lines(s);
  for(const [j,str] of lines.entries()){
   c.save();c.shadowColor='#000c';c.shadowBlur=6;
   const visible=str.slice(0,max(0,left)),sz=min(size,(w-109)/str.length-1);
   text(visible,nx,cy+j*(m?51:45),sz,white,p.font?jp:serif,1.3,'left',p.font?600:500);
   c.restore();left-=str.length
  }
  if(left>=0){
   const x1=x+w-37,y1=y+h-36+sin(t*4)*2.2;
   diamond(x1,y1,8.5,accent,1.7);diamond(x1,y1,3.8,white);glow(x1,y1,18,18,accent,.48)
  }
  if(p.auto&&!s.compare)line(x+1,y+h-1,x+1+(w-22)*K(s.elapsed/Tune.interval(s)),y+h-1,accent+'c1',2);
  hit('line','台詞を全文表示して読み進める',x,y,w,h);
  const v=m?1.36:1.02,b=y+h+(m?15:24),k=m?1.21:1;
  btn('replay','','reset',x,b,55*v,59*v,0,v);
  btn('pause','',s.paused?'play':'pause',x+57*v,b,55*v,59*v,0,v);
  btn('prev','','back',x+130*v,b,50*v,59*v,0,v);
  text(num(s.line+1)+' / 03',x+223*v,b+29*v,16*v,white,mono,1,'center');
  btn('next','','next',x+266*v,b,50*v,59*v,0,v);
  btn('view',s.full?'設定に戻る':'会話プレビュー',s.full?'shrink':'expand',x+w-237*k,b,237*k,59*v,1,k);
  if(s.full)hit('advance','会話を進める',0,m?132:115,W,y-(m?132:115));
 }
 function nav(x,y,w){
  const item=w/4,k=m?1.16:1;
  for(const [i,tab] of tabs.entries()){
   const id='tab'+i,sel=i===s.tab,xx=x+item*i,cx=xx+item*.5,hh=58*k;
   const b=cut(xx,y-hh*.5,item-5,hh,8),col=sel?accent:hot(id)?white:light;
   poly(b,sel?grad(xx,y-30,xx,y+29,[0,accent+'17'],[1,accent+'4d']):hot(id)?accent+'1f':'#0c243a6b');
   if(sel){
    poly(b,accent+'80',1);line(xx,y+hh*.5,xx+item-14,y+hh*.5,accent,3);glow(cx,y+hh*.5,item*.6,10,accent,.57)
   }
   icon(tab.icon,cx-(13+10.5*tab.label.length)*k,y,col,k*.93);
   text(tab.label,cx+15*k,y,19*k,sel?white:col,jp,1.5,'center');
   hit(id,tab.label+'設定',xx,y-hh*.59,item-2,hh*1.18)
  }
 }
 function heading(x,y,w,tab){
  const step=m?1.15:1,word=tab.title;
  const animated=p.motion&&p.kinetic;
  at(x-2,y,()=>{
    c.transform(1,0,-.135,1,0,0);
    let u=0;
    c.font='700 92px Barlow,sans-serif';c.letterSpacing='0px';
    for(const [i,ch] of [...word].entries()){
     const a=animated?ease(s.age,.023*i,.295+.023*i):1;
     const cw=c.measureText(ch).width+2;
     fade(a,()=>{
      if(a<1)text(ch,u+13*(1-a),-9*(1-a),92,accent,bar);
      text(ch,u-13*(1-a),22*(1-a),92,a>.85?white:accent,bar)
     });u+=cw
    }
  },step);
  const a=x+w;
  text('0'+(s.tab+1),a-78,y+3,46,accent,bar,1,'right');
  line(a-66,y+23,a-52,y-16,light+'a1',1.6);
  text('04',a-6,y+12,22,light,mono,1,'right');
  for(let j=0;j<4;j++)box(a-130+j*32,y+39,26,3,j===s.tab?accent:white+'44')
 }
 function row(f,j,x,y,w){
  const k=m?1.15:1,xx=x+(m?254:224),r=x+w,bw=r-xx;
  const v=p[f.id],selected=j===s.focus,pick=!!f.options;
  const op=p.kinetic&&p.motion?ease(s.age,.045*j,.23+.045*j):1;
  const h=tabs[s.tab].rows.length>5?(m?64:58):m?80:72;
  const available=!(s.tab===3&&j>0&&!p.motion);
  if(selected&&available){
   box(x-14,y-h/2,w+20,h,grad(x-13,y,r,y,[0,accent+'20'],[1,accent+'02']));
   box(x-14,y-h*.32,3.3,h*.64,accent);
   glow(x-12,y,47,65,accent,.16);
   if(p.motion&&p.kinetic&&s.pulse>0){
    const pos=x-14+(w+17)*ease(1-s.pulse);
    line(pos,y-h*.48,min(pos+39,r),y-h*.48,alpha(accent,s.pulse),2.2);
    glow(pos,y-h*.48,58,13,accent,.47*s.pulse)
   }
  }
  fade((.44+.56*op)*(available?1:.43),()=>{
   text(f.label,x+11-8*(1-op),y,20*k,selected?white:'#c5d8ea',jp,1.27,'left',600);
   if(!pick){
    const len=bw-104*k,pos=(v-f.min)/(f.max-f.min),end=xx+len*pos;
    const progress=xx+(end-xx)*(.73+.27*op),high=selected||hot(f.id);
    const col=high?accent:alpha(accent,.81);
    line(xx,y,xx+len,y,white+'47',2.8*k);
    for(let n=0;n<=40;n++){
     const b=xx+len*n/40,z=n%5?3:7;
     line(b,y+6,b,y+6+z,n/40<=pos?accent+'88':light+'44',1.15)
    }
    line(xx,y,progress,y,col,3.5*k);
    glow(progress,y,55,13,accent,high?.51:.19);
    diamond(progress,y,10.5*k,night);diamond(progress,y,10.5*k,high?white:accent,1.9);diamond(progress,y,5.7*k,accent);
    const suffix=f.unit==='%'?'%':'字/秒';
    text(v,r-(suffix==='%'?31:51)*k,y-1,26*k,high?white:accent,mono,0,'right');
    text(suffix,r-2,y,15*k,light,suffix==='%'?mono:jp,.2,'right');
    if(available)hit(f.id,f.label,xx-10,y-h/2,len+20,h,f.id)
   }else{
    const count=f.options.length,step=bw/count;
    for(let i=0;i<count;i++){
     const left=xx+i*step,w=step-5,l=left+w/2,yes=v===i,id=f.id+'-'+i;
     const color=f.id==='theme'?palette[i]||hero.color:accent;
     const b=cut(left,y-21*k,w,42*k,7);
     poly(b,yes?color+'26':hot(id)?color+'18':'#081d318a');
     poly(b,yes?color:hot(id)?white:'#779cc858',yes?1.6:1);
     if(f.id==='theme'&&i>0){
       for(let a=-1;a<=1;a++)poly([[l-9+a*10,y-11],[l-2+a*10,y-11],[l+3+a*10,y+11],[l-4+a*10,y+11]],color)
     }else{
      const en=f.id==='track'||f.options[0]==='OFF'&&count===2;
      text(f.options[i],l,y, (en?17:18)*k,yes?white:light,en?eng:jp,en?.5:1,'center',yes?700:500)
     }
     if(yes)line(left+1,y+21*k,left+w-7,y+21*k,color,2.2);
     if(available)hit(id,f.label+'　'+f.options[i],left,y-h*.47,w,h*.94,f.id,i)
    }
   }
  })
 }
 function controls(){
   const x=m?45:66,w=m?810:640,y=m?902:171;
   const tab=tabs[s.tab];
   nav(x,y,w);heading(x+5,m?1014:269,w-6,tab);
   const first=m?1130:378,last=m?H-215:704,d=(last-first)/(tab.rows.length-1);
   for(let j=0;j<=tab.rows.length;j++)line(x-10,first+d*(j-.5),x+w+3,first+d*(j-.5),white+'2a');
   for(let [j,f] of tab.rows.entries())row(f,j,x,first+j*d,w);
   const k=m?1.2:1,b=m?H-118:802,h=62*k;
   const note=s.noticeAge<1.9?s.notice:s.compare?'保存した設定をプレビュー中':Tune.dirty(s)?'未保存の変更あり':s.tab===1&&s.muted?'音量を調整すると試聴を開始します':s.tab===0?'未読スキップも選択肢と結末で止まります':'';
   if(note)text(note,x+1,b-25*k,15.5*k,accent,jp,1.1);
   if(s.tab===1)waveform(x+w-160,b-26*k,160,s.muted?0:p.master*p.bgm/3200);
   btn('reset','タブを初期化','reset',x-7,b,191*k,h,0,k*.95);
   btn('compare',s.compare?'調整に戻る':'保存値と比較','compare',x+w*.316,b,w*.316,h,s.compare?2:1,k*.96);
   btn('save',s.compare?'調整値を保存':'設定を保存','save',x+w*.655,b,w*.345,h,2,k)
 }
 let documentFull=false;
 return function draw(state,width,height,fullscreen=false){
   W=width;H=height;s=state;m=H>W;t=s.t;hits=[];
   p=Tune.active(s);accent=Tune.color(s);hero=people[s.i];documentFull=fullscreen;
   c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
   background();instrument();head();
   if(!s.full)controls();
   dialogue();
   if(s.compare){
    const x=m?W-275:W-288,y=m?185:204;
    poly(cut(x,y,212,40,7),accent);text('保存値と比較中',x+106,y+20,18,night,jp,2,'center')
   }
   return hits
 }
}
