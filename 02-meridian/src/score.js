/* Frame Sync · a single clock for the skin, anchors, optics and editorial cuts. */
const Score=(()=>{
 const {at,unit:U,rig,smooth:S,out:O,band:B,tween}=Motion;
 const length=20,chapters=[['測域',0,2.58],['走査',3.5,5.75],['分解',6.5,10.2],['同期',12.5,15.72],['起動',16.5,18.54]];
 const scenes=[
  ['DOCK LINK','第七ドックに接続。','機体記録　AT-12 を受信'],
  ['FRAME SCAN','機体の輪郭を照合。','MERIDIAN　／　全高 11.92 m'],
  ['SHELL INDEX','外装を展開。','主フレームを分離表示'],
  ['PHASE LOCK','外装を再結合。','センサーヘッドに通電'],
  ['ONLINE','全系統、同期完了。','AT-12　／　MERIDIAN']
 ];
 // group zero = static frame. 1–12 = opposing skins. 13 = gimballed head.
 const axes=[[0,0,0],[0,.35,3.35],[0,.2,-3.4],[-3.55,1,.12],[3.55,1,.12],[-3.78,-.22,1.18],[3.78,-.22,1.18],[-2.09,.15,-1.87],[2.09,.15,-1.87],[-2.62,.1,1.25],[2.62,.1,1.25],[-1.2,0,2.1],[1.2,0,2.1],[0,0,0]];
 const delays=[0,.32,.32,0,0,.15,.15,.24,.24,.42,.42,.5,.5,0];
 function sample(t,staged=true,inspect=null){
  const chapter=+(t>=3.5)+(t>=6.5)+(t>=12.5)+(t>=16.5);
  const shot=chapter+ +(t>=8.5) + +(t>=14);
  const entry=[0,3.5,6.5,8.5,12.5,14,16.5][shot],u=t-entry;
  // filmback x,y, px/m, yaw, elevation, bank, subject pivot xyz, lens in px
  let v;
  if(!shot){
   v=[970-54*u,551+11*u,30+4.35*u+55*S(u,3,3.65),-.67+.185*u,.32+.134*u+.44*S(u,3,3.65),.067-.034*u,0,0,0,1450];
  }else if(shot===1){
   const a=O(u,-.1,1.02);
   v=[970,524,79+138*(1-a)-2.8*u,.83-.52*a-.19*u,.31-.16*a-.056*u,-.094+.029*u,0,6.19+3.26*(1-a),0,1780];
  }else if(shot===2){
   v=[960,540,290-46*u,-.87+.34*u,.31-.16*u,.135-.089*u,2.37+1.6*S(u,-.2,1.35),9.72-.05*u,.22,1580];
  }else if(shot===3){
   v=[949,488,60+2.4*u+6*(1-O(u,0,.76)),-.95+.21*u+.35*O(u,0,1.43),.48-.115*u,.101-.04*u,0,6.4,0,1850];
  }else if(shot===4){
   v=[960,527,72+17*u,.96-.26*u,-.13+.13*u,-.095+.063*u,0,6.67+1.52*u,0,2130];
  }else if(shot===5){
   v=[960+74*u,493,720-112*u,.56-.205*u,-.085+.044*u,-.066+.034*u,0,11.33,.406,1760];
  }else {
   const a=O(u,0,1.9);
   v=[1125+24*u,541,77+64*(1-a)-1.42*u,-.825+.32*a+.09*u,-.163+.027*u,.061-.019*u,0,6.12+2.11*(1-a),0,1660];
  }
  if(inspect&&shot===3){
    v[3]=Motion.clamp(inspect.yaw,-1.16,1.16);
    v[4]=.175;v[5]=0;v[2]=64;v[1]=493;
  }
  const cam=rig(v,v[9]),pivot=v.slice(6,9);
  const offsets=axes.map((p,i)=>p.map(q=>q*(inspect&&shot===3?Motion.clamp(inspect.amount):staged?B(t,6.54+delays[i],7.95+delays[i],12.49+(.5-delays[i])*1.9,13.02+(.5-delays[i])*1.9):+!!(t>=6.5&&t<12.5))));
  const turn=-.33*S(t,13.8,14.78)+.49*S(t,14.81,15.67)-.078*S(t,15.8,17.42);
  function project(p,group=0){
    let [x,y,z]=p;
    if(group===13){const a=Math.cos(turn),b=Math.sin(turn);x=a*p[0]+b*(z-.147);z=a*(z-.147)-b*p[0]+.147}
    return cam.project([x,y,z].map((v,i)=>v-pivot[i]+offsets[group][i]));
  }
  const live=S(t,15.16,15.29)+.57*B(t,15.01,15.04,15.07,15.14);
  const scan=13-15*U(t,3.55,6.23);
  const solid=staged?(t<6.5?-2:t<12.5?15-17*S(t,6.56,8.17):t<14?-1+15*S(t,12.51,13.88):10.46+1.76*S(t,14,15.11)):t<6.5?-2:14;
  return {t,u,entry,chapter,inspect,shot,staged,cam,v,pivot,offsets,turn,project,live,scan,solid};
 }
 return {length,sample,chapters,scenes,axes,delays};
})();
