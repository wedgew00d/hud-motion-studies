 const opening=makeScene(canvas,art),chart=Overlay(canvas,art);
 const serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';
 let s,T,d,content,isFilm;
 function write(x,y,str,w=30,col=white,align='left',font=jp,tracking=1.4,weight=550){
   text(str,x,y,w,col,font,tracking,align,weight)
 }
 function keyButton(id,x,y,w,h,label,hot=false,code='',col=hero.hue){
   const b=bevel(x,y,w,h,Math.min(14,h*.18)),focus=options.hover===id||hot;
   const fg=focus?'#051427':white;
   if(focus)glow(x+w*.5,y+h*.49,w*.69,h*1.48,col,.17);
   poly(b,focus?grad(x,y,x+w,y+h,[0,col],[1,'#f2fbff']):'#041022e5');
   path(b,focus?white:col+'a2',1.4,true);
   if(code){
    write(x+34,y+h/2,code,26,focus?fg:col,'center',cond);
    L(x+69,y+13,x+69,y+h-13,focus?'#091f4255':col+'65');
    write(x+92,y+h/2,label,w>600?22:21,fg,'left',jp,.55,600)
   }else write(x+w/2,y+h/2,label,23,fg,'center',jp,2.7,600);
   if(w>200)path([[x+w-35,y+h*.5-7],[x+w-28,y+h*.5],[x+w-35,y+h*.5+7]],focus?fg:col,1.6);
   hit(id,b,label)
 }
 function top(){
   const x=hero.hue;
   if(fx.hud&&T>5.94){
    box(0,0,1600,114,grad(0,0,0,114,[0,'#010719be'],[1,'#03071300']));
    badge(80,55,1.12,white);text('A S T E R',124,53,34,white,cond,1.4);
    const words=['ORBITAL RELAY','PRIVATE LINE','STRATEGIC THEATER','FIRST LIGHT'],page=T<=9.5?0:T<=19?1:T<55?2:3;
    text('0'+(page+1)+'   /   '+words[page],307,54,16,page===3?gold:x,mono,1.26);
    if(page<3){
     for(let i=0;i<42;i++)box(695+i*5,55-(i%7===0?10:4),1.2,i%7===0?17:6,ice+'70');
     for(let i=0;i<4;i++)box(695+i*52,68,47,2,i===page?x:'#68839475')
    }
    let clock=page===3?'05:00':page<2?'04:53':'04:'+String(53+Math.min(6,floor((T-19)*.198)));
    text('SHIP TIME',1161,54,13,cold,mono,2,'right');text(clock,1188,54,31,white,cond,2)
   }
   if(!isFilm){
    for(let [j,id] of ['sound','settings','full'].entries())control(1360+j*74,id);
    if(T>5.94&&!options.auto){
     const b=bevel(40,798,140,58,11);poly(b,'#020a1bdd');path(b,options.hover==='back'?white:ice+'65',1.2,true);
     path([[74,819],[65,827],[74,835]],ice,2);write(95,827,'戻る',20,white);hit('back',b,'戻る')
    }
   }
 }
 function intro(){
  opening(Math.min(T,5.5),t,fx);
  a(S(T,.41,1.67),()=>{
   for(let j of [-1,1])L(800+j*179,155,800+j*268,155,white+'87');
   text('E P I S O D E     /     0 7',800,155,16,gold,mono,2.4,'center')
  });
  a(S(T,3.4,4.65),()=>{
   const col=gold;
   if(!isFilm&&!options.auto){
    keyButton('go',620,592,360,67,options.resume?'続きから':'通信を開始',true,'',gold);
    if(options.resume)keyButton('new',620,674,360,60,'はじめから',false,'',white);
    const ry=options.resume?777:718;
    write(800,ry,'▶   自動上映    /    P',19,options.hover==='demo'?gold:white,'center',jp,1.55);
    hit('demo',rect(635,ry-28,330,56),'自動上映')
   }else{
    write(800,628,'二  つ  の  灯',31,white,'center',serif,4);
    text('F I R S T   L I G H T',800,683,15,col,mono,1.8,'center')
   }
   if(fx.hud){
    text('04:53    /    ASTER BAY',60,839,15,white,mono,1.6);
    text('07   /   INTEGRATION',1540,839,15,white,mono,2,'right');
    if(options.count&&!isFilm)text('LOG    '+String(options.count).padStart(2,'0')+'   /   12',800,846,14,ice,mono,1.9,'center')
   }
  })
 }
 function carousel(){
   scenery();particles(true);floorRings();for(let F of cam.panels)pedestal(F);
   for(let F of cam.panels)portrait(F);particles(false);
   a(1-S(cam.dolly,0,.39),()=>{
    const col=hero.hue;
    box(0,740,1600,160,grad(0,740,0,900,[0,'#02071900'],[1,'#010612ee']));
    write(800,752,'通信相手を選択',19,white,'center',jp,4);
    keyButton('go',620,789,360,67,hero.jp.split(' ').at(-1).split('・')[0]+'に発信',true);
    for(let j of [-1,1]){
     const x=800+246*j,id=j===1?'right':'left',b=bevel(x-40,789,80,67,11);
     poly(b,options.hover===id?'#18405c':'#030d1ecf');path(b,col+'a2',1.2,true);
     path([[x-j*5,810],[x+j*6,823],[x-j*5,836]],col,2);hit(id,b,'回転')
    }
    if(fx.hud){
      text(d.tech,1533,803,17,col,mono,2,'right');write(1533,840,d.signal,24,white,'right');
      text('0'+(s.i+1)+'   /   03',219,828,23,col,mono,1.5)
    }
   });
   if(cam.dolly>.03)link()
 }
 function link(){
   const q=O(cam.dolly,.12,.98),col=hero.hue;
   const x=779+95*(1-q),w=743;
   const pt=cam.panels.find(k=>k.i===s.i).coord(.966,.296);
   a(S(cam.dolly,.12,.67)*(1-S(T,18.4,19)),()=>{
    const b=bevel(x,124,w,676,23);
    const [l,k]=pt;
    path([[l,k],[l+22,k],[x-4,k-44],[x+75,k-44]],col+'cd',1.6);
    disc(l,k,4,col);flare(l,k,90,col,.87);
    poly(b,grad(x,124,x+w,800,[0,hero.tint+'dd'],[.28,'#06172aef'],[1,'#020716ee']));path(b,col+'ac',1.15,true);
    box(x+20,123,147,3,col);
    at(x-779,0,()=>{
     text('PRIVATE   /   '+hero.id,817,175,15,col,mono,2.1);write(817,226,hero.jp,42,white,'left',jp,3.3,650);
     for(let i=0;i<58;i++){
      const z=(.2+.78*sin(12.6*i+t*4.9)**2)*(.43+.57*cos(i*.21+2*t)**2);
      box(1228+i*4.3,213-z*24,2.5,z*48,col)
     }
     const r=bevel(813,278,672,145,14);
     clip(r,()=>{
       c.drawImage(art['0066'],808,162,685,382);
       box(813,278,672,145,grad(813,280,1485,280,[0,'#010a1bff'],[.5,'#03112672'],[1,'#03081938']));
       let u=817+(t*.41%1)*665;L(u,279,u,425,col+'70');
       text(d.tech+'   /   '+(s.i===1?'AUDIO':'VISUAL'),842,309,14,col,mono,2);
       text(d.value,841,365,63,white,cond,1.5);
       text(d.unit,841+[74,118,73][s.i],380,15,col,mono,1.6);
       write(1454,374,d.signal,25,white,'right');text('A07   /   '+(d.pin?'EAST':'WEST'),1455,400,12,col,mono,1.75,'right')
     });path(r,col+'7c',1,true);
     a(O(cam.dolly,.39,.96),()=>{
       const lines=T>15?d.response[s.a]:d.call;
       lines.forEach((l,j)=>write(818,478+43*j,l,25,white,'left',jp,.8));
       for(let j=0;j<2;j++)a(T>15&&j!==s.a?.24:1,()=>keyButton('pick'+j,814,584+j*89,671,72,d.options[j],(T<=15?options.focus:s.a)===j,'AB'[j],col));
       text(T<=15?'REPLY   /   02':'LINK ESTABLISHED',1483,775,14,col,mono,1.5,'right')
     })
    })
   })
 }
