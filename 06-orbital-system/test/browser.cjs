const assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),{chromium}=require('playwright');
const phone=!!process.env.PHONE,dir=process.env.OUTPUT||'proof',file=pathToFileURL(path.resolve(process.argv[2]||'Orbital-System-v010.html')).href;
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--disable-dev-shm-usage','--disable-gpu']});
 try{
  const errors=[];
  const p=await b.newPage({viewport:phone?{width:390,height:844}:{width:1360,height:790},isMobile:phone,hasTouch:phone,deviceScaleFactor:phone?1.5:1});
  const name=phone?'m':'d';
  fs.mkdirSync(dir,{recursive:true});
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.message.slice(0,220))});
  p.on('requestfailed',r=>console.log('FAIL',r.url().slice(0,90)));
  const click=async(s,opt)=>{if(phone){await p.locator(s).tap(opt);await p.waitForTimeout(110)}else await p.locator(s).click(opt)};
  const key=k=>p.keyboard.press(k);
  const shot=async s=>{await p.waitForTimeout(140);await p.screenshot({path:path.join(dir,name+s+'.jpg'),type:'jpeg',quality:94,fullPage:true})};
  const state=()=>p.evaluate(()=>window.orbital.inspect());
  const check=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('#screen').getBoundingClientRect().width>250));
  const wait=async expected=>{
    try{await p.waitForFunction(expected=>{const st=window.orbital.inspect();return Object.keys(expected).every(k=>st[k]===expected[k])},expected,{timeout:14000})}
    catch(e){console.log('EXPECT',expected,await state());throw e}
  };
  const hit=async id=>{
   const el=p.locator('#controls [data-go="'+id+'"]');
   await el.waitFor({state:'attached',timeout:7000});
   const q=await el.boundingBox(),x=q.x+q.width/2,y=q.y+q.height/2;
   await (phone?p.touchscreen.tap(x,y):p.mouse.click(x,y));
   await p.waitForTimeout(150)
  };
  const action=id=>phone?click('#actions [data-go="'+id+'"]'):hit(id);
  const load=async()=>{
    await p.goto(file);await p.evaluate(()=>window.ready);
    await p.waitForTimeout(550);await check();await wait({mode:'select',i:1})
  };
  await load();await shot('start');
  await (phone?click('#msound'):hit('sound'));await wait({sound:true,playing:true});
  if(!phone){
    const box=await p.locator('#screen').boundingBox();
    await p.mouse.move(box.x+box.width*.59,box.y+box.height*.43);await p.mouse.down();
    await p.mouse.move(box.x+box.width*.29,box.y+box.height*.43,{steps:5});await p.mouse.up();
    await wait({i:2,orbit:2});await hit('card1');await wait({i:1,orbit:1});await hit('card2')
  }else await action('right');
  await wait({i:2,orbit:2});await action('enter');await wait({mode:'link',open:1});await shot('link');
  await action('choice1');await wait({mode:'arrive',travel:1});await p.waitForFunction(()=>window.orbital.inspect().phase>3.4);await shot('room');
  const saved=[-1,-1,1];assert.deepEqual((await state()).marks,saved);
  await action('home');await wait({mode:'select',open:0});
  await load();assert.deepEqual((await state()).saved,saved);
  await key('3');await wait({i:2,orbit:2});await key('Enter');await wait({mode:'link',open:1,choice:1});
  assert((await p.locator('#desc').textContent()).includes('毛布'));
  await key('Escape');await wait({mode:'select',open:0});await key('ArrowLeft');await wait({orbit:1});
  console.log('Visit, audio, reload and follow-up OK');
  if(phone){await p.setViewportSize({width:844,height:390});await p.waitForTimeout(230);await check();await shot('wide')}
  await hit('settings');await click('[data-toggle=mirror]');await click('[data-toggle=plan]');await shot('panel');await click('#close');
  assert.equal((await state()).fx.mirror,false);await wait({plan:true});await shot('plan');
  await hit('demo');await wait({auto:true});await click('#pause');await wait({paused:true});
  await p.locator('#seek').evaluate(el=>{el.value=25;el.dispatchEvent(new Event('input'))});
  await wait({mode:'arrive',i:0,travel:1,seconds:25});await key('ArrowRight');await wait({seconds:601/24});
  await key('Shift+ArrowLeft');await wait({seconds:577/24});await shot('demo');
  await click('#speed');await wait({speed:.5});await click('#pause');await wait({paused:false});await click('#transport [data-go=demo]');await wait({auto:false,i:1,mode:'select'});
  assert.deepEqual((await state()).saved,saved);
  await key('d');await key('c');await click('#restore');assert.equal((await state()).fx.mirror,true);
  await key('Enter');await wait({mode:'link',open:1});await key('a');await wait({mode:'arrive',travel:1});
  await key('Escape');await wait({mode:'link',travel:0});await key('b');await wait({mode:'arrive',travel:1});
  assert.deepEqual((await state()).saved,[-1,1,1]);await check();
  assert.deepEqual(errors,[]);console.log(name,'OK',JSON.stringify(await state()))
 }finally{await b.close()}
})().catch(e=>{console.error(String(e).slice(0,900));process.exitCode=1})
