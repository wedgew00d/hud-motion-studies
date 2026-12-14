"""Three synchronized 32-second stems for the lounge, the archive and the reunion."""
import numpy as np
import subprocess
from pathlib import Path
R=32000
L=32*R
root=Path(__file__).resolve().parents[1]/'audio'
def f(n):return 440*2**((n-69)/12)
def note(a,n,start,d,level,pan,kind):
 t=np.arange(round(d*R))/R
 w=2*np.pi*f(n)*t
 if kind=='pad':
  e=np.sin(np.pi*t/d)**1.75
  y=(.41*np.sin(w)+.34*np.sin(w*1.0019)+.26*np.sin(w*.9984)+.12*np.sin(w*2.002))*e
 elif kind=='keys':
  e=np.minimum(1,t/.006)*np.exp(-t*1.34)*np.clip((d-t)*3,0,1)
  y=(np.sin(w)+.42*np.sin(2.001*w)*np.exp(-t*2)+.22*np.sin(3.003*w)*np.exp(-t*3)+.14*np.sin(5.008*w)*np.exp(-t*4))*e
 elif kind=='pulse':y=np.sin(w-1.9*np.exp(-30*t))*np.minimum(1,t/.015)*np.exp(-6*t)*np.clip((d-t)*16,0,1)
 else:y=(np.sin(w)+.18*np.sin(2.42*w))*np.minimum(1,t/.004)*np.exp(-t*2.34)*np.clip((d-t)*3,0,1)
 j=(np.arange(len(t))+round(start*R))%L
 a[j]+=y[:,None]*level*np.sqrt(np.array([1-pan,1+pan]))
chords=[[38,45,53,60,64],[34,41,53,57,62],[41,48,55,60,64],[36,43,52,57,62],[38,45,53,60,64],[34,41,53,60,62],[43,50,58,62,65],[36,43,55,60,64]]
melody=[[76,77,72,69],[69,72,74,65],[67,69,72,76],[74,72,67,64],[76,77,81,72],[74,72,69,65],[67,69,70,74],[72,67,64,67]]
for layer,file in enumerate(['table','echo','home']):
 a=np.zeros((L,2))
 for j,chord in enumerate(chords):
  start=j*4
  for i,n in enumerate(chord):
   note(a,n,start-1+.067*i,6.3,[.13,.08,.064,.045,.04][i],.53*(-1)**i,'pad')
  if layer==1:
   for i in range(4):
    note(a,chord[0]-5,start+i,1,.12,0,'pulse')
    note(a,chord[1],start+i+.41,.8,.045,-.4,'pulse')
   for i in [0,2]:note(a,chord[3]+12,start+i,3,.034,.5*(-1 if i else 1),'bell')
  else:
   for i,b in enumerate([.01,.75,1.47,2.04,2.81,3.48]):
    if i%3==2 and layer==0:continue
    note(a,chord[[0,2,1,3,2,4][i]],start+b,4,.073 if i else .115,-.34,'keys')
   for i,b in enumerate([.08,1.1,1.64,3.02]):
    if layer==0 and (j%2==1 and i==1 or i==2):continue
    note(a,melody[j][i],start+b,4,.068 if layer==0 else .099,.24,'keys')
   if layer==2 and j%2==0:
    for i in (0,.44):note(a,81 if i else 76,start+i,4,.038,.15,'bell')
 for dt,v in [(.187,.17),(.381,.13),(.59,.08),(.77,.063),(.885,.045)]:
  a+=np.roll(a[:,::-1],round(R*dt),axis=0)*v
 a=np.tanh(a*1.6)
 subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','pipe:0','-b:a','112k',str(root/(file+'.mp3'))],input=a.astype('<f4').tobytes(),check=True)
