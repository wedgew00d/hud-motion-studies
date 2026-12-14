"""Use Study 02's AT12.gltf and matching bin to refresh the local wireframe."""
from pathlib import Path
import json,struct,sys,math
root=Path(sys.argv[1]); out=Path(__file__).resolve().parents[1]
g=json.loads((root/'AT12.gltf').read_text()); raw=(root/'AT12.bin').read_bytes()
def read(i):
 a=g['accessors'][i];v=g['bufferViews'][a['bufferView']]
 fmt={5123:'H',5125:'I',5126:'fff'}[a['componentType']]
 off=v['byteOffset']+a.get('byteOffset',0)
 return list(struct.iter_unpack('<'+fmt,raw[off:off+a['count']*struct.calcsize(fmt)]))
allparts=[]
for j,m in enumerate(g['meshes']):
 verts=read(m['primitives'][0]['attributes']['POSITION'])
 if j==3:verts=[(x*.901,y+10.763,z*.933+.147) for x,y,z in verts]
 vs=[tuple(round(v*70) for v in p) for p in verts]
 edges=set()
 for prim in m['primitives']:
  ids=[k[0] for k in read(prim['indices'])]
  for i in range(0,len(ids),3):
   t=ids[i:i+3]
   for a,b in zip(t,t[1:]+t[:1]):
    u,v=sorted([vs[a],vs[b]])
    if math.dist(u,v)>6:edges.add((u,v))
 edges=sorted(edges,key=lambda edge:(-math.dist(*edge),edge))[:[840,980,1330,500,1050,1100,1140][j]]
 allparts.append([n for a,b in edges for p in (a,b) for n in p])
(out/'src'/'frame.js').write_text('const AT12='+json.dumps(allparts,separators=(',',':'))+';\n')
