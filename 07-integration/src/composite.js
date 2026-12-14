 function transfer(img,v){
   let q=S(v,0,1),x=M(813,0,q),y=M(278,0,q),w=M(672,1600,q),h=M(145,900,q);
   const src=img.width*h/w;
   clip(bevel(x,y,w,h,14*(1-q)),()=>{
     c.drawImage(img,0,(img.height-src)/2,img.width,src,x,y,w,h);
     for(let i=0;i<12;i++){
       let u=(i+.2)/12;
       L(x,y+h*u,x+w,y+h*u,'#70dfff2a')
     }
   });
   path(bevel(x,y,w,h,14*(1-q)),hero.hue,1.45,true);flare(x+w*.5,y+h*.5,640,ice,sin(q*PI)*.78)
 }
 function map(){
   const sec=T<=43?min(23.999,T-19):T-19,br=s.r,col=hero.hue;
   const line=Voyage.briefing(s.i,s.a,br,sec);
   const info=Theater.sample(sec,br,options.manual);
   const mat=options.terrain(info);
   let base=info;
   if(!mat){
     const k=sec<6?0:sec<16?1:2;
     base=Theater.sample([2.75,11,22.083][k],br);
     Object.assign(base,{t:sec,chapter:info.chapter,swell:info.swell,front:info.front});
     c.drawImage(art[['0066','0264','0530'][k]],0,0,1600,900)
   }else c.drawImage(mat,0,0,1600,900);
   base.hero=s.i;base.line=[line.start,line.until,s.i];
   const decision=B(sec,20.4,21.45,24.01,24.62);
   a(S(sec,0,.62),()=>chart(base,{...fx,preview:options.focus}));
   if(fx.hud){
    const [u,v]=base.project(...Theater.sites[d.pin]);
    const near=B(sec,18.24,20,24.12,25.45);
    a(B(sec,3.1,4.7,24.13,25.46),()=>{
     const x=1240,y=518;
     poly(bevel(x,y,291,138,11),'#030c1ded');L(x,y,x+290,y,col+'ab');box(x,y,47,3,col);
     text(d.tech,x+14,y+27,14,col,mono,1.5);text('0'+(s.i+1),x+275,y+27,14,white,mono,2,'right');
     text(d.value,x+15,y+73,49,white,cond,1.7);
     const w=[48,101,55][s.i];
     text(d.unit,x+w+22,y+80,13,col,mono,1.3);
     for(let j=0;j<37;j++){
      let r=(j/36),high=s.i===0?((j*7)%12)/12:s.i===1?(.5+.49*cos(r*TAU*3-t*7))**4:Math.abs(r*3%1-.46)<.082?1:.04;
      let h=2+high*32;box(x+164+j*3,y+72-h/2,1.7,h,col)
     }
     write(x+14,y+113,sec>17.2?d.advice:d.signal+'　／　照合中',15,white,'left',jp,.35);
     if(u>240&&u<1180&&v>95&&v<680)a(near,()=>{
       const pts=[[x,y+75],[x-35,y+75],[x-112,y-2],[u+125,y-2],[u+32,v+25],[u,v]];
       path(pts,col+'a3',1.15);disc(u,v,4,white);
       for(let j=0;j<2;j++)arc(u,v,26+(j+.5)*7,col,1.8,t+j*PI,t+j*PI+1.85);
       const k=(t*1.1)%1;flare(M(u+125,x-112,k),y-2,50,col,.86)
     })
    })
   }
   box(0,655,1600,245,grad(0,655,0,900,[0,'#01071700'],[.64,'#010615ed'],[1,'#010615f9']));
   if(fx.sub)a(1-decision,()=>{
    text(hero.jp,800,733,21,col,jp,3,'center',650);
    L(565,735,702,735,col+'84');L(898,735,1035,735,col+'84');
    line.lines.forEach((l,j)=>write(800,787+j*46,l,28,white,'center',jp,1.18,600))
   });
   a(decision,()=>{
    write(800,716,'中継機は一機。どちらを先につなぐ？',27,white,'center',jp,2);
    for(let j=0;j<2;j++)keyButton('route'+j,290+525*j,766,495,80,Voyage.routes[j],options.focus===j,'AB'[j],j?'#85ffdf':ice)
   });
   if(fx.hud){
    const r=Theater.branches[br],k=O(sec,27.55,29.3);
    a(k,()=>at(62,413+59*(1-k),()=>{
     const hue=br?'#85ffdf':ice;
     poly(bevel(-9,-24,346,207,17),'#030a1ed9');box(-8,-24,128,3,hue);
     text(r.unit,12,11,16,hue,mono,2);text(('0'+round(+r.metric*k)).slice(-2),8,83,125,white,cond,1);
     write(139,105,br?'避難所':'乗船者',24,hue);
     write(14,153,br?'全局との通信を回復':'全員の無事を確認',23,white);
     for(let j=0;j<12;j++)box(141+14*j,54,10,13,j<k*12?hue:'#384663')
    }))
   }
 }
 function coffee(){
  const col=hero.hue;
  c.drawImage(art.coffee,0,0,1600,900);
  glow(1088,140,420,284,'#ffae63',.14+.035*sin(t*1.16));flare(1089,146,388,'#ffbb87',.58+.14*cos(t*1.85));
  if(fx.hud){
   for(let j=0;j<58;j++){
    let [x,y,b,q]=motes[j],v=(y+.02*t*b)%1;
    if(v<.56&&x>.09&&x<.93)continue;
    a(.36+.31*sin(6*q+t),()=>disc(1600*x,900*(1-v),.5+q*1.35,gold))
   }
  }
  const clean=!fx.sub&&isFilm;
  if(clean)return;
  box(0,568,1600,332,grad(0,568,0,900,[0,'#04081700'],[.55,'#050b1bde'],[1,'#010612ff']));
  if(fx.sub)a(S(T,55.35,56.2),()=>{
    const q=content[1],split=q.length>30?q.indexOf('。')+1:0;
    write(800,702,hero.jp,22,col,'center',jp,3.9,700);L(520,703,692,703,col+'a8');L(908,703,1080,703,col+'a8');
    (split?[q.slice(0,split),q.slice(split)]:[q]).forEach((line,j)=>write(800,753+42*j,line,28,white,'center',serif,1.4,650))
  });
  if(!isFilm&&!options.auto&&T>=60.5){
   keyButton('again',536,817,248,60,'別の中継先',false,'',col);
   keyButton('home',811,817,248,60,'タイトルへ',true,'',gold);
   text(String(options.count).padStart(2,'0')+'   /   12',1534,847,17,white,mono,2,'right')
  }else a(S(T,59.95,61.7),()=>text('A S T E R    /    F I R S T   L I G H T',800,855,15,gold,mono,2.5,'center'))
 }
 function sweep(v,col){
   if(v<=0||v>=1||!fx.camera)return;
   const x=-390+2400*S(v,0,1);
   a(sin(v*PI),()=>{
     const g=grad(x-420,0,x+95,180,[0,'#02071b00'],[.64,'#061024e8'],[.98,'#020a1bea'],[1,col+'18']);
     poly([[x-470,0],[x+134,0],[x-173,900],[x-777,900]],g);
     for(let j of [0,9,51,60])L(x+134-j,0,x-173-j,900,col+'c4',j===0?3:1);
     flare(x,399,580,col,.75)
   })
 }
 return function render(st,opt){
  s=st;options=opt;T=s.t;t=opt.clock;fx=opt.fx;isFilm=opt.film===true;hits=[];
  fav=s.i;hero=crew[fav];d=Voyage.cast[fav];content=Voyage.content(s);
  unit=canvas.width/1600;c=main;c.setTransform(unit,0,0,unit,0,0);
  const phase=max(0,T-9.5),open=K(phase*(fx.camera?.92:5));
  p={...opt.orbit,t:t-5.5,open,phase,travel:0,mode:open===0?'select':'link',marks:opt.marks||[-1,-1,-1],fx};
  cam=camera(p);
  if(T<=5.94)intro();
  else if(T<=19){
    carousel();
    if(T>18.25)transfer(art['0066'],(T-18.25)/.75)
  }else if(T<55)map();
  else coffee();
  if(fx.camera){
   sweep((T-5.5)/.88,ice);
   a(.68*B(T,18.65,18.97,19.04,19.58),()=>box(0,0,1600,900,'#c6f5ff'));
   a(B(T,54.1,54.96,55.03,55.76),()=>box(0,0,1600,900,'#fff6dc'))
  }
  top();
  if(isFilm)a(S(T,62.68,63.49),()=>box(0,0,1600,900,'#010611'));
  return hits
 }
}
