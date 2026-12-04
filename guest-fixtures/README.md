# Five pinned Java application guests

This is a same-organization private qualification carrier, stacked on the workload inventory PR. The five directories contain complete tracked trees of their corresponding historical application commits; connector tree readback verifies all five subtree IDs against the original repositories. No credentials or private compiler source are copied. The Java compiler is public and fetched at the immutable commit/tree in the workflow.

Run receipts must distinguish a check/launch failure, missing execution, and a completed exact-output comparison. A green comparison alone is not a claim of native AOT, zero-GC, concurrency scalability, cross-backend parity, or current default-branch qualification. CRDT and ledger are deliberately historical smoke pins. The other fourteen registry workloads are out of scope for this first batch. Retain source commit/tree and carrier head when recording results. The workflow uses no custom secrets; raw logs are private to the carrier repository. Do not promote evidence until actual job steps and output are inspected.

The checked-in expected output strings mirror the registry's five historical smoke contracts. A source or oracle update requires a new pinned qualification; never silently rewrite historical receipts.

## Second qualification batch

The first five historical smoke workloads passed hosted Java guest execution on carrier head `f10fd85363080bee51712528fe472dc8d642628e` (Actions run 47167709018, job 144472254969). The next ten full source trees are independently hash-matched to their registered commits and added to the same workflow. The new run executes all fifteen against the identical compiler pin. The four remaining workloads (Raft, Temporal, Akka, incremental computation) are not yet carried. Prior results are not silently promoted to the new head.

## Third qualification batch

All fifteen previous fixtures executed successfully at carrier head `5984c3b2c8e21f348a7d9fff4aa4acc2dcb06b64` (Actions run 47168578169, job 144475392289). The remaining four full tracked source trees are now carried with exact subtree SHA matches. This batch executes all nineteen registered historical smoke workloads. Raft, Temporal and Akka use their actual registry output contracts (raft-election, temporal-workflow, akka-supervisor). New results require new executed receipts; earlier head evidence is retained separately.
