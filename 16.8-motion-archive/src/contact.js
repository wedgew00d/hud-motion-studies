/* FIRST CONTACT / TYPE. Derived from Study 05 scene.js, type.js and director.js.
   All timing is in source seconds, and the canvas is in 1600 x 900 design units.
   Leave the seven strip timings and the 80 BPM beat spacing independent. */
function FirstContact(c,portrait,surface){
 const {min,max,sin,PI}=Math, {clamp:K,smooth:S,out:O,mix:M}=Motion;
 const white='#f1f8ff',amber='#ffd28e',mono='"DM Mono",monospace',display='"Bebas",sans-serif',
       jp='"Yu Gothic","Noto Sans CJK JP",sans-serif',serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';
 let f,stamp,A,red;
 const save=fn=>{c.save();fn();c.restore()};
 const blend=(a,fn,op)=>{if(a<.001)return;c.save();c.globalAlpha*=K(a);if(op)c.globalCompositeOperation=op;fn();c.restore()};
 const at=(x,y,fn,sx=1,sy=sx,r=0)=>save(()=>{c.translate(x,y);if(r)c.rotate(r);c.scale(sx,sy);fn()});
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const clip=(x,y,w,h,fn)=>save(()=>{c.beginPath();c.rect(x,y,w,h);c.clip();fn()});
 const label=(str,x,y,size,col=white,font=mono,spacing=0,align='left',weight=400)=>{
  c.fillStyle=col;c.font=weight+' '+size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.letterSpacing=spacing+'px';c.fillText(str,x+(align==='center'?spacing*.5:align==='right'?spacing:0),y);c.letterSpacing='0px'
 };
 const line=(x,y,u,v,col,w=1)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()};
 const path=(ps,col,w=1)=>{c.beginPath();for(let p of ps)c.lineTo(...p);if(w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}else{c.fillStyle=col;c.fill()}};
 const cross=(x,y,r,col,w=1)=>{line(x-r,y,x+r,y,col,w);line(x,y-r,x,y+r,col,w)};
 const grad=(x,y,u,v,stops)=>{let g=c.createLinearGradient(x,y,u,v);for(let [k,color] of stops)g.addColorStop(k,color);return g};
 function diamond(x,y,r,col=white){at(x,y,()=>path([[0,-1],[.12,-.21],[.63,0],[.12,.21],[0,1],[-.12,.21],[-.63,0],[-.12,-.21]],col,0),r,r)}
 const shapes=[
  'M0 126 L64 -3 L129 126 L108 126 L58 23 L8 126Z',
  'M107 12 C85 -3 30 -10 11 19 C-11 54 36 65 63 76 C89 86 101 94 92 109 C82 127 32 124 5 98 L5 116 C30 134 88 135 106 109 C129 71 80 59 51 47 C27 38 17 31 25 19 C40 -1 88 10 107 30Z',
  'M0 0 H133 V10 L76 8 V126 H57 V8 L0 10Z',
  'M0 0 H108 V9 H0Z M0 55 H89 V64 H18 V117 H111 V126 H0Z',
  'M0 0 H57 C126 0 135 60 73 69 L131 126 H105 L48 65 H55 C105 65 104 8 56 8 H18 V126 H0Z'
 ].map(p=>new Path2D(p));
 const offsets=[0,198,381,589,774];
 function logo(x,y,scale,opt={}){
  const time=stamp.logo;
  const v=stamp.reveal;
  if(!v)return;
  at(x,y,()=>{
   c.translate(-452,-63);
   const color=opt.color;
   for(let j=0;j<5;j++){
    const z=O(v,j*.078,.45+j*.086);
    const dx=(1-z)*(j-2)*54;
    at(offsets[j]+dx,0,()=>{
     const glyph=shapes[j],draw=(paint=color)=>{c.fillStyle=paint;c.fill(glyph)};
       for(let k=0;k<4;k++){
        const p=O(v,j*.079+k*.04,.42+j*.068+k*.07);
        clip(-5,k*34-4,159,34,()=>at(0,(1-p)*(k%2===0?136:-136),()=>draw()))
       }
    })
   }
   const u=S(time,4.14,5.09);
   if(u>0){
    const a=opt.accent||amber;
    const get=q=>[-71+1071*q,103-145*q-24*q*q];
    const pts=Array.from({length:107},(_,k)=>get(k*u/106));
    const g=grad(-70,0,1000,0,[[0,a+'00'],[.11,a],[.31,a+'ac'],[.48,a+'36'],[.62,a+'70'],[.89,a],[1,a+'00']]);
    blend(S(u,0,.21),()=>{path(pts,g,1.5);path(pts.slice(0,30),g,2.7)});
    const [bx,by]=get(.875);
    blend(S(u,.78,.95),()=>{
     diamond(bx,by,30,a);line(bx-31,by,bx+31,by,a,.9);
    })
   }
   if(f.detail)blend(S(time,4.22,5.49),()=>{
     const pc=opt.sub||white;
     const spacing=15+(1-S(time,4.22,5.49))*11;
     label('薄明の航路',451,194,26,pc,serif,spacing,'center',500);
     for(let q of [-1,1]){
      const a=452+q*142,b=452+q*282;
      line(a,194,b,194,grad(a,0,b,0,[[0,pc+'c4'],[1,pc+'00']]),1.1);diamond(a,194,5,pc)
     }
   })
  },scale)
 }
 function cue(x,y,accent=amber,txt=white){
  const q=stamp.contact;if(!q||!f.prompt)return;
  const h=(.5+.5*sin(A*2.72));
  blend(q,()=>at(x,y+(1-q)*16,()=>{
    const col=accent;
    for(let k of [-1,1]){
     let r=k*(151+4*h);
     path([[r+k*8,-5],[r,0],[r+k*8,5]],col,1.4);
     line(r+k*16,0,r+k*64,0,grad(r+k*16,0,r+k*64,0,[[0,col+'aa'],[1,col+'00']]))
    }
    blend(.77+.23*h,()=>label('PRESS START',0,0,20,txt,mono,6.4,'center'));
  }))
 }
 const paper='#f3f1e8',black='#13151b';
 function prepress(){
   const im=surface(1600,900);
   const o=im.getContext('2d');o.filter='grayscale(100%) contrast(137%) brightness(113%)';o.drawImage(portrait,0,0,1600,900);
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
    const rgb=[1,3,5].map(n=>parseInt(red.slice(n,n+2),16));
    const lightInk=rgb[0]*.21+rgb[1]*.72+rgb[2]*.07>169;
    let bg=[paper,red,black,paper][i],fg=[black,lightInk?black:paper,paper,lightInk?black:red][i];
    box(0,0,1600,900,bg);
    const Y=506;
    if(f.words)for(let n=0;n<7;n++){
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
    if(f.slashes)wafer(pos,182,()=>{c.drawImage(press,0,0);blend(.7,()=>box(0,0,1600,900,red),'multiply')});
    if(f.slashes&&d>.63)wafer(-150+1950*S(d,.63,.76),410,()=>box(0,0,1600,900,flip?black:red));
    return
   }
   const finish=O(T,3,3.91),early=1-finish;
   box(0,0,1600,900,paper);
   if(f.detail)blend(.068,()=>{
    for(let x=15;x<1136;x+=12)for(let y=12;y<900;y+=12)box(x,y,1.55,1.55,black);
   });
   if(f.slashes)at(314*early,0,()=>{
    wafer(1070,1050,()=>{box(0,0,1600,900,red);c.drawImage(press,0,0)});
    wafer(1020+100*early,119+125*early,()=>{c.drawImage(press,0,0);blend(1,()=>box(0,0,1600,900,red),'multiply')});
    wafer(984,22,()=>box(0,0,1600,900,red));
    wafer(966,6,()=>box(0,0,1600,900,black));
    const slant=22+5*sin(A*1.2);
    wafer(1622+slant,193,()=>{c.drawImage(press,0,0);blend(1,()=>box(0,0,1600,900,red),'multiply')});
    wafer(1559+slant,20,()=>box(0,0,1600,900,paper))
   });
   if(f.slashes&&T<4.26)for(let i=0;i<7;i++){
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
   if(f.logo)clip(0,0,905,900,()=>logo(449,397,.786,{color:black,accent:red,sub:black}));
   cue(421,677,red,black);
 }

 return (frame,prefs)=>{
   const [words,slashes,logo,detail]=prefs.layers;
   f={words,slashes,logo,detail,prompt:detail};
   A=frame/24;
   stamp={logo:A,reveal:K((A-3.47)/(5.35-3.47)),contact:S(A,5.18,5.75)};
   const ink=Archive.palette[prefs.color],gain=prefs.glow/100;
   red=gain===1?ink:'#'+[1,3,5].map(i=>Math.round(K(parseInt(ink.slice(i,i+2),16)*gain,0,255)).toString(16).padStart(2,'0')).join('');
   type()
 }
}
