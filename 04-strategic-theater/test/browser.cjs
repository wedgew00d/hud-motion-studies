const {chromium}=require('playwright'),fs=require('node:fs'),path=require('path'),assert=require('node:assert/strict'),{pathToFileURL}=require('url');
const url=pathToFileURL(path.resolve(process.argv[2]||'index.html')).href;
const output=process.env.OUTPUT||'proof';fs.mkdirSync(output,{recursive:true});
const side=process.env.SIDE||'desk',phone=side==='phone';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox','--disable-dev-shm-usage',...(process.env.SOFTWARE?['--disable-webgl']:['--enable-unsafe-swiftshader','--use-angle=swiftshader'])]});
 const errors=[];
 try{
  let p=await b.newPage({viewport:phone?{width:390,height:844}:{width:1280,height:820},hasTouch:phone,isMobile:phone,deviceScaleFactor:phone?1.5:1});
  p.setDefaultTimeout(120000);
  p.on('pageerror',e=>{console.log('ERROR',e.message.slice(0,300));errors.push(e.message)});
  p.on('console',v=>console.log(v.text().slice(0,120)));p.on('requestfailed',r=>console.log('req failed',r.url().slice(0,90)));
  const snap=async k=>{await p.screenshot({path:path.join(output,side+k+'.jpg'),type:'jpeg',quality:95,fullPage:true})};
  const state=()=>p.evaluate(()=>window.theater.inspect());
  const key=k=>p.keyboard.press(k);
  const click=async a=>{if(phone){await p.locator(a).tap();await p.waitForTimeout(220)}else await p.locator(a).click()};
  const seek=async t=>p.locator('#scrub').evaluate((e,t)=>{e.value=t;e.dispatchEvent(new Event('input',{bubbles:true}))},t);
  const wait=async m=>p.waitForFunction(m=>window.theater.inspect().mode===m,m,{timeout:45000});
  await p.goto(url,{timeout:140000});await p.evaluate(()=>window.ready);
  console.log('Loaded',side,(await state()).gl);
  await key('1');await snap('Globe');await click('#sound');assert((await state()).sound);await key('2');await snap('Area');
  await click('#layers');const layer=process.env.SOFTWARE?'comm':'weather';await click('button[data-effect='+layer+']');assert(!(await state()).fx[layer]);await snap('Settings');
  await click('#clear');assert((await state()).fx[layer]);
  await key('3');await snap('Port');await seek(23.93);await click('#play');await wait('choice');await snap('Decision');
  if(phone)await click('#phoneOptions button[data-route="1"]');else await click('#select button[data-route="1"]');
  assert.equal((await state()).b,1);await p.waitForFunction(()=>window.theater.inspect().playingAudio);assert.equal((await state()).audioTrack,1);await seek(30.65);await snap('B');await seek(35.9);await key('Space');await wait('finished');
  await click('#retry');assert.equal((await state()).mode,'choice');
  await click((phone?'#phoneOptions':'#select')+' button[data-route="0"]');
  assert.equal((await state()).b,0);await p.waitForFunction(()=>window.theater.inspect().playingAudio);assert.equal((await state()).audioTrack,0);await seek(29.7);await snap('A');
  if(!phone&&!process.env.SOFTWARE){
    const rc=await p.locator('#view').boundingBox();await p.mouse.move(rc.x+rc.width*.4,rc.y+200);await p.mouse.down();await p.mouse.move(rc.x+rc.width*.6,rc.y+260);await p.mouse.up();
    assert(Math.abs((await state()).yaw)>.1);await key('0');assert.equal((await state()).yaw,0);
  }
  await key('ArrowLeft');await key('i');assert((await state()).fx.mapOnly);await key('i');await key('r');await key('Space');
  assert.equal((await state()).error,0);
  assert.equal((await state()).gl,!process.env.SOFTWARE);assert((await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)));
  assert.deepEqual(errors,[]);console.log('PASS',side)
 }finally{await b.close()}
})().catch(e=>{console.log(String(e.stack).slice(0,700));process.exitCode=1})
