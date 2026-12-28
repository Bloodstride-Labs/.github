# Research roadmap

## Active repositories

| Repository | What it does | Links |
| --- | --- | --- |
| **[Timestride](https://github.com/Bloodstride-Labs/timestride)** | Convert timestamps and group events into UTC buckets. | [Demo](https://bloodstride-labs.vercel.app/timestride/) · [Guide](https://bloodstride-labs.vercel.app/docs/timestride/) |
| **[Spanstride](https://github.com/Bloodstride-Labs/spanstride)** | Merge time ranges, find gaps and measure coverage. | [Demo](https://bloodstride-labs.vercel.app/spanstride/) · [Guide](https://bloodstride-labs.vercel.app/docs/spanstride/) |
| **[Sheetstride](https://github.com/Bloodstride-Labs/sheetstride)** | Turn tab-separated rows into an Excel workbook with filters, frozen headers and typed numbers. | [Demo](https://bloodstride-labs.vercel.app/sheetstride) · [API](https://github.com/Bloodstride-Labs/sheetstride#input-contract) |
| **[Docstride](https://github.com/Bloodstride-Labs/docstride)** | Write editable Word documents with headings, tables and page breaks from plain text. | [Demo](https://bloodstride-labs.vercel.app/docstride) · [API](https://github.com/Bloodstride-Labs/docstride#input-contract) |
| **[Pagestride](https://github.com/Bloodstride-Labs/pagestride)** | Create paginated A4 PDFs with wrapped text, section headings and page numbers. | [Demo](https://bloodstride-labs.vercel.app/pagestride) · [API](https://github.com/Bloodstride-Labs/pagestride#input-contract) |
| **[Mathstride](https://github.com/Bloodstride-Labs/mathstride)** | Summarize numeric data, fit a line and multiply rectangular matrices in double precision. | [Demo](https://bloodstride-labs.vercel.app/mathstride) · [API](https://github.com/Bloodstride-Labs/mathstride#input-contract) |
| **[Csvstride](https://github.com/Bloodstride-Labs/csvstride)** | Parse quoted CSV, TSV and pipe-delimited tables without losing embedded newlines or leading zeros. | [Demo](https://bloodstride-labs.vercel.app/csvstride) · [API](https://github.com/Bloodstride-Labs/csvstride#readme) |
| **[Jsonstride](https://github.com/Bloodstride-Labs/jsonstride)** | Select nested values with JSON Pointer and compact JSON without rounding large identifiers. | [Demo](https://bloodstride-labs.vercel.app/jsonstride) · [API](https://github.com/Bloodstride-Labs/jsonstride#readme) |
| **[Textstride](https://github.com/Bloodstride-Labs/textstride)** | Match misspelled labels using Unicode edit distance, a distance cutoff and stable ranking. | [Demo](https://bloodstride-labs.vercel.app/textstride) · [API](https://github.com/Bloodstride-Labs/textstride#readme) |
| **[Forgestride](https://github.com/Bloodstride-Labs/forgestride)** | Use GitHub repositories, issues, pull requests, releases and commits from Node, TypeScript, Python or a browser. | [Demo](https://bloodstride-labs.vercel.app/forgestride) · [API](https://github.com/Bloodstride-Labs/forgestride#readme) |
| **[Bloodframe](https://github.com/Bloodstride-Labs/bloodframe)** | Filter nullable columns, group integer values and compute rolling statistics. The query engine is experimental. | [Live table](https://bloodframe.vercel.app) · [Roadmap](https://github.com/Bloodstride-Labs/bloodframe/milestones) |
| **[Maskstride](https://github.com/Bloodstride-Labs/maskstride)** | Segment photos and video, trace object outlines and holes, and compare masks with IoU or Dice. | [v0.3.0](https://github.com/Bloodstride-Labs/maskstride/releases/tag/v0.3.0) · [Website](https://maskstride.vercel.app/) |
| **[Framegate](https://github.com/Bloodstride-Labs/framegate)** | Count changed pixels between frames and find the bounds of the motion in one pass. Inspect a tile grid for local changes. | [v0.1.5](https://github.com/Bloodstride-Labs/framegate/releases/tag/v0.1.5) · [Website](https://framegate.vercel.app/) |
| **[Windowjoin](https://github.com/Bloodstride-Labs/windowjoin)** | Build a grouped index once and reuse it across batches. Match events to earlier, later or nearest readings with NumPy or Arrow. | [v0.6.0](https://github.com/Bloodstride-Labs/windowjoin/releases/tag/v0.6.0) · [Website](https://windowjoin.vercel.app/) |
| **[Pulse ASGI](https://github.com/Bloodstride-Labs/pulse-asgi)** | Serve FastAPI and Starlette applications over HTTP/1.1 and WebSockets. This experimental alpha targets Linux x86-64. | [Alpha · v0.1.0a5](https://github.com/Bloodstride-Labs/pulse-asgi/releases/tag/v0.1.0a5) · [Website](https://pulse-asgi.vercel.app/) |
| **[Runmask](https://github.com/Bloodstride-Labs/runmask)** | Read COCO segmentation masks, convert between pixels and runs, and measure area, bounding boxes and overlap. | [Demo](https://runmask.vercel.app) · [Source](https://github.com/Bloodstride-Labs/runmask/tree/main/native) |
| **[Peakstride](https://github.com/Bloodstride-Labs/peakstride)** | Summarize multichannel PCM16 samples. Merge waveform windows while preserving peaks, energy and exact sample counts. | [Demo](https://peakstride-two.vercel.app) · [Source](https://github.com/Bloodstride-Labs/peakstride/tree/main/native) |

## Open questions

These are proposals. Check [open issues](https://github.com/Bloodstride-Labs/.github/issues) before starting a contribution.

| Focus | Research question | Comparison |
| --- | --- | --- |
| Runmask | Can COCO masks be decoded to packed bits with fewer temporary allocations? | pycocotools and [ultrafast-pycocotools](https://github.com/developer0hye/ultrafast-pycocotools) |

Other areas of interest include column validation, batched ranking, token batching and service trace aggregation.

Each project needs a documented public interface, tests for failure cases, reproducible comparisons with existing releases, installation checks and a maintainer. A speed claim must state exactly what was measured and disclose slower workloads.
