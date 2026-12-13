/* PELAGIC / field record 07. Visual and audio timing, camera poses and observation data. */
const Score=(()=>{
  const {smooth:S,out:O,unit:U,mix,rig}=Motion;
  const length=20, chapters=[['海底走査',0,4.1],['個体照合',6,10.35],['水中観察',12.4,17.85]];
  const target={id:'E–07',jp:'ザトウクジラ',species:'MEGAPTERA NOVAEANGLIAE',range:1284};
  const pings=[.82,2.48,4.14];
  function sample(t,staged=true){
    const m=S(t,5.52,6.49), w=S(t,11.87,13.95), live=S(t,12.38,13.9);
    const id=staged?O(t,6.05,8.45):1, sway=Math.sin(t*.93);
    const yaw=mix(1.17,.34,id)+.12*Math.sin(t*.77)-w*.23;
    const pitch=mix(.22,-.35,id)+.055*sway+w*.081;
    const roll=-.112+.06*Math.sin(t*.72)+w*.158;
    const whale=rig([1200+25*Math.sin(t*.85)-w*(142+45*(t-13)),500+22*sway-w*(59+3*(t-13)), (1.01+.135*id+.04*Math.sin(t*1.4))*(1+.29*w-.036*Math.max(0,t-14)),yaw,pitch,roll],2230);
    const calf=rig([1875-100*(t-13),730+51*Math.sin(t*1.22),.45+.023*Math.sin(t),.23,-.19,.12],2040);
    const open=staged?O(t,-.16,2.8):1;
    const terrain=rig([1170+25*Math.sin(t*.88),620-47*open, (.74+.17*open+.09*S(t,1.3,5.7)+m*1.13), -.27+t*.096,.96-.32*open-.10*S(t,2,5.45)+m*.77,-.044+.03*Math.sin(t*.4)],2320);
    const mark=terrain.project([0,130,0]), animal=whale.project([-279,5*Math.sin(t*1.44+.1),86]);
    const locked=Motion.tween(mark,animal,S(t,5.39,6.85));
    return {t,m,w,live,whale,calf,terrain,locked,mark,animal,staged,chapter:t<6?0:t<12.4?1:2};
  }
  return {sample,length,chapters,target,pings};
})();
