/* Render the freshly built single file. No external web requests. */
const fs=require('node:fs'),http=require('node:http'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--disable-dev-shm-usage','--disable-gpu']});
 const from=Number(process.argv[2]||0),to=Number(process.argv[3]||1020);
 fs.mkdirSync('reel',{recursive:true});
 const server=http.createServer((req,res)=>{
  if(req.url==='/film'){
    res.setHeader('Content-Type','text/html; charset=utf-8');fs.createReadStream('First-Contact-v010.html').pipe(res)
  }else if(/^\/[0-9]{4}\.jpg$/.test(req.url)&&req.method==='POST'&&req.headers.origin==='http://127.0.0.1:'+server.address().port){
    const out=fs.createWriteStream('reel'+req.url);req.pipe(out);
    out.on('finish',()=>{if(+req.url.slice(1,5)%120===0)console.log(req.url,Date.now());res.end('OK')})
  }else{res.statusCode=404;res.end()}
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{
  const p=await b.newPage({viewport:{width:1920,height:1080}});
  p.on('pageerror',console.error);
  await p.goto('http://127.0.0.1:'+server.address().port+'/film#capture');
  await p.evaluate(async([a,z])=>{
    await window.ready;
    const f=document.createElement('canvas');f.width=1920;f.height=1080;
    const c=f.getContext('2d',{alpha:false}),paint=makeScene(f,window.plates);
    for(let i=a;i<z;i++){
      const t=i/24,k=Math.min(3,Math.floor(t/9)),time=t-9*k;
      paint(k,time,{film:true,signal:t>=36?t-36:-1});
      if(t>=42){c.fillStyle='rgba(1,6,16,'+Math.min(1,(t-42)*2.25)+')';c.fillRect(0,0,1920,1080)}
      const jpg=await new Promise(r=>f.toBlob(r,'image/jpeg',.965));
      if(!(await fetch('/'+String(i).padStart(4,'0')+'.jpg',{method:'POST',body:jpg})).ok)throw Error('write');
    }
  },[from,to])
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
