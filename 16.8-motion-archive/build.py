"""Build a standalone HTML or a folder of static assets. Python 3.9+."""
import argparse,base64,json,html,shutil
from pathlib import Path
P=Path(__file__).resolve().parent
order='motion whale sea frame library state score contact aster/score aster/stage aster/cut aster/lens aster/core aster/collection theater/score theater/shaders theater/engine theater/hud theater/map painter'.split()
def build(out,split=False,link=''):
 out.parent.mkdir(exist_ok=True,parents=True)
 def asset(p):
  if split:
   rel=p.relative_to(P)
   target=out.parent/rel
   target.parent.mkdir(exist_ok=True,parents=True)
   if p.resolve()!=target.resolve():shutil.copyfile(p,target)
   return './'+rel.as_posix()
  return 'data:'+{'.png':'image/png','.jpg':'image/jpeg','.mp4':'video/mp4','.mp3':'audio/mpeg','.webp':'image/webp','.woff':'font/woff'}[p.suffix]+';base64,'+base64.b64encode(p.read_bytes()).decode('ascii')
 css=[]
 for file,family,w in [('inter','Inter',700),('barlow-condensed','Barlow',700),('dm-mono','DM Mono',400),('bebas','Bebas',400)]:
  ext='ttf' if file=='bebas' else 'woff'
  fmt='truetype' if ext=='ttf' else 'woff'
  src='data:font/'+ext+';base64,'+base64.b64encode((P/'fonts'/(file+'.'+ext)).read_bytes()).decode('ascii')
  license=(P/'fonts'/(file+'-OFL.txt')).read_text(encoding='utf-8')
  css+=['/*\n'+license+'\n*/',f'@font-face{{font-family:"{family}";font-weight:{w};font-display:swap;src:url("{src}") format("{fmt}")}}']
 def read(file):
  text=(P/file).read_text(encoding='utf-8')
  if file=='src/theater/map.js':
   text=text.replace('__BLOCKS__',base64.b64encode((P/'src/theater/harbor.bin').read_bytes()).decode('ascii'))
  return text
 files={d:{p.stem:asset(p) for p in sorted((P/d).iterdir()) if p.suffix in ['.mp3','.jpg','.png','.webp']} for d in ['art','audio','thumb','video']}
 parts=sorted((P/'video').glob('plates-*.bin'))
 if len(parts)!=2:raise ValueError('Missing plate sequence')
 files['video']['plates']=[asset(p) for p in parts] if split else 'data:video/mp4;base64,'+base64.b64encode(b''.join(p.read_bytes() for p in parts)).decode('ascii')
 template=read('stage.html')
 values={'FONTS':'\n'.join(css),'STYLE':read('style.css'),'ENGINE':'\n'.join(read('src/'+i+'.js') for i in order),'APP':read('src/peaks.js')+'\n'+read('src/icons.js')+'\n'+read('src/app.js'),'LINK':'<a target="_blank" rel="noopener" href="'+html.escape(link,quote=True)+'">ブラウザで開く</a>' if link and not split else ''}
 for k,v in values.items():
  if k in ['ENGINE','APP']:assert '</script>' not in v
  template=template.replace('__'+k+'__',v)
 # Write the media separately. Combining 70 MB of base64 with the Japanese UI
 # in each substitution would expand every intermediate copy to wide Unicode.
 before,after=template.split('__MEDIA__')
 with out.open('w',encoding='utf-8') as stream:
  stream.write(before)
  json.dump(files,stream,separators=(',',':'))
  stream.write(after)
if __name__=='__main__':
 parser=argparse.ArgumentParser()
 parser.add_argument('--site',type=Path)
 parser.add_argument('--file',type=Path)
 parser.add_argument('--link',default='')
 args=parser.parse_args()
 if args.site:build(args.site/'index.html',True)
 if args.file or not args.site:build(args.file or Path('Motion-Archive-v020.html'),False,args.link)
