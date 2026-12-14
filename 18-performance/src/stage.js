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
function space(c,W,H,t,col,fx){
 const beacon=W*.214;
 if(fx){
  halo(c,beacon,H*.341,245,226,col,.18);
  halo(c,W*.89,315,283,330,'#ffa77c',.19);
  halo(c,beacon,313,370,3,col,.32);
  halo(c,beacon,313,34,16,'#e7fdff',.53);
  for(let i=0;i<86;i++){
   let x=(i*174.63%997)/997*W+12*sin(i+t*.21),y=(i*91.3%827)+16*cos(t*.41+i);
   drawWith(c,.32+.21*sin(i*4.49+t*1.6),()=>{
    disc(c,x,y,.55+i%4*.26,i%5===0?'#ffd998':'#c1f7ff');
    if(i%8===0)halo(c,x,y,9,9,col,.72)
   })
  }
 }
 // Partial ephemeris etched on the observation window.
 c.save();c.translate(beacon,313);c.rotate(-.22);c.scale(1,.7);
 for(const rr of [167,176,306,475]){
  c.beginPath();c.arc(0,0,rr,.99,5.95);
  c.strokeStyle=col+(rr===176?'35':'20');c.lineWidth=1.1;
  if(rr===167)c.setLineDash([2,6]);else c.setLineDash([]);
  c.stroke()
 }
 c.setLineDash([]);
 for(let i=0;i<132;i++){
  let a=3.09+i*.018+t*.009,r=177,d=i%10?3:12;
  line(c,r*cos(a),r*sin(a),(r+d)*cos(a),(r+d)*sin(a),col+(i%10?'47':'91'))
 }
 c.restore();
 for(let [x,y] of [[beacon-69,212],[W-119,H*.448],[82,507],[W*.35,95]]){
  line(c,x-5,y,x+5,y,col+'ab');line(c,x,y-5,x,y+5,col+'ab')
 }
}
function render(c,res,col,p,t,duration,{split=false,fx=true,clean=false}={}){
 const {r,portrait,bg}=res,C=c.canvas;
 const H=900,W=H*C.width/C.height;
 c.save();c.scale(C.height/H,C.height/H);
 const a=t*tau/duration,z=1.065+.006*sin(a);
 const k=Math.max(W/bg.width,H/bg.height)*z;
 c.fillStyle='#030914';c.fillRect(0,0,W,H);
 c.drawImage(bg,(W-bg.width*k)*.5-8*sin(a),.48*(H-bg.height*k)-4*cos(a),bg.width*k,bg.height*k);
 const haze=c.createLinearGradient(0,0,0,H);
 haze.addColorStop(0,'#050d205e');haze.addColorStop(.42,'#09142715');haze.addColorStop(1,'#0308189e');
 c.fillStyle=haze;c.fillRect(0,0,W,H);
 if(!clean)space(c,W,H,t,col,fx);
 const scale=Math.min(split?.993:1.001,Math.max(.707,W/(split?643:763)))*(1+p.push);
 const cx=W*(split||W<940?.502:W<1270?.571:.607),cy=H*(W<730?.363:.36);
 c.save();
 c.translate(cx+p.x*scale,cy+p.y*scale);
 c.rotate(p.tilt);c.scale(scale,scale);c.translate(-r.x,-r.y);
 c.drawImage(portrait,0,0);
 face(c,res,p);
 c.restore();
 if(fx){
  halo(c,cx-288*scale,380,174,310,col,.108);
  halo(c,cx+231*scale,103,221,215,'#ffe4ae',.10);
  for(let i=1;i<=12;i++){
   const x= W*(i%2?.03:.86)+W*.10*sin(i*53+a*.32);
   const y=590+180*cos(i*3.56+a*.49);
   halo(c,x,y,i*2+4,i*2+4,i%5===0?'#ffbb8d':col,.16+.09*sin(i+t))
  }
 }
 if(!clean){
  const shade=c.createLinearGradient(0,0,0,H);
  for(let [f,op] of [[0,.62],[.145,0],[.53,0],[.7,.32],[.88,.88],[1,.98]])shade.addColorStop(f,'rgba(3,8,21,'+op+')');
  c.fillStyle=shade;c.fillRect(0,0,W,H);
  const grad=c.createLinearGradient(0,0,W,0);
  grad.addColorStop(0,'#020a1b89');grad.addColorStop(.41,'#02091a00');
  grad.addColorStop(.78,'#04132a00');grad.addColorStop(1,'#030b1d66');
  c.fillStyle=grad;c.fillRect(0,0,W,H);
 }
 c.restore()
}
return {prep,render,rig}
})();
if(typeof module!=='undefined')module.exports=Theatre;
