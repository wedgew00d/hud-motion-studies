// One control surface owns navigation at a time. The story and checkpoint states stay alive.
const Nexus=(()=>{
 const options={
   new:['はじめから','NEW GAME'],continue:['つづきから','CONTINUE'],resumeGame:['会話に戻る','RESUME'],
   chart:['ルートマップ','CHRONICLE'],save:['セーブ','SAVE'],load:['ロード','LOAD'],cg:['CGギャラリー','GALLERY'],
   memory:['回想モード','MEMORIES'],config:['設定','CONFIG'],title:['タイトルに戻る','TITLE']
 };
 const library=['cg','memory','config'],external=h=>library.includes(h.page);
 const rows=h=>h.page==='pause'?['resumeGame','save','load','chart',...library,'title']:['new','continue','load','chart',...library];
 const disabled=(h,key)=>key==='continue'&&!h.has;
 function make(has=false,plate=0){
   return {page:'title',back:'title',has:!!has,cursor:has?1:0,age:0,time:0,stamp:0,modal:'',
    px:0,py:0,plate:(!Number.isInteger(plate)||plate<0||plate>3)?0:plate,previous:null,blend:1}
 }
 function choose(h,k){
  if(h.modal||disabled(h,k))return false;
  const i=rows(h).indexOf(k);if(i<0)return false;
  if(h.cursor!==i){h.cursor=i;h.stamp=0}
  return true
 }
 function step(h,d){
   const list=rows(h);let j=h.cursor;
   do j=(j+d+list.length)%list.length;while(disabled(h,list[j]));
   choose(h,list[j])
 }
 function slide(h,i){
  if(h.modal||h.page!=='title')return;
  i=(i+4)%4;if(h.plate===i)return;
  h.previous=h.plate;h.plate=i;h.blend=0
 }
 function transit(h,s,page){
  if(external(h)&&library.includes(page))return;
  if(library.includes(page)){h.back=h.page;h.hold=h.cursor}
  const old=h.page;
  h.page=page;h.stamp=h.age=0;h.modal='';s.hot='';s.skip=false;s.hidden=false;s.overlay='';s.ttl=0;
  if(page==='game')h.has=true;
  if(page==='title')s.auto=false;
  if(!external(h))h.cursor=library.includes(old)&&h.back===page?h.hold:page==='title'&&h.has?1:0
 }
 function navigate(h,s,key,P){
   if(h.modal){
     if(key==='no')h.modal='';
     else if(key==='yes'){
       if(h.modal==='new'){P.reset(s);transit(h,s,'game')}
       else transit(h,s,'title')
     }
     return
   }
   if(disabled(h,key))return;
   if(key==='new'){
     if(h.has)h.modal='new';else{P.reset(s);transit(h,s,'game')}
   }else if(key==='title'&&h.page!=='title'){
     h.modal='title'
   }else if(key==='continue'||key==='resumeGame')transit(h,s,'game');
   else if(key==='leave'&&external(h))transit(h,s,h.back);
   else if(library.includes(key)||key==='pause')transit(h,s,key)
 }
 function tick(h,dt,fx){
   const u=fx.motion?dt:1;
   h.age+=u;h.stamp+=u;h.time+=fx.motion?dt:0;h.blend=Math.min(1,h.blend+u/.55)
 }
 return {options,rows,disabled,external,make,step,choose,slide,transit,navigate,tick}
})();
if(typeof module!=='undefined')module.exports=Nexus;
