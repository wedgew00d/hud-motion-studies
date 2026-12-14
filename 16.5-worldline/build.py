"""Build a standalone HTML or a folder of static assets. Python 3.9+."""
import argparse,base64,json,html,shutil
from pathlib import Path
P=Path(__file__).resolve().parent
order='graph story navigation towns lens paint scene hud reader draw app'.split()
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
 files={d:{p.stem:asset(p) for p in sorted((P/d).glob(glob))} for d,glob in [('art','*.webp'),('audio','*.mp3')]}
 js='(()=>{\nconst media='+json.dumps(files)+';\n'+'\n'.join((P/'src'/(k+'.js')).read_text(encoding='utf-8') for k in order)+'\n})();'
 if split:
  (out.parent/'game.js').write_text(js,encoding='utf-8')
  script='<script src="./game.js"></script>'
 else:
  script='<script>'+js.replace('</script','<\\/script')+'</script>'
 alt='<a target="_blank" rel="noopener" href="'+html.escape(link,quote=True)+'">ここで起動しない場合はブラウザで開く</a>' if link and link.startswith('https://') else '起動しない場合は保存してブラウザで開いてください'
 template=(P/'stage.html').read_text(encoding='utf-8')
 out.write_text(template.replace('__FONTS__','\n'.join(css)).replace('__LINK__',alt).replace('__SCRIPT__',script),encoding='utf-8')
if __name__=='__main__':
 parser=argparse.ArgumentParser()
 parser.add_argument('--site',type=Path)
 parser.add_argument('--file',type=Path)
 parser.add_argument('--link',default='')
 args=parser.parse_args()
 if args.site:build(args.site/'index.html',True)
 if args.file or not args.site:build(args.file or Path('Worldline-v011.html'),False,args.link)
