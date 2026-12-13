from pathlib import Path
from base64 import b64encode
import sys,json
root=Path(__file__).resolve().parent
def encode(p):return b64encode(p.read_bytes()).decode('ascii')
def build(out, standalone=True):
    fonts=[]
    for name,file,weight in [('Barlow','barlow-condensed',700),('DM Mono','dm-mono',400),('Inter','inter',700)]:
        fonts.append('@font-face{font-family:"%s";font-weight:%d;src:url(data:font/ttf;base64,%s)}'%(name,weight,encode(root/'fonts'/(file+'.ttf'))))
        fonts.append('/*\n'+(root/'fonts'/(file+'-OFL.txt')).read_text(encoding='utf8')+'\n*/')
    images = {
        f.stem: ('data:image/png;base64,' + encode(f)) if standalone else 'assets/' + f.name
        for f in sorted((root/'assets').glob('*.png'))
    }
    code='\n'.join((root/'src'/(n+'.js')).read_text(encoding='utf8')for n in ['motion','story','demo','paint','sound','app'])
    out.write_text((root/'shell.html').read_text(encoding='utf8').replace('/* FONTS */','\n'.join(fonts)).replace('/* DATA */','const FILES='+json.dumps(images)+';').replace('/* CODE */',code),encoding='utf8')
if __name__ == '__main__':
    if len(sys.argv) > 1:
        build(Path(sys.argv[1]))
    else:
        build(root/'index.html', standalone=False)
