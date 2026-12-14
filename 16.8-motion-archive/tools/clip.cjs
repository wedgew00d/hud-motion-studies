// Extract the same scripts as the web exporter. Keep the base64 data single-byte
// even when the surrounding UI contains Japanese text.
const fs=require('node:fs');
function openArchive(input,Archive){
 const b=fs.readFileSync(input),mark='<script>const media=';
 const start=b.indexOf(mark)+mark.length,end=b.indexOf(';\n',start);
 if(start<mark.length||end<start)throw Error('Missing media in archive');
 const media=JSON.parse(b.toString('ascii',start,end));
 const html=b.toString('utf8',0,start)+'{}'+b.toString('utf8',end);
 const app=fs.readFileSync('src/app.js','utf8');
 const get=id=>({textContent:html.split('id="'+id+'">')[1].split('</')[0]});
 const clip=Function('media','$','byId','Archive',app.slice(app.indexOf('async function inline'),app.indexOf('function exportMenu'))+'\nreturn clipDoc')(media,get,Archive.byId,Archive);
 return {clip,html}
}
module.exports={openArchive};
if(require.main===module){
 const {Archive,Studio}=require('./render.cjs');
 const [, ,input,id,output]=process.argv;
 openArchive(input,Archive).clip(Studio.preset(id)).then(doc=>fs.writeFileSync(output,doc));
}
