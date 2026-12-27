# Research roadmap

[Maskstride](https://github.com/Bloodstride-Labs/maskstride) is available now. The following proposals have no release date. Check [open issues](https://github.com/Bloodstride-Labs/.github/issues) before starting a contribution.

| Focus | Research question | Comparison |
| --- | --- | --- |
| ASGI | Can a Blood HTTP server run unchanged FastAPI applications with lower p99 latency at comparable throughput? | [Uvicorn](https://uvicorn.dev/concepts/asgi/) and [Granian](https://github.com/emmett-framework/granian) |
| Framegate | Does counting changes and finding their extent in a single pass reduce frame time? | [OpenCV](https://github.com/opencv/opencv) and NumPy |
| Windowjoin | When does preparing a grouped lookup index pay off across repeated as-of joins? | [Polars](https://docs.pola.rs/user-guide/transformations/joins/), pandas and [Iceblood](https://github.com/nicosuave/iceblood) |
| Runmask | Can COCO masks be decoded to packed bits with fewer temporary allocations? | pycocotools and [ultrafast-pycocotools](https://github.com/developer0hye/ultrafast-pycocotools) |

Other areas of interest include column validation, batched ranking, token batching, waveform summaries and service trace aggregation.

Each project needs a documented public interface, tests for failure cases, reproducible comparisons with existing releases, installation checks and a maintainer. A speed claim must state exactly what was measured and disclose slower workloads.
