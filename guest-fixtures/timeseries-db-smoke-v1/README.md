# Historical time-series queries

An in-memory series stores timestamped integer measurements in arrival order and returns a count and sum for any half-open time range. A monotonic retention floor excludes expired measurements from reads and rejects late writes below the floor.

The scenario appends out-of-order samples, includes multiple samples at the same timestamp, checks query edges and verifies that expiry cannot be reversed.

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
PASS timeseries-db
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

Retention is logical and allocates no replacement storage. Indexes, compaction, compression, downsampling and durable storage are future work.

This project covers the scope proposed under `atto-time-series-db.atto`.

<!-- atto-poc-roadmap-v1 -->
## Implementation roadmap

Proposed work, not verified functionality. Preserve existing evidence and holds.

**First executable demo:** Ingest out-of-order samples and query ranges across retention boundaries.

### Architecture
- ingestion buffer
- time partitions
- codec
- query and retention engine

Use typed operations, explicit state ownership, bounded queues and replaceable I/O adapters.

### Milestones
1. Define state, operations, errors, package entry point and deterministic reference fixture.
2. Implement the components above and compare the demo against the reference.
3. Add applicable concurrency, cancellation, backpressure, resource bounds and negative tests.
4. Add applicable persistence and networking; exercise interruption, duplication and recovery.
5. Check domain invariants through property tests and bounded model checking or SMT where appropriate; record assumptions and counterexamples.
6. Qualify real guest execution and benchmark throughput, p50/p95/p99 latency, peak memory and allocations on pinned workloads.

### Acceptance
- Correct time ordering and documented late-write policy.
- Distinguish planned, implemented, executed, host-only, unsupported and NOT_EXECUTED; zero-step CI is not evidence.
- Test applicable Java, Rust, LLVM, Forge, Cranelift, .NET, WASM and JS independently. AOT/zero guest GC are targets where supported; pin source/compiler SHAs and runner receipts.
- Keep reproducible fixtures and report compiler/runtime/library gaps upstream.

Layout: `src/` domain/adapters, `tests/` fixtures, `formal/` models, `bench/` workloads, `docs/` evidence. See [spec](https://github.com/atto-lang/atto-spec) and [POC conformance](https://github.com/atto-poc/atto-poc-conformance).
<!-- /atto-poc-roadmap-v1 -->

<!-- atto-poc-implementation-v2 -->
## Detailed implementation design (proposed)

**Components:** Ingest shards, timestamp index, chunk codec, retention actor. Use explicit owners and bounded typed messages.

### Algorithm and implementation order
Partition by series and time; encode sorted bounded chunks with delta timestamps, explicit duplicate policy and checksums. Start with range queries and downsampling, then retention.

### Executable acceptance workload
Generate 10k samples including late and duplicate records; compare range/window queries to sorted oracle, expire old chunks and recover.

### Formal obligations
Query equivalence, retention boundary and lossless codec round-trip. Record model scope, assumptions and counterexamples; model-only evidence is not guest evidence.

### Performance experiment
Samples/sec, compression ratio, query latency and memory. Pin workload and source/compiler SHAs; record actual runner, allocation and peak memory.

### Delivery gates
1. Deterministic Atto fixture and independent oracle with negative cases.
2. Real guest integration, bounded-resource and interruption tests.
3. Formal checks and applicable backend parity; AOT and zero-guest-GC require measured evidence. Zero-step CI is NOT_EXECUTED.
<!-- /atto-poc-implementation-v2 -->
