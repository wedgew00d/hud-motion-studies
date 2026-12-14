 function badge(x,y,s,col){
  at(x,y,()=>{
    star(0,0,25,col);arc(0,0,16,col,1.3,2.9,6.1);arc(0,0,16,col,1.3,.3,1.66);
    save(()=>{c.rotate(-.52);c.beginPath();c.ellipse(0,0,29,5,0,.26,6.48);c.strokeStyle=col;c.lineWidth=1.72;c.stroke()});
    disc(21,-15,2.7,white)
  },s)
 }
 function control(x,kind){
  const co=options.hover===kind?white:ice;
  at(x,65,()=>{
   const center=kind==='enter';if(center)return;
   if(kind==='sound'){
    for(let i=-2;i<3;i++){let z=options.sound?5+10*abs(sin(t*4+2*i)):2+(i===0?2:0);L(i*6,z,i*6,-z,co,2.7)}
    if(!options.sound)L(-12,11,12,-11,white,1.85)
   }
   if(kind==='settings'){
    for(let i=0;i<3;i++){
     const u=i===1?6:-5,y=-11+11*i;
     L(-14,y,u-5,y,white,1.6);L(u+5,y,14,y,white,1.6);arc(u,y,3.8,co,1.7)
    }
   }
   if(kind==='full')for(let j of [1,-1])for(let i of [1,-1])path([[6*i,13*j],[13*i,13*j],[13*i,6*j]],white,1.85);
  });
  hit(kind,rect(x-33,24,66,82),{sound:'音',settings:'演出設定',full:'全画面'}[kind])
 }
 function particles(back){
  if(!fx.glow)return;
  a(.74,()=>{
   for(let i=back?0:148;i<(back?148:270);i++){
    let [b,d,r,z]=motes[i],depth=back?-3:6+z*3;
    const y=(d*5+t*(.025+.061*z))%5,pt=cam.project((b-.5)*(back?18:8)+.19*sin(t*.4+i),y,depth);
    if(pt[0]<0||pt[0]>1600||pt[1]<0||pt[1]>900)continue;
    const v=(.36+.31*sin(t+i))*sin(y/5*PI),rad=r*r*(back?1.54:2.18)+.25;
    if(v<.12)continue;
    a(v,()=>{disc(pt[0],pt[1],rad,i%4===0?gold:ice);if(z>.86)glow(pt[0],pt[1],rad*7,rad*7,hero.hue,.55)})
   }
  },'lighter')
 }
