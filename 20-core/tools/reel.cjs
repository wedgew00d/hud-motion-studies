// A short promotional cut using the playable scenes and the same camera.
const {createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas');
const fs=require('node:fs'),{once}=require('node:events');
const books=require('../scenarios.json'),works=require('../works.json'),D=require('../src/logic');
const Lens=Function('module',['stage','lens'].map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n')+'\nreturn Lens;')();
GlobalFonts.registerFromPath('fonts/dm-mono.ttf','Mono');
GlobalFonts.registerFromPath('fonts/barlow-condensed.ttf','Barlow');
const W=1280,H=720,cv=createCanvas(W,H),c=cv.getContext('2d'),jp='"Noto Serif CJK JP"',sans='"Noto Sans CJK JP"';
function txt(text,x,y,font,col='white',a='left',width=W){
 c.fillStyle=col;c.font=font;c.textAlign=a;c.fillText(text,x,y,width)
}
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
const cuts=[[0,0],[3.2,0,'night'],[6,0,'mio.start'],[9.4,0,'mio.ask.close'],[12.3,1],[15,1,'lamp'],[17.9,1,'watch',1],[20.6,1,'choose'],[23,1,'return'],[25.5,0,'mio.ending.near']];
async function main(){
 const images={};for(const f of fs.readdirSync('art').filter(s=>s.endsWith('.webp')))images[f.slice(0,-5)]=await loadImage('art/'+f);
 const db=Lens.setup(images,createCanvas);
 const preview=process.argv[2];
 for(let i=0;i<28*24;i++){
  const t=i/24,j=cuts.findLastIndex(a=>a[0]<=t),[base,b,id,k=0]=cuts[j],s=t-base,next=cuts[j+1]?.[0]||28;
  if(preview&&Math.abs(s-1.75)>.025)continue;
  const work=works[b],book=books[work.id],col=work.accent,n=book.nodes[id],l=n?.lines[k];
  c.save();
  if(!id){
   Lens.title(c,db,W,H,work,s);
   txt('✧  A S T E R   /   C O R E',65,66,'17px Mono',col);
   txt('S T U D Y   2 0    /    0 1 0',1210,66,'13px Mono','white','right');
   txt('──   '+work.en+'    /    VOL. 0'+(b+1),95,166,'15px Mono',col);
   [...book.title].forEach((v,k)=>{const a=Lens.ease((s-k*.09)/.89);c.save();c.globalAlpha=a;txt(v,80+k*73,261+25*(1-a),'68px '+jp);c.restore()});
   txt('◇  '+[...work.sub].join('  ')+'  ◇',98,302,'15px '+jp,col);
   ['はじめから','つづきから','ロード','ルートマップ','CGギャラリー','回想モード','設定'].forEach((v,k)=>{
    const y=370+k*39;if(!k)rect(86,y-26,307,36,col+'27');
    rect(86,y+10,307,1,col+'47');txt('0'+(k+1),98,y,'11px Mono',col);txt(v,140,y,'17px '+sans,k===1?'#9da9bf':'white');
   });
   txt('0'+(b+1)+'  /  02',1200,637,'23px Mono',col,'right');
   txt('A S T E R    A N T H O L O G Y',1200,664,'12px Mono','white','right')
  }else{
   Lens.shot(c,db,W,H,work,n,l,s,s<l.text.length/16);
   if(id==='night'){
    rect(0,0,W,H,'#03071b68');
    books.cast.forEach((a,i)=>{
     const r=Lens.ease((s-i*.05)/.75),x=80+i*189,y=114+60*(1-r),h=365;
     c.save();c.globalAlpha=r;const w=175;
     c.translate(x,y);Lens.portrait(c,db,a,w,h);
     const f=c.createLinearGradient(0,140,0,h);f.addColorStop(0,'#07112300');f.addColorStop(1,'#030b1aff');
     rect(0,140,w,h-140,f);rect(0,0,w,3,a.color);
     txt('0'+(i+1)+'    '+a.en,14,292,'14px Mono',a.color);txt(a.name,14,333,'20px '+jp,'#fff','left',147);
     c.restore()
    })
   }
   txt('CH. 0'+(n.ch+1)+'    /    '+book.chapters[n.ch].time,65,65,'14px Mono',col);
   txt(n.title,1216,65,'18px '+jp,'white','right');
   rect(124,526,1032,126,'#040b1de0');rect(124,526,1032,1,col);
   txt(D.names[l.actor],166,568,'20px '+sans,col);
   txt([...l.text].slice(0,Math.floor(s*22)).join(''),166,615,'24px '+jp,'white','left',937);
   txt('A S T E R   /   '+work.en+'      ◆',1156,680,'12px Mono',col,'right')
  }
  c.restore();
  const fade=Math.max(0,1-s/.25,1-(next-t)/(j===cuts.length-1?.75:.25));
  if(fade)rect(0,0,W,H,'rgba(3,9,20,'+fade+')');
  if(preview)fs.writeFileSync(preview+'/'+String(j).padStart(2,'0')+'.jpg',cv.toBuffer('image/jpeg',93));
  else if(!process.stdout.write(cv.toBuffer('image/jpeg',92)))await once(process.stdout,'drain')
 }
}
main().catch(e=>{console.error(e);process.exitCode=1});
