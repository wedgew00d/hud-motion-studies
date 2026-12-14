 function displaySwitch(){
  const y=mobile?67:52,k=mobile?1.34:1,x=mobile?444:1163;
  at(x,y,()=>{
   const u=E(s.view);
   path(bevel(-116,-25,232,50,9),'#041020e6');
   path(bevel(-116,-25,232,50,9),'#c7dcf46b',1.3,true);
   const px=-113+113*u;
   path(bevel(px,-22,113,44,7),grad(px,-22,px,22,[0,hue+'17'],[1,hue+'55']));
   line(px+4,23,px+106,23,hue,2.45);light(px+55,19,88,15,hue,.42);
   for(let j=0;j<2;j++){
    const id=j?'allView':'oneView',label=j?'一覧':'個別',cx=j?56:-56;
    const active=(s.screen==='grid')===!!j,color=on(id)||active?white:fog,ic=active?hue:color;
    at(cx-28,0,()=>{
      if(j)for(let y of [-8,2])for(let x of [-8,2])rect(x,y,6.3,6.3,ic);
      else{four(0,0,20,17,5,ic,1.8);rect(-5,-4,10,8,ic)}
    });
    txt(label,cx+13,0,18,color,jp,2,'center');
    hit(id,j?'回想一覧を表示':'個別ビューを表示',x+(cx-56)*k,y-31*k,112*k,62*k)
   }
  },k)
 }
 function layout(){
   const g=positions(s,mobile),{cols,items}=g;
   const x=mobile?49:66,y=mobile?391:236,w=mobile?802:984;
   const dx=mobile?19:15,dy=mobile?18:18;
   const rows=mobile?(g.size===4?2:3):g.rows.length<=6?2:3;
   const tw=(w-(cols-1)*dx)/cols;
   const th=((mobile?H-693:569)-(rows-1)*dy)/rows;
   const box=n=>({x:x+(n%cols)*(tw+dx),y:y+floor(n/cols)*(th+dy),w:tw,h:th});
   return {...g,x,y,w,box,th,tw}
 }
 const cache=new Map();
 function cardArt(j,w,h){
   // One reusable cover surface per event and size class; full-resolution art stays in the player.
   const key=[j,round(w/h*100),fx.face,fx.glow].join('/');
   if(!cache.has(key)){
     const ratio=w/h;
     const img=surface(560,round(560/ratio));
     const prev=c;c=img.getContext('2d');
     try{
       rect(0,0,img.width,img.height,ink);
       shot(j,0,0,img.width,img.height,1,.52,.343,0)
     }finally{c=prev}
     if(cache.size>=14)cache.delete(cache.keys().next().value);
     cache.set(key,img)
   }
   return cache.get(key)
 }
 function tile(j,box,lit){
   const e=events[j],p=cast[e.who],{x,y,w,h}=box,color=p.color,r=s.records[j];
   const large=w>310,sz=mobile?26:large?24:18.7;
   const border=bevel(x,y,w,h,10);
   if(lit){
    light(x+w*.46,y+h,w*.81,55,color,.33);
    path(bevel(x-4,y-4,w+8,h+8,12),color+'a6',1.3,true)
   }
   clip(border,()=>{
    const img=cardArt(j,w,h);
    const magnify=lit&&fx.motion?1.02+.009*sin(t*2):1;
    c.drawImage(img,x+w*(1-magnify)*.5,y+h*(1-magnify)*.38,w*magnify,h*magnify);
    rect(x,y,w,h,grad(0,y,0,y+h,[0,'#03071577'],[.26,'#030b1600'],[.48,'#05132b06'],[.93,'#010a1af2'],[1,ink]));
    if(!lit)rect(x,y,w,h,'#06112724');
    const k=mobile?1.27:large?1.17:1;
    at(x,y,()=>{
      path([[0,0],[91,0],[79,27],[0,27]],lit?color:'#030a19db');
      txt(p.short+' '+num(number(j)),41,14,14,lit?ink:color,bar,1.25,'center');
    },k);
    if(r.star)icon('saved',x+w-23*k,y+21*k,k,color);
    const cy=y+h-.98*sz-5;
    const type=Math.min(sz,(w-24-54*k)/e.name.length-1);
    txt(e.name,x+14*k,cy,type,white,jp,1.05);
    for(let b=0;b<2;b++){
      const xx=x+w-(b?19:43)*k,bg=r.read&1<<b;
      diamond(xx,cy,10*k,bg?color:'#08101a99');diamond(xx,cy,10*k,bg?color:'#ffffff9a',1,true);
      txt('AB'[b],xx,cy,11*k,bg?ink:white,mono,0,'center')
    }
   });
   path(border,lit?color:'#9bc4df62',lit?2.3:1.1,true);
   if(lit){
    line(x+2,y+h,x+w-10,y+h,color,2.4);
    flare(x+w*(.51+.19*sin(t*1.6)),y+h,w*.42,color,.78)
   }
   hit('card'+j,p.jp+'「'+e.name+'」を個別表示',x,y,w,h)
 }
 function allHeader(g){
   signature(mobile?39:63,mobile?67:52,mobile?.88:1);tools();
   if(!mobile){
    let left=423;
    for(let i=0;i<3;i++){
     const h=cast[i].color,done=Memory.groups[i].reduce((n,j)=>n+(s.records[j].read&1)+(s.records[j].read>>1),0);
     const count=Memory.groups[i].length*2;
     txt(cast[i].short,left,40,15.5,h,bar,2.6);
     txt(num(done)+' / '+num(count),left+142,40,13.6,white,mono,1,'right');
     for(let n=0;n<count;n++){
       const dx=142/count;rect(left+n*dx,62,dx-1.8,4,n<done?h:h+'50')
     }
     left+=189
    }
   }
   line(g.x,mobile?127:104,W-g.x,mobile?127:104,white+'38');
   let y=mobile?190:162;
   txt('回想一覧',g.x,y,mobile?48:38,white,serif,4,'left',500);
   const q=mobile?297:261;
   line(q,y-14,q,y+14,hue+'8c');
   txt('EVENT INDEX',q+25,y-10,mobile?23:18,hue,bar,3.4);
   const first=g.page*g.size;
   const range=g.pages>1?num(first+1)+'–'+num(first+g.items.length):num(g.rows.length);
   txt(range+'  /  '+num(g.pages>1?g.rows.length:events.length),q+25,y+(mobile?21:15),mobile?20:16,white,mono,1.5);
   if(mobile)txt('ENDINGS   '+num(completed())+' / '+events.length*2,W-g.x,y,19,fog,mono,1,'right');
   const names=['全員','礼華','澪','セラ','お気に入り','未完了'];
   const sizes=mobile?[100,111,97,105,189,144]:[66,79,65,80,130,106];
   let xx=mobile?g.x:479,cy=mobile?300:y,dh=mobile?76:52;
   Memory.filters.forEach((f,i)=>{
    const w=sizes[i],active=s.filter===f,key='filter'+i,col=i>=1&&i<=3?cast[i-1].color:hue;
    path(bevel(xx,cy-dh/2,w,dh,8),active?col+'36':on(key)?col+'23':'#0a1c30bd');
    if(active)line(xx,cy+dh/2,xx+w-8,cy+dh/2,col,2.5);
    if(i>0&&i<=3)diamond(xx+(mobile?20:13),cy,mobile?5:3.5,col);
    txt(names[i],xx+w/2+(i>0&&i<=3?6:0),cy,mobile?24:17,active?white:on(key)?col:fog,jp,1.4,'center');
    hit(key,names[i]+'で絞り込み',xx,cy-dh*.62,w,dh*1.24);xx+=w+(mobile?11:8)
   })
 }
 const completed=()=>s.records.reduce((n,r)=>n+(r.read&1)+(r.read>>1),0);
 function aside(j,g){
   const e=events[j],p=cast[e.who],color=p.color,r=s.records[j],x=1103,w=431;
   const y=145;
   if(!mobile){
    line(x-26,y,x-26,809,'#abdfff35');
    for(const v of [y,805])cross(x-26,v,4,color);
    txt('NOW SELECTED',x,y+9,17,color,bar,3.5);txt('ENDINGS    '+num(completed())+' / '+events.length*2,x+w,y+9,15,fog,mono,1,'right');
    const box=bevel(x,190,w,291,13);
    clip(box,()=>{
      shot(j,x,190,w,291,1.04,.54,.32,0);
      rect(x,190,w,291,grad(0,190,0,481,[0,'#00061500'],[.64,'#00061500'],[1,'#020918db']));
      txt(p.jp,x+22,451,22,white,jp,2);txt('MEMORY  '+num(number(j)),x+w-20,451,16,color,mono,2,'right')
    });
    path(box,color+'9b',1.3,true);four(x+w/2,335.5,w-24,267,11,white+'99',1.6);
    spectrum(x+2,508,w-4,(t*.061)%1,.60);
    txt(e.name,x,566,43,white,serif,3.35,'left',500);
    txt(e.time+'   /',x,620,17.5,color,mono,1.3);txt(e.room,x+168,620,17,color,jp,1.5);
    txt(e.tease,x-8,674,min(20,(w+11)/e.tease.length-1),white,serif,1,'left',500)
   }else{
    const y=H-218;
    txt(p.jp+'     /     '+num(number(j)),g.x,y,23,color,jp,1.5);
    txt(e.name,g.x,y+59,37,white,serif,2,'left',500);
   }
   const xx=mobile?482:x,yy=mobile?H-228:737,bw=mobile?262:339,bh=mobile?92:68;
   const button=bevel(xx,yy,bw,bh,12);
   if(on('gridPlay'))light(xx+bw/2,yy+bh/2,bw*1.2,bh*1.48,color,.4);
   path(button,grad(xx,yy,xx+bw,yy,[0,white],[1,on('gridPlay')?white:color]));
   icon('play',xx+(mobile?44:61),yy+bh*.5,mobile?1.27:1.1,ink);
   txt('回想を再生',xx+bw*.57,yy+bh*.5,mobile?27:23,ink,jp,mobile?2:4,'center');
   hit('gridPlay',e.name+'を再生',xx,yy,bw,bh);
   const mx=mobile?760:1466;
   path(bevel(mx,yy,bh,bh,11),on('gridMark')?color+'51':color+'14');
   path(bevel(mx,yy,bh,bh,11),color+'be',1.4,true);
   icon(r.star?'saved':'mark',mx+bh/2,yy+bh/2,mobile?1.68:1.21,r.star?color:white);
   hit('gridMark',e.name+(r.star?'のお気に入りを解除':'をお気に入りに登録'),mx,yy,bh,bh)
 }
 function pager(g){
   const y=mobile?H-65:852;
   if(g.pages>1){
     const step=mobile?93:61,h=mobile?87:52;
     const amount=min(g.pages,mobile?6:5),start=K(g.page-floor(amount/2),0,g.pages-amount);
     const cx=mobile?X:g.x+104+step*(amount+1)/2;
     const gap=(amount+1)*step/2;
     if(!mobile)txt('PAGE',g.x,y,16.5,fog,bar,2.8);
     for(const d of [-1,1]){
       const x=cx+d*gap,key=d<0?'pageBack':'pageNext';
       const r=mobile?14:8,col=on(key)?white:hue;
       if(on(key))light(x,y,step,h,hue,.28);
       path([[x-r*d*.4,y-r],[x+r*d*.6,y],[x-r*d*.4,y+r]],col,mobile?3.6:2.4);
       line(x-r*d,y-r,x-r*d,y+r,col+'63',mobile?2:1.4);
       hit(key,d<0?'前のページ':'次のページ',x-step*.5,y-h/2,step,h)
     }
     for(let i=0;i<amount;i++){
       const j=start+i,x=cx+(i-(amount-1)*.5)*step;
       const key='page'+j,active=g.page===j,lit=active||on(key),w=step-(mobile?10:7);
       const b=bevel(x-w/2,y-h*.41,w,h*.82,mobile?12:7);
       path(b,active?hue+'2e':lit?hue+'17':'#09172ac7');
       path(b,active?hue+'af':lit?hue+'75':'#a3cce62e',mobile?1.8:1.1,true);
       if(active){
         line(x-w/2+2,y+h*.41,x+w/2-7,y+h*.41,hue,mobile?4:2.5);
         light(x,y+h*.41,w,19,hue,.36)
       }
       txt(num(j+1),x,y,mobile?32:21,active?white:lit?hue:fog,mono,1,'center');
       hit(key,(j+1)+'ページ目を表示',x-step*.5,y-h/2,step,h)
     }
     if(!mobile){
       txt('PGUP  /  PGDN',1103,y,16.5,hue,mono,1);
       txt('ページ切替',1274,y,16,fog,jp,2);
       txt(num(g.page+1)+' / '+num(g.pages),W-g.x,y,18,white,mono,1.5,'right')
     }
   }else if(!mobile)txt('ASTER    /    09      +      RETRACE',W-g.x,y,14,hue,mono,1.8,'right');
   else txt('タップで個別表示',X,y,22,fog,jp,2,'center',500);
   if(!mobile)txt('← ↑ ↓ →  選択    /    ENTER  個別    /    SPACE  再生    /    I  表示切替',g.x+g.w,y,15,fog,jp,.7,'right',500)
 }
 function ground(g){
   bg('hall',W,H,1.08);rect(0,0,W,H,'#020a17e8');
   light(W*.72,H*.38,W*.97,H*.95,hue,.092);dust();
   allHeader(g);
   if(!g.rows.length){
     const y=H*.54;
     icon(s.filter==='star'?'mark':'play',X,y-105,2.6,hue);
     txt(s.filter==='star'?'お気に入りはまだありません':'すべての結末を読みました',X,y,mobile?34:40,white,serif,3,'center',500);
     txt(s.filter==='star'?'回想のしおりを押すと、ここに並びます。':'別の返事をもう一度、選んでみましょう。',X,y+68,mobile?25:22,fog,jp,1,'center',500);
     path(bevel(X-150,y+135,300,72,10),hue);txt('全員の回想へ',X,y+171,24,ink,jp,2,'center');
     hit('resetFilter','全員の回想へ',X-150,y+135,300,72);return
   }
   aside(eid(s),g);pager(g)
 }
 function sheetCards(g,travel){
   const active=eid(s);
   const n0=g.items.indexOf(eid(s));
   for(let n=0;n<g.items.length;n++){
     const j=g.items[n],q=g.box(n);
     if(travel&&n===n0){
       if(s.screen==='grid')hit('card'+j,cast[events[j].who].jp+'「'+events[j].name+'」を個別表示',q.x,q.y,q.w,q.h);
       continue
     }
     const z=abs(floor(n/g.cols)-floor(n0/g.cols))+abs(n%g.cols-n0%g.cols);
     const a0=travel?E(s.view,.07+z*.054,.63+z*.06):1;
     const f=fx.motion&&s.gridAge<.3?(.36+.64*E(s.gridAge,0,.25)):1;
     const scale=.79+.21*a0;
     a(a0*f,()=>at((q.x+q.w/2)*(1-scale),(q.y+q.h/2)*(1-scale)+14*(1-f),()=>j===active?tile(j,q,true):stillCard(j,q),scale))
   }
 }
 // Freeze the two sets of static HUD elements for the duration of a switch.
 // Rasterise at the current display scale, with bounded storage for high-DPI screens.
 const layers=new Map(),cards=new Map();
 function bake(map,key,w,h,fn,limit){
   let layer=map.get(key);
   if(layer)return layer;
   const saved=c,prevHits=hits,d=min(canvas.width/W,canvas.height/H,1.17);
   const img=surface(Math.ceil(w*d),Math.ceil(h*d));
   const beforeHot=hot;
   c=img.getContext('2d');hits=[];hot='';
   try{
     c.setTransform(img.width/w,0,0,img.height/h,0,0);
     fn();layer={img,hits};
   }finally{c=saved;hits=prevHits;hot=beforeHot}
   if(map.size>=limit)map.delete(map.keys().next().value);
   map.set(key,layer);return layer
 }
 const visualKey=()=>[canvas.width,canvas.height,W,H,+fx.face,+fx.glow,+fx.dust,+fx.sound].join('.');
 function frameKey(g,detail){
   const state=s.records.map(r=>r.read+(r.star?4:0)).join('');
   return [detail?'d':'g',visualKey(),eid(s),state,detail?s.picks.join('.'):s.filter+'-'+g.page].join('/');
 }
 function plate(g,detail){
   return bake(layers,frameKey(g,detail),W,H,()=>{
     // A hover or a partial title entrance must never persist in the cached frame.
     const old=s;s={...s,hot:'',age:2,px:0,py:0};
     try{
       if(detail)index();else ground(g)
     }finally{s=old}
   },2)
 }
 const cardKey=(j,q)=>[visualKey(),j,q.w,q.h,s.records[j].read,+s.records[j].star].join('/');
 function cardLayer(j,q){
   return bake(cards,cardKey(j,q),q.w,q.h,()=>tile(j,{x:0,y:0,w:q.w,h:q.h},false),36)
 }
 function stillCard(j,q){
   c.drawImage(cardLayer(j,q).img,q.x,q.y,q.w,q.h);
   hit('card'+j,cast[events[j].who].jp+'「'+events[j].name+'」を個別表示',q.x,q.y,q.w,q.h)
 }
 // Only the selected hero and the lit destination need two additional textures.
 const masks=new Map(),badges=new Map(),selected=new Map();
 function heroLayer(j){
   const q=menuArea(j);
   return bake(masks,j+'@'+visualKey(),q.w,q.h,()=>{
     const old=s;s={...s,px:0,py:0};
     try{menuImage(j,{...q,x:0,y:0})}finally{s=old}
   },1)
 }
 function litLayer(j,q){
   return bake(selected,cardKey(j,q),q.w,q.h,()=>tile(j,{x:0,y:0,w:q.w,h:q.h},true),2)
 }
 function badgeBox(){
   const k=mobile?1.34:1;
   return {x:(mobile?444:1163)-126*k,y:(mobile?67:52)-35*k,w:252*k,h:70*k}
 }
 function badge(grid){
   const q=badgeBox();
   return bake(badges,visualKey()+hue+grid,q.w,q.h,()=>{
      const old=s;s={...s,view:grid?1:0,screen:grid?'grid':'menu'};
      try{at(-q.x,-q.y,displaySwitch)}finally{s=old}
   },2)
 }
 function flightParts(state){
   s=state;hero=cast[idx=s.i];hue=hero.color;fx=s.fx;hot='';t=s.t;
   const g=layout(),j=eid(s),n=g.items.indexOf(j);
   if(n<0)return null;
   const detail=plate(g,true),board=plate(g,false),slots=[...board.hits];
   const tiles=g.items.map((id,i)=>{
     const q=g.box(i),distance=abs(floor(i/g.cols)-floor(n/g.cols))+abs(i%g.cols-n%g.cols);
     slots.push({id:'card'+id,name:cast[events[id].who].jp+'「'+events[id].name+'」を個別表示',...q});
     return {box:q,distance,img:(n===i?litLayer(id,q):cardLayer(id,q)).img}
   });
   const off=badge(false),on=badge(true);
   return {detail:detail.img,board:board.img,tiles,from:menuArea(j),to:g.box(n),hero:heroLayer(j).img,hue,
     toggle:badgeBox(),off:off.img,on:on.img,buttons:[[...detail.hits,...off.hits],[...slots,...on.hits]]}
 }
 // Do at most one preparatory job per free frame. This is optional; a switch can
 // start immediately and every resource also has a synchronous, on-demand path.
 // Build a bounded set of thumbnails, never a second full scene per page.
 function pageParts(state,before,active){
   s=state;hero=cast[idx=s.i];hue=hero.color;fx=s.fx;hot='';t=s.t;
   const g=layout();
   const list=(ids,pick)=>ids.map((id,n)=>{
     const box=g.box(n);
     const layer=id===pick?litLayer(id,box):cardLayer(id,box);
     return {img:layer.img,box,col:n%g.cols,row:floor(n/g.cols)}
   });
   return {outgoing:list(before.items,active),incoming:list(g.items,eid(s)),cols:g.cols,color:hue}
 }
 function pageBase(){
   const g=layout();
   ground(g);displaySwitch();
   for(const [n,j] of g.items.entries()){
     const q=g.box(n);
     hit('card'+j,cast[events[j].who].jp+'「'+events[j].name+'」を個別表示',q.x,q.y,q.w,q.h)
   }
 }
 function warm(){
   if(!s||!fx.motion||s.transition||!['menu','grid'].includes(s.screen)||s.view>0&&s.view<1)return false;
   const g=layout();
   if(!layers.has(frameKey(g,true))){plate(g,true);return true}
   if(!layers.has(frameKey(g,false))){plate(g,false);return true}
   const pick=eid(s),n0=g.items.indexOf(pick);
   if(n0>=0){
     if(!masks.has(pick+'@'+visualKey())){heroLayer(pick);return true}
     const q=g.box(n0);
     if(!selected.has(cardKey(pick,q))){litLayer(pick,q);return true}
     for(const flag of [false,true])if(!badges.has(visualKey()+hue+flag)){badge(flag);return true}
   }
   for(let n=0;n<g.items.length;n++){
     const j=g.items[n],q=g.box(n);
     if(!cards.has(cardKey(j,q))){cardLayer(j,q);return true}
   }
   // Prime just the two neighbors, one card at a time. Use the same slot
   // geometry for short last pages and avoid warming unrelated filters.
   if(s.screen==='grid'&&g.pages>1){
     for(const d of [1,-1]){
       const start=wrap(g.page+d,g.pages)*g.size;
       for(const j of g.rows.slice(start,start+g.size)){
         const q=g.box(0);
         if(!cards.has(cardKey(j,q))){cardLayer(j,q);return true}
       }
     }
   }
   return false
 }
 function gallery(){
   const g=layout(),p=s.view;
   if(p<=0)index();
   else if(p>=1){ground(g);sheetCards(g,false)}
   else{
    // Both directions share the same normalized position, even on an immediate reversal.
    const n=g.items.indexOf(eid(s)),keep=hits;
    const opacity=S(p,0,.52),toGrid=s.screen==='grid';
    // No drawing a hidden background once the sheet is opaque.
    if(opacity<1||!toGrid){
      const detail=plate(g,true);
      if(opacity<1)c.drawImage(detail.img,0,0,W,H);
      if(!toGrid)keep.push(...detail.hits)
    }
    const board=plate(g,false);
    if(toGrid)keep.push(...board.hits);else hits=[];
    a(opacity,()=>{c.drawImage(board.img,0,0,W,H);sheetCards(g,true)});
    hits=keep;
    if(n>=0){
     const src=menuArea(eid(s)),dest=g.box(n),k=E(p,.018,.955);
     const box=Object.fromEntries(['x','y','w','h'].map(key=>[key,M(src[key],dest[key],k)]));
     box.y-=min(44,box.y*.45)*sin(k*PI);
     const {x,y,w,h}=box;
     a(band(p,.01,.22,.79,.996),()=>{
      if(p>.08&&p<.91){
       path(bevel(x-4,y-4,w+8,h+8,12),'#061121');
       for(let j=1;j<=3;j++)path(bevel(x+10*j,y-5*j,w,h,10),hue+'54',1.1,true)
      }
      menuImage(eid(s),box,k);
      path(bevel(x,y,w,h,10),hue,2,true);
      const cy=y+h*S(p,.12,.9);
      line(x,cy,x+w,cy,white,1.2);flare(x+w*(.28+k*.54),cy,w*.55,hue);
      four(x+w/2,y+h/2,w+14,h+14,16,white,2)
     });
     if(p>.79){
       hits=[];a(S(p,.79,.995),()=>tile(eid(s),dest,true));hits=keep
     }
    }
   }
   displaySwitch()
 }
