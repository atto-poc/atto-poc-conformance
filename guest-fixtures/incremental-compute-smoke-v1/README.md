# atto-incremental-compute.atto

Differential updates, dependency graphs and incrementally maintained views.

## Proof of concept

Apply inserts and deletes and compare the resulting view with a fresh computation.

## Related proposals

This project covers the scope proposed under `atto-differential-dataflow.atto`, `atto-incremental-computation.atto`.

## Status

This repository currently documents the proposed scope.

<!-- atto-poc-roadmap-v1 -->
## Implementation roadmap

**First executable demonstration:** Edit input and compare with full recomputation.

### Architecture
- dependency graph
- fingerprints
- dirty queue
- evaluator

Keep state in explicit owners; use typed operations and bounded queues, with deterministic fixtures before real I/O.

### Milestones
1. Define state, operations, errors and a reference oracle; create an Atto package and runnable entry point if absent.
2. Implement the listed components and compare the demo with the oracle.
3. Add applicable actor isolation, cancellation, resource limits, and negative cases for invalid input, overload and duplicates.
4. Add applicable persistence and transport; test interruption, recovery, and deterministic replay.
5. Check the invariant below via property tests and bounded model checking/SMT where practical; document assumptions and counterexamples.
6. Qualify real guest execution and benchmark the fixed workload (throughput, p50/p95/p99 latency, peak memory, allocations).

### Acceptance criteria
- Results match batch; stale dependencies invalidated.
- Explicitly distinguish planned, implemented, and executed behavior; do not claim production readiness.
- Qualify applicable Java, Rust, LLVM, Forge, Cranelift, .NET, WASM and JS targets separately; AOT and zero-guest-GC where supported. Record pinned source/compiler SHA, command, runner and outcome; zero-step CI is NOT_EXECUTED and host-only tests do not certify guests.
- Keep negative tests, formal assumptions and reproducible workload fixtures. Report compiler/runtime/library gaps to canonical repositories.

Suggested layout: `src/` domain and adapters; `tests/` reference fixtures; `formal/` models; `bench/` workloads; `docs/` evidence. See [Atto specification](https://github.com/atto-lang/atto-spec) and [POC conformance](https://github.com/atto-poc/atto-poc-conformance).
<!-- /atto-poc-roadmap-v1 -->

<!-- atto-poc-implementation-v2 -->
## Detailed implementation design (proposed)

### Components and ownership
Input store, dependency graph, fingerprint cache, invalidation planner. Expose typed requests/results and keep mutation inside explicit state owners.

### Algorithm and implementation order
Use deterministic function identities and versioned input fingerprints; track reverse edges, invalidate reachable nodes, reuse only matching dependencies, commit graph/cache atomically.

### Reproducible acceptance scenario
Construct a 100-node DAG; mutate one leaf and compare incremental output to clean rebuild; delete edge, change implementation, inject cache corruption.

### Formal verification obligations
Prove topological recomputation equals clean evaluation under pure-function and collision assumptions; test crash-safe publication. Document scope, assumptions, model bounds and counterexamples; a model is not compiled-guest evidence.

### Performance experiment
Recompute fraction, cold/warm latency, cache bytes. Pin workload, toolchain, source and environment; record actual latency distributions, allocations and peak memory.

### Delivery gates
1. Pure deterministic Atto reference fixture and negative tests.
2. Real guest integration; bounded resources and relevant concurrency tests.
3. Property tests and formal checks, then applicable backend parity and measured AOT/zero-guest-GC qualification. Mark unsupported and NOT_EXECUTED explicitly; never substitute host-only evidence.
<!-- /atto-poc-implementation-v2 -->
