// The same camera draws into the interactive canvas and the offline reel.
const CorePlates=(()=>{
 const {PI,sin,cos,min,max}=Math,tau=2*PI;
 const clamp=v=>min(1,max(0,v)),ease=v=>1-(1-clamp(v))**3;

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
 function title(c,db,w,h,work,t,dx=0,dy=0,show=true,orbitOn=true,power=1){
  const {art}=db,{focus,cover:key,accent:col}=work,m=w/h<1.02,H=m?h*.61:Math.min(h,w*.6),
   s=1+.022*sin(.21*t)+.047+.055*(1-ease(t/3));
  if(show){
  cover(c,art.space,w,h);
  c.save();c.beginPath();c.rect(0,0,w,H);c.clip();
  const start=!m&&key==='aster'?w*.062:0;
  c.translate(start,0);
  cover(c,art[key],w-start,H,focus[0]+dx*.055,.15+dy*.08,s,.009*dx);
  if(key==='light'&&orbitOn){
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
  }
  if(!orbitOn)return;
  c.save();c.globalAlpha*=clamp(power);
  orbit(c,w,h,t,col,w*(m?.6:.69),H*.48,Math.min(w*.53,h*.75));
  glow(c,w*.07,h*(m?.52:.57),w*.32,h*.52,col+'12');
  dust(c,w,h,t,col);c.restore();
 }
 return {portrait,title,dust,orbit,glow,cover}
})();
