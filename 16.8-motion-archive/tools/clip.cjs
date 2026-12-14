// Reuse the application's exact HTML export for an offline build.
const {Archive,Studio}=require('./render.cjs'),fs=require('node:fs'),read=f=>fs.readFileSync(f,'utf8');
const [, ,input,id,output]=process.argv;
const html=read(input),app=read('src/app.js');
const media=JSON.parse(html.split('<script>const media=')[1].split(';\n')[0]);
const get=id=>({textContent:html.split('id="'+id+'">')[1].split('</')[0]});
const clip=Function('media','$','byId','Archive',app.slice(app.indexOf('async function inline'),app.indexOf('function exportMenu'))+'\nreturn clipDoc')(media,get,Archive.byId,Archive);
clip(Studio.preset(id)).then(doc=>fs.writeFileSync(output,doc));
