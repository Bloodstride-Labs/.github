"""Make a local, independent reference for node bench.mjs. Inputs stay local."""
import bisect
import collections
import csv
from datetime import datetime
from decimal import Decimal
import hashlib
import io
import json
from pathlib import Path
import platform
import sys
import time

import cv2
import numpy as np

source = Path(sys.argv[1])
out = Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=False)
def save(name, value):
    (out / name).write_text(json.dumps(value, ensure_ascii=False, allow_nan=False), encoding="utf8")

inputs = {name: hashlib.sha256((source / name).read_bytes()).hexdigest()
          for name in ["events.csv", "events.ndjson", "traffic.avi"]}
text = (source / "events.csv").read_text(encoding="utf8")
rows = list(csv.DictReader(io.StringIO(text)))
if not rows or len(rows) > 10000:
    raise ValueError("Expected 1 to 10000 CSV records")
def stamp(row):
    return int(round(datetime.fromisoformat(row["time"].replace("Z","+00:00")).timestamp()*1000))
def hundredths(row):
    x = Decimal(row["mag"])*100
    if int(x)!=x:
        raise ValueError("Magnitude has more than two decimal places")
    return int(x)
data = [dict(id=r["id"], net=r["net"], time=stamp(r), mag=hundredths(r),
             status=r["status"], place=r["place"], nst=int(r["nst"]) if r["nst"] else None)
        for r in rows]
save("records.json",data)
(out/"events.csv").write_bytes((source/"events.csv").read_bytes())
(out/"events.ndjson").write_bytes((source/"events.ndjson").read_bytes())
points = [json.loads(line) for line in (source/"events.ndjson").read_text(encoding="utf8").splitlines() if line.strip()]
save("projected.json",[[p["id"], p["properties"]["time"], p["properties"]["mag"]] for p in points])

catalog = list(dict.fromkeys(r["place"] for r in data if r["place"]))
save("catalog.json",catalog)
groups = collections.defaultdict(list)
for i,r in enumerate(data):
    groups[r["net"]].append((r["time"],i))
for values in groups.values():
    values.sort()
targets=[]
for r in data:
    values=groups[r["net"]]
    t=r["time"]
    lo=bisect.bisect_left(values,(t,-1))-1
    hi=bisect.bisect_right(values,(t,len(data)))
    targets.append([values[lo][1] if lo>=0 and t-values[lo][0]<=3600000 else -1,
                    values[hi][1] if hi<len(values) and values[hi][0]-t<=1800000 else -1])
save("neighbors.json",targets)

ordered = sorted([r for r in data if r["nst"] is not None],key=lambda r:r["time"])
x=np.array([r["nst"] for r in ordered],dtype=np.float64)
y=np.array([r["mag"] for r in ordered],dtype=np.float64)
train=len(x)*4//5
a,b=np.linalg.lstsq(np.column_stack((x[:train],np.ones(train))),y[:train],rcond=None)[0]
diff=a*x[train:]+b-y[train:]
save("fit.json",dict(x=x.tolist(),y=y.tolist(),train=train,slope=a,intercept=b,
                     mae=np.mean(np.abs(diff)),rmse=np.sqrt(np.mean(diff**2)),bias=np.mean(diff)))
labels=list(dict.fromkeys(r["status"] for r in data))
matrix=[]
for key in list(dict.fromkeys(r["net"] for r in data))+["Total"]:
    line=[key]
    for label in labels+["Total"]:
        cell=[r["nst"] for r in data if (r["net"]==key or key=="Total") and
              (r["status"]==label or label=="Total") and r["nst"] is not None]
        line.append(sum(cell) if cell else None)
    matrix.append(line)
save("table.json",[["Group",*labels,"Total"],*matrix])

# Decode before timing. Compare motion and clip boundaries on identical bytes.
cv2.setNumThreads(1)
capture=cv2.VideoCapture(str(source/"traffic.avi"))
frames=[]
while True:
    ready,frame=capture.read()
    if not ready:break
    frames.append(cv2.resize(cv2.cvtColor(frame,cv2.COLOR_BGR2GRAY),(192,144),interpolation=cv2.INTER_AREA))
capture.release()
if len(frames)<2: raise RuntimeError("Video decode failed")
(out/"gray.raw").write_bytes(b"".join(frame.tobytes() for frame in frames))

def clips():
    last_hit=-1
    result=[]
    for i in range(1,len(frames)):
        change=cv2.absdiff(frames[i],frames[i-1])
        count=cv2.countNonZero(cv2.threshold(change,20,255,cv2.THRESH_BINARY)[1])
        if count<675:continue
        start,end=max(0,i-3),min(len(frames),i+5)
        if result and start<=result[-1]["end"]+2:
            last=result[-1]
            if last_hit+1!=i:last["events"]+=1
            last["hits"]+=1
            last["end"]=end
            if count>last["peak"]:
                last.update(peak=count,peakFrame=i)
        else:
            result.append(dict(start=start,end=end,events=1,hits=1,peak=count,peakFrame=i))
        last_hit=i
    return result
def csvcheck():
    return [(r["id"],hundredths(r)) for r in csv.DictReader(io.StringIO(text))]
def timing(fn):
    for _ in range(3):fn()
    samples=[]
    for _ in range(15):
        start=time.perf_counter_ns()
        result=fn()
        samples.append((time.perf_counter_ns()-start)/1e6)
    return result,samples
_,csv_ms=timing(csvcheck)
clips_out,cv_ms=timing(clips)
save("clips.json",clips_out)
save("reference.json",dict(inputs=inputs,python=platform.python_version(),opencv=cv2.__version__,
     numpy=np.__version__,csv_ms=csv_ms,cv_ms=cv_ms,frames=len(frames),clips=len(clips_out),
     csv_rows=len(rows),json_rows=len(points),places=len(catalog)))
print(len(rows),len(points),len(catalog),len(frames),len(clips_out))
