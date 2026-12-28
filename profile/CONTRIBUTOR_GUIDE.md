# Find your first Bloodstride contribution

Choose a task in a library you want to use. Each issue includes a starting file and a verification command. Many of the JavaScript tests run directly on Node 22 or newer using the bundled WebAssembly build.

[Open starter tasks](https://github.com/issues?q=org%3ABloodstride-Labs%20is%3Aissue%20is%3Aopen%20no%3Aassignee%20-linked%3Apr%20label%3A%22good%20first%20issue%22) · [Open feature work](https://github.com/issues?q=org%3ABloodstride-Labs%20is%3Aissue%20is%3Aopen%20no%3Aassignee%20-linked%3Apr%20label%3A%22help%20wanted%22%20-label%3A%22good%20first%20issue%22) · [Browse the organization](https://github.com/Bloodstride-Labs)

## Before you start

1. Open the issue and check for an assignee, an active discussion or a linked PR. The searches above filter out assigned and linked work.
2. Comment with the approach you want to try. If the issue is taken, choose another from the live search.
3. Read the project README and contribution guide. Run the existing test first, then make one focused change on a branch of your fork.
4. Use the PR template, link the issue, include your verification results and fill in the disclosure section.

## A first test you can run locally

Try the Bloodframe table tests. No native compiler is needed for this command.

```sh
git clone https://github.com/Bloodstride-Labs/bloodframe.git
cd bloodframe
node tests/check.mjs
```

For [the pivot accuracy task](https://github.com/Bloodstride-Labs/bloodframe/issues/83), extend the checks with values near the limits of signed 32-bit integers. Keep the expected sums independent of the implementation.

## Data and analytics

| Library | Task | Skills | Start here |
|---|---|---|---|
| [Bloodframe](https://github.com/Bloodstride-Labs/bloodframe#readme) | [Verify totals across the signed 32-bit boundary in a pivot](https://github.com/Bloodstride-Labs/bloodframe/issues/83) | JavaScript | [`tests/check.mjs`](https://github.com/Bloodstride-Labs/bloodframe/blob/HEAD/tests/check.mjs) |
| [Windowjoin](https://github.com/Bloodstride-Labs/windowjoin#readme) | [Preserve Arrow metadata on a sliced probe batch](https://github.com/Bloodstride-Labs/windowjoin/issues/49) | Python | [`tests/test_index.py`](https://github.com/Bloodstride-Labs/windowjoin/blob/HEAD/tests/test_index.py) |
| [Mathstride](https://github.com/Bloodstride-Labs/mathstride#readme) | [Document convergence diagnostics for robust calibration](https://github.com/Bloodstride-Labs/mathstride/issues/44) | Docs | [`README.md`](https://github.com/Bloodstride-Labs/mathstride/blob/HEAD/README.md) |
| [Timestride](https://github.com/Bloodstride-Labs/timestride#readme) | [Verify batch parsing across one offset on both sides of midnight](https://github.com/Bloodstride-Labs/timestride/issues/37) | JavaScript | [`tests/check.mjs`](https://github.com/Bloodstride-Labs/timestride/blob/HEAD/tests/check.mjs) |
| [Spanstride](https://github.com/Bloodstride-Labs/spanstride#readme) | [Check attribution when one outage ends as another starts](https://github.com/Bloodstride-Labs/spanstride/issues/38) | JavaScript | [`tests/check.mjs`](https://github.com/Bloodstride-Labs/spanstride/blob/HEAD/tests/check.mjs) |

## Parsing and search

| Library | Task | Skills | Start here |
|---|---|---|---|
| [Csvstride](https://github.com/Bloodstride-Labs/csvstride#readme) | [Test reject redaction when two fields fail in one record](https://github.com/Bloodstride-Labs/csvstride/issues/31) | JavaScript | [`tests/workflow.mjs`](https://github.com/Bloodstride-Labs/csvstride/blob/HEAD/tests/workflow.mjs) |
| [Jsonstride](https://github.com/Bloodstride-Labs/jsonstride#readme) | [Preserve an escaped key when two output fields share a pointer](https://github.com/Bloodstride-Labs/jsonstride/issues/30) | JavaScript | [`tests/workflow.mjs`](https://github.com/Bloodstride-Labs/jsonstride/blob/HEAD/tests/workflow.mjs) |
| [Textstride](https://github.com/Bloodstride-Labs/textstride#readme) | [Keep top-k results stable across catalog length buckets](https://github.com/Bloodstride-Labs/textstride/issues/30) | JavaScript | [`tests/check.mjs`](https://github.com/Bloodstride-Labs/textstride/blob/HEAD/tests/check.mjs) |

## Documents

| Library | Task | Skills | Start here |
|---|---|---|---|
| [Sheetstride](https://github.com/Bloodstride-Labs/sheetstride#readme) | [Test the 31-sheet partition boundary](https://github.com/Bloodstride-Labs/sheetstride/issues/30) | Python | [`tests/read_report.py`](https://github.com/Bloodstride-Labs/sheetstride/blob/HEAD/tests/read_report.py) |
| [Docstride](https://github.com/Bloodstride-Labs/docstride#readme) | [Keep subsection headings inside their original Word sections](https://github.com/Bloodstride-Labs/docstride/issues/30) | Python | [`tests/read_report.py`](https://github.com/Bloodstride-Labs/docstride/blob/HEAD/tests/read_report.py) |
| [Pagestride](https://github.com/Bloodstride-Labs/pagestride#readme) | [Check a wrapped row on the last available Letter line](https://github.com/Bloodstride-Labs/pagestride/issues/31) | Python | [`tests/read_report.py`](https://github.com/Bloodstride-Labs/pagestride/blob/HEAD/tests/read_report.py) |

## Vision and audio

| Library | Task | Skills | Start here |
|---|---|---|---|
| [Maskstride](https://github.com/Bloodstride-Labs/maskstride#readme) | [Reject invalid foreground coverage before reading a frame](https://github.com/Bloodstride-Labs/maskstride/issues/51) | Python | [`test_media.py`](https://github.com/Bloodstride-Labs/maskstride/blob/HEAD/test_media.py) |
| [Framegate](https://github.com/Bloodstride-Labs/framegate#readme) | [Show how a time gap ends a confirmed zone event](https://github.com/Bloodstride-Labs/framegate/issues/48) | Docs | [`README.md`](https://github.com/Bloodstride-Labs/framegate/blob/HEAD/README.md) |
| [Runmask](https://github.com/Bloodstride-Labs/runmask#readme) | [Check the set identities of an empty and a full mask](https://github.com/Bloodstride-Labs/runmask/issues/40) | JavaScript | [`tests/check.mjs`](https://github.com/Bloodstride-Labs/runmask/blob/HEAD/tests/check.mjs) |
| [Peakstride](https://github.com/Bloodstride-Labs/peakstride#readme) | [Test malformed index headers without reading waveform data](https://github.com/Bloodstride-Labs/peakstride/issues/39) | JavaScript | [`tests/consumer.mjs`](https://github.com/Bloodstride-Labs/peakstride/blob/HEAD/tests/consumer.mjs) |

## Web services and SDKs

| Library | Task | Skills | Start here |
|---|---|---|---|
| [Pulse ASGI](https://github.com/Bloodstride-Labs/pulse-asgi#readme) | [Explain a rolling restart with a stable readiness interval](https://github.com/Bloodstride-Labs/pulse-asgi/issues/58) | Docs | [`README.md`](https://github.com/Bloodstride-Labs/pulse-asgi/blob/HEAD/README.md) |
| [Forgestride](https://github.com/Bloodstride-Labs/forgestride#readme) | [Check cancellation before the next repository request](https://github.com/Bloodstride-Labs/forgestride/issues/34) | JavaScript | [`tests/check.mjs`](https://github.com/Bloodstride-Labs/forgestride/blob/HEAD/tests/check.mjs) |

## Larger features

Share a proposed interface and a small test plan before you start. These tasks may benefit from more than one PR.

| Library | Task | Skills | Start here |
|---|---|---|---|
| [Forgestride](https://github.com/Bloodstride-Labs/forgestride#readme) | [Support bounded reads of workflow run jobs in both clients](https://github.com/Bloodstride-Labs/forgestride/issues/35) | SDK | [`web/forgestride.mjs`](https://github.com/Bloodstride-Labs/forgestride/blob/HEAD/web/forgestride.mjs) |
| [Maskstride](https://github.com/Bloodstride-Labs/maskstride#readme) | [Report track crossings of a directed line in a video](https://github.com/Bloodstride-Labs/maskstride/issues/52) | Python | [`process_video.py`](https://github.com/Bloodstride-Labs/maskstride/blob/HEAD/process_video.py) |
| [Peakstride](https://github.com/Bloodstride-Labs/peakstride#readme) | [Build a file-backed waveform index from chunked PCM](https://github.com/Bloodstride-Labs/peakstride/issues/40) | JavaScript | [`node.mjs`](https://github.com/Bloodstride-Labs/peakstride/blob/HEAD/node.mjs) |
| [Pulse ASGI](https://github.com/Bloodstride-Labs/pulse-asgi#readme) | [Expose worker-local request pressure as a redacted ASGI endpoint](https://github.com/Bloodstride-Labs/pulse-asgi/issues/59) | Python | [`pulse_asgi/runtime.py`](https://github.com/Bloodstride-Labs/pulse-asgi/blob/HEAD/pulse_asgi/runtime.py) |
| [Runmask](https://github.com/Bloodstride-Labs/runmask#readme) | [Add a native run-length crop operator for COCO masks](https://github.com/Bloodstride-Labs/runmask/issues/41) | Blood | [`native/lib.blood`](https://github.com/Bloodstride-Labs/runmask/blob/HEAD/native/lib.blood) |

## Need help?

Ask on the issue with the command you ran, what you expected and the first error you saw. Omit tokens, private paths and personal data.
