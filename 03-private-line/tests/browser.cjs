const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=pathToFileURL(path.resolve(process.argv[2]||'index.html')).href;
fs.mkdirSync('screen',{recursive:true});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--no-sandbox','--disable-gpu','--disable-dev-shm-usage']});
 try{
 for(const mobile of [false,true]){
 const width=mobile?390:1280,height=mobile?844:720,p=await b.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile,deviceScaleFactor:mobile?2:1});let errors=[];
 p.on('pageerror',e=>{errors.push(e.message); console.log('PAGE ERROR',e.message)});
 p.on('console',m=>console.log('Page',m.text().slice(0,75)));
 p.on('request',r=>{if(r.url().startsWith('http'))errors.push(r.url().slice(0,120))});
 const load=async()=>{await p.goto(url);await p.evaluate(()=>ready)}
 const state=()=>p.evaluate(()=>privateLine.inspect());
 const snap=async name=>{await p.screenshot({type:'jpeg',quality:94,path:'screen/'+(mobile?'phone-':'desk-')+name+'.jpg'})};
 const act=async id=>{
   const s=await state(),a=s.actions.find(x=>x.id===id);
   assert(a,id+' missing in '+s.mode+'/'+s.node);
   const r=await p.locator('canvas').boundingBox(),x=r.x+(a.x+a.width/2)*r.width/s.logical[0],y=r.y+(a.y+a.height/2)*r.height/s.logical[1];
   if(mobile)await p.touchscreen.tap(x,y);else await p.mouse.click(x,y);
   await p.waitForTimeout(260)
 };
 const wait=async(mode,node)=>{await p.waitForFunction(([m,n])=>{let s=privateLine.inspect();return s.mode===m&&(!n||s.node===n)},[mode,node],{timeout:7200})};
 await load();await p.waitForTimeout(710);await snap('start');console.log('ready',mobile,(await state()).mode);
 await act('options');await act('gallery');await snap('cast');await act('cel1');
 assert((await state()).cast.smile);if(mobile)await act('cast0');await snap('happy');
 await act('back');assert(!(await state()).panel);
 await act('audio');assert((await state()).sound);await act('options');await snap('options');await act('speed2');await act('face');await act('hud');await act('glow');
 let s=await state();assert(s.speed===2&&!s.hud&&!s.glow&&!s.face);
 await act('face');await act('glow');await act('hud');await act('back');
 await act(mobile?'p2':'p1');if(mobile){assert.equal((await state()).mode,'select');await act('dial')}await wait('call','hello');await snap('hello');assert.equal((await state()).i,mobile?2:1);
 await act('opt0');await wait('call','brief');await p.waitForTimeout(530);await snap('orbit'); await act('opt0');await wait('call','private');
 await act('opt0');await wait('call','second');await act('opt1');await wait('call','end1');await p.waitForTimeout(530);await snap('smile');await act('opt0');await wait('select');await snap('promise');
 console.log('saved',mobile,(await state()).known);await load();
 assert((await state()).known[mobile?2:1]);if(mobile)await act('p2');await act('dial');await wait('call','hello');await act('opt1');await wait('call','again');await act('opt0');await wait('select');
 await act('demo');await p.waitForTimeout(360);assert((await state()).demo);await act('pause');const cur=(await state()).t;await p.waitForTimeout(320);assert.equal((await state()).t,cur);await p.keyboard.press('ArrowRight');assert.equal((await state()).t,(Math.round(cur*30)+1)/30);
 await act('scrub');assert(Math.abs((await state()).t-21)<.1);await p.keyboard.press('ArrowLeft');await p.keyboard.press('Space');await p.keyboard.press('Escape');assert(!(await state()).demo);assert((await state()).known[mobile?2:1]);
 await act('options');await act('reset');assert((await state()).known.some(Boolean));await act('reset');assert(!(await state()).known.some(Boolean));await act('speed0');await act('back');
 await p.keyboard.press('1');await p.keyboard.press('Enter');await wait('dial');await p.keyboard.press('Space');await wait('call');await p.keyboard.press('Escape');await wait('select');assert.equal((await state()).i,0);
 await act('p0');await act('skip');await wait('call');await act('exit');await wait('select');assert.deepEqual(errors,[]);console.log('PASS',mobile);await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
