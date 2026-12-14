import os,sys,json,time
from ctypes import *
from PIL import Image
os.environ['EGL_PLATFORM']='surfaceless'
e=CDLL('libEGL.so.1');g=CDLL('libGLESv2.so.2')
P=c_void_p;I=c_int;U=c_uint;F=c_float
def iv(*args):return (I*len(args))(*args)
def fv(args):return (F*len(args))(*args)
for n in ('eglGetDisplay','eglCreateContext','eglCreatePbufferSurface'):getattr(e,n).restype=P
w=int(os.getenv('W',1280));h=w*9//16
d=P(e.eglGetDisplay(None))
assert e.eglInitialize(d,None,None)
config=P();num=I()
assert e.eglChooseConfig(d,iv(0x3033,1,0x3040,64,0x3024,8,0x3023,8,0x3022,8,0x3038),byref(config),1,byref(num)) and num.value
ctx=P(e.eglCreateContext(d,config,None,iv(0x3098,3,0x3038)))
surf=P(e.eglCreatePbufferSurface(d,config,iv(0x3057,w,0x3056,h,0x3038)))
assert e.eglMakeCurrent(d,surf,surf,ctx)
g.glGetString.restype=c_char_p
print(g.glGetString(0x1F01))
args=json.load(open(os.path.join(sys.argv[1],'states.json')))
def program(pair):
 p=g.glCreateProgram()
 for stage,source in zip((35633,35632),pair):
  sh=g.glCreateShader(stage);s=c_char_p(source.encode());g.glShaderSource(sh,1,byref(s),None);g.glCompileShader(sh)
  buf=create_string_buffer(1500);g.glGetShaderInfoLog(sh,1500,None,buf)
  if buf.value: print(buf.value)
  g.glAttachShader(p,sh)
 g.glLinkProgram(p);g.glGetProgramInfoLog(p,1500,None,buf)
 if buf.value:print(buf.value)
 return p
progs=list(map(program,args['sh']))
def gen(name):
 n=U();getattr(g,'glGen'+name)(1,byref(n));return n.value
vao=gen('VertexArrays');g.glBindVertexArray(vao)
def buffer(v,layout,stride,div):
 g.glBindBuffer(34962,gen('Buffers'));g.glBufferData(34962,len(v),v,35044)
 for num,k,off in layout:
  g.glEnableVertexAttribArray(num);g.glVertexAttribPointer(num,k,5126,0,stride*4,P(off*4));g.glVertexAttribDivisor(num,div)
buffer(bytes(fv(args['box'])),[(0,3,0),(1,3,3),(2,2,6)],8,0)
box=open('atlas/harbor.bin','rb').read()
buffer(box,[(3,4,0),(4,2,4)],6,1)
g.glBindVertexArray(0)
def texture(i,w,h,pix):
 g.glActiveTexture(33984+i);n=gen('Textures');g.glBindTexture(3553,n)
 g.glTexImage2D(3553,0,32856,w,h,0,6408,5121,pix)
 for x in [10242,10243]:g.glTexParameteri(3553,x,33071)
 g.glTexParameteri(3553,10241,9987);g.glTexParameteri(3553,10240,9729)
 g.glGenerateMipmap(3553);return n
for i,n in enumerate(['planet','region','local']):
 im=Image.open('atlas/'+n+'.png').convert('RGBA');texture(i,*im.size,im.tobytes())
n=texture(3,w,h,None);fb=gen('Framebuffers');g.glBindFramebuffer(36160,fb);g.glFramebufferTexture2D(36160,36064,3553,n,0)
z=gen('Renderbuffers');g.glBindRenderbuffer(36161,z);g.glRenderbufferStorage(36161,33190,w,h);g.glFramebufferRenderbuffer(36160,36096,36161,z)
assert g.glCheckFramebufferStatus(36160)==36053
pix=create_string_buffer(w*h*4)
def use(i):
 p=progs[i];g.glUseProgram(p)
 def loc(key):return g.glGetUniformLocation(p,key.encode())
 for k,v in {'T':s['t'],'D':s['d'],'front':s['front'],'rise':s['city'],'storm':s['swell']*s['danger'],'glow':s['glow'],'grids':1,'post':1,'relief':1,'echo':1}.items():g.glUniform1f(loc(k),F(v))
 for k in ['rt','up','eye','cam']:g.glUniform3fv(loc(k),1,fv(s[k]))
 for j,k in enumerate(['world','bay','harbor','pic']):g.glUniform1i(loc(k),j)
 g.glUniform2f(loc('at'),F(s['px']),F(s['py']))
start=time.time()
for j,i in enumerate(map(int,sys.argv[2:]) if len(sys.argv)>2 else range(len(args['states']))):
 s=args['states'][i]
 g.glBindFramebuffer(36160,fb);g.glClear(256);use(0);g.glDrawArrays(4,0,3)
 if s['city']>.001:
  use(1);g.glBindVertexArray(vao);g.glEnable(2929);g.glDrawArraysInstanced(4,0,36,len(box)//24);g.glDisable(2929);g.glBindVertexArray(0)
 g.glBindFramebuffer(36160,0);g.glGenerateMipmap(3553);use(2);g.glDrawArrays(4,0,3)
 g.glReadPixels(0,0,w,h,6408,5121,pix);assert not g.glGetError()
 im=Image.frombytes('RGBA',(w,h),pix.raw,'raw','RGBA',0,-1).convert('RGB')
 im.save(os.path.join(sys.argv[1],'%04d.jpg'%i),quality=93,subsampling=0)
 if j%15==0 or len(sys.argv)>2:print(i,round(time.time()-start,2),flush=True)
