"""Rebuild peak samples at four samples per frame from decoded source audio."""
import array, json, subprocess
from pathlib import Path
folder=Path(__file__).resolve().parents[1]
peaks={}
for path in sorted((folder/'audio').glob('*.mp3')):
    buf=subprocess.check_output(['ffmpeg','-v','error','-i',str(path),'-ac','1','-ar','9600','-f','s16le','-'])
    samples=array.array('h',buf)
    peaks[path.stem]=[max(map(abs,samples[n:n+100])) for n in range(0,len(samples),100)]
(folder/'src'/'peaks.js').write_text("const peaks="+json.dumps(peaks,separators=(',',':'))+";\n")
