# Cranelift bounded distributed scalar qualification

Original seven source blobs are unchanged. All 2,353 assertions executed via 296 programs containing the original helper bodies and at most eight assertions. Every fixture has an altered-result negative control, and an unbound-symbol input must be rejected. This executes the pinned Cranelift `run` lane at `ec27ee707d2830b51613a48c27679c45f1b79aa7`; it does not certify unrestricted original source admission or native object/AOT execution.

Exact alternate run: https://github.com/attomq/atto-ci/actions/runs/49316003668, job 151746090330. The previous full-file run used a different compiler revision and had token/source limits; those results are not rewritten. A previous reduced-input matrix also executed seven baseline and seven altered-result programs on .NET NativeAOT and Cranelift (https://github.com/attomq/atto-ci/actions/runs/49220495726). Forge rejected even the reduced inputs.

No actor, network, or storage claim. Do not increase compiler resource budgets merely to admit this corpus.
