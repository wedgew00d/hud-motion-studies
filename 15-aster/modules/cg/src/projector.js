 // Names are split into twelve optically independent slices. Clock runs identically in reverse.
 function typography(){
    if(!fx.kinetic||enter<.12||enter>.9)return;
    const h=hero,n=h.short,b=band(enter,.12,.33,.57,.849);
    const y=Y+H*.195,x=X;
    a(.74*b,()=>rect(0,0,W,H,grad(0,Y-H*.13,0,Y+H*.4,[0,'#00051500'],[.64,'#050a20'],[1,'#010613d9'])));
    const weight=(mobile?272:294)*(n.length>4?.83:1);
    const factor=mobile?.78:1.37;
    for(let j=0;j<12;j++){
      const z=enter+.043*sin(j*.58)+j*.003,r=E(z,.14,.52),e=E(z,.58,.854);
      const dx=(1-r)*(-W*.71+320*cos(j*68))+e*(W*.84+370*sin(j*47));
      const shift=(j-6)*weight/10;
      a(band(z,.15,.375,.63,.82),()=>at(x+dx,y,()=>{
       clip([[ -W,shift-1],[W,shift-1],[W,shift+weight/10],[ -W,shift+weight/10]],()=>{
        c.transform(1,0,-.105,1,0,0);
        txt(n,0,0,weight,grad(0,-weight*.4,0,weight*.5,[0,white],[.57,'#e5fcff'],[1,hue]),bar,10+12*e,'center')
       })
      },factor,1))
    }
    const p=K((enter-.22)/.4),w=W*.42;
    a(b,()=>{
      const yy=y+weight*.45;
      line(x-w,yy,x+w,yy,hue,1);
      flare(x-w+2*w*p,yy,W*.3,hue);
      txt(h.en,x,yy+35,mobile?30:21,white,eng,mobile?4:9,'center')
    });
    for(let j=0;j<17;j++){
     const m=(enter*2+j*.729)%1;
     a(b*(.2+(j%5)*.11),()=>rect(m*W-240,y+(j-9)*19,75+j%4*40,j%3===0?2:1,hue),'lighter')
    }
 }
 function quote(){
    const b=s.quote||0;if(!fx.words||b<.002)return;
    const who=hero,scale=mobile?1.14:1;
    const y=mobile?Y+W*.36:H-108;
    a(b,()=>{
      rect(0,y-127,W,230,grad(0,y-127,0,y+97,[0,'#00040b00'],[.68,'#010718df'],[1,'#01041400']));
      txt(who.jp,X,y-41,21*scale,hue,jp,6,'center');
      txt(who.caption[s.mix>.5?1:0],X,y+12+(1-b)*7,32*scale,white,serif,mobile?1.6:3,'center');
      for(let k of [-1,1])line(X+140*k,y-41,X+k*(140+96*b),y-41,hue+'ab')
    })
 }
 function viewer(){
   const n=mobile?1.55:1,x=mobile?51:48,yy=mobile?83:57;
   if(enter<1||s.auto||s.film)return;
   hit('clean','表示を切り替える',0,0,W,H);
   const b=s.tools;if(!b)return;
   a(b,()=>{
    rect(0,0,W,yy+87,grad(0,0,0,yy+87,[0,'#020918f8'],[1,'#02091800']));
    rect(0,H-205,W,205,grad(0,H-205,0,H,[0,'#01071500'],[1,'#010816ec']));
    function ctl(id,nm,ico,x,y,w=58){
     if(hot===id)light(x,y,61,43,hue,.3);
     icon(ico,x,y,n,hot===id?hue:white);hit(id,nm,x-w*n/2,y-34*n,w*n,68*n)
    }
    ctl('exit','一覧へ戻る','back',x+6,yy);
    const x1=x+45*n;
    txt(hero.name,x1,yy-9*n,24*n,white,serif,1);
    txt(hero.en,x1,yy+21*n,13.5*n,hue,mono,2.6);
    ctl('sound','音を切り替える','sound',W-122*n,yy);
    ctl('full','全画面','full',W-52*n,yy);
    const mid=mobile?Y:H*.5;
    for(const k of [-1,1]){a(.58,()=>dot(X+(X-53*n)*k,mid,34*n,'#000913'));arrow(X+(X-53*n)*k,mid,k,1.13*n)}
    const y=H-64*n;
    ctl('minus','縮小','minus',57*n,y);
    txt(Math.round(100*s.zoom)+'%',120*n,y,20*n,white,mono,0,'center');
    hit('reset','等倍に戻す',87*n,y-27*n,67*n,55*n);ctl('plus','拡大','plus',182*n,y);
    const v=s.mix>.5?2:1;
    if(hero.event)at(W-135*n,y,()=>{
      path(bevel(-104,-26,208,52,10),hot==='switch'?hue+'66':'#071322cc');
      path(bevel(-104,-26,208,52,10),hue+'aa',1.5,true);
      icon('layers',-77,0,.8,hue);txt('表情差分   '+v+' / 2',12,0,17,white,jp,.5,'center')
    },n);
    if(hero.event)hit('switch','表情差分を切り替える',W-246*n,y-35*n,223*n,70*n);
    if(!hero.event)txt(stamp(idx)+' / '+total,W-48*n,y,21*n,white,mono,2,'right');
    txt(mobile?'タップで表示を隠す':'クリックで表示を隠す     /     ホイールで拡大     /     Esc で戻る',X,mobile?H-183:y,17*n,fog,jp,.5,'center',400)
   })
 }
 return function draw(state,w=1600,h=900){
  W=w;H=h;X=w/2;Y=h/2;mobile=H>W;s=state;
  fx=s.fx;hot=s.hover||'';t=s.t;hits=[];idx=ring(round(s.x));hero=cast[idx];hue=hero.color;
  clock=fx.motion?t:0;enter=s.open;slide=E(enter,.27,1);
  const tall=mobile?K((H-1590)/340):0;
  baseW=mobile?M(738,826,tall):883;baseH=baseW*9/16;
  baseY=mobile?M(421,474,tall):373;
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';
  c.imageSmoothingEnabled=true;
  if(slide<1){
    backdrop();
    a(S(enter,.1,.65),()=>rect(0,0,W,H,ink));
    const g=s.auto?0:s.blend||0;
    const pivot=round(s.x);
    if(g<.51){
      const queue=[-1,1,0].map(k=>pivot+k).sort((p,q)=>abs(q-s.x)-abs(p-s.x));
      a(1-S(g,.01,.41),()=>{
       for(const n of queue)if(!g||n!==pivot)pane(ring(n),n-s.x);
       a((1-S(enter,0,.26))*(s.hide?0:1),info)
      })
    }
    if(g>0)mosaic(g);
    a((1-S(enter,0,.26))*(s.hide?0:1),header);
    typography()
  }else{
   rect(0,0,W,H,'#000000');
   const [fw,fh]=fitted(W,H,s.zoom);image(idx,X+s.ox-fw/2,Y+s.oy-fh/2,fw,fh,s.mix);
   quote();viewer()
  }
  if(s.blend>0&&s.blend<1&&!s.auto)return hits.filter(b=>b.id==='grid'||b.id==='focus');
  return hits
 }
}
