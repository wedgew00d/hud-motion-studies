"""Run with Python 3.9 or later. No dependency or network is needed."""
import base64, html, json, argparse, shutil
from pathlib import Path
P=Path(__file__).resolve().parent
def text(path):return (P/path).read_text(encoding="utf-8")
def data(p,mime):return 'data:'+mime+';base64,'+base64.b64encode(p.read_bytes()).decode('ascii')
def js(v):return json.dumps(v,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
def build(out,split=False):
 out.parent.mkdir(exist_ok=True,parents=True)
 def media(p):
  if split:
   dest=out.parent/p.relative_to(P)
   dest.parent.mkdir(exist_ok=True,parents=True)
   if p.resolve()!=dest.resolve():shutil.copyfile(p,dest)
   return './'+p.relative_to(P).as_posix()
  return data(p,'audio/mpeg' if p.suffix=='.mp3' else 'image/webp')
 assets={k:{p.stem:media(p) for p in sorted((P/k).iterdir()) if p.suffix in ['.webp','.mp3']} for k in ['art','audio']}
 font=''
 for name,f,w in [('barlow-condensed','Barlow',700),('inter','Inter',700),('dm-mono','DM Mono',400)]:
  font+='/*\n'+text('fonts/'+name+'-OFL.txt')+'\n*/\n'
  font+='@font-face{font-family:"'+f+'";font-weight:'+str(w)+';font-display:swap;src:url("'+data(P/'fonts'/(name+'.woff'),'font/woff')+'") format("woff")}\n'
 page=text('stage.html')
 for k,s in [('STYLE',font+text('style.css')+text('review.css')),('SEED',js(json.loads(text('scenarios.json')))),('MEDIA',js(assets)),('CODE','\n'.join(text('src/'+name+'.js').replace('/* REVIEW_DESK */',text('src/desk.js')) for name in ('graph','logic','review','ui','app')))]:
  assert k=='STYLE' or '</script>' not in s
  page=page.replace('__'+k+'__',s)
 out.write_text(page,encoding='utf-8')
if __name__=='__main__':
 a=argparse.ArgumentParser();a.add_argument('--site',type=Path);a.add_argument('--file',type=Path)
 o=a.parse_args()
 if o.site:build(o.site/'index.html',True)
 if o.file or not o.site:build(o.file or P/'Review-v010.html')
