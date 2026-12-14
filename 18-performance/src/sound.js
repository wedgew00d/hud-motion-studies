const AudioDesk=(()=>{
 const music=new Audio(media.audio.home);
 music.loop=true;music.volume=.22;
 let ctx=null,on=false,audible=false;
 const active=new Set();
 function hush(){
  for(const osc of active)try{osc.stop()}catch{}
  active.clear()
 }
 async function toggle(playing){
  if(!on){
   ctx??=new (window.AudioContext||window.webkitAudioContext)();
   await ctx.resume();
  }
  on=!on;play(playing);
  return on
 }
 function play(run){
  audible=on&&run;
  if(audible){music.play().catch(()=>{})}else{music.pause();hush()}
 }
 function tone(f,d,a,at=0,pan=0,end=f){
  const now=ctx.currentTime+at,o=ctx.createOscillator(),g=ctx.createGain(),v=ctx.createStereoPanner?.();
  o.frequency.setValueAtTime(f,now);o.frequency.exponentialRampToValueAtTime(end,now+d);
  g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(a,now+.009);
  g.gain.exponentialRampToValueAtTime(.0001,now+d);
  o.connect(g);
  if(v){v.pan.value=pan;g.connect(v);v.connect(ctx.destination)}else g.connect(ctx.destination);
  o.onended=()=>active.delete(o);active.add(o);o.start(now);o.stop(now+d+.01)
 }
 function cue(kind,i,j){
  if(!audible)return;
  const pitch=[880,659.25,987.77][i],pan=j?.21:-.21;
  if(kind==='link'){
   tone(560,.076,.052,0,-.21,440);tone(880,.138,.044,.047,.21)
  }else if(kind==='cloth'){
   tone(232,.17,.023,0,pan,72);tone(325,.1,.016,.043,pan,156)
  }else{
   const p=pitch*(kind==='echo'?1.5:(j?1:.75));
   tone(p,1.06,.048,0,pan);tone(p*2.01,.5,.009,.02,-pan);tone(p,1.23,.012,.134,-pan)
  }
 }
 return {play,toggle,hush,cue}
})();
