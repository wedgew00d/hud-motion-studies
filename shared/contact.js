/* Framework-free callout for Canvas 2D. Coordinates, limits and type sizes use one design space.
   Supply any worldToScreen result as point. Bounds are [left,top,right,bottom]. */
function contact2D(c,{point,offset,progress=1,radius=28,title,status,color='#ffac55',
  bounds=[72,147,1806,935],width=235,scale=1}){
  const [x,y]=point,[dx,dy]=offset,sw=scale*width,sh=scale*76;
  const [left,top,right,bottom]=bounds;
  const clip=(n,l,h)=>Math.max(l,Math.min(h,n));
  const X=clip(x+dx,left,right-sw),Y=clip(y+dy,top+sh,bottom);
  const len=Math.hypot(X-x,Y-y)||1;
  const f=Math.min(.95,radius/len);
  const path=[[x+(X-x)*f,y+(Y-y)*f],[X,Y],[X+sw,Y]];
  const pts=Motion.trim(path,progress);
  c.save();
  if(pts.length>1){
    c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);
    c.strokeStyle='#0c1e28be';c.lineWidth=4.3*scale;c.stroke();
    c.strokeStyle=color;c.lineWidth=1.85*scale;c.stroke();
  }
  c.translate(X,Y);c.scale(scale,scale);
  c.globalAlpha*=Motion.smooth(progress,.57,1);
  const grad=c.createLinearGradient(0,0,width,0);
  grad.addColorStop(0,'#010910f2');grad.addColorStop(.8,'#03101cf0');grad.addColorStop(1,'#04111d90');
  c.fillStyle=grad;c.fillRect(0,-76,width,75);c.fillStyle=color;c.fillRect(0,-76,5,74);
  c.textAlign='left';c.textBaseline='middle';
  c.font='700 24px Inter,Arial,sans-serif';c.fillStyle='#e8f9f6';c.letterSpacing='1.5px';c.fillText(title,19,-51,width-30);
  c.font='17px "DM Mono",monospace';c.fillStyle=color;c.letterSpacing='1.15px';c.fillText(status,19,-20,width-30);
  c.restore();
  return [X,Y-sh,X+sw,Y];
}
if(typeof module==='object'&&module.exports)module.exports=contact2D;
