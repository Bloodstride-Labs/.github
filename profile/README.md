<a href="https://bloodstride-labs.vercel.app/"><img src="https://raw.githubusercontent.com/Bloodstride-Labs/.github/main/profile/orbit.svg" width="100%" alt="Bloodstride Labs — open the live website"></a>

<p align="center">Open-source libraries built in <a href="https://github.com/anomalyco/blood">Blood</a> for working with data, documents, media and web APIs.</p>

<p align="center"><a href="https://bloodstride-labs.vercel.app/#projects">Try 17 workbenches</a> · <a href="https://bloodstride-labs.vercel.app/workflows/">Report Lab</a> · <a href="https://bloodstride-labs.vercel.app/#measurements">Benchmarks</a> · <a href="https://bloodstride-labs.vercel.app/validation/">Release checks</a> · <a href="https://github.com/Bloodstride-Labs/.github/blob/main/PROJECTS.md">Roadmap</a></p>

## Start contributing

[Choose a first issue](https://github.com/issues?q=org%3ABloodstride-Labs%20is%3Aissue%20is%3Aopen%20no%3Aassignee%20-linked%3Apr%20label%3A%22good%20first%20issue%22) · [Find a partner](https://github.com/issues?q=org%3ABloodstride-Labs%20is%3Aissue%20is%3Aopen%20label%3A%22pair%20programming%22) · [Browse tasks in all 21 repositories](https://github.com/Bloodstride-Labs/.github/blob/main/profile/CONTRIBUTOR_GUIDE.md#choose-a-project)

Try [testing a one-cent refund](https://github.com/Bloodstride-Labs/csvstride/issues/44) in Node.js or [checking a latency boundary](https://github.com/Bloodstride-Labs/pulse-asgi/issues/88) in Python. Prefer to work together? Pair up to [turn motion clips into video cues](https://github.com/Bloodstride-Labs/framegate/issues/64) or [keep IDs visible in wide spreadsheets](https://github.com/Bloodstride-Labs/sheetstride/issues/42). Comment on the issue with the part you want to take.

## Measured workflows

| Recorded workload | Updated build | Reference | Throughput ratio | Rounds ahead |
| --- | ---: | ---: | ---: | ---: |
| [Jsonstride](https://jsonstride.vercel.app/#benchmarks) · 234 USGS records | 2.980 ms | JSON.parse + stringify · 3.615 ms | 1.21× | 72/90 |
| [Framegate](https://framegate.vercel.app/#clip-replay) · 795 grayscale frames | 12.326 ms | OpenCV Python · 36.101 ms | 2.93× | 90/90 |

Median time per full pass on one Windows x64 laptop. The JSON workflow selects and serializes three fields. The video workflow produces 11 motion clips at 192 × 144 after decoding. [Methods, source revisions and raw samples](https://github.com/Bloodstride-Labs/.github/tree/main/benchmarks/field/optimized).

[Explore all ten recorded workflows](https://github.com/Bloodstride-Labs/.github/tree/main/benchmarks/field)

## Try the libraries together

[Run the offline cookbook](https://github.com/Bloodstride-Labs/cookbook) with one checkout. Turn a CSV into an Excel workbook, Word document and PDF with Node.js 22+, or run a [single example](https://github.com/Bloodstride-Labs/cookbook/tree/main/recipes) for any of the 17 libraries.

## Projects

| Area | Libraries |
| --- | --- |
| **Systems** | [Blooddocker](https://github.com/Bloodstride-Labs/blooddocker) (Linux engine and desktop, [Kiri comparison](https://github.com/Bloodstride-Labs/blooddocker/tree/main/benchmarks)) · [BloodKV](https://github.com/Bloodstride-Labs/bloodkv) (local RESP2 cache, [Redis and Valkey comparison](https://github.com/Bloodstride-Labs/bloodkv/tree/main/benchmarks)) |
| **GitHub & web services** | [Forgestride](https://github.com/Bloodstride-Labs/forgestride) (GitHub REST SDK) · [Pulse ASGI](https://github.com/Bloodstride-Labs/pulse-asgi) (Python app server) |
| **Data & analytics** | [Bloodframe](https://github.com/Bloodstride-Labs/bloodframe) (columnar queries) · [Windowjoin](https://github.com/Bloodstride-Labs/windowjoin) (time-series joins) · [Mathstride](https://github.com/Bloodstride-Labs/mathstride) (statistics and matrices) · [Timestride](https://github.com/Bloodstride-Labs/timestride) (UTC timestamps) · [Spanstride](https://github.com/Bloodstride-Labs/spanstride) (interval coverage) |
| **Parsing & search** | [Csvstride](https://github.com/Bloodstride-Labs/csvstride) (CSV and TSV) · [Jsonstride](https://github.com/Bloodstride-Labs/jsonstride) (JSON Pointer) · [Textstride](https://github.com/Bloodstride-Labs/textstride) (fuzzy search) |
| **Documents** | [Sheetstride](https://github.com/Bloodstride-Labs/sheetstride) (Excel tables) · [Docstride](https://github.com/Bloodstride-Labs/docstride) (Word reports) · [Pagestride](https://github.com/Bloodstride-Labs/pagestride) (PDF export) |
| **Vision & audio** | [Maskstride](https://github.com/Bloodstride-Labs/maskstride) (segmentation) · [Runmask](https://github.com/Bloodstride-Labs/runmask) (mask encoding) · [Framegate](https://github.com/Bloodstride-Labs/framegate) (frame differences) · [Peakstride](https://github.com/Bloodstride-Labs/peakstride) (waveforms) |

[Contribute to this profile](https://github.com/Bloodstride-Labs/.github/blob/main/CONTRIBUTING.md) · [Propose a project](https://github.com/Bloodstride-Labs/.github/issues/new) · Maintained by [Harshit Gupta](https://github.com/harshitgupta31415)
