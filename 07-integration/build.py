"""Build an offline HTML and/or the split HTTP version, using Python 3 only."""
from pathlib import Path
import argparse, base64, json, shutil, html
P=Path(__file__).resolve().parent
ORDER='motion score shaders engine orbit story opening overlay deck portrait utils console composite runtime app'.split()
MIME={'.mp3':'audio/mpeg','.woff':'font/woff','.webp':'image/webp','.png':'image/png','.bin':'application/octet-stream'}
def data(p):
 return 'data:'+MIME[p.suffix]+';base64,'+base64.b64encode(p.read_bytes()).decode('ascii')

def build(out, split, link=''):
 out.parent.mkdir(parents=True,exist_ok=True)
 def asset(p):
  if not split or p.suffix=='.bin':return data(p)
  rel=p.relative_to(P)
  tgt=out.parent/rel
  tgt.parent.mkdir(parents=True,exist_ok=True)
  if p.resolve()!=tgt.resolve():shutil.copyfile(p,tgt)
  return './'+rel.as_posix()
 css=[]
 for k,font,w in [('barlow-condensed','Barlow',700),('dm-mono','DM Mono',400)]:
  p=P/'fonts'/k
  css+=['/*\n'+p.with_name(k+'-OFL.txt').read_text().strip()+'\n*/',f'@font-face{{font-family:"{font}";font-weight:{w};font-display:swap;src:url("{asset(p.with_suffix(".woff"))}") format("woff")}}']
 dirs=['art','audio'] if split else ['compact','compact-audio']
 files={p.stem:asset(p) for d in dirs for p in sorted((P/d).glob('*')) if p.suffix in MIME}
 files['harbor']=data(P/'art/harbor.bin')
 js='const FILES='+json.dumps(files,separators=(',',':'))+';\n'+'\n'.join((P/'src'/(k+'.js')).read_text(encoding='utf8') for k in ORDER)
 body=(P/'shell.html').read_text(encoding='utf8').replace('/*FONTS*/','\n'.join(css))
 alt=''
 if split:
  head,rest=body.split('<style>',1)
  style,tail=rest.split('</style>',1)
  (out.parent/'style.css').write_text(style.rstrip()+'\n',encoding='utf8')
  (out.parent/'game.js').write_text(js,encoding='utf8')
  alt='<a href="./lite.html">軽量版で開く</a>'
  body=(head+'<link rel="stylesheet" href="./style.css">'+tail).replace('<script>/*JS*/</script>','<script src="./game.js"></script>')
 else:
  if link:alt='<a href="'+html.escape(link,quote=True)+'" target="_blank" rel="noopener noreferrer">ブラウザ版で開く</a>'
  assert '</script' not in js.lower()
  body=body.replace('/*JS*/',js)
 out.write_text(body.replace('<!--ALTERNATIVE-->',alt),encoding='utf8')
 print(out,out.stat().st_size)
if __name__=='__main__':
 a=argparse.ArgumentParser()
 a.add_argument('--site',type=Path)
 a.add_argument('--link',default='')
 a.add_argument('--file',type=Path,default=P/'Aster-Chat-v011.html')
 args=a.parse_args()
 build(args.file,False,args.link)
 if args.site:
  build(args.site/'index.html',True)
  build(args.site/'lite.html',False,'./index.html')
