# Diagnostic follow-up: package vs source compatibility

Rust package mode: run 47169609987, job 144479029754, exact carrier head 42d4470c8be4c4e7c6f70d4fb10bf5914611ee1b, compiler 2ac74249689f1129dc4e9b932a39b21b848d3ab8. Compiler built; 19/19 compilation attempts rejected with E_MANIFEST, no guest artifact. The strict resolver supports [package], [namespaces], [exports]; these POCs use schema_version and [project], [source], [entrypoints], [build].

Two separate workflows probe the original src/main.atto in explicit single-source mode on Rust-Wasm and LLVM. Complete pinned source trees are still verified. This is an intentionally narrower diagnostic profile, NOT a repair of package mode, and no full-package parity is inferred even if a guest succeeds. No source rewrites, synthetic fallback or permissive manifest changes. Only real admitted binaries matching exact stdout qualify within the diagnostic profile. Missing steps, compiler errors and runtime errors are tracked separately. The LLVM executable path is native AOT if actual ELF execution passes; no GC claims.

Before changing manifest semantics, reconcile existing Rust package PRs #1027, #981, #966, #970 and canonical package specification. Add positive canonical POC manifests and negative unknown/duplicate keys and path-boundary regressions. Do not weaken the existing strict validation to make probes green.
