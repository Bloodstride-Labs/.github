"""Loopback over stdio. Time only the same OpenCV clip pipeline as the field run."""
import json
from pathlib import Path
import sys
import time

import cv2
import numpy as np

cv2.setNumThreads(1)
folder = Path(sys.argv[1])
frames = list(np.fromfile(folder / 'gray.raw', dtype=np.uint8).reshape((-1,144,192)))
expected = json.loads((folder / 'clips.json').read_text())
assert len(frames) == 795


def clips():
    result = []
    last_hit = -1
    for i in range(1,len(frames)):
        change = cv2.absdiff(frames[i],frames[i-1])
        count = cv2.countNonZero(cv2.threshold(change,20,255,cv2.THRESH_BINARY)[1])
        if count < 675:
            continue
        start,end = max(0,i-3),min(len(frames),i+5)
        if result and start <= result[-1]["end"]+2:
            last = result[-1]
            if last_hit+1 != i:
                last["events"] += 1
            last["hits"] += 1
            last["end"] = end
            if count > last["peak"]:
                last.update(peak=count,peakFrame=i)
        else:
            result.append(dict(start=start,end=end,events=1,hits=1,peak=count,peakFrame=i))
        last_hit = i
    return result


print(json.dumps(dict(opencv=cv2.__version__,python=sys.version.split()[0])),flush=True)
for _ in sys.stdin:
    start = time.perf_counter_ns()
    result = clips()
    elapsed = time.perf_counter_ns()-start
    if result != expected:
        raise ValueError('Clip mismatch')
    print(elapsed/1e6,flush=True)
