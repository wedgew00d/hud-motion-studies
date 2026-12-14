/* The performer uses artwork in original portrait space. No screen-space facial coordinates. */
const Theatre=(()=>{
'use strict';
const tau=2*Math.PI,sin=Math.sin,cos=Math.cos;
const rig=[
 {x:508,y:369,eyes:[[423,386,47,15],[592,353,47,15]],lid:[324,288,365,165],lip:[535,496,-.17,92,39],cheek:112},
 {x:537,y:335,eyes:[[460,346,36,11],[614,324,39,11]],lid:[374,265,316,142],lip:[558,458,-.15,89,32],cheek:99},
 {x:463,y:356,eyes:[[399,378,37,14],[536,334,36,13]],lid:[314,268,302,164],lip:[500,465,-.27,103,35],cheek:90}];
function drawWith(c,opacity,fn,blend='source-over'){
 if(opacity<.004)return;
 c.save();c.globalCompositeOperation=blend;c.globalAlpha*=Math.min(1,opacity);fn();c.restore()
}
function line(c,x,y,x1,y1,color,w=1){
 c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);c.stroke()
}
function disc(c,x,y,r,color){
 c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill()
}
function halo(c,x,y,r,ry,col,alpha){
 drawWith(c,alpha,()=>{
  c.translate(x,y);c.scale(r,ry);
  let g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,col);g.addColorStop(.33,col+'76');g.addColorStop(1,col+'00');
  c.fillStyle=g;c.fillRect(-1,-1,2,2)
 },'screen')
}
function patch(newCanvas,img,x,y,w,h,fade){
 const a=newCanvas(w,h),g=a.getContext('2d');g.drawImage(img,x,y,w,h,0,0,w,h);
 g.globalCompositeOperation='destination-in';
 for(let k=0;k<2;k++){
  const grad=g.createLinearGradient(0,0,k?w:0,k?0:h);
  for(const [u,color] of [[0,'transparent'],[fade,'black'],[1-fade,'black'],[1,'transparent']])grad.addColorStop(u,color);
  g.fillStyle=grad;g.fillRect(0,0,w,h)
 }
 return a
}
function prep(newCanvas,portrait,smiling,bg,i){
 const r=rig[i], [x,y,angle,w,h]=r.lip;
 const lid=patch(newCanvas,smiling,...r.lid,.13);
 function oral(img){
  const a=newCanvas(160,108),g=a.getContext('2d');
  g.translate(80,54);g.rotate(-angle);g.drawImage(img,-x,-y);
  return patch(newCanvas,a,10,4,140,100,.15)
 }
 return {r,bg,portrait,lid,sealed:oral(i===2?smiling:portrait),open:oral(i===2?portrait:smiling),i}
}
function face(c,res,p){
 const {r,i,lid,portrait,sealed,open}=res;
 for(const [ex,ey,rx,ry] of r.eyes){
  c.save();c.translate(ex,ey);c.rotate(i===2?-.29:-.18);c.beginPath();
  c.moveTo(-rx*.88,0);c.bezierCurveTo(-rx*.4,-ry*.81,rx*.3,-ry*.94,rx*.84,-1);
  c.bezierCurveTo(rx*.65,ry*.53,0,ry*1.01,-rx*.88,0);c.clip();
  c.rotate(i===2?.29:.18);
  c.drawImage(portrait,ex-64,ey-33,128,66,-64+p.gx,-33+p.gy,128,66);
  halo(c,p.gx-4,p.gy-3,5,3,'#fffefd',p.light*.66+.14);
  c.restore();
  drawWith(c,p.light*.24,()=>{
   c.translate(ex,ey+44);c.scale(1.72,1);
   const g=c.createRadialGradient(0,0,0,0,0,46);
   g.addColorStop(0,'#ff617a');g.addColorStop(1,'#ff718200');
   c.fillStyle=g;c.fillRect(-46,-46,92,92)
  },'multiply')
 }
 drawWith(c,p.closed,()=>c.drawImage(lid,r.lid[0],r.lid[1]));
 const [x,y,angle]=r.lip;
 c.save();c.translate(x,y);c.rotate(angle);
 if(i===2)c.drawImage(sealed,-70,-50);
 // Independent opening, rounded and spread vowel poses. The original corners stay anchored.
 if(p.mouth>.02){
  const spread=[1,1.01,.83,.98,.88][p.v],h=.48+.52*p.mouth;
  drawWith(c,Math.min(1,p.mouth*2.85),()=>{
   c.translate(0,-2*(1-h));c.scale(spread,h);
   c.drawImage(open,-70,-50)
  })
 }
 c.restore()
}
function draw(c,res,p){
 c.drawImage(res.portrait,0,0);face(c,res,p)
}
return {prep,draw,rig}
})();
