/* Step, seek and branch share the same clock. The decision is held until the player replies. */
function createDeck(){
 const gate=Theater.decision,end=Theater.length;
 const p={t:0,b:0,mode:'running',speed:1,preview:-1};
 function seek(t,run=false){
   p.t=Math.max(0,Math.min(end,t));
   p.mode=p.t===end?'finished':p.t===gate?'choice':run?'running':'paused';
   p.preview=-1
 }
 function advance(dt){
   if(p.mode!=='running')return;
   const to=p.t+Math.max(0,dt)*p.speed;
   if(p.t<gate&&to>=gate){seek(gate);return}
   if(to>=end){seek(end);return}
   p.t=to
 }
 function toggle(){
   if(p.mode==='choice')return;
   if(p.mode==='finished')seek(0,true);
   else p.mode=p.mode==='running'?'paused':'running'
 }
 function choose(n){
   if(n!==0&&n!==1)return;
   p.b=n;seek(gate+.001,true)
 }
 function sample(camera){
   return Theater.sample(p.mode==='choice'?gate-.001:p.t,p.b,camera)
 }
 return {p,advance,toggle,seek,choose,sample}
}
