<a href="https://bloodstride-labs.vercel.app/"><img src="https://raw.githubusercontent.com/Bloodstride-Labs/.github/main/profile/orbit.svg" width="100%" alt="Bloodstride Labs — open the live website"></a>

<p align="center">Open-source libraries in <a href="https://github.com/anomalyco/blood">Blood</a> for computer vision and data processing.</p>

<p align="center"><a href="https://bloodstride-labs.vercel.app">Website</a> · <a href="https://maskstride.vercel.app">Maskstride demo</a> · <a href="https://github.com/Bloodstride-Labs/maskstride/blob/main/BENCHMARKS.md">Benchmarks</a> · <a href="https://github.com/Bloodstride-Labs/.github/blob/main/PROJECTS.md">Roadmap</a></p>

## Available now

### [Maskstride](https://github.com/Bloodstride-Labs/maskstride)

Maskstride 0.3.0 adds video files, opt-in camera capture and contour detection. Process a frame, trace the outline of each object, and compare masks with IoU or Dice. Use the NumPy adapter, call Blood directly or [try your own video in the browser](https://maskstride.vercel.app/#vision).

On one Windows laptop, Maskstride had lower median latency in 18 of 18 tested OpenCV workflows and lower p95 latency in 17. OpenCV led at p95 on binary thresholding. [Explore the measurements](https://maskstride.vercel.app/#bench).

[Try it live](https://maskstride.vercel.app/#vision) · [Download v0.3.0](https://github.com/Bloodstride-Labs/maskstride/releases/tag/v0.3.0) · [Read the code](https://github.com/Bloodstride-Labs/maskstride/tree/main/native) · [Run the benchmarks](https://github.com/Bloodstride-Labs/maskstride/blob/main/BENCHMARKS.md)

## Projects open for exploration

These are independent proposals. These directions are being evaluated against existing tools.

| Area | Briefs |
| --- | --- |
| Python servers | ASGI compatibility and performance against Uvicorn and Granian |
| Computer vision | Framegate for detecting changed regions · Runmask for mask interchange |
| Tabular data | Windowjoin for as-of joins · Spancheck for column validation |
| Machine learning | Ranktile for batched top-k · Tokenbatch for variable-length inputs |
| Streaming | Tracefold for latency summaries · Wavebins for audio previews |

[Explore the research roadmap](https://github.com/Bloodstride-Labs/.github/blob/main/PROJECTS.md)

## Work with us

[Open a proposal](https://github.com/Bloodstride-Labs/.github/issues/new) with a real workload and a small input that demonstrates it. For an existing brief, check the issues for an owner first. Keep each library independent and write its core in Blood. For comparisons use existing releases of established tools, verify the outputs, then share timings and failures.

Founded by [Harshit Gupta](https://github.com/harshitgupta31415). Bloodstride Labs is an independent community organization.
