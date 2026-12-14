"""Build a portable document and optionally a split, static web release."""
import argparse,base64,json,shutil,html
from pathlib import Path
P=Path(__file__).resolve().parent
order='archive canvas rail interface index projector app'.split()
def build(out,split=False,link=''):
 out.parent.mkdir(exist_ok=True,parents=True)
 def asset(p):
  if split:
   rel=p.relative_to(P)
   target=out.parent/rel
   target.parent.mkdir(exist_ok=True,parents=True)
   if p.resolve()!=target.resolve():shutil.copyfile(p,target)
   return './'+rel.as_posix()
  return 'data:'+{'.mp3':'audio/mpeg','.webp':'image/webp','.woff':'font/woff'}[p.suffix]+';base64,'+base64.b64encode(p.read_bytes()).decode('ascii')
 css=[]
 for file,family,w in [('inter','Inter',700),('barlow-condensed','Barlow',700),('dm-mono','DM Mono',400)]:
  src=asset(P/'fonts'/(file+'.woff'))
  license=(P/'fonts'/(file+'-OFL.txt')).read_text(encoding='utf-8')
  css+=['/*\n'+license+'\n*/',f'@font-face{{font-family:"{family}";font-weight:{w};font-display:swap;src:url("{src}") format("woff")}}']
 files={p.stem:asset(p) for p in sorted((P/'art').glob('*.webp'))}
 files['music']=asset(P/'night.mp3')
 for sub in ('thumbs','cuts'):
  for path in sorted((P/sub).glob('*.webp')):files[path.stem]=asset(path)
 records=[item for group in ('plates','films') for item in json.loads((P/(group+'.json')).read_text(encoding='utf-8'))]
 assert all(item['id'] in files for item in records)
 js="'use strict';\nconst FILES="+json.dumps(files)+';\nconst RECORDS='+json.dumps(records,ensure_ascii=False)+';\n'+'\n'.join((P/'src'/(name+'.js')).read_text(encoding='utf-8') for name in order)
 page=(P/'shell.html').read_text(encoding='utf-8').replace('/*FONTS*/','\n'.join(css))
 extra=''
 if split:
  head,rest=page.split('<style>',1)
  style,tail=rest.split('</style>',1)
  (out.parent/'style.css').write_text(style,encoding='utf-8')
  (out.parent/'game.js').write_text(js,encoding='utf-8')
  page=(head+'<link rel="stylesheet" href="./style.css">'+tail).replace('<script>/*JS*/</script>','<script src="./game.js"></script>')
 else:
  if link:extra='<a href="'+html.escape(link,quote=True)+'" target="_blank" rel="noopener noreferrer">ブラウザ版を開く ↗</a>'
  assert '</script' not in js.lower()
  page=page.replace('/*JS*/',js)
 out.write_text(page.replace('<!--ALTERNATIVE-->',extra),encoding='utf-8')
 print(out,out.stat().st_size)
if __name__=='__main__':
 parser=argparse.ArgumentParser()
 parser.add_argument('--site',type=Path)
 parser.add_argument('--link',default='')
 parser.add_argument('--file',type=Path,default=P/'Afterimage-v020.html')
 args=parser.parse_args()
 build(args.file,False,args.link)
 if args.site:build(args.site/'index.html',True)
