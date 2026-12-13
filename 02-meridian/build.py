"""Assemble the self-contained offline study. Requires Python 3 and NumPy to repack the GLB."""
from pathlib import Path
import base64,sys,json,subprocess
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
    js='\n'.join(((SHARED if name in ('motion','contact') else ROOT/'src')/(name+'.js')).read_text(encoding='utf8') for name in ['motion','score','surface','renderer','stills','hud','viewer'])
    cached=ROOT/'assets/pack.js'
    if not cached.is_file() or any(p.stat().st_mtime_ns>cached.stat().st_mtime_ns for p in (ROOT/'tools/pack.py', ROOT/'tools/export_glb.py', ROOT/'assets/AT12.gltf', ROOT/'assets/AT12.bin', ROOT/'assets/ORM.png', ROOT/'assets/Enamel.png')):
        subprocess.check_call([sys.executable,str(ROOT/'tools/pack.py')])
    js=(ROOT/'assets/pack.js').read_text()+'\nconst PLATES='+json.dumps([data('assets/plate%d.jpg'%k)for k in range(6)])+';\n'+js
    html=html.replace('/* FONTS */','\n'.join(fonts)).replace('/* SCRIPTS */',js).replace('@@AUDIO@@',data('sound.mp3'))
    if output:
        Path(output).write_text(html,encoding='utf8')
        return
    # Local file URLs can load sibling classic scripts consistently in WebGL browsers.
    tags=[]
    for name in ('ORM','Enamel'):
        uri=json.dumps(data('assets/'+name+'.png'))
        path='runtime/'+name+'.js'
        var='AT12_'+name
        (ROOT/path).parent.mkdir(exist_ok=True)
        (ROOT/path).write_text('const '+var+'='+uri+';\n',encoding='utf8')
        tags.append('<script src="'+path+'"></script>')
        html=html.replace(uri,var,1)
    html=html.replace('<script>', '\n'.join(tags)+'\n<script>',1)
    (ROOT/'index.html').write_text(html,encoding='utf8')
if __name__=='__main__':
    build(sys.argv[1] if len(sys.argv)>1 else None)
