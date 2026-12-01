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
