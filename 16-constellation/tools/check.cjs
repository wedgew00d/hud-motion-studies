const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
for(const [font,n] of [['barlow-condensed','Barlow'],['dm-mono','DM Mono'],['inter','Inter']]){
 GlobalFonts.registerFromPath(path.resolve('fonts/'+font+'.ttf'),n)
}
const {V,makePainter}=Function(["legacy","stories","graph","books","session","paint","atlas","reader"].map(k=>fs.readFileSync("src/"+k+".js","utf8")).join("\n")+"\nreturn {V:Voyage,makePainter}")();
(async()=>{
 const art={};
 for(let f of fs.readdirSync('art').filter(k=>/webp$/.test(k)))art[f.split('.')[0]]=await loadImage('art/'+f);
 const assert=require('node:assert/strict');
 let total=0;
 for(const [w,h] of [[1600,900],[900,1500],[900,2080]]){
  const draw=makePainter(createCanvas(Math.floor(w/3),Math.floor(h/3)),art,createCanvas);
  const s=V.boot({format:1,instant:true});
  function run(...opts){
   for(let op of opts)V.act(s,op);
   V.tick(s,1);total++;
   const hits=draw(s,w,h);
   for(const a of hits){
    if(a.id==='go')continue;
    const x=a.x+a.w/2,y=a.y+a.h/2;
    const b=hits.findLast(t=>x>=t.x&&x<t.x+t.w&&y>=t.y&&y<t.y+t.h);
    assert.equal(a.id,b.id,a.name+' hidden under '+b.name+' at '+w+'x'+h)
   }
   return hits.map(t=>t.id)
  }
  for(let i=0;i<6;i++){
   V.pick(s,i,0);
   assert.equal(run().filter(k=>k.startsWith('person:')).length,6)
  }
  assert.equal(run('chapters').filter(k=>k.startsWith('chapter:')).length,10);
  for(let i=0;i<10;i++){
   V.pick(s,s.r,i);
   const keys=run('events');
   for(const k of V.keys(s))assert.ok(keys.includes('point:'+k),k);
   if(i===2)assert.ok(keys.includes('point:tamaki.gift.keep'));
  }
  for(let k of ['ends','book','prefs','carry']){
   run(k);run('back')
  }
  run('world','start');run('go');run('book');run('next');
  run('back','answer:keep','go','go','answer:close','go','go','go','answer:yes','go','go');
  assert.equal(run().filter(k=>k.startsWith('answer:')).length,4);
  run('answer:secret');run('map','events');run('replay');run('go');
  run('back','carry','row:0','yes');run('swap');run('go')
 }
 console.log('render and hit test OK',total,'frames');
})();
