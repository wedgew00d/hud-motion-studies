const fs=require('fs'); const {Theater,Programs,towerMesh}=Function(['motion','score','shaders','engine'].map(n=>fs.readFileSync('src/'+n+'.js','utf8')).join('\n')+'\nreturn {Theater,Programs,towerMesh}')();

const route=process.env.ROUTE==='b'?1:0;
const states=Array.from({length:24*36},(_,i)=>Theater.sample(i/24,route));
fs.writeFileSync('states04.json',JSON.stringify({sh:Programs,states,box:Array.from(towerMesh())}));
