// The driver mounts each study once. Inactive studies keep their cursor, never an active RAF or song.
function connectViews(getSettings,apply,exit,unlocked,art){
 const $=id=>document.getElementById(id),rack=$('collection'),contents=$('views');
 const ports=new Map();
 let owner=null;
 function mount(kind){
   const host=document.createElement('section');
   contents.append(host);
   const root=host.attachShadow({mode:'open'});
   const port={kind,episode:Episode,unlocked,art,host,root,on:true,request:0,pending:null,settings:getSettings,apply,
     se:()=>getSettings().master*getSettings().se*.0001,volume:()=>getSettings().master*getSettings().bgm*.0001,
     frame(callback){
       port.pending=callback;
       if(!port.on||port.request)return;
       port.request=requestAnimationFrame(now=>{
         port.request=0;
         if(port.on){port.pending=null;callback(now)}
       });
       return port.request
     }};
   ports.set(kind,port);
   chapters[kind](root,host,port);
   return port
 }
 function open(kind,back){
  if(owner)return;
  $('chapter').textContent=({config:'CONFIG',memory:'MEMORIES',cg:'GALLERY'})[kind];
  $('leave').textContent=back==='album'?'‹　作品に戻る':back==='title'?'‹　タイトルに戻る':back==='pause'?'‹　メニューに戻る':'‹　会話に戻る';
  $('home').hidden=back==='title';
  $('apply').hidden=kind!=='config';
  $('novel').inert=true;rack.hidden=false;
  if(ports.has(kind)){
    owner=ports.get(kind);
    owner.host.hidden=false;owner.on=true;owner.start?.();
    if(owner.pending)owner.frame(owner.pending)
  }else owner=mount(kind);
  rack.classList.toggle('animate',!!getSettings().motion);
  $('leave').blur()
 }
 function close(){
  if(!owner)return;
  const p=owner;
  p.exit?.();p.on=false;p.end?.();
  cancelAnimationFrame(p.request);p.request=0;
  p.host.hidden=true;rack.hidden=true;owner=null;$('novel').inert=false
 }
 function key(e){
  if(!owner||owner.root.querySelector('dialog[open]'))return;
  if(e.target.closest?.('#crossbar')&&['Enter',' '].includes(e.key))return;
  owner.keyboard?.(e);
  if(e.key==='Escape'&&!e.defaultPrevented){e.preventDefault();exit(false)}
 }
 $('leave').onclick=$('apply').onclick=()=>exit(false);
 $('home').onclick=()=>exit(true);
 return {open,close,key}
}
