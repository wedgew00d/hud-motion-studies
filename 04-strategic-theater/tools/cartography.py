"""Offline elevation, coastline and street tables for a fictional planet. Positive y is north."""
import numpy as np, zlib, struct, pathlib, math
from scipy.ndimage import map_coordinates, distance_transform_edt,gaussian_filter
root=pathlib.Path(__file__).resolve().parents[1]/'data'
R=1800
def png(path,d):
 h,w,_=d.shape
 def part(t,p):
  return struct.pack('>I',len(p))+t+p+struct.pack('>I',zlib.crc32(t+p))
 path.write_bytes(b'\x89PNG\r\n\x1a\n'+part(b'IHDR',struct.pack('>2I5B',w,h,8,2,0,0,0))+part(b'IDAT',zlib.compress(b''.join(b'\0'+row.tobytes() for row in d),6))+part(b'IEND',b''))
def sat(x):return np.clip(x,0,1)
def sm(x):
 x=sat(x);return x*x*(3-2*x)
def E(x,y,u,v,a,b,r=0):
 c,s=np.cos(r),np.sin(r)
 return (1-np.hypot((c*(x-u)+s*(y-v))/a,(-s*(x-u)+c*(y-v))/b))*min(a,b)
def noise(x,y,scale,seed):
 # Sample world-space lattice noise consistently at each map scale.
 q=np.random.default_rng(seed).standard_normal((256,256),dtype='f')
 return map_coordinates(q,[y/scale+127,x/scale+127],order=1,mode='grid-wrap')
def fields(x,y,px):
 n=lambda f,s:noise(x,y,f,s)
 def fb(f,drop,levels,seed):return sum(n(f*.5**k,seed+k)*drop**k for k in range(levels) if f*.5**k>px*.55)
 d=np.hypot(x,y)
 deep=fb(1650,.56,11,311)*770-55 + 235*np.sin(x/884-y/1250)-90
 # Shelf, straits, offshore islands and an inner harbour.
 xx=x+fb(33,.54,11,14)*9*sm(d/35)
 yy=y+fb(39,.52,11,38)*6*sm(d/43)
 coast=yy-18-15*np.sin(xx*.037)+20*np.cos(xx*.06)+23*np.sin(xx*.012)-8*np.cos(xx*.16)
 for args in [(-102,-11,58,25,-.48),(-66,-32,27,11,-.35),(-40,-46,16,5,-.69),(-27,-57,9,5,-.67),(72,-42,43,12,.55),(106,-19,26,9,.54),(47,-69,18,9,.75),(-12,-95,64,14,.24),(165,44,38,22,-1),(-177,79,73,36,.34),(1,18,12,23,-.34),(-23,6,13,11,.4),(27,1,10,24,.58)]:
  coast=np.maximum(coast,E(xx,yy,*args))
 shelf=coast+fb(9,.61,10,119)*3.6
 # A planned port on a reclaimed peninsula, quays and wavebreaks.
 dock=y-1.42-1.02*np.sin(.8*x)-.63*np.cos(1.7*x)+.33*fb(1.3,.5,7,227) if px<.8 else y-1
 if px<.8:
  def box(a,b,c,e):return np.minimum(c-np.abs(x-a),e-np.abs(y-b))
  for q in [(-.2,2.02,1.06,1.6),(0,.21,.66,.62),(-2.3,1.14,.83,1.48),(-3.4,.38,.46,1.11),(2.04,2.6,.68,2.2),(3.4,2.9,.86,1.97),(2.61,-2.1,1.48,.41),(-3.2,-1.91,1.19,.33),(-4.8,-2.55,.56,.63)]:
   dock=np.maximum(dock,box(*q))
  for j in range(6):dock=np.maximum(dock,box(1.48+.42*j,.59,.119,.7+.11*j))
  dock=np.maximum(dock,E(x,y,-6,1,2.2,3.6,.44)+fb(.55,.54,5,68)*.3)
  dock=np.maximum(dock,E(x,y,7,-4,3.3,1.6,.83)+fb(.95,.57,5,84)*.45)
  for k in range(8):dock=np.maximum(dock,box(-2.98+.37*k,-.04,.105,.57))
  dock=np.minimum(dock,np.abs(x-(1.16+.42*np.sin(1.32*y)+y*.42))-.14-.05*np.cos(y))
 shelf=dock+(shelf-dock)*sm((d-7)/9)
 land=shelf+(deep-shelf)*sm((d-172)/250)
 # Ridge field, erosional folds and lighting.
 if px>1:
  land=deep+(shelf-deep)*(1-sm((d-172)/250))
  # Close longitude seam at the back of the sphere.
  rim=sm((np.abs(x)-R*2.76)/620)
  land=land*(1-rim)-600*rim
 terrain=fb(max(px*28,11),.57,7,557)
 ridge=1-np.abs(np.sin(terrain*1.89+n(max(px*77,30),817)))
 z=sat(.32+terrain*.19+ridge*.28)*(1-np.exp(-np.abs(land)*.058/(px**.54+.1)))
 z+=.017*n(max(px*2,.03),512)
 return land,z
