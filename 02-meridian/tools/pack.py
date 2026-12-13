"""Flatten MERIDIAN's supplied GLB, preserving its authored materials and split seams."""
import numpy as np, struct,json,gzip,base64
from pathlib import Path
root=Path(__file__).resolve().parents[1]
from io import BytesIO
from export_glb import model
f=BytesIO(model())
assert f.read(4)==b'glTF'
f.seek(12);l=struct.unpack('<I',f.read(4))[0];f.read(4);j=json.loads(f.read(l));f.read(8);buf=f.read()
def view(i):
 v=j['bufferViews'][i];a=v.get('byteOffset',0);return buf[a:a+v['byteLength']]
def read(i):
 a=j['accessors'][i]
 return np.frombuffer(view(a['bufferView']),dtype={5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']],offset=a.get('byteOffset',0)).reshape(a['count'],-1)
def pack(b):return base64.b64encode(b).decode()
data={'textures':[pack(view(m['bufferView']))for m in j['images']],'palette':[]}
for m in j['materials']:
 p=m['pbrMetallicRoughness'];data['palette'].extend([*(np.array(p.get('baseColorFactor',[1,1,1]))[:3]**(1/2.2)).round(5).tolist(),p['metallicFactor']])
out=[]
for k,m in enumerate(j['meshes']):
 xyz=[]
 for part in m['primitives']:
  p,n,uv=[read(part['attributes'][a])for a in ['POSITION','NORMAL','TEXCOORD_0']]
  idx=read(part['indices']).reshape(-1,3)
  v=p[idx];xyz.append(v)
  if k==3:
   mat=np.array(j['nodes'][5]['matrix']).reshape(4,4)
   v=v@mat[:3,:3]+mat[3,:3];n=n@np.linalg.inv(mat[:3,:3]).T
  center=v.mean(axis=1);x,y,z=center.T
  # Zones use the gaps between the separate meshes in the original pose.
  if k<3:
   parent={}
   def find(v):
    a=parent.setdefault(v,v)
    if a!=v:parent[v]=find(a)
    return parent[v]
   ids=np.unique(v.reshape(-1,3),axis=0,return_inverse=True)[1].reshape(-1,3)
   for a,b,c in ids:
    parent[find(a)]=parent[find(b)]=find(c)
   _,cl=np.unique([find(a)for a in ids[:,0]],return_inverse=True)
   x,y,z=[(np.bincount(cl,w)/np.bincount(cl))[cl]for w in (x,y,z)]
  group=np.zeros(len(idx))
  if k==0: group=np.where(z<0,2,1)
  if k==1: group=np.where(y>8.4,3,5)+(x>0)
  if k==2: group=np.where(y>4.25,7,np.where(y>1.03,9,11))+(x>0)
  if k==3: group+=13
  # Edges shared in a single UV island form the fan diagonal. Keep the outer edges.
  e=np.stack([np.roll(idx,-1,axis=1),np.roll(idx,1,axis=1)],axis=-1)
  _,rev,cnt=np.unique(np.sort(e,axis=-1).reshape(-1,2),axis=0,return_counts=True,return_inverse=True)
  hide=(cnt[rev].reshape(-1,3)>1)
  bary=np.eye(3)[None,:,:]+hide[:,None,:]*2
  out.append(np.concatenate((v,n[idx],uv[idx],bary,np.repeat(np.stack([np.full(len(idx),part['material']),group],1)[:,None,:],3,axis=1)),axis=2))
 v=np.concatenate(xyz).reshape(-1,3)
 print(k,len(v)//3,v.min(0),v.max(0))
 for axis in [{2},{1},{1},set(),set(),set(),set()][k]:
  vals=np.unique(np.round(v[:,axis],3));print('gaps',[(round(float(a),3),round(float(b),3))for a,b in zip(vals,vals[1:])if b-a>.12])
a=np.concatenate(out).astype('<f4')
assert a.shape==(61250,3,13)
data['vertices']=pack(gzip.compress(a.tobytes(),compresslevel=4,mtime=0))
(root/'assets/pack.js').write_text('const AT12='+json.dumps(data,separators=(',',':'))+';')
