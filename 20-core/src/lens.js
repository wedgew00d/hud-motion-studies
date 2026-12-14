// The same camera draws into the interactive canvas and the offline reel.
const Lens=(()=>{
 const {PI,sin,cos,min,max}=Math,tau=2*PI;
 const clamp=v=>min(1,max(0,v)),ease=v=>1-(1-clamp(v))**3;
 const ids=['mio','reika','sera'],guests=['ayano','noa','tamaki'];
 function setup(art,canvas){
  const actors={};
  for(const [i,id] of ids.entries())actors[id]=Theatre.prep(canvas,art[id+'-portrait'],art[id+'-smile'],art.deck,i);
  const src=art.guests;
  for(const [i,id] of guests.entries()){
   const crop=canvas(src.width/3,src.height);
   crop.getContext('2d').drawImage(src,-i*crop.width,0);art[id]=crop
  }
  return {art,actors}
 }
 function cover(c,img,w,h,x=.5,y=.5,scale=1,pan=0){
  const s=max(w/img.width,h/img.height)*scale,a=img.width*s,b=img.height*s;
  c.drawImage(img,max(w-a,min(0,(w-a)*x+pan*w)),(h-b)*y,a,b)
 }
 function wash(c,w,h,stops,across=false){
  let g=c.createLinearGradient(0,0,across?w:0,across?0:h);
  stops.forEach(([p,col])=>g.addColorStop(p,col));c.fillStyle=g;c.fillRect(0,0,w,h)
 }
 function dot(c,x,y,r,col){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill()}
 function glow(c,x,y,r,ry,col){
  c.save();c.translate(x,y);c.scale(r,ry);
  const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 }
 function orbit(c,w,h,t,col,x,y,r){
  c.save();c.translate(x,y);c.rotate(-.44);c.scale(r,r*.54);
  for(let i=0;i<3;i++){
   const a=i===0?1:i===1?1.044:1.27;
   c.lineWidth=.92/r;c.strokeStyle=col+(i===0?'5a':'34');
   c.setLineDash(i===1?[.004,.019]:[]);c.beginPath();c.arc(0,0,a,0,tau);c.stroke();
   const u=t*.09*(i%2?-1:1)+.52+i*2.28;
   dot(c,a*cos(u),a*sin(u),2.3/r,'#ffffff');glow(c,a*cos(u),a*sin(u),24/r,27/r,col+'aa')
  }c.restore()
 }
 function dust(c,w,h,t,col,n=95){
  c.save();c.globalCompositeOperation='screen';
  for(let i=0;i<n;i++){
   const seed=(i*41.735)%9, size=.5+(i%6)*.16;
   const x=(seed/9*w+sin(i+t*.14)*16+t*(3+i%3))%w,y=(1-((i*.25497+t*(.002+i%5*.0009))%1))*h;
   c.globalAlpha=.56+.41*sin(seed+t*1.4);
   dot(c,x,y,size,i%4?'#ebf7ff':col);
   if(i%13===0){glow(c,x,y,18,1.1,col+'aa');glow(c,x,y,1.1,14,col+'c0')}
  }c.restore()
 }
 function portrait(c,db,a,w,h){
  const im=db.art[a.id],sw=im.width,sh=im.height;
  const height=a.i>=3?970:sh*.89,width=height/2.2;
  const sx=max(0,min(sw-width,a.eye[0]*sw-width*.5)),sy=max(0,min(sh-height,a.eye[1]*sh-height*.30));
  c.drawImage(im,sx,sy,width,height,0,0,w,h)
 }
 function title(c,db,w,h,work,t,dx=0,dy=0){
  const {art}=db,{focus,cover:key,accent:col}=work,m=w/h<1.02,H=m?h*.61:Math.min(h,w*.6),
   s=1+.022*sin(.21*t)+.047+.055*(1-ease(t/3));
  cover(c,art.space,w,h);
  c.save();c.beginPath();c.rect(0,0,w,H);c.clip();
  const start=!m&&key==='aster'?w*.062:0;
  c.translate(start,0);
  cover(c,art[key],w-start,H,focus[0]+dx*.055,.15+dy*.08,s,.009*dx);
  if(key==='light'){
   // Lighthouse beam anchored in the wide cover.
   const im=art[key],sc=max((w-start)/im.width,H/im.height)*s;
   const lx=(w-start-im.width*sc)*(focus[0]+dx*.055)+im.width*sc*.677+.009*dx*(w-start),ly=(H-im.height*sc)*(.15+dy*.08)+im.height*sc*.241;
   c.save();c.translate(lx,ly);c.rotate(sin(t*.61)*.17);c.globalCompositeOperation='screen';
   c.beginPath();c.moveTo(0,0);c.lineTo(-w*.72,-h*.05);c.lineTo(-w*.72,h*.055);c.closePath();c.clip();glow(c,0,0,w*.75,h*.2,'#ffba6636');c.restore();
   glow(c,lx,ly,35,8,'#ffbd717a')
  }
  c.restore();
  if(!m&&H<h){c.fillStyle="#040a17";c.fillRect(0,H-1,w,h-H+2)}
  if(!m&&H<h)wash(c,w,H,[[0,"#040a1700"],[.63,"#040a1700"],[1,"#040a17"]]);
  if(m)wash(c,w,h,[[0,'#02091cb0'],[.16,'#04061a00'],[.29,'#020a1700'],[.57,'#050d1afc'],[1,'#040913da']]);
  else{
   wash(c,w,h,[[0,'#020613fe'],[.15,'#020a18ed'],[.28,'#050a1ccb'],[.43,'#03081a58'],[.6,'#11102300'],[1,'#0508141d']],true);
   wash(c,w,h,[[0,'#00071892'],[.22,'#04091900'],[.59,'#02091500'],[1,'#020713ef']])
  }
  orbit(c,w,h,t,col,w*(m?.6:.69),H*.48,Math.min(w*.53,h*.75));
  glow(c,w*.07,h*(m?.52:.57),w*.32,h*.52,col+'12');
  dust(c,w,h,t,col);
 }
 function shot(c,db,w,h,work,n,line,t,speaking=false){
  const {art,actors}=db, col=work.accent,m=w/h<1.02, cue=work.cue;
  const match=k=>(cue[k]||[]).includes(n.id)||(cue[k]||[]).includes(n.id.split('.').at(-1));
  const wide=match('wide'),actor=actors[line.actor],act=actor&&match('portrait'),hero=n.id===cue.heroineSelect;
  const bg=act&&cue.stage||n.pic, guest=guests.includes(bg);
  const travel=n.motion==='push'?ease(t/10):n.motion==='pull'?1-ease(t/10):0;
  const z=n.zoom/100+.054*travel;
  if(guest){
   cover(c,art.deck,w,h);const a=h*1.52*z;
   c.drawImage(art[bg],w*.5-a/4,-a*.014,a*.5,a)
  }else{
   const root=bg==='mio'?.55:bg==='reika'?.64:bg==='sera'?.38:work.focus[0];
   cover(c,art[bg],w,h,root,.17,z,n.pan*.002)
  }
  if(match('globe')){
   c.save();c.globalAlpha=hero?.65:.91;
   const r=Math.min(w*.22,h*.29)*(1+.12*travel),x=w*(m?.5:.225),y=h*(m?.29:.42);
   glow(c,x,y,r*1.34,r*1.34,'#34b8ffbb');c.drawImage(art.orb,x-r,y-r,2*r,2*r);orbit(c,w,h,t,col,x,y,r*1.41);c.restore()
  }
  if(act){
   const {r}=actor;
   c.save();
   const s=max(h*.00076,min(h*.00095,w*.00036))*(.93+.06*travel+.018*sin(t*2));
   c.translate(w*(m?.49:bg==='light'?.44:.597)-s*r.x-(1-ease(t/.72))*w*.034,h*.303-r.y*s+sin(t*1.8)*1.6);
   c.scale(s,s);
   Theatre.draw(c,actor,{gx:sin(t*.92)*2,gy:cos(t*.73),closed:clamp(1-Math.abs((t+1.44)%4-2.83)*9),mouth:speaking?.62+.34*sin(t*32):0,v:Math.floor(t*9)%5,light:.38+.17*travel});
   c.restore()
  }
  if(n.fx==='stars')dust(c,w,h,t,col,58);
  if(n.fx==='scan'){glow(c,w*.5,h*(t*.24%1),w*.82,12,col+'66')}
  wash(c,w,h,[[0,'#040716be'],[.185,'#04071203'],[.46,'#02091b00'],[.8,'#04091793'],[1,'#010513ee']]);
  if(wide){const d=h*.064*ease(t/.6);c.fillStyle='#030815';c.fillRect(0,0,w,d);c.fillRect(0,h-d,w,d)}
 }
 return {setup,portrait,title,shot,cover,orbit,dust,glow,ease}
})();
if(typeof module!=='undefined')module.exports=Lens;
