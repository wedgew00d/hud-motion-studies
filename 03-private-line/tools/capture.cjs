// node tools/capture.cjs [first frame] [end frame, excluded]
const {chromium}=require("playwright"),fs=require('fs'),path=require('path');
const out=path.resolve(process.env.LINE_FRAMES||'frames');
fs.mkdirSync(out,{recursive:true});
process.chdir(path.join(__dirname,'..'));
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--allow-file-access-from-files']});
 try{
 const p=await b.newPage({viewport:{width:1920,height:1080}});
 p.on('pageerror',console.error);p.on('console',s=>console.log(s.text()));
 const server=require('http').createServer((req,res)=>{
   res.setHeader('Access-Control-Allow-Origin','*');
   const file=req.url.slice(1);
   if(req.method==='POST'&&/^\d{4}\.jpg$/.test(file)){
      const f=fs.createWriteStream(path.join(out,file));req.pipe(f);f.on('finish',()=>{res.end('ok');if(parseInt(file)%30===0)console.log(file,Date.now())});
   }else if(file=='preview.html'||/^((fonts|src|assets)\/[a-z0-9.-]+)$/.test(file)){
     if(file.endsWith('html'))res.setHeader('Content-Type','text/html; charset=utf-8');
     fs.createReadStream(file==='preview.html'?'tools/preview.html':file).pipe(res)
   }else{res.statusCode=404;res.end()}
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));server.unref();
 await p.goto('http://127.0.0.1:'+server.address().port+'/preview.html');
 await p.evaluate(async(frames)=>{
  stage.width=1920;stage.height=1080;
  let imgs={};await Promise.all(['mio','mio-smile','reika','reika-smile','sera','sera-smile','lounge'].map(async k=>{let im=new Image();im.src='assets/'+k+'.png';await im.decode();imgs[k]=im}));
  await Promise.all(Array.from(document.fonts,x=>x.load()));const paint=paintLine(stage,imgs);
  for(let i of frames){
    const file=('000'+i).slice(-4)+'.jpg',t=i/30;
    paint({...Reel.at(t),mx:Math.sin(t*.67)*.37,sound:true,film:true,demo:true});
    await fetch('/'+file,{method:'POST',body:await new Promise(r=>stage.toBlob(r,'image/jpeg',.966))});
  }
 },Array.from({length:1260},(_,i)=>i).filter(i=>i>= +(process.argv[2]||0)&&i< +(process.argv[3]||1260)))
 }finally{await b.close()}
})();