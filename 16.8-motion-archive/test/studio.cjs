const {test}=require('node:test'),a=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),os=require('node:os');
const {execFileSync:exec}=require('node:child_process'),sha=buf=>require('node:crypto').createHash('sha256').update(buf).digest('hex');
const {Studio:S,Archive:A,load,createCanvas,Painter}=require('../tools/render.cjs');
const read=p=>fs.readFileSync(p,'utf8');
test('every Study, category, audio cue and input is indexed',()=>{
 a.equal(new Set(A.items.map(f=>f.id)).size,36);
 a.equal(new Set(A.items.map(f=>f.study)).size,22);
 a.equal(new Set(A.items.map(f=>f.cat)).size,10);
 const peaks=Function(read('src/peaks.js')+'\nreturn peaks')();
 for(const f of A.items){
  a.equal(f.tracks.length,4);a.ok(f.tip&&f.idea);
  a.ok(fs.existsSync('thumb/'+f.id+'.jpg'));
  const root=process.env.STUDIES||'..';
  if(fs.existsSync(root+'/01-pelagic'))a.ok(fs.existsSync(root+'/'+f.folder+'/src/'+f.src+'.js'),f.id);
  for(const [i,c] of f.cues.entries()){
    a.ok(c>(f.cues[i-1]??-1)&&c<f.frames);
    const sample=A.sample(f,i);
    a.ok(fs.existsSync('audio/'+sample+'.mp3')&&peaks[sample].some(x=>x>0));
  }
 }
});
test('multilingual search and filters',()=>{
 a.equal(S.find('Ｍｅｒｉｄｉａｎ').length,2);
 a.equal(S.find('16.5 海峡')[0].id,'stratum');a.ok(S.find('通信',6).length>=2);
 a.equal(S.find('',-1,[]).length,0);a.equal(S.find('通信',6,['link'])[0].id,'link');
 a.equal(S.find('SOME_UNKNOWN_QUERY').length,0);
});
test('transport, frame boundaries, reduced motion',()=>{
 const s=S.start(null,true);S.tick(s,1);a.equal(s.frame,50);
 S.seek(s,-5);a.equal(s.frame,0);s.playing=true;s.speed=.25;S.tick(s,1);a.equal(s.frame,6);
 s.speed=2;S.tick(s,3);a.equal(s.frame,6);s.loop=false;S.tick(s,3);a.equal(s.frame,143);a.ok(!s.playing);
 S.seek(s,999);a.equal(s.frame,143);
});
test('A/B selections, copy, persistence, untrusted presets',()=>{
 let s=S.start();S.choose(s,'split');a.equal(s.frame,0);S.tick(s,2);S.toggle(s);
 a.equal(s.pair[1].id,'split');a.notEqual(s.pair[1].scan,s.pair[0].scan);
 S.choose(s,'link');a.equal(s.frame,48);a.equal(s.pair[0].id,'split');
 s.pair[1]=S.copy(s.pair[0]);s.pair[1].layers[0]=false;a.ok(s.pair[0].layers[0]);
 S.toggle(s);a.equal(s.active,0);S.toggle(s);a.ok(!s.pair[1].layers[0]);
 s.liked=['split','bogus'];s.saved.split=S.copy(s.pair[1]);
 const clean=S.start(JSON.parse(S.serialize(s)));a.deepEqual(clean.liked,['split']);a.deepEqual(clean.saved.split,s.pair[1]);
 a.throws(()=>S.unpack({format:'motion-archive/1',effect:{id:'__proto__'}}));
 a.throws(()=>S.unpack({}));a.equal(S.unpack({format:'motion-archive/1',effect:{id:'link',scan:900}}).scan,85)
});
test('offline build and every independent HTML export compile and carry matching art, audio, geometry and settings',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'archive-'));
 try{
  const file=path.join(dir,'out.html');
  exec('python3',['build.py','--file',file]);
  const {html,clip}=require('../tools/clip.cjs').openArchive(file,A);
  for(const [_,js] of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(js);
  for(const f of A.items){
   const style=S.preset(f.id,{scan:34,color:2}),doc=await clip(style);
   const script=doc.split('<script>')[1].split('</script>')[0];
   // Parse the large base64 payload as JSON once. Compile the player without a second copy.
   const start=script.indexOf('\nconst config='),end=script.indexOf(';(function standalone',start);
   a.ok(start>0&&end>start);new vm.Script(script.slice(0,start)+'\nconst config={}' +script.slice(end));
   const config=JSON.parse(script.slice(start+'\nconst config='.length,end));
   a.deepEqual(style,config.style);a.equal(Object.keys(config.images).length,f.files.length);
   a.ok(f.files.every(k=>config.images[k].startsWith('data:image/')));
   a.ok(config.audio[f.sound].startsWith('data:audio/'));
   a.equal(!!config.plates,f.id==='theater');
   if(f.id==='theater')a.ok(config.plates.startsWith('data:video/mp4;base64,'));
   a.equal(script.includes('const TheaterClip='),['theater','lens'].includes(f.id));
   if(f.recent){
    const {Path2D,loadImage}=require('@napi-rs/canvas');
    const out=Function('Path2D',script.split('\nconst config=')[0]+'\nreturn {Painter,Archive}')(Path2D);
    const art={};
    for(const [id,url] of Object.entries(config.images))art[id]=await loadImage(Buffer.from(url.split(',')[1],'base64'));
    const cv=createCanvas(320,180),paint=out.Painter(cv,art,createCanvas);
    for(const frame of f.id==='lens'?[50,150,389,642,810]:[f.still]){
      paint(out.Archive.byId[f.id],frame,config.style);
      a.ok(cv.toBuffer('image/png').length>3500,f.id+' export at '+frame)
    }
   }
   a.ok(doc.includes('max="'+(f.frames-1)+'"'));a.equal(script.includes('const AT12=[['),f.id==='split');a.ok(doc.includes('window.MotionClip='));
  }
 }finally{fs.rmSync(dir,{recursive:true,force:true})}
})

