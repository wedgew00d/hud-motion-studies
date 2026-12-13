// Optional regeneration of sound.mp3. Run with Node.js and FFmpeg installed.
const fs=require('node:fs'),path=require('node:path'),child=require('node:child_process');
const code=['motion','score','audio'].map(f=>fs.readFileSync(path.join(__dirname,f==='motion'?'../shared':'src',f+'.js'),'utf8')).join('\n');
const {L,R,hz}=Function(code+';return soundtrack()')();
const pcm=Buffer.alloc(L.length*4);
for(let i=0;i<L.length;i++){
  pcm.writeInt16LE(Math.round(32767*L[i]),4*i);
  pcm.writeInt16LE(Math.round(32767*R[i]),4*i+2);
}
process.env.PCM&&fs.writeFileSync(process.env.PCM,pcm);
child.execFileSync('ffmpeg',['-loglevel','error','-y','-f','s16le','-ar',String(hz),'-ac','2','-i','pipe:0','-af','volume=1','-b:a','192k',path.join(__dirname,'sound.mp3')],{input:pcm});
