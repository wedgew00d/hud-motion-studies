/* Two independent layers, world accents and screen typography. The HUD accepts projected data. */
function createOverlay(canvas){
 const c=canvas.getContext('2d'),{mix:M,clamp:K,unit:U,smooth:S,out:O,band:B,rng,trim}=Motion;
 const {sin,cos,hypot,PI,floor,abs,exp}=Math,TAU=PI*2;
 const white='#e8f9f6',soft='#accad0',teal='#69e9dc',dim='#6e99a6',ink='#061620',orange='#ffac55';
 const mono='"DM Mono",monospace',cond='Barlow, sans-serif',sans='Inter,Arial,sans-serif',jp='"Yu Gothic","Hiragino Sans","Noto Sans CJK JP",sans-serif';
 const r=rng(7107),dust=Array.from({length:1150},()=>[r(),r(),r(),r()]),spectrum=Array.from({length:1720},()=>r());
 let t,s,opt,q;
 const layer=(a,fn)=>{if(a<=0)return;c.save();c.globalAlpha*=K(a);fn();c.restore()};
 function txt(str,x,y,size,col=white,track=0,font=mono,align='left',weight=400){
   c.font=weight+' '+size+'px '+font;c.textBaseline='middle';c.textAlign=align;c.fillStyle=col;
   c.letterSpacing=track+'px';c.fillText(str,x,y);c.letterSpacing='0px';
 }
 function path(points,col,width=1,fill=false){
   if(points.length<2)return;
   c.beginPath();c.moveTo(...points[0]);for(let i=1;i<points.length;i++)c.lineTo(...points[i]);
   if(fill){c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=width;c.stroke()}
 }
 const line=(x,y,x2,y2,col,w=1)=>path([[x,y],[x2,y2]],col,w);
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 function arc(x,y,r,col,w=1,a=0,b=TAU){c.beginPath();c.arc(x,y,r,a,b);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
 const cross=(x,y,k,col,w=1)=>{line(x-k,y,x+k,y,col,w);line(x,y-k,x,y+k,col,w)};
 function glow(x,y,size,col,opacity){
  if(!opt.glow)return;
  layer(opacity,()=>{const g=c.createRadialGradient(x,y,0,x,y,size);g.addColorStop(0,col);g.addColorStop(.29,col+'5b');g.addColorStop(1,col+'00');c.globalCompositeOperation='lighter';box(x-size,y-size,size*2,size*2,g)});
 }
 function tick(x,y,a,r,d,col,w=1){line(x+cos(a)*r,y+sin(a)*r,x+cos(a)*(r+d),y+sin(a)*(r+d),col,w)}
 function bracket(x,y,w,h,l,col,width=1){
   for(let a of [-1,1])for(let b of [-1,1]){
     let X=x+a*w,Y=y+b*h;path([[X-a*l,Y],[X,Y],[X,Y-b*l]],col,width);
   }
 }
 function shade(){
   const g=c.createLinearGradient(0,0,0,1080);
   g.addColorStop(0,'#010913aa');g.addColorStop(.193,'#00071000');g.addColorStop(.65,'#00071000');g.addColorStop(1,'#00060fc9');box(0,0,1920,1080,g);
   layer(1-s.w,()=>{
     const l=c.createLinearGradient(0,0,690,0);
     l.addColorStop(0,'#030b14fc');l.addColorStop(.5,'#020a13cc');l.addColorStop(1,'#07111a00');box(0,0,690,1080,l);
   });
 }
 function snow(){
   const live=s.w;
   c.save();c.globalCompositeOperation='lighter';
   for(const [u,v,z,i] of dust){
    const depth=z**3,size=(.75+depth*2.5)*(1+live*.42);
    const x=((u*2160+(4+depth*12)*t+sin(v*332+t*.62)*22)%2160)-90;
    const y=(v*1200+1200-t*(6+depth*17)-18*cos(u*122+t*.5))%1200-60;
    c.globalAlpha=(.1+.42*i)*(.65+.35*sin(t*.84+i*148))*(.43+.57*live);
    if(live>.01&&z>.94&&opt.glow){
       const a=c.globalAlpha;c.globalAlpha*=.14;c.fillStyle=teal;c.beginPath();c.arc(x,y,size*2.2,0,TAU);c.fill();c.globalAlpha=a*.4;
    }
    box(x,y,size,size,i>.958&&!live?orange:'#afeaff');
   }
   c.restore();
 }
 function logo(){
   c.save();c.translate(89,78);
   for(let j=0;j<7;j++){
     const h=[7,15,23,14,19,11,5][j];let dx=j*8;path([[dx,h],[dx+8,-h],[dx+13,-h],[dx+5,h]],j===4?orange:teal,0,true);
   }c.restore();
   txt('PELAGIC',171,81,31,white,6,sans,'left',700);
   line(370,65,370,94,dim,1.2);txt('FIELD  /  07',394,82,18,soft,2);
 }
 function rails(){
   logo();
   for(let i=0;i<3;i++){
     const k=i===s.chapter, x=844+i*95;
     txt('0'+(i+1),x,81,20,k?white:dim,1);
     line(x+33,80,x+68,80,k?orange:'#62879666',k?3:1);
   }
   const sec=String(16+floor(t)).padStart(2,'0');
   txt('06 : 24 : '+sec,1761,81,20,white,1,mono,'right');
   txt('UTC',1834,81,17,soft,1,mono,'right');
   layer(.88,()=>{
    for(let i=0;i<5;i++)box(1535+i*9,89-(i+1)*4,5,(i+1)*4,i<3+floor(2*K(t/9))?teal:'#456774');
   });
   layer(.47,()=>{line(88,125,1832,125,dim);line(88,951,1832,951,dim)});
   for(const x of [88,1832]){cross(x,125,6,soft,1.6);cross(x,951,6,soft,1.6)}
   for(const x of [613,1307]){line(x,122,x,128,dim,2);line(x,948,x,954,dim,2)}
   const foot=s.chapter===2?'OPTICAL   /   CAM 02':'HYDROPHONE   /   CH 04';
   box(90,993,8,8,s.w>.6?orange:teal);txt(foot,116,998,18,soft,1.5);
   txt('34° 12.6′ N     142° 08.4′ E',1835,998,18,soft,1.35,mono,'right');
   for(let k=0;k<32;k++){
    let f=(t*2.5)%32;
    box(823+k*8,994,k%5===0?3:2,k%5===0?11:6,abs(k-f)<1.4?teal:'#82acb884');
   }
 }
 function network(){
   // Fixed film plane. Markers in this grid never move with the camera.
   layer(.38*(1-s.w),()=>{
    c.save();c.beginPath();c.rect(70,136,1780,808);c.clip();
    for(let i=0;i<12;i++)for(let j=0;j<5;j++){
      const x=108+i*155,y=231+j*155;
      cross(x,y,4.5,'#76bbd1',1.25);
      if(j===1)line(x,151,x,930,'#6596b02b');
      if(i===0)line(95,y,1825,y,'#6596b02b');
    }c.restore();
   });
   layer(.75*(1-s.w),()=>{
    for(let j=0;j<=58;j++){
      const y=192+j*12;line(1830-(j%5?7:18),y,1830,y,j===29?orange:'#8cb5c1aa',j%5?1:1.7);
    }
    const y=525+84*sin(t*.85);path([[1833,y],[1844,y-6],[1844,y+6]],teal,0,true);
   });
 }
 function locator(){
   let [x,y]=s.locked;
   const [cx,cy]=s.terrain.project([0,4,0]),m=S(t,5.1,6.9),a=s.staged?S(t,.38,.86):1;
   const rad=M(59,28,m)*(1-.35*s.live)+17*(1-a);
   layer((1-m)*a,()=>{
    const sig=sin(t*3.785);
    line(cx,cy,x,y,'#ffba7acd',1.8);arc(cx,cy,5,orange,2.4);
    glow(x,y,141,orange,.36);
    for(let j=0;j<3;j++){
     const r=(j+U(t%1.66,0,1.66))*56+48;
     layer(.46*(1-(r-48)/170),()=>{
       c.beginPath();c.ellipse(cx,cy,r,r*.5,-.05,0,TAU);c.strokeStyle=orange;c.lineWidth=1.6;c.stroke();
     });
    }
    arc(x,y,rad+11,'#ffb3756a',1.2);
    for(let j=0;j<60;j++)tick(x,y,j*PI/30+t*.08,rad+14,j%5?3:9,j%5?'#fed3ad78':orange,j%5?1:2);
    glow(x,y,57,orange,.85);
    for(let k=0;k<4;k++)arc(x,y,rad-4,orange,3,k*PI/2+.06+t*.2,k*PI/2+1.01+t*.2);
    arc(x,y,20+2*sig,orange,2.4);arc(x,y,5,white,7);
   });
   layer(a,()=>{
     layer(m,()=>{bracket(x,y,rad,rad,rad*.39,orange,2.7);glow(x,y,34,orange,.29)});
     let at=s.staged?O(t,.83,1.65):1;
     const tag=s.w>.6?'IN VIEW':s.t>8.52?'MATCHED':s.t>5.94?'ANALYSING':'UNRESOLVED';
     contact2D(c,{point:[x,y],offset:[M(156,82,m),-M(158,115,m)-s.live*40],
       progress:at,radius:rad+M(19,1,m),title:Score.target.id.replace('E–','ECHO  '),status:tag});
   });
 }
 function bathy(){
    let [x,y]=s.mark;
    const a=s.staged?O(t,-.04,1.16):1;
    layer(.72*a,()=>{
     const rad=338;
     arc(x,y,rad,'#83e3ec82',1.35,-.36,-.36+a*TAU);
     arc(x,y,rad-6,'#8de1f54f',1.1,-.55,3.22);
     for(let j=0;j<180*a;j++){
       const heading=j*PI/90;
       tick(x,y,heading,rad+3,j%15===0?16:j%5===0?9:4,j%5===0?white:'#ade6efb6',j%15?1.35:2.2);
     }
     for(let j=0;j<4;j++)tick(x,y,j*PI/2,rad-13,41,white,1.8);
     let f=t*1.065;
     arc(x,y,rad-4,orange,3.4,f-.37,f);
     tick(x,y,f,rad-12,28,orange,2.8);
     for(let i=0;i<11;i++)tick(x,y,f,103+i*21,10,'#efad67c4',1.4);
     for(let j=0;j<4;j++)arc(x,y,rad*.67,'#a0f8f66a',1.2,j*PI/2+.26,j*PI/2+1.13);
     for(let j=0;j<3;j++){
       const [X,Y]=s.terrain.project([[-385,330,-410],[440,276,-147],[384,160,456]][j]);
       if(Y>201&&Y<872&&X<1688&&j!==1){
        cross(X,Y,8,white,2);arc(X,Y,17,'#b5edf7bd',1.1);
        txt('H'+(j+1),X+26,Y-8,15,white,1);
       }
     }
    });
 }
 function anatomy(){
   const a=s.staged?O(t,6.22,7.72):1;
   layer(a,()=>{
     const x=1174,y=515,rad=336;
     layer(.56,()=>{
      arc(x,y,rad,'#568798ac',1,-.65,-.65+TAU*a);arc(x,y,rad+13,'#54879667',1,PI*.75,PI*1.78);
      for(let j=0;j<144*a;j++){
       const angle=j*PI/72;
       if(abs(sin(angle))<.48)continue;
       tick(x,y,angle,rad+4,j%6?5:16,j%6?'#548da9':'#9cd6e7',1.5);
      }
      arc(x,y,rad-7,teal,2.4,3.93+.058*t,4.19+.058*t);
      for(let j=0;j<4;j++)tick(x,y,j*PI/2,rad-32,62,'#86dce1aa',1.2);
      bracket(1180,530,585,300,29,dim,1.8);
      for(let i=0;i<60;i++)line(590+i*20,882,590+i*20,882+(i%5?6:13),dim,1.4);
     });
     const g=opt.labels?(s.staged?S(t,7,8.4):1):0;
     layer(g,()=>{
       const xx=590+1180*U(t,7,11.87);
       path([[xx-7,901],[xx,891],[xx+7,901]],teal,1,true);
       const [X,Y]=s.whale.project([40,79,3]);
       const pts=[[X,Y-5],[X+84,Y-89],[X+299,Y-89]];
       path(trim(pts,g),'#89dfd8bb',1.8);
       box(X-3,Y-8,7,7,teal);
       txt('DORSAL PROFILE',X+91,Y-110,17,teal,2);
       txt('01',556,886,16,dim);txt('12',1795,886,16,dim);
     });
   });
 }
 function graph(x,y,w,h,age,match){
   const reveal=s.staged?O(age,.18,1.45):1;
   layer(reveal,()=>{
     txt(match?'VOICEPRINT':'WAVEFORM',x,y-36,18,teal,2);
     const status=match?(t>8.52?'MATCH  /  98.6%':'SAMPLING'):((t<.82?'–':t<2.48?'1':t<4.14?'2':'3')+'  /  3');
     txt(status,x+w,y-36,18,white,1,mono,'right');
     for(let i=0;i<=4;i++)line(x+i*w/4,y,x+i*w/4,y+h,'#7bced854');
     for(let j=0;j<=2;j++)line(x,y+j*h/2,x+w,y+j*h/2,'#7bced854');
     if(match){
       for(let i=0;i<99*reveal;i++)for(let j=0;j<16;j++){
        const v=i*.116+.5*sin(t);
        const s=Math.min(1,(.23+sin(v+.11*j)*.12)*spectrum[16*i+j]+.86*exp(-(((j-(9+sin(v*1.2)*4))*.95)**2))+.6*exp(-(((j-11+2.3*sin(v*1.26))*.82)**2)));
        c.fillStyle=s>.71?orange:s>.41?teal:'#326671';
        const alpha=c.globalAlpha;c.globalAlpha*=s;c.fillRect(x+i*w/99,y+j*h/16,w/99-.62,h/16-.85);c.globalAlpha=alpha;
       }
     }else{
       for(let i=0;i<=99*reveal;i++){
        let sec=age-3.68+3.68*i/99;
        let amp=.045;
        for(const v of Score.pings)amp+=S(sec,v-.12,v)*exp(-abs(v-sec)*2.46);
        const k=Math.min(.5,amp*(.25+.25*sin(sec*47)**2)*(.37+spectrum[i]*.71))*h;
        const xx=x+i*w/99;line(xx,y+h*.5-k,xx,y+h*.5+k,k>h*.29?white:teal,2.23);
       }
     }
     const ux=x+w*((age*.394)%1);
     line(ux,y-6,ux,y+h+5,orange,2.5);path([[ux-5,y-8],[ux+5,y-8],[ux,y]],orange,0,true);
     glow(ux,y+h/2,54,orange,.22);
   });
 }
 function title(match){
    const age=match?t-6:t, part=match?'02':'01', ready=t>8.52;
    const ex=s.staged?1-S(age,5.21,5.91):1;
    layer(ex,()=>{
      const head=s.staged?O(age,-.14,.62):1;
      layer(head,()=>{
        box(90,231,50,29,orange);txt(part,116,247,19,ink,1,sans,'center',700);
        txt(match?'IDENTIFICATION':'ACOUSTIC SURVEY',157,247,18,soft,2.8);
      });
      let top=match?'VOICE':'ECHO',bottom=match?'PRINT':'TRACE';
      [top,bottom].forEach((word,j)=>{
        const p=s.staged?O(age,-.06+j*.124,.81+j*.124):1,y=361+j*138;
        layer(p,()=>{
          c.beginPath();c.rect(76,y-77,500,145);c.clip();
          txt(word,82,y+138*(1-p),171,white,1,cond,'left',700);
        });
      });
      const val=s.staged?O(age,.41,1.44):1;
      const caption=match?(ready?Score.target.jp:'記録と照合中'):(t>.82?'未確認音源を捕捉':'音源を走査中');
      layer(val,()=>{
         line(93,614,93+47*val,614,orange,4);
         txt(caption,161+34*(1-val),615,30,white,2.5,jp,'left',600);
         txt(match?(ready?Score.target.species:'COMPARING  /  07'):'RANGE   '+(t<.82?'----':Math.round(M(1680,Score.target.range,O(t,.82,2.4))).toLocaleString('en-US'))+' M',93,671,19,soft,2.65);
      });
      graph(93,797,375,88,age,match);
    });
 }
 function field(){
   const a=s.staged?O(t,12.53,14.3):1;
   layer(a,()=>{
     let v=S(t,14,16.45);
     const y=836;
     box(90,y-53,6,104,teal);
     txt(v>.96?'02   /   CONTACTS':'01   /   CONTACT',119,y-39,18,teal,2.6);
     txt(v>.96?'親子で北東へ移動中':'ザトウクジラを確認',118,y+17,37,white,3,jp,'left',600);
     for(let i=-13;i<=13;i++){
      const x=1282+i*26-12*sin(t*.625);
      const h=i%5===0?15:7;
      line(x,151,x,151+h,'#d6fafaaf',i%5===0?2:1.4);
      if(i%5===0)txt(String(45+2*i).padStart(3,'0'),x,191,17,white,1,mono,'center');
     }
     path([[1275,141],[1289,141],[1282,151]],orange,0,true);
     layer(opt.labels?S(t,15.34,16.47):0,()=>{
       const [x,Y]=s.calf.project([-279,5*sin(t*2.06+3.16+.1),86]),b=Y+4;
       bracket(x,b,22,22,10,teal,2.4);
       path(trim([[x-24,b-24],[x-95,b-95],[x-269,b-95]],v),'#a6e8e2d8',1.65);
       txt('ECHO  08',x-264,b-120,23,white,2,sans,'left',700);
       txt('CALF',x-261,b-71,17,teal,2.4);
     });
     for(let j=0;j<=22;j++){
       let y=334+j*17;line(1831-(j%5?8:17),y,1831,y,'#b1d7dfaa',1.6);
     }
     let d=532+24*cos(t);
     path([[1830,d],[1817,d+7],[1817,d-7]],orange,0,true);
     txt('18 M',1800,d,19,white,1,mono,'right');
   });
 }
 function paint(state,options,plateImage){
   s=state;t=s.t;opt=options;
   c.setTransform(canvas.width/1920,0,0,canvas.height/1080,0,0);c.clearRect(0,0,1920,1080);
   if(plateImage)c.drawImage(plateImage,0,0,1920,1080);
   if(opt.isolate)box(0,0,1920,1080,'#020811');
   if(!opt.isolate){shade();snow()}
   if(opt.hud){
     layer(s.staged?S(t,0,.37):1,()=>{
      network();rails();
      layer(1-S(t,5.31,6.03),bathy);
      layer(B(t,6.01,6.65,11.72,12.81),anatomy);
      if(t<6)title(false);else if(t<12.42)title(true);
      if(t>=12.42)field();
      if(opt.labels)locator();
     });
   }
   if(s.staged){
     layer(S(t,19.22,20)+1-S(t,0,.29),()=>box(0,0,1920,1080,'#01060b'));
     layer(+opt.hud*B(t,5.43,5.963,6.03,6.7)*.72,()=>{
       let x=s.locked[0],y=s.locked[1];glow(x,y,233,teal,.37);
       for(let i=0;i<55;i++){
        const w=exp(-abs(i-27)*.14)*spectrum[i]*850;
        const Y=y+5*(i-27);line(x-w,Y,x+w,Y,'#8cffff88',2);
       }
     });
   }
 }
 return paint;
}
