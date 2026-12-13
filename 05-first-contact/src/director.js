/* Seconds are absolute. The four timelines all settle by the same frame. */
const Director=(()=>{
 const duration=9,mark=5.75,arrival=6.5,fps=24;
 const names=[['01','SILENCE','静謐'],['02','CINEMA','映画'],['03','TYPE','タイポグラフィ'],['04','BOOT','システム起動']];
 const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
 const S=(t,a,b)=>{const x=clamp((t-a)/(b-a));return x*x*(3-2*x)};
 const O=(t,a,b)=>1-(1-clamp((t-a)/(b-a)))**4;
 const lerp=(a,b,s)=>a+(b-a)*s;
 const words=[['……聞こえる？',1.37],['灯台の光、こっちからも見えたよ。',2.92],['おかえり。',5.17]];
 const timing=(i,t,fx=true)=>{
  const cut=[1.35,2.64,3.47,2.51][i];
  return {reveal:fx?clamp((t-cut)/(5.35-cut)):1,logo:fx?t:8,ready:t>=mark,contact:fx?S(t,5.18,5.75):1}
 };
 function deck(reduced=false){
  const p={i:0,t:reduced?7:0,mode:reduced?'pause':'play',quad:false,speed:1,roll:false,signal:-1};
  const seek=(t,play=false)=>{p.t=clamp(t,0,duration);p.mode=play?'play':'pause';p.signal=-1};
  function select(i,run=true,same=false){
   if(!Number.isInteger(i)||i<0||i>3)return;
   p.i=i;p.quad=p.roll=false;if(same){p.mode=run?(p.t>=duration?'idle':'play'):'pause';p.signal=-1}else seek(0,run)
  }
  function advance(dt){
   if(p.mode==='pause')return;
   dt=Math.max(0,dt)*p.speed;
   if(p.signal>=0){p.signal=clamp(p.signal+dt,0,arrival);if(p.signal===arrival)p.mode='pause';return}
   p.t+=dt;
   while(p.t>=duration&&p.roll){
    if(p.i<3){p.t-=duration;p.i++}else{p.t=duration;p.mode='pause';p.roll=false}
   }
   if(p.t>=duration&&p.mode==='play')p.mode='idle'
  }
  function start(){
   if(p.signal>=0){seek(7,true);return}
   if(p.quad)return;
   if(p.t<mark){p.roll=false;seek(mark,true);return}
   p.roll=false;p.signal=0;p.mode='play'
  }
  function toggle(){
   if(p.mode==='pause'&&p.signal===arrival){seek(7,true);return}
   p.mode=p.mode==='pause'?'play':'pause'
  }
  function compare(){p.quad=!p.quad;p.roll=false;if(p.signal>=0)seek(mark,true)}
  function reel(){p.i=0;p.quad=false;p.roll=true;seek(0,true)}
  return {p,advance,select,seek,toggle,start,compare,reel}
 }
 return {clamp,S,O,lerp,timing,deck,words,duration,arrival,mark,names,fps}
})();
