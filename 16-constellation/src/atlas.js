 // Constellation projection, in a 1060 × 680 tangent plane.
 const stars=[[467,94],[831,179],[878,450],[567,515],[211,481],[161,187]];
 const steps=[[112,412],[203,191],[330,328],[389,540],[529,393],[539,124],[696,218],[719,463],[882,541],[936,288]];
 // A page uses at most six portrait anchors. The last page preserves their spatial slots.
 const pageSize=stars.length;
 function chapterRange(route,index){
   // At a merge, favor the branches that led to this point.
   const merge=route[index].some(k=>(g.prev.get(k)||[]).length>1);
   let anchor=index;
   if(merge&&index>0&&route[index].length===1)anchor--;
   else if(!index&&route.length>1)anchor++;
   else if(index===route.length-1&&index>1)anchor--;
   return [max(0,anchor-1),min(route.length-1,anchor+1)]
 }
 function ribbon(x,y,u,v,col,active=false){
   line(x,y,u,v,col+(active?'cc':'60'),active?2:1.4);
   if(active){
    const p=(t*.53)%1;
    const xx=M(x,u,p),yy=M(y,v,p);
    light(xx,yy,36,36,col,.65);star(xx,yy,5,white)
   }
 }
 function label(str,x,y,w,col,active=false,sz=22){
   const h=sz+12;
   rect(x-w*.63,y-h/2,w*1.26,h,grad(x-w*.63,0,x+w*.63,0,[0,ink+'00'],[.17,ink+'e0'],[.83,ink+'e0'],[1,ink+'00']));
   fit(str,x,y,w,sz,active?col:white,jp,.85,'center')
 }
 function finder(x,y,rad,col){
   ticks(x,y,rad+15,col,-t*.18,64);
   for(let j=0;j<4;j++){
    const ang=j*PI/2+.19*sin(t*1.4);
    dot(x,y,rad+8,white,2.8,ang-.19,ang+.18);
    diamond(x+(rad+15)*cos(ang),y+(rad+15)*sin(ang),4.5,col)
   }
   dot(x,y,rad+15,col+'7c',1.25);flare(x+.35*rad,y-rad,rad*1.4,col,.77)
 }
 function world(q,add){
   planet(530,319,.84);
   const start=floor(q.r/pageSize)*pageSize,team=B.cast.slice(start,start+pageSize);
   for(const [slot,r] of team.entries()){
    const i=start+slot;
    const col=r.color,active=q.r===i;
    const [x,y]=stars[slot];
    let prev=[530,319],alpha=Math.atan2(y-319,x-530),d=Math.hypot(x-530,y-319);
    for(let j=0;j<11;j++){
     const theta=alpha+.31*sin(j*.69+1.15)+.09*sin(j*2.9+i);
     const f=j<5?104+(d-104)*j/5:d+(j-5)*51;
     const u=j===5?x:530+cos(theta)*f,v=j===5?y:319+sin(theta)*f;
     const on=V.reached({...s,r:i},Math.min(j,9));
     if(j)ribbon(...prev,u,v,col,active||on);
     prev=[u,v];
     if(j===5)continue;
     dot(u,v,j%3?2.7:4,col);star(u,v,on?9:j%3?4:7,white);
     light(u,v,39,39,col,on?.95:.53)
    }
   }
   for(const [slot,r] of team.entries()){
    const i=start+slot;
    const [x,y]=stars[slot],col=r.color,id='person:'+i;
    const active=q.r===i,sel=active||hot===id;
    const rad=(m?60:52)+(active?13:0)+(!active&&sel?5:0);
    const count=amount(s,B.routes[i].flat());
    a(s.filter&&count===B.routes[i].flat().length&&!sel?.46:1,()=>{
     light(x,y,rad*2.45,rad*2.45,col,sel?.84:.45);dot(x,y,rad+6,ink);
     medallion(r,x,y,rad);
     dot(x,y,rad+6,col+'a5',1.5);
     if(sel)finder(x,y,rad,col);
     if(count)dot(x,y,rad+5,gold,4,-PI/2,TAU*count/21-PI/2);
     if(s.current?.at.startsWith(r.id+'.'))star(x+rad*.8,y-rad*.8,11,gold);
     label(r.name,x,y+rad+32,m?213:189,col,sel,m?32:24);
     rect(x-97,y+rad+(m?56:45),194,24,grad(x-97,0,x+97,0,[0,ink+'00'],[.17,ink+'d0'],[.83,ink+'d0'],[1,ink+'00']));center(num(i+1)+'   /   '+r.sign,x,y+rad+(m?68:57),m?19:15.5,col,mono,2.2);
     if(active)flare(x,y+rad+13,88,col,.64)
    });
    add(id,r.name+'の航路',x-93,y-rad-15,186,2*rad+65)
   }
 }
 const titleOf=k=>{
   const n=g.nodes[k];
   if(visited(s,k)||n.pick||n.ch===0)return n.title;
   return n.end?'結末 '+num(n.sort+1):n.sort!=null?'未観測 '+String.fromCharCode(65+n.sort):B.chapters[n.ch]
 };
 function pin(id,x,y,name,tag,col,on,active,now,kind,width,add){
   const sel=active||id===hot,rad=sel?29:22;
   a(!sel&&s.filter&&on?.48:1,()=>{
    light(x,y,94,94,col,sel?.92:on?.62:.28);
    dot(x,y,rad+3,dark);
    if(kind===1)diamond(x,y,rad+4,col,2.2);else dot(x,y,rad,on||sel?col:ice+'87',2);
    if(sel)finder(x,y,rad,col);
    if(now)diamond(x-63,y-53,7,gold);
    if(kind===2&&!on)lock(x,y,col);
    else if(on||sel){star(x,y,sel?18:12,on?gold:white);light(x,y,27,27,col,.73)}
    else{diamond(x,y,6,col);dot(x,y,14,col+'94',1)}
    center(tag,x,y-(sel?63:50),m?23:18,sel?gold:col,mono,1.5);
    label(name,x,y+61,width,col,sel,m?30:22)
   });
   add(id,tag+' '+name,x-width*.49,y-40,width*.98,119)
 }
 function cluster(q){
   const chapters=B.routes[q.r],[l,h]=chapterRange(chapters,q.ch),keys=chapters.slice(l,h+1).flat(),{columns,pos}=F.layout(g,keys);
   const coord=k=>{const {x,y}=pos.get(k);return [125+793*x/max(1,columns.length-1),326+y*min(198,473/max(1,columns[x].length-1))]};
   return {keys,columns,pos,coord,points:keys.map(coord)}
 }
 function route(q,add){
   const col=B.cast[q.r].color,chapters=B.routes[q.r];
   let points=[],edges=[];
   a(.33,()=>planet(525,331,1.18));rect(0,0,1060,680,'#00051b44');
   if(q.level===1){
    const start=floor(q.ch/steps.length)*steps.length;
    steps.slice(0,chapters.length-start).forEach(([x,y],j)=>{
     const i=j+start;
     const on=amount(s,chapters[i])>0,sel=i===q.ch;
     points.push(['chapter:'+i,x,y,B.chapters[i],'CH '+num(i+1),col,on,sel,chapters[i].includes(s.current?.at),chapters[i].length>1?1:0,175]);
     if(j)edges.push([...steps[j-1],x,y,col,on||sel])
    })
   }else{
    const {keys,columns,pos,coord}=cluster(q);
    const path=new Set(),r=s.log[q.k]?.[s.variant]||(q.k===s.current?.at?s.current:null);
    if(r)for(const {n,e} of V.read(r).trail)path.add(n.id+'>'+e.to);
    for(let k of keys){
     const n=g.nodes[k],on=visited(s,k),sel=q.k===k;
     for(const e of n.out)if(pos.has(e.to)){
      const used=path.has(k+'>'+e.to);
      edges.push([...coord(k),...coord(e.to),used?gold:col,used||sel])
     }
     points.push(['point:'+k,...coord(k),titleOf(k),'CH '+num(n.ch+1),col,on,sel,s.current?.at===k,n.end?2:n.pick?1:0,min(240,775/(columns.length-1))])
    }
   }
   for(const edge of edges)ribbon(...edge);
   for(const p of points)pin(...p,add)
 }
 function drawField(q,active,k=1,ax=0,ay=0){
   const {x,y,w,h}=field,L=min(w/1060,h/680)*q.zoom*k;
   const xx=x+w/2+q.x-(530+ax)*L,yy=y+h/2+q.y-(340+ay)*L;
   function add(id,name,u,v,b,d){
    if(!active)return;
    const left=max(xx+u*L,x),top=max(yy+v*L,y),right=min(x+w,xx+(u+b)*L),bottom=min(y+h,yy+(v+d)*L);
    if(right-left>30&&bottom-top>30)hit(id,name,left,top,right-left,bottom-top)
   }
   clip(bevel(x,y,w,h,0),()=>at(xx,yy,()=>q.level?route(q,add):world(q,add),L))
 }
 function space(){
  const p=s.motion&&s.previous?S(age,0,.46):1,dir=s.previous?.level<s.level?1:-1;
  // Dolly through the marker that opened the next layer. Pointer targets use the same projection.
  const parent=dir>0?s.previous:s;
  const [cx,cy]=!parent||p===1?[530,340]:parent.level===0?stars[parent.r%pageSize]:steps[parent.ch%steps.length];
  const ux=(cx-530)*.59,uy=(cy-340)*.59;
  if(p<1)a(1-p,()=>drawField(s.previous,false,1+dir*p*(dir>0?.62:.38),ux*p,uy*p));
  a(p,()=>drawField(s,true,1-dir*.31*(1-p),-ux*(1-p),-uy*(1-p)));
  const {x,y,w,h}=field;
  for(const u of [x+17,x+w-17])for(const v of [y+15,y+h-15])cross(u,v,6,ice+'b4');
  if(!m){
   for(let i=0;i<100;i++)line(17,y+30+i*6,17+(i%10?3:11),y+30+i*6,ice+'56');
   txt(['CELESTIAL ATLAS     /     '+num(B.cast.length),'CHAPTERS     /     '+num(B.chapters.length),'EVENTS     /     '+num(B.routes[s.r].flat().length)][s.level],42,y+26,16,ice,mono,2.4);
  }
  if(s.zoom>1.05){
   const l=w-162,u=y+22;
   rect(l,u,123,78,dark+'e2');
   const positions=s.level===0?stars:s.level===1?steps:cluster(s).points;
   positions.forEach(([a,b])=>dot(l+a*.116,u+b*.115,2.7,ice));
   path(bevel(l+61-(61+s.x*123/w)/s.zoom,u+39-(39+s.y*78/h)/s.zoom,122/s.zoom,78/s.zoom,0),gold,1.7,true)
  }
 }
 function header(){
   const h=m?200:105;
   rect(0,0,W,h,grad(0,0,0,h,[0,'#04091af7'],[1,'#050d21bd']));
   line(32,h-1,W-32,h-1,ice+'75');line(34,h-1,143,h-1,gold,2.6);
   emblem(69,51,.96);
   txt('CONSTELLATION',125,41,42,white,bar,4.4);
   txt('ASTER    /    星を返す夜',127,78,17,gold,jp,3);
   for(const [i,op] of ['world','chapters','events'].entries()){
    const left=(m?32:533)+i*(m?279:172),w=m?279:172,y=m?151:52,active=i===s.level;
    if(active||hot===op)rect(left,y-42,w,84,grad(0,y-42,0,y+42,[0,ice+'00'],[1,ice+(active?'29':'17')]));
    const str=['全体','章','分岐'][i];
    center('0'+(i+1),left+w*.24,y+1,m?23:18,active?gold:ice,mono,1);
    center(str,left+w*.592,y,m?32:24,active?white:fog,jp,5);
    if(i)line(left,y-14,left,y+14,ice+'60');
    if(active){line(left+8,h-2,left+w-8,h-2,ice,3);flare(left+w*.5,h-2,97,ice,.72)}
    hit(op,str+'を表示',left,y-41,w,82)
   }
   button('book','記録',m?491:1163,21,m?103:119,63,false,ice,m?28:22);
   button('prefs','設定',m?604:1296,21,m?103:119,63,false,ice,m?28:22);
   stamp('mute',m?754:1469,52,m?1.16:1);stamp('fs',m?842:1547,52,m?1.16:1)
 }
 function profile(){
   const r=cast(s),col=r.color,h=m?H-(field.y+field.h+94):H,y=H-h,x=m?40:1092,w=m?824:459;
   const pulse=s.motion?1-S(s.pulse,0,.55):0;
   const py=m?y:0,px=m?422:1010;
   const shape=m?[[px+75,y],[W,y],[W,H],[px,H]]:[[px+100,0],[W,0],[W,H],[px,H]];
   if(m)rect(0,y,W,h,grad(0,y,0,H,[0,'#081329fa'],[1,'#040b1d']));
   clip(shape,()=>{
    frame(r,px,py,W-px,h,(m?1.08:1.04)+pulse*.076+.008*sin(t*.75),m?.6:.58,m?.33:.315);
    rect(px,y,W-px,h,grad(px,0,W,0,[0,dark+'ff'],[m?.38:.3,dark+(m?'68':'00')],[1,dark+'00']));
    rect(px,y,W-px,h,grad(0,y,0,H,[0,dark+'67'],[.21,dark+'00'],[m?.49:.43,dark+'00'],[.69,dark+'c8'],[.91,dark+'fa'],[1,dark]));
    if(pulse>0)a(pulse,()=>{rect(px,y,W-px,h,col+'33');flare(px+271,y+h*(1-pulse),422,col)})
   });
   line(...shape[0],...shape[3],col+'a6',1.5);
   const dd=m?H-177:724,cy=m?y+45:459;
   if(m)line(0,y,W,y,col+'8a',1.6);
   flare(m?506:1061,m?y:451,135,col,.74);
   txt('0'+(s.r+1)+'    /    '+r.sign,x,cy,m?24:20,col,mono,3);
   if(!m)txt(r.role,x+w,cy,19,white,jp,2,'right');
   const nm=m?min(54,377/r.name.length):min(58,423/r.name.length);
   type(r.name,x,cy+(m?64:55),nm,white,serif,3);
   txt(r.en,x+2,cy+(m?122:104),m?24:19,col,eng,4);
   if(m)txt(r.role+'　/　'+r.place,x,cy+151,25,fog);
   const node=g.nodes[s.k],ks=B.routes[s.r].flat(),count=amount(s,ks);
   const rank=s.level===0?'EP. '+num(s.r+1):'CH. '+num(s.ch+1);
   const title=[r.chapter,B.chapters[s.ch],titleOf(s.k)][s.level];
   let yy=dd-(m?151:101);
   line(x,yy-(m?30:21),x+w,yy-(m?30:21),col+'69');
   txt(rank,x,yy+(m?11:8),m?23:18,col,mono,1.5);
   fit(title,x+98,yy+(m?11:8),m?548:352,m?34:25,white);
   const sy=yy+(m?70:54),nv=s.log[s.k]?.length||0;
   if(s.level===2){
    if(nv){
     const hist=V.read(s.log[s.k][s.variant]).trail.filter(e=>e.n.pick&&e.n.id!==g.start);
     const text=hist.length?hist.map(e=>e.e.label).join(' · '):'ここまでの航跡';
     fit(text,x,sy,w,m?26:18,gold,jp,.6)
    }else txt(node.end?'未読　／　親密度や約束が影響します':'未読　／　手前の選択からたどれます',x,sy,m?25:20,fog)
   }else{
    const text=s.level?B.clock[s.ch]+'   '+(V.reached(s,s.ch)?'既読あり':'未読'):(m?'進行度':r.place);
    txt(text,x,sy,m?24:18,fog,jp,.6);
    const dx=(m?260:130)/B.chapters.length;
    for(let j=0;j<B.chapters.length;j++)diamond(x+w-(m?396:217)+dx*j,sy,m?9:4.8,V.reached(s,j)?gold:j===s.ch?col:fog+'69',V.reached(s,j)?0:1.6);
    txt(num(count)+' / '+num(ks.length),x+w,sy,m?24:17,white,mono,1,'right')
   }
   let bc=m?86:67;
   button('start',V.target(s).label,x,dd,w*.564,bc,true,col,m?32:23);
   const op=s.level<2?'in':nv?'replay':'out';
   button(op,s.level===0?'章を開く':s.level===1?'分岐を開く':nv?'航跡を再生':'章に戻る',x+w*.59,dd,w*.41,bc,false,col,m?30:21);
   if(s.level===2&&nv>1)button('variant','返事を切替　'+(s.variant+1)+' / '+nv,x,dd+bc+10,w,m?70:54,false,gold);
   else center(['人物をもう一度選ぶと章へ','章をもう一度選ぶと分岐へ',nv?'この場面までの選択を再生':'金の星は読んだ場面'][s.level],x+w/2,dd+bc+(m?46:52),m?24:18,fog,jp,1)
 }
 function footer(){
   const y=m?field.y+field.h+5:799,hh=m?75:60;
   if(!m)line(27,777,1015,777,ice+'63');
   const opts=[['carry',m?'旧記録':'旧記録  15'],['ends',m?'結末':'結末 '+num(amount(s,g.ends))+'/'+num(g.ends.length)],['locate','現在地'],['filter','未読'],['tour',s.tour?'停止':'巡回'],['center',m?'全景':'全景'],['prev','前'],['next','次']];
   const widths=m?[135,103,131,94,95,98,75,75]:[154,174,125,100,105,101,68,68];
   let x=m?17:40;
   for(const [i,[id,str]] of opts.entries()){
    button(id,str,x,y,widths[i],hh,!!s[id],i<2?gold:ice,m?28:20);x+=widths[i]+(m?8:13)
   }
   if(!m)txt('←  →   選択      /      ホイール   拡大      /      ドラッグ   移動      /      ESC   戻る',43,881,15,fog,jp,1)
 }
 function atlas(){
   space();profile();header();footer()
 }
