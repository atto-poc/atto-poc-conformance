# Expiring leases with fencing

A two-key lease table issues increasing fencing tokens and uses caller-supplied virtual time. A protected resource records the newest token it has accepted and rejects writes from earlier lease owners.

The scenario checks concurrent ownership of different keys, exact-boundary expiry, stale release attempts, delayed writes and rejection of clock regression.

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
PASS lock-manager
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

The fixture models lease and resource calls in one process. Distributed coordination, lock wait queues and crash recovery are future work.

<!-- atto-poc-roadmap-v1 -->
## Implementation roadmap

This is proposed work, not new verification evidence. Preserve existing holds and acceptance gates.

**First executable demonstration:** Expire lease and reject stale owner at modeled resource.

### Architecture
- lease registry
- logical clock
- fencing counter
- resource adapter

Keep state in explicit owners; use typed operations and bounded queues, with deterministic fixtures before real I/O.

### Milestones
1. Define state, operations, errors and a reference oracle; create an Atto package and runnable entry point if absent.
2. Implement the listed components and compare the demo with the oracle.
3. Add applicable actor isolation, cancellation, resource limits, and negative cases for invalid input, overload and duplicates.
4. Add applicable persistence and transport; test interruption, recovery, and deterministic replay.
5. Check the invariant below via property tests and bounded model checking/SMT where practical; document assumptions and counterexamples.
6. Qualify real guest execution and benchmark fixed workloads (throughput, p50/p95/p99 latency, peak memory, allocations).

### Acceptance criteria
- Fencing tokens increase; stale ownership cannot commit.
- Distinguish planned, implemented, and executed behavior; do not claim production readiness.
- Qualify applicable Java, Rust, LLVM, Forge, Cranelift, .NET, WASM and JS separately; AOT and zero-guest-GC where supported. Record source/compiler SHA, command, runner and outcome; zero-step CI is NOT_EXECUTED and host-only tests do not certify guests.
- Keep negative tests, formal assumptions and reproducible fixtures. Report compiler/runtime/library gaps upstream.

Suggested layout: `src/` domain and adapters; `tests/` fixtures; `formal/` models; `bench/` workloads; `docs/` evidence. See [Atto specification](https://github.com/atto-lang/atto-spec) and [POC conformance](https://github.com/atto-poc/atto-poc-conformance).
<!-- /atto-poc-roadmap-v1 -->

<!-- atto-poc-implementation-v2 -->
## Detailed implementation design (proposed)

### Components and ownership
Lock table, lease clock, fencing-token allocator, waiter queue. Use typed messages, bounded queues and explicit state owners.

### Algorithm and implementation order
Implement exclusive locks with monotonically increasing fencing tokens and virtual-time expiry. Resource adapter rejects stale tokens; renew and release require matching owner/token. Add bounded waiters and cancellation.

### Executable acceptance workload
Race 3 clients for one key, expire holder, grant next, reject old holder write; duplicate releases and clock jumps must not violate exclusivity.

### Formal obligations
Model lease transitions, monotonic tokens and guarded resource writes; expiry alone is not sufficient to prevent stale writers. Record assumptions, model bounds and counterexamples; model evidence alone is not guest evidence.

### Benchmark
Acquire p99, contention throughput and expiry-to-grant delay. Pin workload, source/compiler SHA, actual runner, allocations and peak memory.

### Delivery gates
- Implement deterministic Atto reference fixture and negative tests.
- Execute real guest integration and failure-injection tests with bounded resources.
- Run formal checks and qualify applicable backends independently; AOT and zero-guest-GC need measured evidence. Host-only and zero-step CI are not executed guest results.
<!-- /atto-poc-implementation-v2 -->

## Bounded lease hardening (qualification pending)

Finite timestamp and token caps, rejection atomicity and exact-expiry replacement. Eighty boundary histories and four SMT obligations. Fencing assumes trusted issuance and a resource that has observed the newest token; not a distributed lease service or authenticated transport.
