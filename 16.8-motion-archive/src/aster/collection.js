// Archive cuts use the source player's 1600 × 900 gate and a single 24 fps clock.
function Collection(c,art,surface,draw){
 const {rect,frame,txt,mid,cover,line,path,save,alpha,at,arc,grad,crop,clip,box,grid,plus}=draw;
 const {mix:M,smooth:S,out:O,clamp:K,band:B}=Motion,{sin,cos,PI}=Math;
 const W=1600,H=900,white='#f5fbff',muted='#adbed2',cyan='#83e9ff',amber='#ffc995',pink='#ff6e9b',night='#030819';
 const jp='"Yu Gothic","Noto Sans CJK JP",sans-serif',serif='"Yu Mincho","Noto Serif CJK JP",serif',bar='Barlow,sans-serif',mono='"DM Mono",monospace';
 const specs=Acting.defaults().map((d,i)=>Acting.pair(i,d)),actors={},tiles=[];
 const cue=(str,x,y,k,color=white,width=1280)=>txt(str,x,y,k,color,jp,1,'left',width);
 const code=(str,x,y,k=20,color=muted)=>txt(str,x,y,k,color,mono,2);
 const label=(str,x,y,k=30,color=white)=>mid(str,x,y,k,color,jp,2);
 let f,p,t,C,glow,base,fx,ink,lit,opt,film;
 function halo(x,y,r,color=C,v=.7){
  if(glow<=0)return;
  alpha(v*glow,()=>{c.globalCompositeOperation='screen';CorePlates.glow(c,x,y,r,.49*r,color+'86');CorePlates.glow(c,x,y,2*r,4,color+'e5')})
 }
 function flash(x,y,color=C,r=72){halo(x,y,r,color);arc(x,y,4,white,0)}
 function skyline(bg='deck'){
  if(!base)return;
  cover(bg,0,0,W,H,1.08+.03*sin(t*.36));
  rect(0,0,W,H,'#030c20cf');grid(80);
  CorePlates.dust(c,W,H,t,C,44)
 }
 function rule(x,y,w,col=C){
  rect(x,y,w,1,col+'77');rect(x,y,w*.08,3,col);
  for(let j=0;j<12;j++)rect(x+w-j*8,y-4,3,8,col+'a3')
 }
 function heading(en,ja){
  code('ASTER   /   '+f.study+'    +    '+en,80,72,22,C);
  txt(ja,78,149,52,white,jp,3);
  rule(80,209,1440);
  txt('F   '+String(p).padStart(3,'0'),1518,137,35,C,mono,1,'right')
 }
 function thread(points,k,color=C,dash=false){
  save(()=>{
   if(dash)c.setLineDash([8,8]);
   path(points,color+'42',2);
   const v=K(k)*(points.length-1),i=Math.min(points.length-2,Math.floor(v)),a=points[i],b=points[i+1],
    x=M(a[0],b[0],v-i),y=M(a[1],b[1],v-i);
   if(v>0)path([...points.slice(0,i+1),[x,y]],color,3);
   if(k>0&&k<1)flash(x,y,color,65)
  })
 }
 function node(x,y,w,text,sub,k,color=C){
  rect(x,y,w,114,'#061224ef');frame(x,y,w,114,color+(k>.1?'b8':'45'));
  rect(x,y,w*k,3,color);code(sub,x+20,y+30,18,k>.1?color:muted);
  cue(text,x+20,y+73,28,k>.1?white:muted,w-32);
  if(k>.1)alpha(k,()=>{rect(x-2,y+24,5,66,color);halo(x,y+52,58,color,.5)})
 }
 function director(){
  skyline();
  const a=S(p,22,58),b=S(p,71,103),q=O(p,108,145);
  if(fx){
   thread([[302,503],[360,503],[401,384],[451,384]],a);
   thread([[302,503],[360,503],[401,619],[451,619]],0,muted,true);
   thread([[735,384],[796,384],[851,503],[903,503]],b);
   thread([[735,619],[796,619],[851,503],[903,503]],0,muted,true)
  }
  if(ink){
   heading('DIRECTOR    /    02','選択と合流');
   node(80,446,222,'預かりもの','MIO   /   01',1);
   node(451,327,284,'片耳を借りる','A     + 01',a);
   node(451,562,284,'隣の席に座る','B     + 00',0,muted);
   node(903,446,177,'消灯','MERGE',b);
   code('01    ENTRY',80,789);code('02    CHOICE',455,789);code('03    JOIN',882,789)
  }
  if(lit)at(1120+70*(1-q),277,()=>{
   const w=394;rect(0,0,w,489,'#050c1cef');
   cover('mio',0,0,w,351,1.08+.12*q,.57,.36);
   rect(0,0,w,351,grad(0,60,0,351,[0,'#02133100'],[1,'#020a21bd']));
   box(w/2,175,w,351,C,19);code('LIVE   /   MIO',21,314,19,C);
   cue(b>.9?'片耳を借りる':'返事を選ぶ',20,399,28);rule(21,449,350);
   if(q>0&&q<1)halo(w*q,349,115)
  })
 }
 function review(){
  const w=S(p,24,91),u=O(p,117,145),x=M(80,800,w);
  if(base){cover('mio',0,0,W,H,1.06+.047*w,.56,.22);rect(0,0,W,H,'#02081954')}
  if(fx){
   rect(0,0,x,610,'#0b386348');rect(x,0,W-x,610,C+'18');
   line(x,70,x,598,C,3);halo(x,267,161,C);
   box(x,312,37,83,white,12);code('A  /  BASE',79,81,22,cyan);code('B  /  REVISION',1287,81,22,C)
  }
  if(ink){
   rect(0,598,W,302,'#060c1bf5');rule(65,613,700,cyan);rule(835,613,700,C);
   for(let i=0;i<2;i++){
    const dx=i?842:72,color=i?C:cyan;
    code(i?'02   /   EDIT':'01   /   ORIGINAL',dx,664,21,color);
    cue('真っ暗になる前に、これを。……',dx,730,32,white);
    let v=i?S(p,91,126):S(p,16,48);
    rect(dx-4,765,580*v,55,color+'18');
    cue((i?'もう少し、こっちに寄れますか？':'片方ずつでも、聞こえますか？').slice(0,Math.floor(16*v)),dx,797,32,color)
   }
  }
  if(lit)alpha(u,()=>{
   path([[913,767],[998,534],[1083,465]],C,2);flash(912,767);
   rect(1080,347,467,156,'#080f22f4');rule(1080,347,467);
   code('NOTE  01    /    TIMING',1101,388,20,C);
   cue('「もう少し」の前で一拍。',1102,452,28)
  })
 }
 function impact(){
  skyline();
  const v=S(p,85,109),k=S(p,105,148),q=S(p,24,55);
  if(fx){
   thread([[380,485],[518,485],[600,485]],q);
   thread([[950,485],[1020,485],[1103,344],[1185,344]],q*(1-v),cyan,v>.5);
   thread([[950,485],[1020,485],[1103,625],[1185,625]],k,C);
   if(v>.5){line(1081,326,1118,363,C,5);line(1081,363,1118,326,C,5)}
  }
  if(ink){
   heading('REVIEW    /    IMPACT','同じ返事で、条件を変える');
   node(70,428,309,'二人の笑い声','HISTORY    + 02',q,cyan);
   rect(600,341,350,286,'#071325f5');frame(600,341,350,286,C+'93');label('親密度の条件',775,395,28);
   mid('2   ≥   '+(v<.5?'2':'3'),775,490,87,v<.5?cyan:C,bar);
   label(v<.5?'成立':'未成立',775,579,26,v<.5?cyan:C);
   node(1185,287,334,'打ち明け話','01    CONFIDE',q*(1-v),cyan);
   node(1185,568,334,'短い沈黙','02    WAIT',k,C);
   code('MIO.QUIET     /     CHAPTER   05',75,798)
  }
  if(lit){
   alpha(q,()=>{
    cover('mio',76,265,298,146,1.32,.56,.34);
    cue(v<.5?'親密度は 2。打ち明け話へ進む。':'親密度は 2 のまま。短い沈黙へ進む。',705,796,28,v<.5?cyan:C);
    halo(775,489,228,v<.5?cyan:C,.32)
   })
  }
 }
 function performance(){
  const i=f.actor,a=Acting.cast[i],take=opt.take,info=a.takes[take];
  const script=specs[i].takes[take],action=Acting.pose(script,t,8),d=fx?action:Acting.pose(script,0,8);
  const res=actors[i]??=Theatre.prep(surface,art[a.id+'P'],art[a.id+'-smile'],null,i);
  if(base){
   cover(a.bg,0,0,W,H,1.07+.012*sin(t*PI/4));
   rect(0,0,W,H,grad(0,0,W,0,[0,'#030a1aeb'],[.45,'#06112761'],[1,'#060b1922']))
  }
  if(lit){
   CorePlates.orbit(c,W,H,t,C,966,360,584);
   CorePlates.dust(c,W,H,t,C,65);
   halo(699,265,393,C,.85);
   halo(1241,204,223,amber,.73)
  }
  const z=1.001*(1+d.push);
  at(971+d.x*z,324+d.y*z,()=>{
   c.translate(-res.r.x,-res.r.y);Theatre.draw(c,res,d)
  },d.tilt,z);
  if(ink){
   rect(0,552,W,348,grad(0,552,0,H,[0,'#04081600'],[.52,'#040916dc'],[1,'#020616fb']));
   code('PERFORMANCE    /    TAKE   0'+(take+1),77,84,22,C);
   txt(a.en,69,196,148,white,bar,4);cue(a.name+'　／　'+info[1],82,319,36);
   rule(81,368,446);
   code('PAUSE   '+script.wait.toFixed(2)+' s',82,417,22,C);
   cue('「'+info[0]+'」',84,496,26,muted,564);
   const lineText=script.line.slice(0,Acting.revealed(script,t));
   code(a.en+'  /  '+a.last,84,689,20,C);
   txt(lineText||'……',81,764,43,white,serif,3);
   rect(84,842,1428,2,C+'44');rect(84,842,1428*p/f.frames,2,C);
   for(const k of [script.start,script.focus,script.end])rect(84+1428*k/8,835,2,16,C)
  }
 }
 function cinema(){
  if(!film){
   const atlas=TheaterClip.shared({
    planet:art['lens-planet'],region:art['lens-region'],local:art['lens-local']
   },surface);
   const images={...art};for(const a of Acting.cast)images[a.id+'-portrait']=art[a.id+'P'];
   const on=Film.clean(),off=Film.clean();
   for(const shot of off){shot.from=[100,0,0];shot.to=[100,0,0]}
   const lens=Lens(surface,images,(geo,options,width)=>atlas(width,geo,options));
   film={lens,on,off}
  }
  film.lens.draw(c.canvas,t,base?film.on:film.off,{ctx:c,sub:lit,width:Math.min(1280,c.canvas.width),rack:fx,hud:ink,glow,accent:opt.color?C:null})
 }
 function titles(){
  const next=p>=96,x=next?p-96:p,work={cover:next?'light':'aster',focus:next?[.66,.35]:[.69,.33],accent:next&&!opt.color?amber:C};
  const col=work.accent;
  CorePlates.title(c,{art},W,H,work,x/24,0,0,base,fx,glow);
  if(ink){
   code('✧   A S T E R    /    C O R E',84,78,23);
   code(next?'02   /   W O R L D L I N E':'01   /   C O N S T E L L A T I O N',114,211,19,col);
   [...(next?'最後の灯台':'星を返す夜')].forEach((ch,j)=>{
    const q=O(x,2*j,32+2*j);alpha(q,()=>txt(ch,102+j*93,318+32*(1-q),87,white,serif))
   });
   cue(next?'◇　 七 番 岬 の 記 録　 ◇':'◇　 六 つ の 航 跡　 ◇',115,418,20,muted);
  }
  if(lit){
   const active=Math.floor(S(x,42,77)*3+.05);
   ['はじめから','つづきから','ロード','ルートマップ','CGギャラリー','回想モード','設定'].forEach((str,i)=>{
    const v=O(x,5+i,28+i);
    alpha(v,()=>{const y=499+47*i;
     if(i===active){
      rect(103,y-22,425,44,grad(103,0,514,0,[0,col+'57'],[1,col+'00']));
      flash(103,y,col)
     }
     code('0'+(i+1),128,y,16,col);cue(str,187+17*(1-v),y,24);
     line(104,y+22,515,y+22,col+'38')
    })
   });
   for(let i=0;i<2;i++){
    const x=984+i*275;cover(i?'light':'aster',x,729,258,86,1,.62,.24);
    rect(x,729,258,86,'#01081392');frame(x,729,258,86,i===+next?col:'#bfe7ff65',2);
    label(i?'最後の灯台':'星を返す夜',x+129,772,24)
   }
  }
  const k=S(p,88,96)*(1-S(p,96,104));
  if(k){alpha(k,()=>rect(0,0,W,H,night));if(fx)halo(800,451,820,col,k)}
 }
 const people=[['reika','REIKA','星宮 礼華',.606,.236,pink],['mio','MIO','水瀬 澪',.56,.256,cyan],
  ['sera','SERA','セラ・ヴァレン',.40,.214,amber],['ayano','AYANO','椎名 綾乃',.54,.245,'#72efc1'],
  ['noa','NOA','ノア・リード',.48,.24,'#ffe371'],['tamaki','TAMAKI','御影 環',.53,.255,'#c0a1ff']];
 function cast(){
  if(base){cover('aster',0,0,W,H,1.05+.04*sin(t*PI/4));rect(0,0,W,H,'#040b20be')}
  if(ink){
   code('ASTER    /    CH 01   +   04:52',84,92,23,C);
   txt('消灯まであと一分。誰と過ごそう。',77,758,43,white,serif,2);
   rule(82,828,1435)
  }
  for(const [i,[id,en,name,X,Y,col]] of people.entries()){
   const a=O(p,2*i,21+2*i),q=i===0?B(p,25,40,58,74):i===2?B(p,60,79,103,120):i===1?B(p,104,129,174,192):0;
   const x=80+i*243,y=182+69*(1-a)-25*q,w=223,h=478;
   if(fx&&!tiles[i]){
    let img=art[id];
    if(i>=3){const src=art.guests;img=surface(src.width/3,src.height);img.getContext('2d').drawImage(src,-(i-3)*img.width,0)}
    const tile=surface(320,704);
    CorePlates.portrait(tile.getContext('2d'),{art:{[id]:img}},{id,i,eye:[X,Y]},tile.width,tile.height);
    tiles[i]=tile
   }
   alpha(a,()=>at(x,y,()=>{
    if(fx){
     crop(0,0,w,h,()=>{
      c.drawImage(tiles[i],-6*q,-6*q,w+12*q,h+24*q);
      rect(0,0,w,h,grad(0,0,0,h,[0,'#02081500'],[.5,'#030a1520'],[1,'#03091cec']))
     });
     frame(0,0,w,h,'#d3eaff52');rect(0,0,w,3,col)
    }
    if(ink){code('0'+(i+1),19,31,18,white);code(en,18,373,20,col);cue(name,18,426,27,white,193)}
    if(lit&&q>.001)alpha(q,()=>{
     frame(0,0,w,h,C,3);halo(w/2,0,154);box(w/2,h/2,w+17,h+17,C,24);
     mid('◆',w*.5,h+39,24,C,mono)
    })
   }))
  }
 }
 function memory(){
  const v=S(p,38,75),q=S(p,117,143);
  if(base){
   cover('deck');alpha(v,()=>cover('mio',0,0,W,H,1.05+.08*v,.56,.24));alpha(q,()=>cover('coffee'));
   rect(0,0,W,H,grad(0,370,0,H,[0,'#02061700'],[1,'#03081dfc']))
  }
  if(fx){
   const s=1-v*.66;
   at(800,419-315*v,()=>{
    rect(-861,-185,1722,370,'#060d1eea');
    for(let j=0;j<48;j++)for(const y of [-168,156])rect(-860+36*j,y,16,10,'#ccddee86');
    const shift=505*(S(p,0,34)+q-1);
    ['deck','mio','coffee','deck'].forEach((id,i)=>{
     const x=(i-1)*505-shift;
     cover(id,x-242,-135,484,270);frame(x-242,-135,484,270,C+'7f')
    });
    box(0,0,497,287,C,34,5)
   },-.06*(1-v),s)
  }
  if(ink){
   code('ASTER    /    REPLAY',83,78,20,C);
   const text=p<50?'澪と過ごした夜':p<92?'片耳を借りる':p<124?'おはようを録ろう':'朝の試験放送';
   code(p<50?'01   /   MEMORY':p<124?'02   /   REPLY':'03   /   END',90,678,23,C);
   txt(text,88,755,56,white,serif,4);rule(91,822,1410)
  }
  if(lit){halo(800,419-315*v,560,C,.26);halo(q*W,452,808,C,Math.sin(q*PI));halo(v*W,442,610,C,Math.sin(v*PI))}
 }
 const scenes={director,impact,review,lens:cinema,titles,cast,memory};
 return (item,frameNo,prefs)=>{
  f=item;p=frameNo;t=p/24;opt=prefs;C=Archive.palette[opt.color];glow=opt.glow/100;
  [base,fx,ink,lit]=opt.layers;
  if(f.takes)performance();else scenes[f.id]()
 }
}
