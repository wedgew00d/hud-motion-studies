"""Build a network-independent HTML, or a linked folder for hosting."""
from pathlib import Path
import base64,sys,json
root=Path(__file__).resolve().parent
def embed(f):
 mime={'.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.bin':'application/octet-stream','.ttf':'font/ttf'}[f.suffix]
 return 'data:'+mime+';base64,'+base64.b64encode(f.read_bytes()).decode('ascii')
def build(out,linked=False):
 fonts=[]
 for family,key,num in [('Barlow','barlow-condensed',700),('DM Mono','dm-mono',400)]:
  fonts+=['@font-face{font-family:"%s";font-weight:%d;src:url(%s)}'%(family,num,embed(root/'fonts'/(key+'.ttf'))),'/*\n'+(root/'fonts'/(key+'-OFL.txt')).read_text(encoding='utf8')+'\n*/']
 files={f.stem:(f.relative_to(root).as_posix() if linked and f.suffix!='.bin' else embed(f)) for folder in ['cast','data','audio','stills'] for f in sorted((root/folder).glob('*')) if f.suffix in {'.mp3','.bin','.jpg','.png'}}
 extra=''
 if linked:
  # Local file origins cannot pass adjacent PNGs to WebGL. Each script stays under 16 MiB.
  (root/'runtime').mkdir(exist_ok=True)
  for key in ('planet','region','local'):
   (root/'runtime'/(key+'.js')).write_text('FILES.'+key+'='+json.dumps(embed(root/files.pop(key)))+';',encoding='utf8')
   extra+='</script><script src="runtime/'+key+'.js"></script><script>'
 code='\n'.join((root/'src'/(key+'.js')).read_text(encoding='utf8') for key in ['motion','score','shaders','engine','hud','player','app'])
 out.write_text((root/'shell.html').read_text(encoding='utf8').replace('/* FONTS */','\n'.join(fonts)).replace('/* ASSETS */','const FILES='+json.dumps(files)+';'+extra).replace('/* SCRIPTS */',code),encoding='utf8')
if __name__=='__main__':
 if '--linked' in sys.argv:build(root/'index.html',True)
 else:build(Path(sys.argv[1]) if len(sys.argv)>1 else root/'Strategic-Theater-v010.html')
