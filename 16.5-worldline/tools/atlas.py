"""Procedural relief, shelf contours, roads and illuminated cities for an imaginary strait."""
import numpy as np
from scipy.ndimage import map_coordinates,gaussian_filter,distance_transform_edt
from PIL import Image
from pathlib import Path
import json
out=Path(__file__).resolve().parent.parent
w,h=3600,2400
x=(np.arange(w,dtype='f')-w/2)[None,:]/1.2
y=(np.arange(h,dtype='f')-h/2)[:,None]/1.2
rng=np.random.default_rng(9842)
def noise(k):
 return map_coordinates(rng.standard_normal((256,256),dtype='f'),np.broadcast_arrays(y/k,x/k),order=1,mode='grid-wrap')
def fb(k,count,fall=.58):
 return sum(noise(k/(2**i))*fall**i for i in range(count))
def sat(v):return np.clip(v,0,1)
def smooth(v):
 u=sat(v);return u*u*(3-2*u)
def bell(d,r):return np.exp(-(d/r)**2)
u=x+fb(75,7)*17
v=y+fb(63,7)*16
def ell(a,b,i,j,t=0):
 co,si=np.cos(t),np.sin(t)
 return (1-np.hypot(((u-a)*co+(v-b)*si)/i,((v-b)*co-(u-a)*si)/j))*min(i,j)
d=(-v-350+100*np.sin(u*.007)+85*np.cos(u*.003)+np.sin(u*.02)*45)+fb(125,7)*48
d=np.maximum(d,-u-746+40*np.sin(v*.01)+fb(104,6)*58)
d=np.maximum(d,v-493+105*np.sin(u*.008)+fb(127,7)*63)
for args in [(-692,226,241,155,.42),(-530,261,152,57,.52),(-431,206,59,29,-.41),(-445,-196,165,108,.2),(-335,-98,118,67,-.44),(-325,80,37,21),(-207,-174,102,61),(-192,-53,66,36,.81),(-111,323,247,74,-.53),(-58,195,83,37,.4),(67,88,83,32,.6),(204,186,111,55,.52),(284,54,84,59,-.37),(132,-245,177,91,.25),(285,-269,149,49,.59),(446,-116,111,83,-.13),(556,-59,60,98,.58),(772,35,155,92,-.8),(477,281,160,65,-.52),(759,440,240,173),(1078,-132,319,219)]:
 d=np.maximum(d,ell(*args))
d+=fb(19,5)*6
del u,v
land=d>0
shore=(distance_transform_edt(land)-distance_transform_edt(~land)).astype('f')
rough=fb(47,7)
z=(fb(168,8,.62)*.55+rough*.21+2.3)*smooth(d*.013)*land
du,dv=np.gradient(z)
shade=sat(.48+du*3.1-dv*4.3)
cont=bell(np.sin(z*9),.19)*smooth(d/9)
ocean=~land
grain=rng.random(d.shape,dtype='f')
dots=land*((np.remainder(x,3.75)<1)*(np.remainder(y,3.75)<1))
city=land*sat((fb(108,5)+.14)*1.3)*np.exp(-abs(shore-22)/80)
a,b=x*.83+y*.51,y*.83-x*.51
roads=((a%15<1.1)|(b%8<1))*.49+((a%61<1.3)|(b%49<1.1))*.49
urban=city*(roads*(grain*.7+.3)+1.45*grain**13)
pink=smooth((x-y*.65+noise(129)*30-105)/112)*smooth((146-y+.21*x)/185)
rim=bell(shore,1.65)*1.64+bell(shore,5)*.24+bell(shore,17)*.24+bell(shore,48)*.13
bands=(bell(shore+7,1)+bell(shore+15,1.2)*.52+bell(shore+34,1.1)*.31+bell(shore+57,1.05)*.13)
base=(shade**2*.42+.081+cont*.16+dots*.29+z*.015)*land+ocean*sat(.14+rough*.04)*.28
wtr=fb(207,5)
base+=bell(shore+118,125)*ocean*(.053+.022*wtr)
energy=base+rim+bands*.52
pic=np.empty((h,w,3),'uint8')
for i,(c1,c2,high,hot) in enumerate(zip([37,124,184],[201,35,94],[188,219,238],[255,171,210])):
 layer=(c1+(c2-c1)*pink)*energy+((high+(hot-high)*pink)*urban)
 layer+=land*grain**5*18+np.array([2.3,4.5,13.5])[i]+[2,2.4,5][i]*wtr
 layer+=bell(shore,1.4)*[100,72,50][i]
 pic[:,:,i]=np.clip(layer,0,255)
Image.fromarray(pic).save(out/'art/chart.webp',quality=94,method=5)
# Distributed windows at the waterfront. A fixed source seed keeps LOD changes stable.
bins=np.argwhere(city>.59)
centers=[]
for j in rng.choice(len(bins),size=8000,replace=False):
 py,px=bins[j]
 u,v=round((px-w/2)/1.2),round((py-h/2)/1.2)
 if abs(u)>887 or abs(v)>622 or any((u-a)**2+(v-b)**2<62**2 for a,b,t in centers):continue
 centers.append([u,v,int(pink[py,px]>.5)])
 if len(centers)>=83:break
(out/'src/towns.js').write_text('const Ports='+json.dumps(centers,separators=(',',':'))+';\n')
print(len(centers),'districts')
