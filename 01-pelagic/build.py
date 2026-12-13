"""Assemble the self-contained offline study. Python 3 only, no third-party packages."""
from pathlib import Path
import base64,sys
ROOT=Path(__file__).resolve().parent
SHARED=ROOT.parent/'shared'
def data(path):
    return base64.b64encode((ROOT / path).read_bytes()).decode('ascii')
def build(output):
    html=(ROOT/'shell.html').read_text(encoding='utf8')
    fonts=[]
    for name,file,weight in [('DM Mono','dm-mono',400),('Inter','inter',700),('Barlow','barlow-condensed',700)]:
        b64=data(SHARED / ('fonts/'+file+'.ttf'))
        fonts.append('@font-face{font-family:"%s";font-weight:%d;src:url(data:font/ttf;base64,%s) format("truetype")}'%(name,weight,b64))
        license=(SHARED/'fonts'/(file+'-OFL.txt')).read_text(encoding='utf8')
        fonts.append('/* '+file+'\n'+license+' */')
    js='\n'.join(((SHARED if name in ('motion','contact') else ROOT/'src')/(name+'.js')).read_text(encoding='utf8') for name in ['motion','score','geometry','sea','contact','hud','viewer'])
    html=html.replace('/* FONTS */','\n'.join(fonts)).replace('/* SCRIPTS */',js).replace('@@AUDIO@@',data('sound.mp3'))
    Path(output).write_text(html,encoding='utf8')
if __name__=='__main__':
    build(sys.argv[1] if len(sys.argv)>1 else ROOT/'index.html')
