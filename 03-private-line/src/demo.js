// Fixed-time playback also drives the MP4 capture and its audio cue sheet.
const Reel=(()=>{
 const cues=[[.7,'select',0],[1.61,'select',2],[2.6,'select',1],[3.55,'dial'],[8.22,'choose',0],[10.85,'choose',0],[14.45,'choose',0],[17.47,'choose',1],[20.32,'choose',0],[22.29,'select',0],[22.93,'dial'],[27.38,'choose',1],[30.83,'stop'],[32.07,'select',2],[32.7,'dial'],[37,'choose',1],[40.35,'stop']];
 const length=42;
 function tick(s,dt,emit=()=>{}){
   let time=s.t+dt;
   const step=d=>{while(d>0.0000001){let q=Math.min(d,.04);const z=Story.step(s,q);if(z)emit(z,s.i);d-=q}};
   for(const [at,key,arg] of cues)if(at>s.t&&at<=time){step(at-s.t);Story[key](s,arg);emit(key,s.i)}
   step(time-s.t);s.t=time;
   const aim=cues.find(c=>c[0]>time&&c[0]-time<.58&&c[1]==='choose');
   s.hovered=aim&&s.mode==='call'?aim[2]:-1;
 }
 function at(t){let s=Story.scene();tick(s,t);return s}
 return {at,tick,cues,length};
})();
