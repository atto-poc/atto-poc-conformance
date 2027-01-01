# atto-poc-conformance

Application-level conformance registry, workload generators, benchmark contracts and compiler compatibility evidence for Atto POCs.

## Proof of concept

Run a fixed workload on two applicable backends and record results against the same correctness contract.

## Status

This repository currently documents the proposed scope.

<!-- atto-poc-roadmap-v1 -->
## Implementation roadmap — application conformance laboratory

This is a proposed implementation plan, not certification of the POCs.

### Registry architecture

- A versioned machine-readable manifest per POC: repository, package entry point, workload ID, applicable backend profiles, capability dependencies, reference oracle and acceptance criteria.
- Deterministic workload generators with pinned seeds, input digests, expected outputs, negative cases and resource budgets.
- Backend adapters for Java, Rust, LLVM, Forge, Cranelift, .NET, WASM and JavaScript where applicable; unsupported capabilities must be explicitly declared.
- Evidence ingestion and validation: exact POC and compiler tree/commit SHA, workload digest, toolchain version, runner/job ID, actual executed steps, command, exit code, output digest and resource measurements.
- A generated compatibility matrix and gap tracker that links failed or unsupported capabilities to canonical compiler, runtime and library projects.

### First executable demonstration

Select a small deterministic actor workload (e.g. CRDT convergence or a ledger fixture), execute the identical workload on two applicable backends and compare both against an independent reference. Add an intentionally divergent fixture and a zero-step CI receipt; the validator must reject both as passing conformance.

### Implementation milestones

1. Define manifest and evidence schemas, including versioning and immutable workload identity.
2. Implement registry discovery, schema validation, reference fixtures and a local runner adapter.
3. Execute two real guest backends; compare normalized outputs without erasing semantic differences.
4. Add negative tests for stale SHAs, missing steps, host-only evidence, unsupported profiles, and mismatched workload digests.
5. Expand to all POCs incrementally, prioritizing actor, consensus, streaming and storage contracts. Track missing capabilities without silently emulating them.
6. Add reproducible performance workloads, resource-bound checks, and formal models of the evidence-admission state machine. Generate a browsable offline matrix.

### Acceptance

- PASS requires actual applicable guest execution at the pinned source and compiler identity and agreement with the declared oracle.
- Separate EXECUTED_PASS, EXECUTED_FAIL, HOST_ONLY, UNSUPPORTED and NOT_EXECUTED; zero-step/no-runner CI cannot be admitted as PASS.
- For any authorized alternate CI carrier, retain exact tree verification, runner receipts and source-to-mirror mapping; never disclose secrets or transfer private source without authorization.
- Formal claims state model bounds, assumptions, solver/tool version and proof/counterexample artifacts.
- Report performance only from executed comparable workloads; qualify AOT and zero-guest-GC independently.
- Make registry results reproducible and usable offline. Never turn documentation or planned capabilities into executed evidence.

