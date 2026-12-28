# Lease-based endpoint registry

An in-memory registry maps numeric service IDs to active endpoints. Registration handles identify individual leases, so replacing an expired endpoint creates a new handle. Heartbeats can extend live leases.

The scenario checks shared service membership, duplicate endpoint rejection, heartbeat renewal, exact-boundary expiry, endpoint replacement and stale handles.

## Run the proof of concept

From the repository root, use the Java backend launcher to check and run the
entry point declared in [.atto.pkg.toml](.atto.pkg.toml). The demo runs the
assertions in [src/main.atto](src/main.atto) and exits with an error on failure.

```sh
atto-java --check
atto-java
```

Expected stdout from the second command:

```text
PASS service-discovery
```

Here, `atto-java` is a launcher for [atto-source.java at the verified revision](https://github.com/atto-lang/atto-source.java/tree/473606254a04518d94efcd1714814ce359619743).
If you do not have a launcher, build that checkout with Maven and JDK 25, then
define this shell function with `compiler_dir` set to the checkout's absolute
path:

```sh
(cd "$compiler_dir" && mvn -q -DskipTests compile dependency:build-classpath \
  -Dmdep.outputFile=target/atto-classpath)

atto-java() {
  java --enable-native-access=ALL-UNNAMED --sun-misc-unsafe-memory-access=allow \
    -cp "$compiler_dir/target/classes:$(cat "$compiler_dir/target/atto-classpath")" \
    dev.oreslang.launcher.OresMain "$@"
}
```

Verified with the Java backend on macOS using interpreter fallback.

## Future work

Clients use a shared virtual clock. This version serves lookup snapshots. Subscriptions, health probes and network transport are future work.

<!-- atto-poc-roadmap-v1 -->
## Implementation roadmap

This is proposed work, not new verification evidence. Preserve existing holds and acceptance gates.

**First executable demonstration:** Register instances, simulate failure and resolve current registry.

### Architecture
- registry
- health monitor
- watch stream
- resolver

Keep state in explicit owners; use typed operations and bounded queues, with deterministic fixtures before real I/O.

### Milestones
1. Define state, operations, errors and a reference oracle; create an Atto package and runnable entry point if absent.
2. Implement the listed components and compare the demo with the oracle.
3. Add applicable actor isolation, cancellation, resource limits, and negative cases for invalid input, overload and duplicates.
4. Add applicable persistence and transport; test interruption, recovery, and deterministic replay.
5. Check the invariant below via property tests and bounded model checking/SMT where practical; document assumptions and counterexamples.
6. Qualify real guest execution and benchmark fixed workloads (throughput, p50/p95/p99 latency, peak memory, allocations).

### Acceptance criteria
- Expired registrations excluded; ordered revisions.
- Distinguish planned, implemented, and executed behavior; do not claim production readiness.
- Qualify applicable Java, Rust, LLVM, Forge, Cranelift, .NET, WASM and JS separately; AOT and zero-guest-GC where supported. Record source/compiler SHA, command, runner and outcome; zero-step CI is NOT_EXECUTED and host-only tests do not certify guests.
- Keep negative tests, formal assumptions and reproducible fixtures. Report compiler/runtime/library gaps upstream.

Suggested layout: `src/` domain and adapters; `tests/` fixtures; `formal/` models; `bench/` workloads; `docs/` evidence. See [Atto specification](https://github.com/atto-lang/atto-spec) and [POC conformance](https://github.com/atto-poc/atto-poc-conformance).
<!-- /atto-poc-roadmap-v1 -->

<!-- atto-poc-implementation-v2 -->
## Detailed implementation design (proposed)

### Components and ownership
Registry actor, lease table, health observer, watch subscribers. Use typed messages, bounded queues and explicit state owners.

### Algorithm and implementation order
Register immutable service ID plus endpoint, revision and lease. Heartbeats renew matching generation; expire via virtual clock; publish versioned snapshots and deltas. Consumers reject stale updates.

### Executable acceptance workload
Register 3 services, expire one, restart same ID, reorder watch updates and verify only live endpoints selected.

### Formal obligations
Check generation freshness, deterministic lease expiry, snapshot/delta equivalence and bounded subscriber queues. Record assumptions, model bounds and counterexamples; model evidence alone is not guest evidence.

### Benchmark
Registration rate, discovery p99 and convergence delay. Pin workload, source/compiler SHA, actual runner, allocations and peak memory.

### Delivery gates
- Implement deterministic Atto reference fixture and negative tests.
- Execute real guest integration and failure-injection tests with bounded resources.
- Run formal checks and qualify applicable backends independently; AOT and zero-guest-GC need measured evidence. Host-only and zero-step CI are not executed guest results.
<!-- /atto-poc-implementation-v2 -->
