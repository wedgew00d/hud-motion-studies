 const paper='#f3f1e8',black='#13151b',red='#ed3d25';
 function prepress(){
   const im=document.createElement('canvas');im.width=1600;im.height=900;
   const o=im.getContext('2d');o.filter='grayscale(100%) contrast(137%) brightness(113%)';o.drawImage(plates.sera,0,0,1600,900);
   o.filter='none';o.globalCompositeOperation='saturation';o.fillStyle='#888';o.fillRect(0,0,1600,900);
   o.globalCompositeOperation='multiply';o.fillStyle=paper;o.fillRect(0,0,1600,900);return im
 }
 const press=prepress();
 function wafer(x,w,fn){save(()=>{
   c.beginPath();c.moveTo(x,0);c.lineTo(x+w,0);c.lineTo(x+w-308,900);c.lineTo(x-308,900);c.closePath();c.clip();fn()
 })}
 function type(){
   const T=stamp.logo,beat=Math.floor(T/.75),d=T% .75;
   const bar=(x,y,w,h,col)=>{
    for(let i=0;i<w;i+=5+((i*13)%4))box(x+i,y,1+i%3,h,col)
   };
   if(T<3){
    let i=beat,z=O(d,0,.26),flip=i%2,k=i===3?1.23:1,word=['CAN','YOU','HEAR','ME?'][i];
    let bg=[paper,red,black,paper][i],fg=[black,paper,paper,red][i];
    box(0,0,1600,900,bg);
    const Y=506;
    for(let n=0;n<7;n++){
     const a=(flip?1:-1)*(n%2===0?1:-1);
     const fall=1-O(d,n*.015,.291+n*.02);
     clip(0,94+n*100,1600,100,()=>{
      at(800+a*(fall*1450+6*(1-z)),Y,()=>label(word,0,0,895,fg,display,2,'center'),(.83+.035*d)*k,.95+.022*d)
     })
    }
    if(f.detail){
      box(0,0,1600,84,bg);box(0,803,1600,97,bg);
      label('A 07      /      FIRST CONTACT',47,50,21,fg,mono,2);
      label('0'+(i+1)+'     —     04',1551,50,21,fg,mono,2,'right');
      box(49,81,1502*z,2,fg);box(48,805,1505,2,fg);
      label('私の声が、届いてる？',51,852,22,fg,jp,4);
      bar(1305,835,244,32,fg)
    }
    let pos=-200+2160*O(d,0,.58);
    wafer(pos,182,()=>{c.drawImage(press,0,0);blend(.7,()=>box(0,0,1600,900,red),'multiply')});
    if(d>.63)wafer(-150+1950*S(d,.63,.76),410,()=>box(0,0,1600,900,flip?black:red));
    return
   }
   const finish=O(T,3,3.91),early=1-finish;
   box(0,0,1600,900,paper);
   if(f.detail)blend(.068,()=>{
    for(let x=15;x<1136;x+=12)for(let y=12;y<900;y+=12)box(x,y,1.55,1.55,black);
   });
   at(314*early,0,()=>{
    wafer(1070,1050,()=>{box(0,0,1600,900,red);c.drawImage(press,0,0)});
    wafer(1020+100*early,119+125*early,()=>{c.drawImage(press,0,0);blend(1,()=>box(0,0,1600,900,red),'multiply')});
    wafer(984,22,()=>box(0,0,1600,900,red));
    wafer(966,6,()=>box(0,0,1600,900,black));
    const slant=22+5*sin(A*1.2);
    wafer(1622+slant,193,()=>{c.drawImage(press,0,0);blend(1,()=>box(0,0,1600,900,red),'multiply')});
    wafer(1559+slant,20,()=>box(0,0,1600,900,paper))
   });
   if(T<4.26)for(let i=0;i<7;i++){
    const z=O(T,3.03+i*.055,3.83+i*.051);
    wafer(i*291-55-z*2070,308,()=>box(0,0,1600,900,[red,black,paper][i%3]))
   }
   const z=S(T,3.51,4.63);
   if(f.detail)blend(z,()=>{
    box(67,65,64,64,red);diamond(99,97,27,paper);line(77,97,121,97,paper,1.4);
    label('A07',149,89,53,black,display,2);label('ORBITAL RELAY',151,123,12,black,mono,1.1);
    label('FIRST   /   CONTACT',841,86,17,black,mono,2,'right');
    box(65,157,780*z,1.8,black);box(65,157,81,6,black);
    label('03',66,807,82,black,display,1);
    bar(160,781,143,36,black);label('35° 02′   N      /      140° 10′   E',158,836,11,black,mono,.46);
    for(let i=0;i<9;i++)path([[595+i*15,831],[608+i*15,799]],red,7);
    for(let i=0;i<4;i++)cross(66+(i%2)*745,239+Math.floor(i/2)*354,7,black,1.46);
    at(1545,412,()=>label('S E R A      /      V A L E N',0,0,16,paper,mono,3,'center'),1,1,PI/2)
   });
   clip(0,0,905,900,()=>logo(449,397,.786,{color:black,accent:red,sub:black}));
   cue(421,677,red,black);
 }