test('repeatable rendering with only the assets declared by each clip',async()=>{
 for(const f of A.items){
  const art=await load(new Set(f.files));
  const img=createCanvas(320,180),render=Painter(img,art,createCanvas),opt=S.preset(f.id);
  const frame=(n,profile=opt)=>{render(f,n,profile);return sha(img.toBuffer('image/png'))};
  const hashes=[0,14,55,103,143].map(n=>frame(n));
  a.ok(new Set(hashes).size>=2,f.id+' has motion');
  a.equal(frame(55),hashes[2],f.id+' scrubs deterministically');
  a.notEqual(frame(55,S.preset(f.id,{color:5,scan:67,zoom:120})),hashes[2],f.id);
  await new Promise(ok=>setImmediate(ok))
 }
});
test('a filtered reel runs once, keeps fractional time and stops for A/B',()=>{
 const s=S.start();S.sequence(s,S.find('MERIDIAN').map(f=>f.id));a.equal(s.frame,0);
 a.equal(s.pair[0].id,'split');S.tick(s,6.125);a.equal(s.pair[0].id,'head');a.equal(s.frame,3);
 S.tick(s,5.875);a.equal(s.frame,143);a.ok(!s.playing&&!s.reel);
 S.sequence(s,['link','echo']);S.toggle(s);a.ok(!s.reel);a.equal(s.pair[1].id,'link')
})
test('Study 05 full duration, source cues, matching aliases and mixed durations',()=>{
 const f=A.byId.type,s=S.start();
 a.equal(f.frames,216);a.equal(A.items.reduce((total,k)=>total+k.frames,0)/24,297);
 a.deepEqual(S.find('firstcontact').map(x=>x.id),['type','shutter']);a.equal(S.find('CAN YOU HEAR ME?')[0].id,'type');
 a.deepEqual(f.chapters.slice(0,4).map(x=>x[0]),[0,18,36,54]);a.equal(f.chapters.at(-1)[0],138);
 S.sequence(s,['link','type','bell']);S.tick(s,6.125);a.equal(s.pair[0].id,'type');a.equal(s.frame,3);
 S.tick(s,8);a.equal(s.frame,195);S.tick(s,1);a.equal(s.pair[0].id,'bell');a.equal(s.frame,3);
 S.toggle(s);S.choose(s,'type');S.seek(s,200);a.equal(S.length(s),216);a.equal(S.local(s,0),143);a.equal(S.local(s,1),200);
 S.toggle(s);a.equal(s.frame,143);a.equal(S.length(s),144);
 S.choose(s,'type');S.seek(s,300);a.equal(s.frame,215);
 a.equal(S.preset('type').scan,0);a.equal(A.palette[S.preset('type').color],'#ed3d25');
});
test('TYPE layer isolation at word, wipe, logo and detail frames',async()=>{
 const art=await load(new Set(['first'])),img=createCanvas(400,225),draw=Painter(img,art,createCanvas);
 const frame=(n,opt)=>{draw(A.byId.type,n,opt);return sha(img.toBuffer('image/png'))};
 for(let [i,n] of [11,76,146,51].entries()){
   const opt=S.preset('type'),ref=frame(n,opt);opt.layers[i]=false;a.notEqual(frame(n,opt),ref,'layer '+i)
 }
});
test('STRATEGIC THEATER: full camera, comparison, both scores and saved options',()=>{
 const f=A.byId.theater,s=S.start(),preset=S.preset('theater');
 a.equal(f.frames,864);a.equal(preset.danger,100);a.equal(preset.route,0);a.equal(preset.scan,0);
 a.deepEqual(S.find('STRATEGICTHEATER').map(m=>m.id),['theater','orbit']);
 a.equal(S.find('地球 赤')[0].id,'theater');
 for(const [i,[start,_,at]] of f.chapters.entries())a.ok(at>=start&&at<(f.chapters[i+1]?.[0]??f.frames));
 S.choose(s,'theater');S.seek(s,274);S.toggle(s);
 a.equal(s.frame,274);a.deepEqual(s.pair[1].layers,[true,false,true,true]);a.ok(s.pair[0].layers[1]);
 a.equal(A.sample(f,0,0),'west');a.equal(A.sample(f,0,1),'east');
 const peaks=Function(read('src/peaks.js')+'\nreturn peaks')();
 for(const k of ['east','west'])a.ok(peaks[k].length>=864*4&&fs.existsSync('audio/'+k+'.mp3'));
 s.saved.theater=S.preset('theater',{route:1,danger:66});
 a.deepEqual(S.start(JSON.parse(S.serialize(s))).saved.theater,s.saved.theater);
 a.equal(S.preset('theater',{danger:250}).danger,150);
 S.choose(s,'type');S.seek(s,9999);a.equal(S.local(s,0),863);a.equal(S.local(s,1),215);
 S.toggle(s);S.sequence(s,['orbit','theater','type']);S.tick(s,6);S.tick(s,35.5);a.equal(s.frame,852);
 S.tick(s,1);a.equal(s.pair[0].id,'type');a.equal(s.frame,12)
});
test('Study 04: camera continuity, time-independent redraw, route selection and layer isolation',async()=>{
 const f=A.byId.theater,art=await load(new Set(f.files)),img=createCanvas(480,270),draw=Painter(img,art,createCanvas);
 const frame=(n,v={})=>{draw(f,n,S.preset(f.id,v));return sha(img.toBuffer('image/png'))};
 const cam=Function(read('src/motion.js')+'\n'+read('src/theater/score.js')+'\nreturn Theater')();
 let before;
 for(let n=0;n<f.frames;n++){
  const s=cam.sample(n/24),[x,y]=s.project(0,0);
  a.ok(x>0&&x<1600&&y>0&&y<900);
  if(before)a.ok(Math.hypot(x-before[0],y-before[1])<18,'A07 focal point at '+n);
  before=[x,y]
 }
 const refs=f.chapters.map(x=>frame(x[2]));a.equal(new Set(refs).size,6);
 a.equal(frame(274),refs[2]);a.notEqual(frame(274,{danger:32}),refs[2]);
 a.equal(frame(274,{danger:0}),frame(274,{layers:[true,false,true,true]}));
 a.equal(frame(64,{route:1}),refs[0]);a.notEqual(frame(743,{route:1}),refs[5]);
 for(let [i,j] of [4,2,1,0].entries()){
  const v=S.preset('theater');v.layers[i]=false;a.notEqual(frame(f.chapters[j][2],v),refs[j])
 }
});

