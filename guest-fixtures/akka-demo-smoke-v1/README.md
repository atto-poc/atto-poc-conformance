# atto-akka-demo.atto

Actor clustering with discovery, supervision, routing, sharding and coordinated shutdown.

## Proof of concept

Remove a cluster node and observe supervised recovery and rerouting.

## Related proposals

This project covers the scope proposed under `atto-cluster-runtime.atto`, `atto-actor-sharding.atto`.

## Status

This repository currently documents the proposed scope.

<!-- atto-poc-roadmap-v1 -->
## Implementation roadmap — Supervised actor hierarchies

**Target:** Supervised actor hierarchies. This section is a proposed implementation plan; existing status and executed evidence above remain authoritative. Unimplemented capabilities must be reported explicitly.

### Architecture

- supervisor
- worker
- mailbox
- restart policy

Keep application state in explicit owners, expose typed message/operation contracts, bound queues and resource usage, and isolate I/O behind replaceable adapters. Begin with deterministic in-process fixtures before introducing real transport or persistence.

### First executable demonstration

Crash a worker during a bounded request sequence; verify sibling isolation and documented restart behavior.

### Implementation milestones

1. Define the domain state, operation types, error cases, and a deterministic reference fixture; add an Atto package and entry point if absent.
2. Implement the components above in small modules; wire them into the first demo and compare results with the reference fixture.
3. Introduce actor boundaries, bounded mailboxes, cancellation and explicit ownership where applicable; test overload, duplicate input and invalid transitions.
4. Add applicable persistence/transport adapters and interruption/recovery tests. Keep unsupported dependencies visible rather than silently substituting host-only behavior.
5. Verify the invariant below with property tests and bounded model checking or SMT where practical; document assumptions and counterexamples. Qualify real Atto guest execution on applicable backends, then benchmark fixed workloads.

### Correctness and acceptance

- **Domain invariant:** No message delivered to a terminated generation; restart budgets enforced.
- Negative cases must reject invalid inputs without unplanned state changes; record deterministic seeds and expected outcomes.
- Measure throughput, p50/p95/p99 latency, peak memory, allocation behavior and relevant domain-specific correctness metrics with pinned workload and toolchain; do not publish estimated results as measurements.
- Test applicable Java, Rust, LLVM, Forge, Cranelift, .NET, WASM and JavaScript targets separately; distinguish executed pass/fail, unsupported, host-only and not executed. AOT and zero-guest-GC are targets where supported, not asserted properties.
- Preserve exact source/compiler SHAs, commands, runner receipts and actual outcomes; zero-step CI is NOT_EXECUTED. Feed missing compiler/runtime/library capabilities into their canonical AttoLang projects.

Suggested layout (adapt to existing code): `src/` domain and adapters, `tests/` fixtures and negative cases, `formal/` models and assumptions, `bench/` pinned workloads, `docs/` architecture and evidence. See [application conformance](https://github.com/atto-poc/atto-poc-conformance) and [Atto specification](https://github.com/atto-lang/atto-spec).
<!-- /atto-poc-roadmap-v1 -->

<!-- atto-poc-implementation-v2 -->
## Detailed implementation design (proposed)

### Component ownership and interfaces
Supervisor tree; cluster membership; router/shard registry; worker generations; bounded mailbox. Define typed operations and explicit success/error results; keep mutable domain state actor-local. Interfaces are planned, not claims of existing APIs.

### Implementation algorithm and sequencing
Start a three-worker supervisor with a deterministic router. Assign monotonically increasing generation IDs and choose one-for-one restart with a fixed restart budget and virtual-clock window. Add membership epochs and rendezvous hashing only after local restart passes.

### Reproducible acceptance scenario
100 numbered requests; fail worker after request 40; assert healthy siblings retain state, each accepted request receives one terminal result, failed-generation replies are ignored. Then remove a node and check shard ownership convergence.

### Formal verification obligations
Model supervisor states Running/Stopping/Restarting/Exhausted and generation-tagged routing; check bounded restart count and no stale generation dispatch. Record the state space, fairness and failure assumptions, solver version, and counterexample traces. Model checking does not certify the compiled implementation without refinement evidence.

### Performance experiment
Measure restart latency, bounded queue occupancy and throughput before/after failure. Compare against a deterministic single-process baseline using identical inputs; report raw samples, warmup, resource ceilings and exact source/compiler hashes.

### Delivery gates
- P1: implement a pure deterministic Atto fixture with a failing negative test and a package entry point.
- P2: connect the actual actor/runtime adapter and run the scenario above; no host-only substitution.
- P3: add fault injection and bounded formal checks; qualify applicable backends independently, then publish AOT/zero-guest-GC evidence only when measured.
- Record unsupported capabilities in canonical compiler/runtime issues. Existing README status remains authoritative.
<!-- /atto-poc-implementation-v2 -->
