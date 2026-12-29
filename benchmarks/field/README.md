# Ten Bloodstride workflows on recorded inputs

**December 29, 2026** · Windows x64 · Intel Core i5-13420H · Blood 0.0.25 · Node.js 26.2.0 · Python 3.12.15 · OpenCV 5.1.0 · NumPy 2.5.5

On 794 consecutive grayscale frame pairs, native Framegate and OpenCV agreed on every changed-pixel count and bounding rectangle. Framegate took **144.17 ms** for a full pass, compared with **519.09 ms** for the tested OpenCV pipeline. The separate clip-generation test favored OpenCV. The two tests have different resolutions, runtimes and outputs.

[Follow-up measurements](optimized/README.md) rerun the two slower workflows after the Blood optimizations. The table below preserves the original revisions.

## Comparisons

Medians are milliseconds per complete pass. The ratios compare the medians on this machine only. Disk reads, video decoding and network requests are outside the timed sections.

| Workload | Bloodstride | Comparison | Result |
| --- | ---: | ---: | --- |
| Count and box, 794 pairs at 768 × 576 | Framegate native 144.174 | OpenCV Python 519.092 | Framegate processed 3.60× as many pairs per second |
| Produce 11 padded clips, 795 frames at 192 × 144 | Framegate Wasm in Node 30.546 | OpenCV Python 14.539 | OpenCV processed 2.10× as many recordings per second |
| Import IDs and exact hundredths from 1,827 rows | Csvstride 14.983 | Python DictReader and Decimal 22.932 | Csvstride processed 1.53× as many rows per second |
| Resolve three fallback fields in 234 JSON records | Jsonstride 26.772 | JSON.parse and JSON.stringify 3.716 | The built-in path processed 7.20× as many rows per second |
| Bracket 1,827 probes within 16 networks | Windowjoin prepared 3.884 | Windowjoin rebuild 6.399 | Reusing the index gave 1.65× the throughput |

- **Native video.** [recorded.py](recorded.py) alternates the execution order across 16 passes after three warmups. Both paths reuse their output buffers on identical decoded frames. Framegate uses its v3 build with the CPython abi3 bridge. OpenCV uses one thread, OpenCL disabled, and absdiff, threshold, countNonZero and boundingRect. Threshold is strictly greater than 20. This tests one common workflow. Other OpenCV implementations, frame layouts or processors may give different results.
- **Clip generation.** OpenCV uses a Python loop over predecoded images. Node consumes the raw bytes through the new streaming API. The independent reference requires at least 675 changed pixels, three frames of lead-in, four trailing frames and a maximum two-frame gap. Both paths produced identical clip ranges, hit counts and peaks. The native comparison above measures an existing kernel. It does not measure the new clip generator.
- **Data import.** Csvstride uses the full source CSV and records row numbers and rejection metadata. The Python reference creates dictionaries and selects the same two values. Jsonstride resolves six pointers into three fields and preserves numeric spellings. The built-in reference processes decoded strings, uses normal JS number semantics and checks equivalent values for this sample. These are application comparisons across different interfaces. Neither establishes a general parser ranking.
- **Time series.** Each event probes its own network with exact matches disabled. The backward tolerance is one hour and the forward tolerance is thirty minutes. Independent Python binary searches verified both source row IDs on every probe. The prepared measurement excludes index construction. Rebuild includes constructing and closing the index each time.

## Other workflows

| Operation | Median ms | Independent check or fixture |
| --- | ---: | --- |
| Mathstride calibration | 0.106 | Training prefix of 1,461 rows, 366 held out. Coefficients and metrics agreed with NumPy within 1e-8. This exercises arithmetic and has no predictive interpretation. |
| Textstride alias resolution | 29.586 | 64 queries from 1,340 place labels. Exact normalized matches and ambiguous IDs checked against a direct catalog scan. No index build in the timer. |
| Sheetstride spreadsheet | 2.474 | Read all cells back with openpyxl 3.1.5 |
| Docstride Word table | 2.899 | Read all cells back with python-docx 1.2.0 |
| Pagestride PDF table | 2.894 | Extracted every row with pypdf 7.4.2 |
| Forgestride job listing | 0.623 | Replayed three public jobs from [workflow run 52463468808](https://github.com/Bloodstride-Labs/pulse-asgi/actions/runs/52463468808) through an injected transport. This excludes GitHub latency. |

The three document writers each group 1,827 USGS records by network and review status, then render a file in memory. Every table contains the same 16 networks and totals. The nst column sums to 46,073 across records. This sum can include a station many times. The readers checked every exported cell against a separately grouped Python reference.

## Reproduce or run with fresh inputs

[Raw Node samples](timing.json) · [Python reference samples and input hashes](reference.json) · [Paired native samples](native.json) · [Source revisions](revisions.json)

Except for the native comparison, each operation has three warmups and 15 timed samples. Mathstride repeats 25 calls per sample and Forgestride repeats ten. Their times are divided by the repeat count. Validation runs outside the timers. The Node and Python passes run separately. Cross-runtime comparisons are sensitive to machine load and scheduling.

1. Clone the ten repositories listed in [revisions.json](revisions.json) beneath one folder called `projects`. Use the specified commits for the measured implementations. The package and web modules contain the Wasm builds. For native timing follow [Framegate’s build instructions](https://github.com/Bloodstride-Labs/framegate#build) with buffers enabled.
2. Place the [USGS weekly CSV](https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_week.csv) in `inputs/events.csv`. Convert the features array of the [daily GeoJSON](https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson) to UTF-8 JSON Lines in `inputs/events.ndjson`, one feature per line. Supply the [OpenCV sample recording](https://github.com/opencv/opencv/blob/4.x/samples/data/vtest.avi) as `inputs/traffic.avi`. Inputs are external to this repository. Live feeds change, and a fresh download will produce different counts. The harness assumes the tested columns, numeric precision and record limits. Review errors before comparing new samples.
3. Install NumPy, OpenCV, openpyxl, python-docx and pypdf in a local Python environment. Run from this directory with the paths adjusted to your machine. Use a new output directory.

~~~sh
python prepare.py inputs results
node bench.mjs projects results
python readback.py results
python recorded.py projects inputs/traffic.avi results/native.json
~~~

Use `node bench.mjs projects results --check` to repeat the correctness checks without collecting Node timings. It writes the sample reports again. The native test keeps all grayscale frames in memory. The archived run used about 352 MB for those pixels. Keep recordings and generated data out of pull requests.

[Find a contribution](../../profile/CONTRIBUTOR_GUIDE.md) · [Discuss Framegate](https://github.com/Bloodstride-Labs/framegate/discussions)
