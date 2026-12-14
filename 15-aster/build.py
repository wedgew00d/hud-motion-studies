"""Pure static release: all chapters, cut assets, fonts and music in one location."""
import argparse,base64,json,shutil,html,hashlib
from pathlib import Path
P=Path(__file__).resolve().parent
order='episode player archive hub chronicle keeps scene shelf title chart album panel ports app'.split()
views={'cg':'archive canvas rail interface index projector app',
       'memory':'memory canvas shots theater gallery player app',
       'config':'model scene panel app'}
def build(out,split=False,link='',radio=False):
 out.parent.mkdir(exist_ok=True,parents=True)
 pool=[];seen={}
 def asset(p):
  data=p.read_bytes()
  if split:
   rel=p.relative_to(P)
   target=out.parent/rel
   target.parent.mkdir(exist_ok=True,parents=True)
   if p.resolve()!=target.resolve():shutil.copyfile(p,target)
   return './'+rel.as_posix()
  return 'data:'+{'.mp3':'audio/mpeg','.webp':'image/webp','.woff':'font/woff'}[p.suffix]+';base64,'+base64.b64encode(data).decode('ascii')
 def ref(p):
  key=hashlib.sha256(p.read_bytes()).hexdigest()
  if key not in seen:
   seen[key]=len(pool)
   pool.append(asset(p))
  return seen[key]
 def assets(folder):
  files={p.stem:ref(p) for sub in ['art','audio','thumbs','cuts'] for p in sorted((folder/sub).glob('*')) if p.suffix in ('.webp','.mp3')}
  for p in folder.glob('*.mp3'):files['music']=ref(p)
  return files
 def source(folder,modules):
  return '\n'.join((folder/'src'/(name+'.js')).read_text(encoding='utf-8') for name in modules)
 css=[]
 for file,family,w in [('inter','Inter',700),('barlow-condensed','Barlow',700),('dm-mono','DM Mono',400)]:
  src=asset(P/'fonts'/(file+'.woff'))
  license=(P/'fonts'/(file+'-OFL.txt')).read_text(encoding='utf-8')
  css+=['/*\n'+license+'\n*/',f'@font-face{{font-family:"{family}";font-weight:{w};font-display:swap;src:url("{src}") format("woff")}}']
 main=assets(P)
 modules=[]
 for key,names in views.items():
  folder=P/'modules'/key
  files=assets(folder)
  s=(folder/'shell.html').read_text(encoding='utf-8')
  style=s.split('<style>')[1].split('</style>')[0].replace(':root',':host').replace('body,html',':host').replace('body{',':host{')
  style+='\n:host{position:absolute;inset:0;padding:0}:host([hidden]){display:none!important}'
  fragment='<style>'+style+'</style>'+s.split('<body>')[1].split('<script>')[0].replace('<!--ALTERNATIVE-->','')
  data=''
  if key=='cg':
   records=[item for group in ('plates','films') for item in json.loads((folder/(group+'.json')).read_text(encoding='utf-8'))]
   assert all(item['id'] in files for item in records)
   data='const RECORDS='+json.dumps(records,ensure_ascii=False)+';\n'
  modules.append("chapters."+key+"=function(root,host,port){\nroot.innerHTML="+json.dumps(fragment,ensure_ascii=False)+";\nconst FILES=resources("+json.dumps(files)+");\n"+data+source(folder,names.split())+"\n};")
 js="'use strict';\nconst bank="+json.dumps(pool)+';\nconst resources=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,bank[v]]));\nconst FILES=resources('+json.dumps(main)+'),chapters={};\n'+'\n'.join(modules)+'\n'+source(P,(['radio']+order[1:]) if radio else order)
 page=(P/'shell.html').read_text(encoding='utf-8').replace('/*FONTS*/','\n'.join(css))
 if radio:
  js=js.replace("'aster.","'radio.").replace('aster:config','radio:config')
  page=page.replace('午前五時の忘れ物','夜明けの周波数')
 extra=''
 if split:
  head,rest=page.split('<style>',1)
  style,tail=rest.split('</style>',1)
  (out.parent/'style.css').write_text(style,encoding='utf-8')
  script='radio.js' if radio else 'game.js'
  (out.parent/script).write_text(js,encoding='utf-8')
  page=(head+'<link rel="stylesheet" href="./style.css">'+tail).replace('<script>/*JS*/</script>','<script src="./'+script+'"></script>')
 else:
  if link:extra='<a href="'+html.escape(link,quote=True)+'" target="_blank" rel="noopener noreferrer">ブラウザ版を開く</a>'
  assert '</script' not in js.lower()
  page=page.replace('/*JS*/',js)
 out.write_text(page.replace('<!--ALTERNATIVE-->',extra),encoding='utf-8')
 print(out,out.stat().st_size,'bytes,',len(pool),'assets')
if __name__=='__main__':
 parser=argparse.ArgumentParser()
 parser.add_argument('--site',type=Path)
 parser.add_argument('--link',default='')
 parser.add_argument('--file',type=Path,default=P/'Aster-v010.html')
 parser.add_argument('--radio',action='store_true',help='Standalone alternate episode')
 args=parser.parse_args()
 build(args.file,False,args.link,args.radio)
 if args.site:
  build(args.site/'index.html',True)
  build(args.site/'radio.html',True,radio=True)
