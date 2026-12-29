"""Paired whole-video pass measurements. No device input or timed decoding."""
import sys
import hashlib
import json
import time
from pathlib import Path
import statistics as stats
import cv2
import numpy as np

sys.path.insert(0, str(Path(sys.argv[1]).resolve()/'framegate'))
import framegate as fg

source=Path(sys.argv[2]).resolve(strict=True)
if not source.is_file():raise ValueError('Supply a recording')
cv2.setNumThreads(1)
cv2.ocl.setUseOpenCL(False)
cap=cv2.VideoCapture(str(source))
frames=[]
while True:
    ret,frame=cap.read()
    if not ret:break
    frames.append(cv2.cvtColor(frame,cv2.COLOR_BGR2GRAY))
cap.release()
if len(frames)<2:raise ValueError('Too few frames')
pairs=list(zip(frames,frames[1:]))
threshold=20
diff=np.empty_like(frames[0])
mask=np.empty_like(diff)
out=np.empty(5,np.uint64)
def native():
    results=[]
    for a,b in pairs:
        row=fg.compare(a,b,threshold,out=out)
        results.append((row.count,row.rect))
    return results
def opencv():
    results=[]
    for a,b in pairs:
        cv2.absdiff(a,b,dst=diff)
        cv2.threshold(diff,threshold,255,cv2.THRESH_BINARY,dst=mask)
        results.append((cv2.countNonZero(mask),cv2.boundingRect(mask)))
    return results
expected=opencv()
for _ in range(3):
    assert native()==expected==opencv()
samples={'native':[],'opencv':[]}
for i in range(16):
    for fn in ((native,opencv) if i%2==0 else (opencv,native)):
        start=time.perf_counter_ns()
        result=fn()
        elapsed=time.perf_counter_ns()-start
        assert result==expected
        samples[fn.__name__].append(elapsed/1e6)
report=dict(framegate=fg.__version__,binding=fg.binding,backend=fg.backend,opencv=cv2.__version__,
            shape=frames[0].shape,pairs=len(pairs),threshold=threshold,ms=samples,
            sha256=hashlib.sha256(source.read_bytes()).hexdigest())
Path(sys.argv[3]).write_text(json.dumps(report,indent=2)+'\n',encoding='utf8')
print(fg.binding,fg.backend,len(pairs),[(name,stats.median(times)) for name,times in samples.items()])
