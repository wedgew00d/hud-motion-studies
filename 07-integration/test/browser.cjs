const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
const phone=!!process.env.PHONE,flat=!!process.env.FLAT,dir=process.env.OUTPUT||'proof',name=(phone?'phone':'pc')+(flat?'Flat':'');
const file=pathToFileURL(path.resolve(process.argv[2]||'Aster-Chat-v011.html')).href+(flat?'?flat=1':'');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:flat?['--disable-gpu','--disable-dev-shm-usage']:['--disable-accelerated-2d-canvas','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
  const p=await b.newPage({viewport:phone?{width:390,height:844}:{width:1360,height:768},isMobile:phone,hasTouch:phone,deviceScaleFactor:1});
  const errors=[];fs.mkdirSync(dir,{recursive:true});
  p.on('console',m=>{if(m.type()==='warning')console.log(m.text().slice(0,130))});
  p.on('pageerror',e=>{errors.push(e.message);console.log('ERR',e.message.slice(0,200))});
  const key=k=>p.keyboard.press(k),state=()=>p.evaluate(()=>aster.inspect());
  const wait=async expected=>{try{await p.waitForFunction(e=>{let a=aster.inspect();return Object.keys(e).every(k=>a[k]===e[k])},expected,{timeout:18000})}catch(e){console.log(expected,await state());throw e}};
  const hit=async id=>{console.log('click',id);
    const sel=phone&&!['settings','sound','demo'].includes(id)?'#actions':'#mbar';
    if(phone&&(await p.locator(sel+' [data-go="'+id+'"]').count())){await p.locator(sel+' [data-go="'+id+'"]').tap();return}
    const loc=p.locator('#controls [data-go="'+id+'"]');await loc.waitFor({state:'attached',timeout:6000});
    const z=await loc.boundingBox();await (phone?p.touchscreen.tap(z.x+z.width/2,z.y+z.height/2):p.mouse.click(z.x+z.width/2,z.y+z.height/2))
  };
  const shot=async s=>{console.log('screen',s);await p.waitForTimeout(180);await p.screenshot({path:path.join(dir,name+s+'.jpg'),type:'jpeg',quality:94,fullPage:true});
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))};
  const load=async()=>{await p.goto(file,{timeout:80000});await p.evaluate(()=>window.ready);await wait({phase:'title',mapState:flat?'flat':'ready'});console.log('boot',name,(await state()).webgl);assert.equal((await state()).webgl,!flat)};
  await load();await hit('sound');await wait({playing:true});await wait({held:true});await shot('title');
  await hit('go');await wait({phase:'select'});await p.waitForTimeout(1200);await hit('left');await wait({i:0});await p.waitForTimeout(900);await shot('deck');
  await hit('go');await wait({phase:'call'});await p.waitForTimeout(1520);await shot('call');
  await hit('pick1');await wait({gate:3,a:1});await key('Enter');await wait({phase:'chart'});await p.waitForTimeout(1350);await shot('orb');
  await key('Enter');await wait({t:43});await shot('choice');assert((await p.locator('#desc').textContent()).includes('どちらを先に'));
  if((await state()).webgl){
   const z=await p.locator('#screen').boundingBox();await p.mouse.move(z.x+z.width*.5,z.y+z.height*.46);await p.mouse.down();await p.mouse.move(z.x+z.width*.67,z.y+z.height*.38,{steps:3});await p.mouse.up();assert((await state()).manual);await key('0')
  }
  await hit('route1');await wait({r:1,gate:4});await key('Enter');await wait({phase:'coffee'});await key('Enter');await wait({held:true});await shot('end');
  assert.deepEqual((await state()).saved.ends,[3]);console.log('east + coffee OK');
  await hit('again');await wait({t:43});await hit('route0');await wait({gate:4,r:0});await key('Enter');await wait({phase:'coffee'});await key('Enter');await wait({held:true});assert.deepEqual((await state()).saved.ends,[3,2]);
  await hit('home');await wait({phase:'title'});await shot('resume');await p.reload();await p.evaluate(()=>window.ready);await wait({held:true});await hit('go');await wait({phase:'coffee'});
  if(phone)await p.setViewportSize({width:844,height:390});
  await key('p');await wait({auto:true});await key('Space');await wait({paused:true});await p.locator('#seek').evaluate(el=>{el.value=31;el.dispatchEvent(new Event('input'))});
  await wait({phase:'chart',i:2,t:31});await shot('map');await key('ArrowRight');await wait({t:745/24});await key('Shift+ArrowLeft');await wait({t:721/24});
  await key('2');await key('q');await key('b');await wait({t:721/24,i:1,a:1,r:1});await shot('compare');
  await p.locator('#seek').evaluate(el=>{el.value=49.7;el.dispatchEvent(new Event('input'))});
  await wait({t:49.7,i:1,r:1});await shot('east');
  await p.locator('#route').click();await wait({t:49.7,r:0});await shot('west');
  await key('c');await p.locator('button[data-toggle=glow]').click();await shot('options');assert.equal((await state()).fx.glow,false);
  await key('Escape');await key('Escape');await wait({auto:false,i:0,r:0,a:1});assert.deepEqual((await state()).saved.ends,[3,2]);assert.deepEqual(errors,[]);
  console.log('PASS',name)
 }finally{await b.close()}
})().catch(e=>{console.log(String(e).slice(0,450));process.exitCode=1})
