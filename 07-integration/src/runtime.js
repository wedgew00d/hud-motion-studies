const Aster=(()=>{
 const {K,crew}=Orbital;
 const features=()=>({...Orbital.defaults(),grid:true,weather:true,relief:true,comm:true,echo:true,labels:true,lens:true,sub:true});
 const pose=(i=1)=>({focus:i,orbit:i,drag:false,speed:0,px:0,py:0});
 function shot(t,i=2,a=0,r=0){
  let s=Voyage.reel(t,i,a,r),orbit=pose(s.i);
  if(t>=7.18){
    const w=9,dt=t-7.18;
    orbit.orbit=i+(1-i)*(1+w*dt)*Math.exp(-w*dt)
  }
  orbit.px=.48*Math.sin(t*.73);orbit.py=.26*Math.sin(t*1.16);
  return {s,orbit,focus:t>39.4?r:t>13.7?a:1-a}
 }
 // The map, audio and typefaces are deliberately outside the boot barrier.
 function picture(url,ms){
  return new Promise((resolve,reject)=>{
   const im=new Image();
   const finish=ok=>{
    clearTimeout(timer);im.onload=im.onerror=null;
    if(ok&&im.naturalWidth&&im.naturalHeight)resolve(im);
    else reject(new Error('Image unavailable'));
   };
   const timer=setTimeout(()=>finish(false),ms);
   im.onload=()=>finish(true);im.onerror=()=>finish(false);im.src=url
  })
 }
 function normalize(k,im){
  // Facial patches use source-space pixel coordinates, including on the smaller build.
  if(!/^(mio|sera|reika)(-smile)?$/.test(k))return im;
  const [w,h]=k.endsWith('-smile')?[722,632]:k==='reika'?[1086,1448]:[1024,1536];
  if(im.naturalWidth===w&&im.naturalHeight===h)return im;
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,w,h);return c
 }
 async function load(files,progress){
  const keys=['bay','mio','reika','sera','deck','0066','0264','0530','coffee'];
  const plates={};let count=0;
  try{for(const f of document.fonts)f.load().catch(()=>{})}catch{}
  await Promise.all(keys.map(async k=>{
   plates[k]=normalize(k,await picture(files[k],22000));
   if(progress)progress(++count,keys.length)
  }));
  for(const k of ['mio','reika','sera'])plates[k+'-smile']=plates[k];
  return plates
 }
 async function faces(files,art){
  await Promise.all(['mio','reika','sera'].map(async k=>{
   const id=k+'-smile';
   try{art[id]=normalize(id,await picture(files[id],6500))}catch{}
  }))
 }
 async function loadMap(files){
  const plates={};
  const a=atob(files.harbor.split(',')[1]),buf=new Uint8Array(a.length);
  for(let j=0;j<a.length;j++)buf[j]=a.charCodeAt(j);
  plates.towers=new Float32Array(buf.buffer);
  await Promise.all(['planet','region','local'].map(async k=>{
    plates[k]=await picture(files[k],45000)
  }));
  return plates
 }
 return {load,loadMap,faces,features,shot,pose}
})();
