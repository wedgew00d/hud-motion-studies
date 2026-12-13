const assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),{chromium}=require('playwright');
const phone=!!process.env.PHONE,dir=process.env.OUTPUT||'proof',file=pathToFileURL(path.resolve(process.argv[2]||'First-Contact-v010.html')).href;
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--disable-dev-shm-usage','--disable-gpu']});
 try{
  const errors=[];
  const p=await b.newPage({viewport:phone?{width:390,height:844}:{width:1360,height:900},isMobile:phone,hasTouch:phone,deviceScaleFactor:phone?1.5:1});
  const name=phone?'m':'d';
  fs.mkdirSync(dir,{recursive:true});
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.message.slice(0,220))});
  p.on('requestfailed',r=>console.log('FAIL',r.url().slice(0,90)));
  const click=async(s,opt)=>{if(phone){await p.locator(s).tap(opt);await p.waitForTimeout(110)}else await p.locator(s).click(opt)};
  const key=k=>p.keyboard.press(k);
  const shot=async s=>{await p.waitForTimeout(140);await p.screenshot({path:path.join(dir,name+s+'.jpg'),type:'jpeg',quality:94,fullPage:true})};
  const state=()=>p.evaluate(()=>window.firstContact.inspect());
  const seek=t=>p.locator('#progress').evaluate((el,t)=>{el.value=t;el.dispatchEvent(new Event('input',{bubbles:true}))},t);
  const check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('#frame').getBoundingClientRect().width>250));
  const heard=async n=>p.waitForFunction(n=>window.firstContact.inspect().playing&&window.firstContact.inspect().track===n,n,{timeout:13000});
  await p.goto(file);await p.evaluate(()=>window.ready);
  await seek(7.3);await check();await shot('title');
  await click('#sound');await click('#play');await heard(0);
  await click('#play');await seek(7.3);
  await click('#quad');assert((await state()).quad);await shot('quad');await check();
  const bb=await p.locator('#frame').boundingBox();
  await click('#frame',{position:{x:bb.width*.78,y:bb.height*.23}});
  assert.equal((await state()).i,1);assert.equal((await state()).t,7.3);assert(!(await state()).quad);
  await shot('cinema');await click('#begin');await heard(4);await seek(6.35);await shot('signal');
  await key('Space');await p.waitForFunction(()=>window.firstContact.inspect().signal===6.5);
  await click('#begin');assert.equal((await state()).signal,-1);
  await click('button[data-style="2"]');await heard(2);await seek(1.85);await shot('type');await key('ArrowRight');assert.equal((await state()).t,45/24);
  await click('#config');await click('[data-fx=glow]');assert(!(await state()).fx.glow);await shot('fx');await click('#restore');assert((await state()).fx.glow);
  await click('button[data-style="3"]');await heard(3);await seek(7);await shot('boot');
  await click('#all');await heard(0);assert((await state()).roll);await click('#reset');await click('#speed');assert.equal((await state()).speed,.5);
  await click('#begin');assert((await state()).t>=5.75);await click('#sound');assert(!(await state()).sound);
  if(phone){await p.setViewportSize({width:844,height:390});await p.waitForTimeout(400);await check();await shot('landscape');await click('#quad');await check()}
  else{await click('#hide');assert(await p.locator('#bar').isHidden());await click('#frame');assert(await p.locator('#bar').isVisible())}
  assert.deepEqual(errors,[]);console.log('PASS',name)
 }finally{await b.close()}
})().catch(e=>{console.error(String(e.stack).slice(0,700));process.exitCode=1})
