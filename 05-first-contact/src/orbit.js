 function makeChart(){
   const table=new DataView(plates.chart.buffer),pts=[];
   for(let i=0;i<table.byteLength;i+=5){
     const lon=(table.getUint16(i,true)/2048-.5)*tau,lat=(table.getUint16(i+2,true)/1024-.5)*PI;
     pts.push([sin(lon)*cos(lat),sin(lat),cos(lon)*cos(lat),table.getUint8(i+4)])
   }
   return pts
 }
 function sphere(v,open){
   const spin=.34*sin(A*.17)+.087*A+1.2*(1-open)-1.33,ca=cos(spin),sa=sin(spin);
   const hi='#a6ffee',dark='#208882',rad=284,rise=O(v,.12,1.44);
   const pr=(x,y,z,r=rad)=>{
    const u=ca*x+sa*z,w=ca*z-sa*x;
    return [r*(u*.952+y*.306),r*(u*.306-y*.952),w]
   };
   const wire=(col,w,n,fn,back=false)=>{
    c.beginPath();let last=false;
    for(let j=0;j<=n;j++){const [x,y,z]=fn(j*tau/n);
      if((z<0)===back){if(last)c.lineTo(x,y);else c.moveTo(x,y);last=true}else last=false
    }c.lineWidth=w;c.strokeStyle=col;c.stroke()
   };
   const ring=(u,i)=>{const k=u+i*.15,z=sin(k),x=cos(k),y=z*(.26+.05*i),d=-.42+i*.22+.08*sin(A*.3),a=rad*(1.52+.078*i);return [a*(x*cos(d)-y*sin(d)),a*(x*sin(d)+y*cos(d)),z]};
   if(f.detail)for(let i=0;i<3;i++)wire('#528f8761',1,150,u=>ring(u,i),true);
   haze(0,0,437,430,'#0ca799',.27);
   const g=c.createRadialGradient(-116,-103,8,0,0,rad+1);
   for(let [k,h] of [[0,'#0c323d'],[.52,'#042630'],[.935,'#065459'],[.99,'#127d7a'],[1,'#5affe7']])g.addColorStop(k,h);
   arc(0,0,rad,g,0);
   if(f.detail){
    for(let j=0;j<12;j++){
     let a=j*PI/12;
     wire('#73dfd150',j%3===0?1.3:.7,144,u=>pr(sin(a)*cos(u),sin(u),cos(a)*cos(u)))
    }
    for(let j=-5;j<6;j++){
     let a=j*PI/12;
     wire('#73dfd145',j===0?1.6:.8,144,u=>pr(sin(u)*cos(a),sin(a),cos(u)*cos(a)))
    }
   }
   const shade=['#19797b','#2a9c94','#34bcac','#49ccba','#67d9ba','#9fffd1','#d6ffea'];
   let scan=M(-350,400,(v*.56)%1);
   for(let i=0;i<chart.length;i++){
     const a=chart[i],u=a[0]*ca+a[2]*sa,z=a[2]*ca-a[0]*sa;if(z<.002)continue;
     let y=rad*(u*.306-a[1]*.952);if(y>rise*645-317)continue;
     const bright=a[3]===255,am=abs(scan-y)<12&&v<4.65,w=am?3.8:bright?2.55:1.52+z*.43;
     const x=rad*(u*.952+a[1]*.306);
     c.fillStyle=am?white:shade[bright?5+Number(z>.38):Math.floor(a[3]/57+z*1.46)];
     c.fillRect(x,y,w,w)
   }
   arc(0,0,rad,hi,1.65);arc(0,0,rad+4,'#98fec871',1.04);haze(-230,-119,151,144,'#21efcd',.19);
   if(v<4.65&&abs(scan)<rad){
     let w=sqrt(rad*rad-scan*scan);line(-w,scan,w,scan,mint,1.4);haze(0,scan,w*1.4,26,mint,.29)
   }
   if(f.detail){
    for(let i=0;i<3;i++){
     wire(i===1?'#d2fff872':'#45ffbd9c',1.34,170,u=>ring(u,i));
     for(let j=0;j<4;j++){
       const phi=A*(.26+.16*i)+j*PI*.5,q=ring(phi,i);if(q[2]<0)continue;
       for(let m=0;m<14;m++){
         let a=ring(phi-.019*m,i),b=ring(phi-.019*(m+1),i);
         if(a[2]>0)blend(1-m/14,()=>line(a[0],a[1],b[0],b[1],i===1?amber:mint,1.74))
       }
       arc(q[0],q[1],3.2,white,0);spark(q[0],q[1],10,i===1?amber:mint,.69)
     }
    }
    for(let i=0;i<240;i++){
      let a=PI*2*i/240+A*.04,q=i%10===0?317:i%5===0?311:307;
      line(302*cos(a),302*sin(a),q*cos(a),q*sin(a),i%10===0?hi:'#52adad90',i%10===0?2:1)
    }
    for(let j=0;j<4;j++){
     const a=j*PI/2-A*.105;arc(0,0,322,dark,2,a,a+1.26);arc(0,0,333,mint,4.1,a+.28,a+.56)
    }
    const [x,y,z]=pr(0,0,1,rad+2);
    blend(S(v,2.32,3.23)*S(z,0,.15),()=>{
      const d=(A*.74)%1;
      arc(x,y,19,amber,1.35);arc(x,y,9,amber,2);arc(x,y,3,white,0);cross(x,y,31,amber);
      blend(1-d,()=>arc(x,y,11+67*d,amber,1.3));spark(x,y,16,amber,1.12,2);
      const dir=x>78?-1:1,ux=x+dir*92,uy=y-113;
      path([[x,y-32],[ux,uy],[ux+dir*127,uy]],amber,1.5);
      box(ux-(dir>0?0:127),uy-32,127,31,'#09151aef');
      label('A07  ASTER',ux+dir*64,uy-15,16,amber,mono,1,'center')
    })
   }
 }
 function orbit(){
  let v=stamp.logo,o=O(v,.3,3.42),lift=O(v,.25,1),q=O(v,.74,2.19);
  const col='#589c9e',dim='#2b6769';
  box(0,0,1600,900,'#01090f');haze(1144,412,980,880,'#035666',.4);stars(.59);
  if(f.detail)blend(lift,()=>{
   for(let i=0;i<26;i++)line(0,i*40,1600,i*40,'#37637232');
   for(let i=0;i<41;i++)line(i*40,0,i*40,900,'#37637232');
   for(let i=0;i<14;i++)for(let j=0;j<8;j++)cross(i*120,j*120,3,'#54939772');
   for(let j of [0,1]){
    const y=j?832:68;line(49,y,1551,y,dim);
    for(let i=0;i<=150;i++)box(50+i*10,y,1.1,(j?-1:1)*(i%10===0?11:4),col)
   }
   brackets(27,26,1546,848,26,mint);box(49,38,12,12,amber);
   label('ASTER   /   ORBITAL TELEMETRY',80,44,16,mint,mono,2.1);
   label('OPERATOR   03    /    S. VALEN',1546,44,15,white,mono,2,'right');
   label('EPOCH     04.53.07      /      UTC +09',49,857,14,col,mono,1.82);
   label('CHANNEL A07      //      RX '+(v<4.8?'INITIALIZING':'READY'),1548,857,15,mint,mono,1.74,'right')
  });
  blend(S(v,.04,.73),()=>at(M(810,1164,o),439,()=>sphere(v,o),M(1.53,1,o)));
  if(f.detail)blend(q,()=>{
    const x=92-81*(1-q);
    label('01   /   SYSTEM LINK',x,179,15,amber,mono,2);
    box(x,202,609,1.1,dim);box(x,200,67,4,mint);
    const lines=['ANTENNA    /   DEPLOY','EPHEMERIS  /   ALIGN','RELAY A07  /   SYNC'];
    for(let j=0;j<3;j++){
     const k=O(v,.12+j*.97,1.68+j*1.08);
     label(lines[j],x,677+j*31,14,col,mono,1.1);
     for(let m=0;m<22;m++)box(x+241+m*8,671+j*31,5,11,k*22>m?mint:dim);
     label(k===1?'OK':('0'+Math.floor(k*100)).slice(-2)+'%',x+426,677+j*31,14,k===1?white:amber,mono,1.22)
    }
    for(let i=0;i<39;i++){
     let h=2+(8+26*sin(A*3+i*.31)**4)*(.52+.41*cos(A*7+i*22));
     box(x+509+i*4,710-h,2,h*2,mint)
    }
    for(let j=0;j<3;j++){
      const a=266+60*j;
      cross(x+620,a,5,col);label('0'+j,x+642,a,11,dim)
    }
    if(v<3.08)label('LOADING    '+Math.floor(99*O(v,.22,3.27))+'%',x,482,22,white,mono,4)
   });
   logo(406,349,.676,{accent:mint,sub:mint});cue(402,564,mint);
   if(f.glow&&v<1.16){haze(800,450,1370,44,ice,.45*(1-lift));box(0,449,1600*(1-lift),2,white)}
 }
