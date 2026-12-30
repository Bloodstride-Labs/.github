# Find your first Bloodstride contribution

Choose a task in a library you want to use. Each issue includes a starting file and a verification command. Many of the JavaScript tests run directly on Node 22 or newer using the bundled WebAssembly build.

[Open starter tasks](https://github.com/issues?q=org%3ABloodstride-Labs%20is%3Aissue%20is%3Aopen%20no%3Aassignee%20-linked%3Apr%20label%3A%22good%20first%20issue%22) · [Open feature work](https://github.com/issues?q=org%3ABloodstride-Labs%20is%3Aissue%20is%3Aopen%20no%3Aassignee%20-linked%3Apr%20label%3A%22help%20wanted%22%20-label%3A%22good%20first%20issue%22) · [Browse the organization](https://github.com/Bloodstride-Labs)

## Before you start

1. Open the issue and check for an assignee, an active discussion or a linked PR. The searches above filter out assigned and linked work.
2. Comment with the approach you want to try. If the issue is taken, choose another from the live search.
3. Read the project README and its CONTRIBUTING.md file. For profile or site changes, use the [organization contribution guide](https://github.com/Bloodstride-Labs/.github/blob/main/CONTRIBUTING.md). Run the existing test first, then make one focused change on a branch of your fork.
4. Use the PR template, link the issue, include your verification results and fill in the disclosure section.

## Work with a partner

Browse [open pairing tasks](https://github.com/issues?q=org%3ABloodstride-Labs%20is%3Aopen%20is%3Aissue%20label%3A%22pair%20programming%22). Reply on an issue with the part you want to tackle. Agree on the interface, a test case and who will open the PR. For example, one person can build a local file preview while the other checks that changing files closes the previous stream.

Keep individual commits under their authors’ names. When you write a change together, confirm both names and preferred GitHub-linked email addresses, then [record joint authorship](https://docs.github.com/en/pull-requests/how-tos/commit-changes/creating-a-commit-with-multiple-authors). A GitHub no-reply address works. Keep private addresses out of issue comments. Before merging, check the credit on the commit page and preserve it if squashing.

## Start without a compiler

The [offline cookbook](https://github.com/Bloodstride-Labs/cookbook) includes a working example for every library. Use Node.js 22+ and Python 3.12+.

~~~sh
git clone https://github.com/Bloodstride-Labs/cookbook.git
cd cookbook
python check.py maskstride
~~~

Expect two objects and eight foreground pixels from a synthetic image. To try a complete workflow, run `node reports.mjs orders.csv output` with a new output folder. Compare the East total of 40 in the spreadsheet, document and PDF. For a time series example, run `node downtime.mjs incidents.json` and check why 45 reported minutes yield 35 minutes of downtime.

Choose a starting point by skill. [Explain how missing sales differ from zeros](https://github.com/Bloodstride-Labs/cookbook/issues/3), [test snapshot integrity in Python](https://github.com/Bloodstride-Labs/cookbook/issues/5), or [verify generated files in independent readers](https://github.com/Bloodstride-Labs/cookbook/issues/8).

## A first test you can run locally

Try the Bloodframe table tests. No native compiler is needed for this command.

```sh
git clone https://github.com/Bloodstride-Labs/bloodframe.git
cd bloodframe
node tests/check.mjs
```

For [the pivot accuracy task](https://github.com/Bloodstride-Labs/bloodframe/issues/83), extend the checks with values near the limits of signed 32-bit integers. Keep the expected sums independent of the implementation.

## Recently added starter tasks

Try a camera-free tracking example, compare a streamed audio index or check an Arrow join. Each issue includes a file and a test command.

| Library | Task | Skills | Start here |
|---|---|---|---|
| [Bloodframe](https://github.com/Bloodstride-Labs/bloodframe#readme) | [Check an all-null window between two interleaved groups](https://github.com/Bloodstride-Labs/bloodframe/issues/88) | JavaScript | [`tests/check.mjs`](https://github.com/Bloodstride-Labs/bloodframe/blob/HEAD/tests/check.mjs) |
| [Cookbook](https://github.com/Bloodstride-Labs/cookbook) | [Check that reordered CSV columns give identical reports](https://github.com/Bloodstride-Labs/cookbook/issues/2) | JavaScript | [`test-reports.mjs`](https://github.com/Bloodstride-Labs/cookbook/blob/main/test-reports.mjs) |
| [Peakstride](https://github.com/Bloodstride-Labs/peakstride#readme) | [Test a cached server response that ignores If-Match](https://github.com/Bloodstride-Labs/peakstride/issues/46) | JavaScript | [`tests/consumer.mjs`](https://github.com/Bloodstride-Labs/peakstride/blob/HEAD/tests/consumer.mjs) |
| [Runmask](https://github.com/Bloodstride-Labs/runmask#readme) | [Test a compressed crop restored onto an offset canvas](https://github.com/Bloodstride-Labs/runmask/issues/46) | JavaScript | [`tests/check.mjs`](https://github.com/Bloodstride-Labs/runmask/blob/HEAD/tests/check.mjs) |
| [Framegate](https://github.com/Bloodstride-Labs/framegate#readme) | [Test regional motion across a partially filled edge tile](https://github.com/Bloodstride-Labs/framegate/issues/51) | JavaScript | [`tests/wasm.mjs`](https://github.com/Bloodstride-Labs/framegate/blob/HEAD/tests/wasm.mjs) |
| [Maskstride](https://github.com/Bloodstride-Labs/maskstride#readme) | [Add a camera-free example that counts directed crossings](https://github.com/Bloodstride-Labs/maskstride/issues/55) | Docs | [`docs/video-and-contours.md`](https://github.com/Bloodstride-Labs/maskstride/blob/HEAD/docs/video-and-contours.md) |
| [Mathstride](https://github.com/Bloodstride-Labs/mathstride#readme) | [Test a multivariate fit on an exact plane with a scaled feature](https://github.com/Bloodstride-Labs/mathstride/issues/47) | JavaScript | [`tests/check.mjs`](https://github.com/Bloodstride-Labs/mathstride/blob/HEAD/tests/check.mjs) |
| [Peakstride](https://github.com/Bloodstride-Labs/peakstride#readme) | [Verify streaming waveform equality at a non-power-of-two step](https://github.com/Bloodstride-Labs/peakstride/issues/43) | JavaScript | [`tests/consumer.mjs`](https://github.com/Bloodstride-Labs/peakstride/blob/HEAD/tests/consumer.mjs) |
| [Pulse ASGI](https://github.com/Bloodstride-Labs/pulse-asgi#readme) | [Check a malformed line exactly on a reporting window boundary](https://github.com/Bloodstride-Labs/pulse-asgi/issues/54) | Python | [Access report tests](https://github.com/Bloodstride-Labs/pulse-asgi/blob/HEAD/tests/test_access_report.py) |
| [Windowjoin](https://github.com/Bloodstride-Labs/windowjoin#readme) | [Verify independent bracket tolerances on UTC Arrow timestamps](https://github.com/Bloodstride-Labs/windowjoin/issues/52) | Python | [`tests/test_index.py`](https://github.com/Bloodstride-Labs/windowjoin/blob/HEAD/tests/test_index.py) |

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

Share an interface and a test plan on the issue before starting. The table links to available work. For examples of recently completed changes, see [route-specific admission pools](https://github.com/Bloodstride-Labs/pulse-asgi/pull/73), [zone dwell tracking](https://github.com/Bloodstride-Labs/maskstride/pull/66), [grouped transaction ranking](https://github.com/Bloodstride-Labs/bloodframe/pull/97) and [offset mask comparisons](https://github.com/Bloodstride-Labs/runmask/pull/54).

| Library | Task | Skills | Start here |
|---|---|---|---|
| [Mathstride](https://github.com/Bloodstride-Labs/mathstride#readme) | [Create a CSV calibration lab with residuals and export](https://github.com/Bloodstride-Labs/mathstride/issues/21) | Browser | [Calibration example](https://github.com/Bloodstride-Labs/mathstride/blob/HEAD/examples/calibrate.mjs) |
| [Spanstride](https://github.com/Bloodstride-Labs/spanstride#readme) | [Draw a keyboard-accessible timeline for coverage and gaps](https://github.com/Bloodstride-Labs/spanstride/issues/8) | Browser | [Demo](https://github.com/Bloodstride-Labs/spanstride/tree/main/web) |
| [Cookbook](https://github.com/Bloodstride-Labs/cookbook#readme) | [Build a reproducible snapshot refresh command](https://github.com/Bloodstride-Labs/cookbook/issues/9) | Python | [source manifest](https://github.com/Bloodstride-Labs/cookbook/blob/main/sources.json) |
| [Timestride](https://github.com/Bloodstride-Labs/timestride#readme) | [Benchmark realistic log ingestion and grouping](https://github.com/Bloodstride-Labs/timestride/issues/15) | Benchmarks | [`tests/check.mjs`](https://github.com/Bloodstride-Labs/timestride/blob/HEAD/tests/check.mjs) |
| [Bloodframe](https://github.com/Bloodstride-Labs/bloodframe#readme) | [Add TypeScript declarations for the web adapter](https://github.com/Bloodstride-Labs/bloodframe/issues/30) | TypeScript | [`web/bloodframe.mjs`](https://github.com/Bloodstride-Labs/bloodframe/blob/HEAD/web/bloodframe.mjs) |

## Need help?

Ask on the issue with the command you ran, what you expected and the first error you saw. Omit tokens, private paths and personal data.
