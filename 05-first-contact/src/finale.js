 function reply(r){
   const q=S(r,.1,.83);
   if(r<1.12){
    blend(windowed(r,0,.63,.71,1.12),()=>{
     box(0,0,1600,900,night);let w=800*(1-S(r,0,.61));
     line(800-w,450,800+w,450,ice,1.5);spark(800,450,44,amber,1.21,6);
     arc(800,450,16+83*S(r,0,.82),ice,1.5);
    })
   }
   if(r<.68)return;
   blend(S(r,.68,1.14),()=>{
     plate('sera');
     box(0,0,1600,900,grad(0,0,939,0,[[0,'#020918d7'],[1,'#0109190a']]));
     dust(860,164,true);spark(664,730,23+9*sin(r*3),amber,.82,2.4);
     box(0,0,1600,46,night);box(0,854,1600,46,night);
     const a=O(r,1,1.68);
     blend(a,()=>at(126-43*(1-a),307,()=>{
      box(0,-56,59,28,amber);label('A07',30,-42,18,night,mono,1.8,'center');
      label('INCOMING   /   PRIVATE LINE',81,-42,16,amber,mono,2.1);
      label('SERA  VALEN',0,23,87,white,sans,2.5);
      label('セラ・ヴァレン',2,87,20,white,jp,4.2);
      line(0,127,541*a,127,'#9eafc38c',1.4);
      const beat=windowed(r,1.26,1.57,2.61,2.95)+windowed(r,3,3.36,4.96,5.3)+windowed(r,5.31,5.52,6.1,6.32);
      for(let i=0;i<54;i++){
       let h=2+beat*(4+25*abs(sin(i*1.37+r*11)*sin(i*.37-r*4))*sin(PI*i/54));
       box(349+i*3.55,88-h,1.67,2*h,amber)
      }
      const words=Director.words;
      words.forEach(([word,u],i)=>{const s=O(r,u,u+.45);blend(s,()=>label(word,0,177+54*i+(1-s)*9,29,i===2?amber:white,jp,2))})
     }));
     if(!f.film)blend(S(r,5.8,6.36),()=>label('↵　タイトルに戻る',126,755,21,white,jp,2));
   })
 }
 const chart=typeof makeChart==='function'?makeChart():null;
 function draw(index,sec,options={}){
   f={motion:true,glow:true,detail:true,particles:true,prompt:true,...options};
   idx=index;t=f.motion?min(9,sec):8;A=options.now??sec;stamp=timing(idx,t,f.motion);
   c.setTransform(canvas.width/1600,0,0,canvas.height/900,0,0);
   if(!(options.signal>=1.14))save(()=>{if(idx===0)silent();if(idx===1)cinema();if(idx===2)type();if(idx===3)orbit()})
   if(options.signal>=0)reply(options.signal)
 }
 return draw
}
async function loadArt(){
 const res={};await Promise.all(['bay','sera'].map(async key=>{const pic=new Image();pic.src=FILES[key];await pic.decode();res[key]=pic}));
 await Promise.all(Array.from(document.fonts,face=>face.load()));
 const s=atob(FILES.chart.split(',')[1]);res.chart=Uint8Array.from(s,ch=>ch.charCodeAt(0));return res
}
