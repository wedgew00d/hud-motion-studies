const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const script=n=>fs.readFileSync(path.join(root,n+'.js'),'utf8');
const source=['atlas/motion','atlas/score','atlas/shaders','atlas/engine','atlas/map','src/score','src/stage','src/cut'];
const blocks=fs.readFileSync(path.join(root,'atlas/harbor.bin')).toString('base64');
const load=(extra=[])=>Function('module',[...source,...extra].map(script).join('\n').replace('__BLOCKS__',blocks)+'\nreturn {Theater,Programs,towerMesh,Film,Acting,Motion,Theatre,atlasRenderer'+(extra.length?',Lens':'')+'}')();
module.exports={load};
if(require.main===module){
 const {Film:F,Programs,towerMesh}=load();
 const doc=F.clean(),states=[];
 for(let n=Math.ceil(5.8*24);n<Math.ceil(17.6*24);n++){
  const s=F.sample(n/24,doc);
  states.push({...s.geo,danger:1,glow:s.light})
 }
 const dest=process.argv[2];
 fs.mkdirSync(dest,{recursive:true});
 fs.writeFileSync(path.join(dest,'states.json'),JSON.stringify({sh:Programs,states,box:Array.from(towerMesh())}));
 for(let t of [5.8,8.9,10.55,13.6,15.5,16.5,17.6]){
  const s=F.survey(t);console.log(t,s.d.toFixed(2),s.project(0,0,s.city*1.92).map(v=>Math.round(v)))
 }
}
