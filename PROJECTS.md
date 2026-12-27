# Research roadmap

## Active repositories

| Repository | What it does | Links |
| --- | --- | --- |
| **[Bloodframe](https://github.com/Bloodstride-Labs/bloodframe)** | Filter nullable columns, group integer values and compute rolling statistics. The query engine is experimental. | [Live table](https://bloodstride-labs.vercel.app/bloodframe) · [Roadmap](https://github.com/Bloodstride-Labs/bloodframe/milestones) |
| **[Maskstride](https://github.com/Bloodstride-Labs/maskstride)** | Segment photos and video, trace object outlines and holes, and compare masks with IoU or Dice. | [v0.3.0](https://github.com/Bloodstride-Labs/maskstride/releases/tag/v0.3.0) · [Website](https://maskstride.vercel.app/) |
| **[Framegate](https://github.com/Bloodstride-Labs/framegate)** | Count changed pixels between frames and find the bounds of the motion in one pass. Inspect a tile grid for local changes. | [v0.1.5](https://github.com/Bloodstride-Labs/framegate/releases/tag/v0.1.5) · [Website](https://framegate.vercel.app/) |
| **[Windowjoin](https://github.com/Bloodstride-Labs/windowjoin)** | Build a grouped index once and reuse it across batches. Match events to earlier, later or nearest readings with NumPy or Arrow. | [v0.6.0](https://github.com/Bloodstride-Labs/windowjoin/releases/tag/v0.6.0) · [Website](https://windowjoin.vercel.app/) |
| **[Pulse ASGI](https://github.com/Bloodstride-Labs/pulse-asgi)** | Serve FastAPI and Starlette applications over HTTP/1.1 and WebSockets. This experimental alpha targets Linux x86-64. | [Alpha · v0.1.0a5](https://github.com/Bloodstride-Labs/pulse-asgi/releases/tag/v0.1.0a5) · [Website](https://pulse-asgi.vercel.app/) |
| **[Runmask](https://github.com/Bloodstride-Labs/runmask)** | Encode and decode binary masks in column order. Count pixels and measure intersection and union directly from uncompressed runs. | [Demo](https://bloodstride-labs.vercel.app/runmask) · [Source](https://github.com/Bloodstride-Labs/runmask/tree/main/native) |
| **[Peakstride](https://github.com/Bloodstride-Labs/peakstride)** | Summarize multichannel PCM16 samples. Merge waveform windows while preserving peaks, energy and exact sample counts. | [Demo](https://bloodstride-labs.vercel.app/peakstride) · [Source](https://github.com/Bloodstride-Labs/peakstride/tree/main/native) |

## Open questions

These are proposals. Check [open issues](https://github.com/Bloodstride-Labs/.github/issues) before starting a contribution.

| Focus | Research question | Comparison |
| --- | --- | --- |
| Runmask | Can COCO masks be decoded to packed bits with fewer temporary allocations? | pycocotools and [ultrafast-pycocotools](https://github.com/developer0hye/ultrafast-pycocotools) |

Other areas of interest include column validation, batched ranking, token batching and service trace aggregation.

Each project needs a documented public interface, tests for failure cases, reproducible comparisons with existing releases, installation checks and a maintainer. A speed claim must state exactly what was measured and disclose slower workloads.
