"""Assemble FIRST CONTACT. Python standard library only."""
from pathlib import Path
import sys,base64,json
base=Path(__file__).resolve().parent
def encode(p):
 mime={'.png':'image/png','.bin':'application/octet-stream','.mp3':'audio/mpeg','.ttf':'font/ttf'}[p.suffix]
 return 'data:'+mime+';base64,'+base64.b64encode(p.read_bytes()).decode('ascii')
def make(out,linked):
 css=[]
 for key,name,w in [('barlow-condensed','Barlow',700),('dm-mono','DM Mono',400),('bebas','Bebas',400)]:
  p=base/'fonts'/key
  css+=['/*\n'+p.with_name(key+'-OFL.txt').read_text().strip()+'\n*/',f'@font-face{{font-family:"{name}";font-weight:{w};src:url({encode(p.with_suffix(".ttf"))})}}']
 files={p.stem:(p.relative_to(base).as_posix() if linked and p.suffix!='.bin' else encode(p)) for k in ['art','audio'] for p in sorted((base/k).glob('*')) if p.suffix in {'.mp3','.bin','.png'}}
 src='\n'.join((base/'src'/f'{key}.js').read_text(encoding='utf8') for key in ['director','scene','type','orbit','finale','app'])
 out.write_text((base/'shell.html').read_text(encoding='utf8').replace('/*FONTS*/','\n'.join(css)).replace('/*JS*/','const FILES='+json.dumps(files)+';\n'+src),encoding='utf8')
if __name__=='__main__':
 linked='--linked' in sys.argv
 make(base/'index.html' if linked else (Path(sys.argv[1]) if len(sys.argv)>1 else base/'First-Contact-v010.html'),linked)