def build(key,w,h,size):
 print('Generating',key,flush=True)
 px=size/w
 Z=np.empty((h,w),'f');land=Z.copy()
 for a in range(0,h,128):
  x,y=np.meshgrid((np.arange(w,dtype='f')+.5-w/2)*px,(np.arange(a,min(a+128,h),dtype='f')+.5-h/2)*px)
  land[a:a+128],Z[a:a+128]=fields(x,y,px)
 inside=land>0
 signed=distance_transform_edt(inside)-distance_transform_edt(~inside)
 signed=(signed-np.sign(signed)*.5).astype('f')
 dy,dx=np.gradient(gaussian_filter(Z,.63)*29)
 shade=np.clip((.55+dx*.51-dy*.75)/np.sqrt(1+dx**2+dy**2)*.53+.36,0,1)
 shade=np.where(inside,shade,shade*.52)
 # B holds relief light with sparse high-luminance settlements.
 rng=np.random.default_rng(470)
 density=gaussian_filter(rng.random((h,w),dtype='f'),12)
 city=((density-.495)*42>rng.random((h,w)))&inside&(signed<29)&(Z<.34)&(rng.random((h,w))<.13)
 shade=np.where(city,1,shade*.875)
 data=np.stack([sat(.5+signed/72),sat(Z),sat(shade)],axis=2)
 png(root/(key+'.png'),np.round(data*255).astype('uint8'))
 if key=='local':
  rng=np.random.default_rng(71);out=[]
  # Per-instance records x, y, width, depth, height, facade index.
  def lot(x,y,a,b,t,k):
   if x*x+y*y<.16:return
   ix=int((x/px)+w/2);iy=int((y/px)+h/2)
   if signed[iy,ix]*px<max(a,b)*.53+.025:return
   out.extend([x,y,a,b,t,k])
  for j in range(-19,45):
   for i in range(-45,45):
    x=i*.263+(.055 if i%6<3 else 0)
    y=j*.24+(.038 if j%5==0 else 0)
    ix=int((x/px)+w/2);iy=int((y/px)+h/2)
    if not inside[iy,ix]:continue
    den=min(1,.33+.61*np.exp(-.085*((x+.85)**2+(y-1.5)**2))+.41*np.exp(-.51*((x-3)**2+(y-1.7)**2)))
    if rng.random()>den+.13:continue
    a=min(.17,rng.uniform(.084,.19));b=rng.uniform(.086,.19)
    height=(.045+rng.random()**2.7*.79)*den**2.5+.027
    if i%6==2:a*=.68
    if j%5==0:b*=.76
    if rng.random()<.37:
     lot(x-a*.26,y,a*.44,b,height,rng.random())
     lot(x+a*.26,y,a*.44,b,height*.59,rng.random())
    else:lot(x,y,a,b,height,rng.random())
  for j,(x,y,a,b,z) in enumerate([(0,0,.48,.48,.15),(0,0,.31,.31,.55),(0,0,.185,.185,1.24),(0,0,.069,.069,1.65),(0,0,.018,.018,1.92)]):out.extend([x,y,a,b,z,1.31+j*.1])
  print('Instances',len(out)//6,flush=True)
  (root/'harbor.bin').write_bytes(np.asarray(out,dtype='<f').tobytes())
if __name__=='__main__':
 for args in [('local',1536,1536,38.4),('region',2048,2048,540),('planet',2048,1024,R*2*np.pi)]:build(*args)
