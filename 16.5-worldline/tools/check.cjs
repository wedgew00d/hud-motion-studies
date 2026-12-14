// Run bounded batches to release native surfaces between viewports.
if(!process.argv[2]){
 const {execFileSync}=require('node:child_process');
 let total=0;
 for(const shape of ['wide','short','tall']){
  let n=Infinity;
  for(let cursor=0;cursor<n;cursor+=36){
   n=Number(execFileSync(process.execPath,[__filename,shape,String(cursor)],{encoding:'utf8'}));
   if(!(n>0))throw Error('no screens rendered')
  }
  console.log(shape,n);total+=n
 }
 console.log(total+' screens and their main controls verified');return
}
const start=Number(process.argv[3]);
const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
for(const [font,n] of [['barlow-condensed','Barlow'],['dm-mono','DM Mono'],['inter','Inter']]){
 GlobalFonts.registerFromPath(path.resolve('fonts/'+font+'.ttf'),n)
}
const {V,makePainter,Optics}=Function(["graph","story","navigation","towns","lens","paint","scene","hud","reader","draw"].map(k=>fs.readFileSync("src/"+k+".js","utf8")).join("\n")+"\nreturn {V:Route,makePainter,Optics}")();
(async()=>{
 const art={};
 for(let f of fs.readdirSync('art').filter(k=>/webp$/.test(k)))art[f.split('.')[0]]=await loadImage('art/'+f);
 const assert=require('node:assert/strict');
 let total=0;
 for(const [w,h] of [{wide:[1600,900],short:[900,1500],tall:[900,2080]}[process.argv[2]]]){
   const canvas=createCanvas(Math.floor(w*.25),Math.floor(h*.25)),draw=makePainter(canvas,art,createCanvas);
   let s=V.make({v:1,instant:true,motion:false});
   const ops=(...a)=>a.forEach(k=>V.act(s,k));
   function screen(...opts){
    ops(...opts);V.tick(s,.2);total++;if(total<=start||total>start+36)return null;
    const hits=draw(s,w,h);canvas.getContext("2d").getImageData(0,0,1,1);
    for(const a of hits){
      const x=a.x+a.w/2,y=a.y+a.h/2;
      if(a.id==='go'||/^(label\.)?(event:|ch:)/.test(a.id))continue;
      const b=hits.findLast(t=>x>=t.x&&x<t.x+t.w&&y>=t.y&&y<t.y+t.h);
      assert.equal(a.id,b?.id,a.id+' hidden under '+b?.id+' at '+w+'x'+h);
      assert(x>0&&y>0&&x<w&&y<h)
    }
    return hits.map(a=>a.id)
   }
   const need=(id,...opts)=>assert(screen(...opts)?.includes(id)??true,'Missing '+id);
   need('start');need('pause','tour');need('stop','pause');need('back','stop','menu');
   need('invertY','invertX');need('invertX','invertY');need('invertY','invertX');need('invertX','invertY');
   ops('back');
   for(let i=0;i<6;i++)need('time','who:'+i);
   ops('time');
   for(const c of V.C){
    V.chapter(s,c.i);screen();
    need('in','in');
    for(const k of V.groups[c.i]){V.focus(s,k,2);need('also.out')}
   }
   const visited=new Set();
   for(const p of V.paths){
    s=V.make({v:1,instant:true,motion:false});ops('start');
    for(const {n,e} of [...p.trail,{n:p.n}]){
     while(s.row<n.lines.length-1)ops('go');
     if(n.pick)need('answer:'+e.id);
     else if(!visited.has(n.id))screen();
     visited.add(n.id);
     if(!e)break;
     ops(n.pick?'answer:'+e.id:'go')
    }
   }
   need('replay','finish');need('map','replay');need('pause','map','trace');
   need('save','stop','menu');need('yes','save');need('start','yes');
   for(const k of visited){V.focus(s,k,1);screen();V.focus(s,k,2);screen()}
 }
 console.log(total)
})();
