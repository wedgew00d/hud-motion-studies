"""Reassemble the supplied AT-12 from its glTF resources, without re-encoding images."""
from pathlib import Path
import json
import struct
import sys

ASSETS = Path(__file__).resolve().parents[1] / 'assets'

def pad(data, fill):
    return data + fill * (-len(data) % 4)

def model():
    scene = json.loads((ASSETS / 'AT12.gltf').read_text(encoding='utf8'))
    buf = scene['buffers'][0]
    data = (ASSETS / buf.pop('uri')).read_bytes()
    for image in scene['images']:
        if 'uri' not in image:
            continue
        png = (ASSETS / image.pop('uri')).read_bytes()
        image['bufferView'] = len(scene['bufferViews'])
        data = pad(data, b'\0')
        scene['bufferViews'].append({'buffer': 0, 'byteOffset': len(data), 'byteLength': len(png)})
        data += png
    buf['byteLength'] = len(data)
    header = pad(json.dumps(scene, ensure_ascii=False, separators=(',', ':')).encode('utf8'), b' ')
    data = pad(data, b'\0')
    return (struct.pack('<4s4I', b'glTF', 2, 28 + len(header) + len(data), len(header), 0x4e4f534a)
            + header + struct.pack('<I4s', len(data), b'BIN\0') + data)

if __name__ == '__main__':
    output = Path(sys.argv[1]) if len(sys.argv) > 1 else ASSETS / 'AT12.glb'
    output.write_bytes(model())
