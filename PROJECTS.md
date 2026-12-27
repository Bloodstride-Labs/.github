# Parallel project briefs

Each proposal is independent. A name identifies a workstream, not a released library. Check existing Blood packages and naming conflicts before starting.

## Coordinator prompt

> Give each contributor one unclaimed numbered brief below. Create one tracking issue per accepted brief and record the owner before work starts. Use a separate checkout, compiler store and branch per project. Keep all shared profile edits with the coordinator. Run independent builds and tests concurrently. Reserve benchmark hardware for one job at a time. Review behavior, test coverage and evidence before recommending publication. Return a table with owner, scope, local path, test result, benchmark evidence and blockers. Do not make a release or post on social media as part of a research assignment.

## Contributor prompt

Copy this paragraph and one project brief into each work session.

> Work on the selected Bloodstride Labs brief only. Read the repository instructions. Use the current developer's Git identity. Start by checking the official Blood packages, Blood Tools and GitHub for prior work. Link existing work, explain the precise gap, and stop for a scope decision if the proposed capability is already covered. Use a dedicated directory under Desktop/opensource, its own repository and an isolated build cache. For Harshit's checkouts use harshitgupta31415/<project>-initial as the development branch. Keep the implementation in Blood. Use other languages only as minimal test or interface glue to existing packages. Do not write a second implementation in a competing language. Define the API and error cases, then implement a usable vertical slice. Provide a runnable example, native tests, randomized differential checks, installation instructions and a reproducible benchmark. Check outputs before timing. Compare equivalent workloads against existing releases, including an established Rust alternative where relevant. Record exact versions, CPU, thread counts, shapes, seed, warmups, 30 or more rotated samples, median, p95 and memory. Separate setup from reused data. Report wins, losses and untested cases. Do not claim to be first or fastest without verifiable evidence. Run blood check, lint, test and a release build. Work only in your assigned directory. Return the changes, commands, results, open issues and a proposed pull request summary.

## 01 · Windowjoin — Time-series joins

Build a grouped, backward as-of join over sorted int64 timestamps with an optional tolerance. Emit right-side row indices and an unmatched bitmap. Preserve left order and take the last right row on ties. Exercise skewed groups, duplicate timestamps, empty groups and exact tolerance boundaries.

Compare with pandas.merge_asof and Polars join_asof. Test 1M and 10M rows with 1, 100 and 10,000 groups. Report sort cost separately.

## 02 · Framegate — Video change detection

Count grayscale pixels whose absolute change strictly exceeds a supplied threshold and return their tight half-open bounding rectangle in the same pass. Define the empty result explicitly. Test 0 and 255, padded rows, singleton pixels and odd widths.

Compare with OpenCV absdiff, threshold, countNonZero and boundingRect, plus NumPy. Test 720p, 1080p and 4K pairs with no motion, a small moving patch and camera-wide change.

## 03 · Ranktile — Batched top-k selection

Return sorted top-k values and original column indices per row of float32 matrices. Specify NaN ordering and stable ties by ascending index. Test all-equal rows, infinities, k=0 and k=width. Avoid allocating a full sort buffer per row.

Compare with NumPy argpartition with a final sort and PyTorch CPU topk where tie semantics agree. Test rows of width 128, 4096 and 65536 at k=1, 10 and 100. Include the work to restore sorted results.

## 04 · Spancheck — Column validation

Build a schema checker for nullable integer columns. Fuse range, nullability and monotonicity checks. Return per-rule counts with first failing row, preserving row numbers across chunks. Test null runs, overflow limits, chunk seams and coincident failures.

Compare with Polars expressions and PyArrow compute. Test 1M and 10M rows at 0%, 1% and 50% null rates. Separate input conversion from checking.

## 05 · Runmask — Mask interchange

Implement lossless conversion between binary masks and COCO-compatible uncompressed run lengths. Support column-major traversal and bound all decoded allocations. Test malformed counts, leading foreground, single-pixel columns and alternating pixels. Keep this independent of Maskstride internals.

Compare with pycocotools and ultrafast-pycocotools, separately accounting for compressed formats. Test cOCO8-Seg polygons and synthetic smooth, fragmented and empty masks. Separate encode, decode and memory cost.

## 06 · Wavebins — Audio waveform previews

Produce exact min/max envelopes of signed 16-bit interleaved audio over fixed windows. Preserve partial windows across streamed chunks and keep channels separate. Check clipping limits, empty input, odd block lengths and stereo ordering.

Compare with NumPy minimum.reduceat and maximum.reduceat. Test one minute and one hour of mono and stereo audio at 48 kHz. Include streaming latency and memory.

## 07 · Tokenbatch — Transformer input batching

Pack ragged token ID lists into bounded batches. Return offsets, padding, position IDs and an inverse map. Enforce a token budget, preserve data and define oversized-sequence handling. Test empty, repeated and long examples.

Compare with Hugging Face data collators and PyTorch pad_sequence on equivalent fixed batches. Test short and long-tailed corpora. Report padding ratio separately from CPU time and never include model inference.

## 08 · Tracefold — Service latency analytics

Aggregate sorted request events into fixed time buckets per service. Return count, error count, latency sum and maximum. Handle exact boundaries, missing buckets and invalid timestamps explicitly. Test chunked and one-shot execution for equality.

Compare with DuckDB grouped SQL and Polars group_by_dynamic. Test 1M and 10M events, 10 and 1000 services. Measure memory and distinguish parsing from aggregation.

## Evidence to hand back

- An API example with exact output and behavior for invalid inputs
- A clean build and test transcript with failing cases explained
- A machine-readable timing file plus a short table of comparable results
- A list of gaps, licensing or data constraints, and the next experiment
