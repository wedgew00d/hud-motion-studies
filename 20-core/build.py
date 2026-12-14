"""Build portable and hosted editions with the same script and scenario data."""
import argparse,base64,json,shutil
from pathlib import Path
P=Path(__file__).resolve().parent
def read(name):return (P/name).read_text(encoding='utf-8')
def encoded(p):return base64.b64encode(p.read_bytes()).decode('ascii')
def build(out,linked):
 out.parent.mkdir(parents=True,exist_ok=True)
 def resource(p):
  if linked:
   d=out.parent/p.relative_to(P)
   d.parent.mkdir(parents=True,exist_ok=True)
   if p.resolve()!=d.resolve():shutil.copyfile(p,d)
   return './'+p.relative_to(P).as_posix()
  return 'data:'+{'.mp3':'audio/mpeg','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png'}[p.suffix]+';base64,'+encoded(p)
 data={folder:{p.stem:resource(p) for p in sorted((P/folder).iterdir()) if p.suffix in ('.mp3','.webp','.jpg','.png')} for folder in ['art','audio']}
 font=''
 for name,f,w in [('barlow-condensed','Barlow',700),('inter','Inter',700),('dm-mono','DM Mono',400)]:
  font+='/*\n'+read('fonts/'+name+'-OFL.txt')+'\n*/\n'
  font+='@font-face{font-family:"'+f+'";font-weight:'+str(w)+';font-display:swap;src:url("data:font/woff;base64,'+encoded(P/'fonts'/(name+'.woff'))+'") format("woff")}\n'
 data['books']=json.loads(read('scenarios.json'))
 data['works']=json.loads(read('works.json'))
 code='\n'.join(read('src/'+n+'.js') for n in ['graph','logic','stage','core','lens','app'])
 assert '</script>' not in code
 page=read('stage.html').replace('__CSS__',font+read('style.css')).replace('__MEDIA__',json.dumps(data,separators=(',',':')).replace('<',r'\u003c')).replace('__CODE__',code)
 out.write_text(page,encoding='utf-8')
if __name__=='__main__':
 a=argparse.ArgumentParser()
 a.add_argument('--site',type=Path)
 a.add_argument('--file',type=Path)
 o=a.parse_args()
 if o.site:build(o.site/'index.html',True)
 if o.file or not o.site:build(o.file or P/'Core-v010.html',False)
