"""Recreate the chart from Study 04's generated world data. Each byte pair is longitude, latitude."""
import struct,zlib,sys,random,math,pathlib
src=pathlib.Path(sys.argv[1]).read_bytes()
w,h=struct.unpack('>II',src[16:24])
off=src.index(b'IDAT')
img=zlib.decompress(src[off+4:off+4+int.from_bytes(src[off-4:off],'big')])
rand=random.Random(57)
out=bytearray()
for y in range(0,h,4):
 assert not img[y*(1+w*3)]
 for x in range(0,w,4):
  r,g,b=img[y*(w*3+1)+1+x*3:y*(w*3+1)+4+x*3]
  coast=112<r<144
  if not coast and (r<=127 or rand.random()>.24*math.cos(math.pi*(y/h-.5))):continue
  out+=struct.pack('<HHB',x,y,255 if coast else min(199,b))
(pathlib.Path(__file__).resolve().parents[1]/'art'/'chart.bin').write_bytes(out)
print(len(out)//5,'chart samples')
