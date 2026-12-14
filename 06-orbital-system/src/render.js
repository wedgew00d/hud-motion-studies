 return function render(state,opt={}){
   p=state;fx=p.fx;cam=camera(p);fav=target(p);hero=crew[fav];t=p.t;options=opt;hits=[];
   unit=canvas.width/1600;c=main;c.setTransform(unit,0,0,unit,0,0);
   if(cam.v<1){
    scenery();particles(true);floorRings();for(let F of cam.panels)pedestal(F);
    for(let F of cam.panels)portrait(F);
    if(cam.dolly<1)a(1-S(cam.dolly,0,.62),nav);
    if(cam.dolly>.03&&typeof connect==='function')connect()
   }
   if(cam.v>0&&typeof destination==='function')destination();
   particles(false);header();
   if(!opt.film)for(let [i,k] of ['sound','settings','full'].entries())control(1360+74*i,k);
   if(options.plan)plan();
   return hits
 }
}
async function loadArt(){
 const out={};
 await Promise.all(Object.entries(FILES).filter(([k,v])=>v.startsWith('art/')||v.startsWith('data:image')).map(async([k,v])=>{const img=new Image();img.src=v;await img.decode();out[k]=img}));
 await Promise.all(Array.from(document.fonts,f=>f.load()));return out
}
