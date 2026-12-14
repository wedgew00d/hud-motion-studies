const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const runtime=fs.readFileSync(path.join(__dirname,'../src/runtime.js'),'utf8');
const keys=['mio','reika','sera','deck','bay','0066','0264','0530','coffee'];
function rig(bad=[]){
 const seen=[],files=Object.fromEntries([...keys,'planet','region','local','mio-smile','sera-smile','reika-smile'].map(k=>[k,k]));
 files.harbor='data:application/octet-stream;base64,'+Buffer.alloc(24).toString('base64');
 class MockImage{
   set src(k){
     seen.push(k);this.naturalWidth=480;this.naturalHeight=640;
     queueMicrotask(()=>bad.includes(k)?this.onerror():this.onload());
   }
 }
 const doc={fonts:[{load:()=>Promise.reject(new Error('no font'))},{load:()=>new Promise(()=>{})}],
  createElement:()=>({getContext:()=>({drawImage(){}})})};
 const A=Function('Image','document','Orbital',runtime+'\nreturn Aster')(MockImage,doc,{});
 return {A,seen,files}
}
test('start without fonts, audio, face alternates or WebGL textures',async()=>{
 const {A,seen,files}=rig();
 let progress=0;
 const art=await A.load(files,(n,len)=>progress=n/len);
 assert.deepEqual(seen.sort(),keys.slice().sort());assert.equal(progress,1);
 assert.equal(art.mio.height,1536);assert.equal(art.reika.width,1086);
 assert.equal(art['mio-smile'],art.mio)
});
test('one bad patch preserves the neutral pose and other expressions',async()=>{
 const {A,files}=rig(['sera-smile']);const art=await A.load(files);await A.faces(files,art);
 assert.equal(art['sera-smile'],art.sera);assert.equal(art['mio-smile'].width,722);assert.equal(art['reika-smile'].height,632)
});
test('only the map step touches relief textures and native geometry',async()=>{
 const {A,files,seen}=rig();const map=await A.loadMap(files);assert.equal(map.towers.length,6);
 assert.deepEqual(seen.sort(),['local','planet','region'])
});
test('texture failure stays isolated from the boot images',async()=>{
 const {A,files}=rig(['planet']);const art=await A.load(files);
 await assert.rejects(A.loadMap(files),/Image unavailable/);assert.ok(art.bay)
});
test('missing base image triggers the retry path',async()=>{
 const {A,files}=rig(['bay']);await assert.rejects(A.load(files),/Image unavailable/)
});
