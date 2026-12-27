<a href="https://bloodstride-labs.vercel.app/"><img src="https://raw.githubusercontent.com/Bloodstride-Labs/.github/main/profile/orbit.svg" width="100%" alt="Bloodstride Labs — open the live website"></a>

<p align="center">Independent open-source tools in <a href="https://github.com/anomalyco/blood">Blood</a> for computer vision, time series and Python web services.</p>

<p align="center"><a href="https://bloodstride-labs.vercel.app/#projects">Project directory</a> · <a href="https://github.com/Bloodstride-Labs">Follow on GitHub</a> · <a href="https://github.com/Bloodstride-Labs/.github/blob/main/PROJECTS.md">Research roadmap</a> · <a href="https://github.com/Bloodstride-Labs/.github">Organization repository</a></p>

## Projects

| Repository | What it does | Links | Stars |
| --- | --- | --- | --- |
| **[Maskstride](https://github.com/Bloodstride-Labs/maskstride)** | Segment photos and video, trace object outlines and holes, and compare masks with IoU or Dice. | [v0.3.0](https://github.com/Bloodstride-Labs/maskstride/releases/tag/v0.3.0) · [Website](https://maskstride.vercel.app/) | [![Star maskstride on GitHub](https://img.shields.io/github/stars/Bloodstride-Labs/maskstride?style=flat&label=Star%20on%20GitHub&color=ef4b37)](https://github.com/Bloodstride-Labs/maskstride) |
| **[Framegate](https://github.com/Bloodstride-Labs/framegate)** | Count changed pixels between frames and find the bounds of the motion in one pass. Inspect a tile grid for local changes. | [v0.1.4](https://github.com/Bloodstride-Labs/framegate/releases/tag/v0.1.4) · [Website](https://framegate.vercel.app/) | [![Star framegate on GitHub](https://img.shields.io/github/stars/Bloodstride-Labs/framegate?style=flat&label=Star%20on%20GitHub&color=ef4b37)](https://github.com/Bloodstride-Labs/framegate) |
| **[Windowjoin](https://github.com/Bloodstride-Labs/windowjoin)** | Build a grouped index once and reuse it across batches. Match events to earlier, later or nearest readings with NumPy or Arrow. | [v0.5.0](https://github.com/Bloodstride-Labs/windowjoin/releases/tag/v0.5.0) · [Website](https://windowjoin.vercel.app/) | [![Star windowjoin on GitHub](https://img.shields.io/github/stars/Bloodstride-Labs/windowjoin?style=flat&label=Star%20on%20GitHub&color=ef4b37)](https://github.com/Bloodstride-Labs/windowjoin) |
| **[Pulse ASGI](https://github.com/Bloodstride-Labs/pulse-asgi)** | Serve FastAPI and Starlette applications over HTTP/1.1 and WebSockets. This experimental alpha targets Linux x86-64. | [Alpha · v0.1.0a4](https://github.com/Bloodstride-Labs/pulse-asgi/releases/tag/v0.1.0a4) · [Website](https://pulse-asgi.vercel.app/) | [![Star pulse-asgi on GitHub](https://img.shields.io/github/stars/Bloodstride-Labs/pulse-asgi?style=flat&label=Star%20on%20GitHub&color=ef4b37)](https://github.com/Bloodstride-Labs/pulse-asgi) |

## Maskstride 0.3.0 benchmarks

On one Windows laptop, Maskstride had lower median latency than the OpenCV workflows in 18 of 18 cases. At p95 it led in 17, with OpenCV ahead on binary thresholding. [Explore all measurements](https://maskstride.vercel.app/#bench) or [inspect the method and raw samples](https://github.com/Bloodstride-Labs/maskstride/blob/v0.3.0/BENCHMARKS.md).

## Contribute

Use the issue tracker in the relevant repository for bugs or feature requests. For a new project, [open a proposal](https://github.com/Bloodstride-Labs/.github/issues/new) with a workload, a small example and the tools you would compare against.

Founded by [Harshit Gupta](https://github.com/harshitgupta31415). Bloodstride Labs is an independent community organization.