test('Studies 17–20: exact selection, 108 s reel and persistent comparison takes',()=>{
 const clips=S.find('新着'),s=S.start();
 a.equal(clips.length,10);a.deepEqual([...new Set(clips.map(f=>f.study))],['17','17.5','18','19','20']);
 a.equal(S.find('PERFORMANCE').length,3);a.equal(S.find('ASTER CORE').length,3);
 a.equal(S.find('REVIEW').length,2);
 const actors=require('../src/aster/score.js').cast;
 for(const f of clips.filter(f=>f.takes))a.deepEqual(f.takes,actors[f.actor].takes.map(t=>t[1]));
 a.equal(S.find('LENS ピント')[0].id,'lens');
 const maps=A.byId.lens.files.filter(k=>k.startsWith('lens-'));
 a.equal(maps.length,3);
 a.ok(maps.reduce((n,key)=>n+fs.statSync('art/'+key+'.png').size,0)<5*1024*1024);
 a.deepEqual(S.find('新着',4,['cast','link']).map(f=>f.id),['cast']);
 S.sequence(s,clips.map(f=>f.id));
 for(const f of clips){
  a.equal(s.pair[0].id,f.id);a.equal(s.frame,0);
  a.ok(f.chapters.length>=4&&f.chapters.every(([n,title,k],i)=>title&&n<=k&&k<(f.chapters[i+1]?.[0]??f.frames)));
  S.tick(s,f.frames/24)
 }
 a.equal(s.reel,null);a.equal(s.playing,false);a.equal(s.frame,191);
 a.equal(clips.reduce((t,f)=>t+f.frames,0)/24,108);
 for(const f of clips){
  const p=S.start();S.choose(p,f.id);S.seek(p,f.still);S.toggle(p);
  a.equal(p.frame,f.still);
  if(f.takes){a.equal(p.pair[0].take,1);a.equal(p.pair[1].take,0)}
  else a.equal(p.pair[1].layers[f.omit],false);
  p.saved[f.id]=p.pair[1];p.liked=['type',f.id];
  const restored=S.start(JSON.parse(S.serialize(p)));
  a.deepEqual(restored.saved[f.id],p.pair[1]);a.ok(restored.liked.includes(f.id));
  a.deepEqual(S.unpack({format:'motion-archive/1',effect:p.pair[1]}),p.pair[1])
 }
 a.equal(S.preset('act-mio',{take:50}).take,1);
});
test('new clips redraw on seek; layer switches and acting takes change the image',async()=>{
 const list=A.items.filter(f=>f.recent),art=await load(new Set(list.flatMap(f=>f.files)));
 const canvas=createCanvas(352,198),paint=Painter(canvas,art,createCanvas);
 for(const f of list){
  const frame=(n,v)=>{paint(f,n,v);return sha(canvas.toBuffer('image/png'))};
  const vals=S.preset(f.id),ref=frame(f.still,vals);
  for(let j=0;j<4;j++){
   const n=f.id==='lens'?[64,51,68,74][j]:f.still;
   const q=S.copy(vals);q.layers[j]=false;
   a.notEqual(frame(n,vals),frame(n,q),f.id+' layer '+j)
  }
  if(f.takes)a.notEqual(ref,frame(f.still,S.preset(f.id,{take:0})),f.id);
  if(f.id==='lens'){
   const keys=[0,1,60,139,140,143,155,188,226,281,327,389,422,423,425,524,630,634,639,706,759,763,810,863];
   const refs=keys.map(n=>frame(n,vals));
   a.ok(new Set(refs).size>=22);
   for(const i of [20,16,14,11,9,8,4,2])a.equal(frame(keys[i],vals),refs[i],'cut at '+keys[i])
  }
  a.equal(frame(f.still,vals),ref,'same frame '+f.id);
  await new Promise(ok=>setImmediate(ok))
 }
});
