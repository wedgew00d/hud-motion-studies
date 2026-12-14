const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
for(const [font,n] of [['barlow-condensed','Barlow'],['dm-mono','DM Mono'],['inter','Inter']]){
 GlobalFonts.registerFromPath(path.resolve('fonts/'+font+'.ttf'),n)
}
const {Memory:M,makePainter}=Function(['memory','canvas','shots','theater','gallery','player'].map(k=>fs.readFileSync('src/'+k+'.js','utf8')).join('\n')+'\nreturn {Memory,makePainter}')();
(async()=>{
 const art={};
 for(let f of fs.readdirSync('art').filter(k=>/webp$/.test(k)))art[f.split('.')[0]]=await loadImage('art/'+f);
 const dest=process.env.DST||'reel';fs.mkdirSync(dest,{recursive:true});
 const scene=(w,h)=>{
  const cv=createCanvas(w,h),paint=makePainter(cv,art,createCanvas);
  return (name,p)=>{
   const hits=paint(p,h>w?900:1600,h>w?900*h/w:900);
   fs.writeFileSync(dest+'/'+name+'.jpg',cv.toBuffer('image/jpeg',94));return hits
  }
 };
 const [from,to]=process.argv.slice(2).map(Number);
 if(isNaN(from)){
   const d=scene(1440,810),m=scene(450,975),sm=scene(450,750);
   const base={...M.create(),t:3.25,age:4};
   const v=M.create();v.t=4;v.age=2;
   d('detail',v);m('tall',v);sm('short',v);
   M.browse(v,true);M.tick(v,1);
   d('grid',v);m('vertical',v);sm('mobile',v);
   M.pageTo(v,1);d('grid2',v);M.pageTo(v,2);d('grid3',v);
   M.pageTo(v,0);
   M.navigate(v,'next',true);sm('page2',v);
   M.filter(v,'hero1');M.tick(v,.6);d('filtered',v);sm('mf',v);
   M.filter(v,'all');M.tick(v,.6);M.focus(v,4);M.browse(v,false,4);M.tick(v,.34);
   d('mid',v);
   for(let j=3;j<12;j++){
    const p=M.create();M.browse(p,false,j);p.age=2;p.t=3;
    d('hero'+j,p);
    M.start(p,18);M.tick(p,1);d('gate'+j,p);m('portrait'+j,p)
   }
   return
 }
 // Render the same page order and timing for a portable, 12-second clip.
 const cv=createCanvas(1280,720),ctx=cv.getContext('2d'),paint=makePainter(cv,art,createCanvas);
 const s=M.create();s.fx.sound=true;s.age=1;s.t=1;
 let page=null;
 const flip=(at,dir)=>{
   const before=M.positions(s,false),active=M.eid(s);
   M.navigate(s,dir>0?'next':'prev');
   page={at,dir,before,active}
 };
 function layers(ms){
   const {before,dir,active}=page;
   const {incoming,outgoing,cols,color}=paint.pageParts(s,before,active);
   paint(s,1600,900,true);
   for(const next of [false,true])for(const {box,img,col,row} of next?incoming:outgoing){
     const delay=M.pageLag(dir,cols,col,row);
     const u=M.K((ms-delay-(next?74:0))/(next?244:154));
     const k=next?(1-u)**3:1-u**2;
     const z=1-(next?.045:.06)*k,dx=dir*(next?.16:-.12)*k;
     const {x,y,w,h}=box;
     ctx.save();
     ctx.globalAlpha=1-k;
     ctx.drawImage(img,x+(.5*(1-z)+dx)*w,y+.5*(1-z)*h,w*z,h*z);
     if(next){
        ctx.globalAlpha=.85*Math.sin(u*Math.PI);
        ctx.fillStyle=color;
        ctx.fillRect(x+w*(dir>0?0:1-u),y+h-2,w*u,2)
     }
     ctx.restore()
   }
 }
 const edits=[
  [.80,()=>M.browse(s,true)],
  [2.10,()=>flip(2.10,1)],
  [3.60,()=>flip(3.60,1)],
  [4.75,()=>M.focus(s,31)],
  [5.33,()=>M.browse(s,false)],
  [6.96,()=>M.browse(s,true)],
  [8.03,()=>M.filter(s,'hero1')],
  [9.23,()=>flip(9.23,-1)],
  [10.5,()=>M.browse(s,false)]
 ];
 for(let frame=0;frame<to;frame++){
   const t=frame/30;
   while(edits.length&&edits[0][0]<=t)edits.shift()[1]();
   s.hot=t>.37&&t<.8||t>6.51&&t<6.96?'allView':t>7.66&&t<8.03?'filter2':'';
   if(frame>=from){
     if(page&&t-page.at<.435)layers((t-page.at)*1000);else paint(s,1600,900);
     fs.writeFileSync(dest+'/f'+String(frame).padStart(5,'0')+'.jpg',cv.toBuffer('image/jpeg',95))
   }
   M.tick(s,1/30)
 }
})();