Suggested layout: `registry/` manifests, `workloads/` fixtures, `adapters/` runners, `schemas/` evidence contracts, `tests/` admission tests, `formal/` models, `reports/` generated matrix. See [Atto specification](https://github.com/atto-lang/atto-spec).

<!-- /atto-poc-roadmap-v1 -->

<!-- atto-poc-implementation-v2 -->
## Detailed implementation design (proposed)

### Registry and execution protocol

Define a closed, versioned JSON manifest with POC repository, exact Git tree identity, package entry point, workload identifier and digest, seed, input fixture, oracle identifier, applicable target profiles, required capabilities, time/memory ceilings and expected outcomes. Reject duplicate keys, unknown schema versions, malformed digests and ambiguous targets. Keep fixture identity independent of runner identity.

A local dispatcher resolves each manifest to a pinned compiler adapter, builds the actual guest, records the executed command and exit status, captures normalized output plus raw artifacts and validates against the independent oracle. Normalize only explicitly declared nondeterministic fields; never normalize away correctness failures. Publish results atomically under the tuple (POC tree, compiler tree, target, workload digest, profile).

### Evidence admission

Use explicit states: NOT_EXECUTED, UNSUPPORTED, HOST_ONLY, EXECUTED_FAIL and EXECUTED_PASS. A passing receipt must establish actual nonempty guest-execution steps, pinned identities, output/oracle agreement and successful required tests. Keep model-checker results and performance receipts in separate evidence channels. Authorized alternate-org carriers must retain verified source-to-mirror tree equivalence and runner provenance; never transfer private material to unapproved destinations.

### First implementation slices

1. Define schemas and canonical JSON encoding, plus independent validator tests.
2. Register CRDT counter, banking ledger and a reservation workload; use their actual checked-in fixtures and explicit expected outcomes.
3. Implement two available backend adapters and run identical guest fixtures; publish a generated matrix including unsupported capabilities.
4. Add malformed/duplicate-key JSON, forged success metadata, stale tree, mismatched oracle, missing artifact and zero-step negative fixtures.
5. Extend registry discovery to all 123 application POCs, recording missing prerequisites and deterministic workload IDs instead of silently inventing support.
6. Add opt-in benchmark profiles, allocation measurement and AOT/zero-guest-GC capability-specific qualification.

### Formal verification

Model evidence admission as a finite state machine. Check that PASS implies all mandatory predicates; removing any one predicate must make PASS unreachable. Check that receipts for different trees, target profiles or workload digests cannot substitute for one another. Document trust assumptions, bounded state space and counterexamples. Independently test the implemented validator against the model.

### Reporting

Generate an offline-readable matrix with one row per POC and columns for applicable backends, maturity, workload, evidence status and canonical capability gaps. Keep raw receipts linked by digest. Report coverage of the registry separately from pass rate, and show unexecuted/unsupported targets in the denominator rather than hiding them.

Benchmark the validator and dispatcher on synthetic manifests, reporting validation latency, throughput, peak memory and crash-safe recovery. No fabricated performance or conformance claims.
<!-- /atto-poc-implementation-v2 -->

## Owner rules

`owner-rules/` checks the language owner's source rules (explicit returns,
`using ... as @name`, call-site-only ownership operators) over the demo
repositories. See [owner-rules/README.md](owner-rules/README.md).

## Grammar corpus

`grammar-corpus/` checks that atto-spec's grammar accepts every demo file
outside a CI-compiled lane, so the grammar cannot fall behind the code written
against the spec. See [grammar-corpus/README.md](grammar-corpus/README.md).

## Feature coverage

`feature-coverage/` checks that every atto-spec and atto-platform-conformance
language feature is used by at least two of the most recently updated atto-poc
repositories. See [feature-coverage/README.md](feature-coverage/README.md).

## Executable evidence-contract prototype

Run `node --test evidence.test.mjs` using Node 22. The validator in `evidence.mjs` accepts only canonical JSON (sorted keys, compact encoding, safe integers, bounded length/depth); it checks tree identities, workload and expected output digest, target, execution class and internally consistent step/exit data. Matching claims produce **CANDIDATE_PASS**, never EXECUTED_PASS. The validator does not authenticate runner identities, verify Git trees or fetch artifacts; a separate trusted runner integration must establish those facts before promotion. Host-only tests are not guest conformance. The initial CI workflow tests the host validator only.

## Local workload adapter (candidate evidence only)

Run `node --test workload-runner.test.mjs` with Node 22 and Git. The tests use temporary synthetic repositories and a mock launcher; they are host-only.

For a trusted local workload, prepare a clean checkout of its pinned POC commit and a clean checkout of the pinned Java compiler commit in `registry/workloads.json`. Build the compiler independently and supply an absolute path to an operator-controlled executable launcher for that build. Run:

```sh
node workload-runner.mjs registry/workloads.json exchange-smoke-v1 /path/to/poc /path/to/compiler /path/to/launcher
```

The adapter checks commit identities and fixture Git blobs before and after invocation, applies a process timeout and output cap, and compares exact stdout bytes and exit status. It returns NOT_EXECUTED for failed preflight, LOCAL_INCOMPLETE for interrupted or changed inputs, and CANDIDATE_PASS / CANDIDATE_FAIL for completed comparisons. The launcher is not authenticated or proven to derive from the compiler checkout; this is a trusted local operator tool, not a sandbox, remote execution service, or admission authority. Ignored compiler build products are allowed, and ignored POC files are rejected. The registry is trusted checked-in JSON; no adversarial JSON parser guarantee is claimed. Do not use this adapter for untrusted source or launchers. No automatic promotion to EXECUTED_PASS, native AOT, zero-GC or cross-backend parity is performed.
