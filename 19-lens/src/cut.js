/* LENS 01 / Timings in seconds; framing in the same 1600 × 900 gate as the atlas. */
const Film=(()=>{
const {clamp:K,smooth:S,mix,unit,band}=Motion;
const cuts=[
 // id • start • caption • setup • from [zoom,panX,panY] • to • transition • light
 ['bridge',0,'観測窓','RACK FOCUS',[100,-4,0],[115,5,2],'cut',74],
 ['orbit',5.8,'全球','ORBIT',[101,0,0],[100,0,0],'scan',85],
 ['front',9.4,'磁気嵐','DESCENT',[100,0,0],[100,0,0],'cut',97],
 ['harbor',13.6,'港湾都市','FLY IN',[100,0,0],[100,0,0],'cut',96],
 ['tower',17.6,'信号灯','MATCH CUT',[161,0,0],[104,-2,0],'flash',91],
 ['mio',21.8,'合図','DOLLY IN',[101,-4,0],[125,5,-1],'cut',57],
 ['listen',26.4,'片方ずつ','REVEAL',[140,-8,5],[102,0,0],'dissolve',66],
 ['reply',31.6,'返事','PULL BACK',[137,6,2],[100,0,0],'dissolve',74]
];
const duration=36,fps=24;
const lines=[
 [.12,2.64,1,'澪。あの灯台、今も消えたまま？','みお。あのとうだい、いまもきえたまま？'],
 [2.83,5.77,0,'……いいえ。十二秒だけ、見てください。','いいえ。じゅうにびょうだけ、みてください。'],
 [5.92,9.32,0,'星を返す夜。地上の明かりが、すべて消えました。','ほしをかえすよる。ちじょうのあかりが、すべてきえました。'],
 [9.56,13.4,1,'磁気嵐で、声も届かない。……それなのに。','じきあらしで、こえもとどかない。……それなのに。'],
 [13.76,17.45,0,'灯台の下。古い信号灯が、生きています。','とうだいのした。ふるいしんごうとうが、いきています。'],
 [17.82,21.73,2,'見えた！　短く二回、それから……長く一回。','みえた！みじかくにかい、それから……ながくいっかい。'],
 [22.15,23.59,0,'……「おかえり」。','おかえり。'],
 [23.78,26.37,0,'父と決めた、私だけの合図です。','ちちときめた、わたしだけのあいずです。'],
 [26.75,30.95,0,'片方、どうぞ。光を音にしてみたんです。','かたほう、どうぞ。ひかりをおとにしてみたんです。'],
 [31.96,35.72,0,'二人で、「ただいま」って返しませんか。','ふたりで、ただいまってかえしませんか。']
];
const flashes=[18.34,18.93,20.04,28.89,29.48,30.59,33.54,34.13,35.24];
const styles={cut:'直結',dissolve:'ディゾルブ',flash:'閃光',scan:'走査'};
const curves={ease:'緩急',linear:'一定',out:'減速'};
const bounds=[[100,185],[-24,24],[-18,18]];
const clean=()=>cuts.map(([id,, , ,from,to,transition,light])=>({id,from:[...from],to:[...to],light,transition,curve:'ease',focus:48}));
const ix=t=>cuts.findLastIndex(c=>c[1]<=K(t,0,duration));
const end=i=>cuts[i+1]?.[1]??duration;
const frame=t=>Math.max(0,Math.min(duration*fps-1,Math.floor(t*fps+1e-7)));
function json(d){return JSON.stringify({format:'aster-lens',version:1,cuts:d},null,2)}
function read(text){
 const obj=JSON.parse(text);
 function check(ok){if(!ok)throw Error('LENS v1 の8カットの撮影台本を指定してください')}
 const ok=(n,lo,hi)=>Number.isInteger(n)&&n>=lo&&n<=hi;
 check(obj?.format==='aster-lens'&&obj.version===1&&Array.isArray(obj.cuts)&&obj.cuts.length===cuts.length);
 return cuts.map(([id],i)=>{
  const q=obj.cuts[i];check(q?.id===id&&ok(q.light,0,150)&&ok(q.focus,0,100));
  for(const k of [q.from,q.to])check(Array.isArray(k)&&k.length===3&&k.every((n,j)=>ok(n,...bounds[j])));
  check(typeof q.curve==='string'&&Object.hasOwn(curves,q.curve)&&typeof q.transition==='string'&&Object.hasOwn(styles,q.transition));
  const {from,to,curve,transition,light,focus}=q;
  return {id,from,to,light,transition,curve,focus}
 })
}
const acts=lines.map(([a,b,i,line,kana])=>{
 const draft=Acting.defaults()[i];draft.line=line;draft.kana=kana;
 const side=a>=22?1:0;
 Object.assign(draft.takes[side],{wait:0,look:a>=22?.86:.4,smile:a>23?.94:.21,pace:1});
 const s=Acting.pair(i,draft).takes[side];return {a,b,i,s}
});
function actor(i,t){
 const cur=acts.find(({a,b,i:n})=>n===i&&a<=t&&t<b);
 const wave=Math.sin(1.67*t+i),base={x:wave*3,y:Math.sin(2.2*t+i)*3.7,tilt:.007*wave,light:0,closed:0,gx:i===1?4:-4,gy:0,v:-1,mouth:0,push:0};
 const blink=[1.04+i*.89,4.33+i*.3,18.69+i*.45,22.06,24.45,25.66];
 base.closed=Math.max(...blink.map(b=>band(t,b-.075,b,b+.045,b+.16)));
 if(cur){
  const s=cur.s,f=unit(t,cur.a,cur.b);
  const p=Acting.pose(s,mix(s.start,s.end+.05,f),s.end+2.1);
  const w=band(f,0,.16,.87,1);
  base.x+=p.x*w;base.y+=p.y*w;base.tilt+=p.tilt*w;
  base.mouth=p.mouth; base.v=p.v;
  base.gx=mix(base.gx,p.gx,.68*w);base.gy+=p.gy;
 }
 if(i===0){
  const tender=S(t,22.3,25.3);
  base.closed=Math.max(base.closed,band(t,22.44,22.55,23.21,23.39),band(t,25.73,25.88,26.48,26.59));
  base.gx=mix(base.gx,.68,tender);
  base.light=tender;base.tilt-=.028*tender;base.y+=12*band(t,21.9,22.65,23.33,24.32)
 }
 return base
}
const flare=(t)=>Math.max(...flashes.map((f,i)=>band(t,f-.039,f+.018,f+(i%3===2?.39:.064),f+(i%3===2?.74:.31))));
const frames=[[5.8,0],[9.4,6.9],[13.6,14.12],[17.6,22.16]];
function survey(t){
 const nt=Motion.at(frames.map(([a,b])=>[a,[b],unit]),t)[0];
 const geo=Theater.sample(nt,0),p=geo.project(0,0,geo.city*1.92);
 const move=S(t,14.8,17.57),dx=(1086-p[0])*move,dy=(282-p[1])*move;
 const old=geo.project;geo.px+=dx;geo.py+=dy;
 geo.project=(...args)=>{const [x,y,k,d]=old(...args);return [x+dx,y+dy,k,d]};
 return geo
}
function sample(t,doc,raw=false,shot=ix(t)){
 const [id,begin,title,type]=cuts[shot], opt=doc[shot],dur=end(shot)-begin;
 const local=K(t-begin,0,dur),u=local/dur;
 const w=opt.curve==='linear'?u:opt.curve==='out'?1-(1-u)**3:S(u,0,1);
 const triple=raw?[100,0,0]:Motion.tween(opt.from,opt.to,w);
 const k=triple[0]/100;
 const source={tower:[1086,214],listen:[890,226],reply:[1190,616],mio:[850,338]}[id]||[800,450];
 const limit=(off,size)=>K(off,size*(1-k),0);
 const x=limit(source[0]*(1-k)+16*triple[1],1600);
 const y=limit(source[1]*(1-k)+9*triple[2]+(id==='tower'?68*(1-w):0),900);
 const focus=opt.focus/100;
 const rack=S(u,focus-.093,focus+.096);
 const light=raw?0:opt.light/100;
 const ft=frames[0][0];
 const geo=shot>=1&&shot<=3?survey(K(t,ft,17.6)):null;
 return {t,shot,id,title,type,u,w,local,k,x,y,light,geo,raw,rack,
  focus,trans:raw?'cut':opt.transition,blink:flare(t),line:lines.find(([a,b])=>a<=t&&t<b)}
}
return {cuts,lines,flashes,duration,fps,styles,curves,bounds,clean,ix,end,frame,json,read,actor,flare,survey,sample}
})();
