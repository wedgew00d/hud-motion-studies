const {chromium}=require("playwright"),fs=require('fs');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
 try{
 const p=await b.newPage({viewport:{width:1920,height:1080}});
 p.on('pageerror',console.error);p.on('console',s=>console.log(s.text()));
 const server=require('http').createServer((req,res)=>{
   if(req.method==='POST' && req.headers.origin!=='http://127.0.0.1:'+server.address().port){res.statusCode=403;res.end();return}
   const file=req.url.slice(1);
   if(req.method==='POST'&&/^\d{4}\.jpg$/.test(file)){
      const f=fs.createWriteStream('reel04/'+file);req.pipe(f);f.on('finish',()=>{res.end('ok');if(parseInt(file)%30===0)console.log(file,Date.now())});
   }else if(file=='tools/stage.html'||/^(graw\/\d{4}\.jpg|(fonts|src|cast)\/[a-z0-9.-]+)$/.test(file)){
     if(file.endsWith('html'))res.setHeader('Content-Type','text/html; charset=utf-8');
     fs.createReadStream(file).pipe(res)
   }else{res.statusCode=404;res.end()}
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));server.unref();
 await p.goto('http://127.0.0.1:'+server.address().port+'/tools/stage.html');
 await p.evaluate(async({route,frames})=>{
  await prepare(1920);
  for(let i of frames){
    const file=('000'+i).slice(-4)+'.jpg',im=new Image();im.src='/graw/'+file;await im.decode();
    paint(Theater.sample(i/24,route),{film:true,preview:i>=547?route:-1},im);
    const reply=await fetch('/'+file,{method:'POST',body:await new Promise(r=>film.toBlob(r,'image/jpeg',.962))});
    if(!reply.ok)throw Error('write failed')
  }
 },{route:process.env.ROUTE==='b'?1:0,frames:process.argv[2]==='all'?Array.from({length:+process.argv[4]-(+process.argv[3])},(_,i)=>i+(+process.argv[3])):process.argv.slice(2).map(Number)})
 }finally{await b.close()}
})();