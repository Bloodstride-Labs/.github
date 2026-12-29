# Replaying JSON projections and motion clips

December 29, 2026 · Windows x64 · Intel Core i5-13420H · Node.js 26.2.0 · Python 3.12.15 · OpenCV 5.1.0 · Blood 0.0.25

These measurements revisit two workloads in the [original field report](../README.md). The updated implementations had lower median times on both inputs. For JSON, the built-in implementation still won some rounds.

## Three rotating-order runs

Times are median milliseconds per complete pass. Throughput ratios divide the comparison median by the updated median. The last column counts rounds where the updated implementation took less time than the reference.

| Workload | Previous | Updated | Reference | vs previous | vs reference | Rounds ahead |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Jsonstride vs JSON.parse and stringify | 25.634 | 2.980 | 3.615 | 8.60× | 1.21× | 72/90 |
| Framegate vs OpenCV Python | 29.810 | 12.326 | 36.101 | 2.42× | 2.93× | 90/90 |

| Raw samples | Previous JSON | Updated JSON | Built-in | Previous clips | Updated clips | OpenCV |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [Run 1](run-1.json) | 14.125 | 1.769 | 2.202 | 27.836 | 11.586 | 34.174 |
| [Run 2](run-2.json) | 26.506 | 3.173 | 3.867 | 30.306 | 12.453 | 36.917 |
| [Run 3](run-3.json) | 26.868 | 3.305 | 3.664 | 31.060 | 12.646 | 37.073 |

Each run started a new Node process and a new Python helper. We warmed each implementation ten times and timed 30 rounds, rotating the starting position each round. Overall medians pool the 90 samples per implementation. Absolute timings varied with host load. Comparisons use measurements from the same experiment. They do not establish a general ranking or a guaranteed speedup.

### JSON projection

[Jsonstride #41](https://github.com/Bloodstride-Labs/jsonstride/pull/41) resolves simple sibling fields in one validated Blood traversal, uses vector string scans and reuses WebAssembly memory for streaming records. More complex plans, escaped strings and array traversal can fall back to the original cursor.

The input was 234 USGS records, 181,021 bytes. The reader selects an ID, timestamp and magnitude using six candidate paths. Every result was parsed and checked against the separate Python reference outside the timer. The built-in workflow starts from decoded text and includes splitting, parsing, picking fields and serializing. Jsonstride starts from bytes and also records source pointers. Both return the same values on this input. They can differ on explicit nulls, large integers and conflicting aliases. No claim is made about parsing alone.

### Motion clips

[Framegate #61](https://github.com/Bloodstride-Labs/framegate/pull/61) adds a packed grayscale SIMD count operation in Blood. It avoids computing bounding boxes and eliminates a redundant copy on complete frames. The general comparison path remains available for color, tiles and region queries.

Both implementations processed 795 grayscale frames at 192 × 144, using a strict pixel threshold of 20, 675 changed pixels per hit, three frames of pre-roll, four of post-roll and a two-frame merge gap. Every pass verified all 11 clips, including endpoints, hit counts and peak frames. OpenCV used one thread. The Node side includes creating and closing the streaming session. The Python helper times its own work, excluding the request over standard input. Decoding and resizing are excluded for both. The earlier full-resolution native bounding-box benchmark is a separate task.

## Original harness cross-check

The unmodified [field harness](../bench.mjs) was also run with the two updated modules and the other eight original projects. It used three warmups and 15 timed passes in separate runtime blocks. Median JSON projection took 3.448 ms versus 4.140 ms for the built-in workflow. Clip generation took 14.741 ms versus 45.280 ms for OpenCV. See the [Node samples](timing.json) and [Python samples](reference.json). Use the rotating-order figures above for the main comparison because the separate blocks are more sensitive to load changes.

## Reproduction

1. Use the [previous and updated commits](versions.json) in two folders named previous and candidate. Each needs a jsonstride and a framegate checkout. The checked-in Wasm builds are sufficient.
2. Follow the [input and setup instructions](../README.md). Run the original prepare.py to make the results folder. Compare the NDJSON and gray frame SHA-256 values with the raw samples. The USGS feed changes. The exact recordings and feed snapshots are external to this repository.
3. From this folder run the following with Node and Python available. Choose a fresh filename for each independent process. The runner checks the original record, frame and clip counts.

~~~sh
node paired.mjs candidate previous results new-run.json both 30
~~~

[Node driver](paired.mjs) · [OpenCV helper](opencv_probe.py)
