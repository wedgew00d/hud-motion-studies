const {createCanvas,loadImage,GlobalFonts,Path2D}=require('@napi-rs/canvas');
const fs=require('node:fs'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const read=k=>fs.readFileSync('src/'+k+'.js','utf8').replace('__BLOCKS__',()=>fs.readFileSync('src/theater/harbor.bin').toString('base64'));
const engine=Function('Path2D',['motion','whale','sea','frame','library','state','score','contact','aster/score','aster/stage','aster/cut','aster/lens','aster/core','aster/collection','theater/score','theater/shaders','theater/engine','theater/hud','theater/map','painter'].map(read).join('\n')+'\n return {Painter,Archive,Studio}')(Path2D);
const {Painter,Archive,Studio}=engine;
for(const [f,n] of [['barlow-condensed','Barlow'],['inter','Inter'],['dm-mono','DM Mono'],['bebas','Bebas']])GlobalFonts.registerFromPath(path.resolve('fonts/'+f+'.ttf'),n);
async function load(ids){
 const art={};
 for(const n of fs.readdirSync('art')){
  const key=n.split('.')[0];if(!ids||ids.has(key))art[key]=await loadImage('art/'+n)
 }
 return art
}
async function render(){
 const dst=process.env.DST||'frames';fs.mkdirSync(dst,{recursive:true});
 const [mode,...args]=process.argv.slice(2);
 const thumb=mode==='thumb',movie=mode==='film';
 const picks=movie?[Archive.byId[args[0]]]:args.length?args.map(id=>Archive.byId[id]):Archive.items;
 const art=await load(new Set(picks.flatMap(f=>f.files)));
 const canvas=createCanvas(thumb?384:movie?1280:1600,thumb?216:movie?720:900),draw=Painter(canvas,art,createCanvas);
 for(const f of picks){
  let start=movie?Number(args[1]):f.still??(f.id==='theater'?274:f.id==='type'?29:f.id==='select'?74:f.id==='wipe'?36:f.id==='cut'?34:f.id==='call'?60:53);
  for(let i=start;i<(movie?Number(args[2]):start+1);i++){
   draw(f,i,Studio.preset(f.id));
   const name=movie?'f'+String(i-start+Number(args[3])).padStart(5,'0'):f.id;
   fs.writeFileSync(dst+'/'+name+'.jpg',canvas.toBuffer('image/jpeg',thumb?82:94))
  }
 }
}
if(require.main===module)render();module.exports={...engine,load,createCanvas};
