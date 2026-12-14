/* Reproducible event track. It never reads or mutates player choices. */
const Reel=(()=>{
 const length=46.5;
 const events=[
  [1.77,'turn',1],[3.45,'enter'],[6.89,'hover',1],[7.66,'choose',1],[14.48,'home'],
  [16.26,'turn',1],[17.93,'enter'],[22.19,'choose',0],[29.05,'home'],
  [30.86,'turn',1],[32.56,'enter'],[36.06,'hover',1],[36.76,'hover',0],[37.34,'choose',0],[44.24,'home']
 ];
 function state(time){
  const p=Orbital.fresh();let last=0;
  const advance=(until)=>{
   while(until-last>1e-8){const dt=Math.min(1/12,until-last);Orbital.update(p,dt);last+=dt}
  };
  for(let [at,key,k] of events){
   if(time<at)break;
   advance(at);
   if(key==='turn')Orbital.step(p,k);
   if(key==='enter')Orbital.enter(p);
   if(key==='hover')p.choice=k;
   if(key==='choose')Orbital.reply(p,k);
   if(key==='home')Orbital.back(p,true)
  }
  advance(Math.min(time,length));p.px=.48*Math.sin(.82*time);p.py=.31*Math.cos(.63*time);
  return p
 }
 return {state,events,length}
})();
