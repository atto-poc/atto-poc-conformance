# Ticket admission scalar projection

Scope: sequential bounded generation/active-ticket transition, not an actor runtime, concurrent lease, or network proof.

Exact source blob `e671d1340a5516ce35fe93b0ce61399f71460a00`; 250 assertions over 125 abstract inputs. Rust/Wasm compiler `e76375c6708bf311962d42d8e002ab80480a3680` returned 42 with zero panic code; LLVM `8855adea46ddf9e4e832d632b77d7f7b01b1a761` returned 42 at O0 and O2. The alternate private runner actually executed these lanes, verified the source blob, and ran an unbound-symbol negative control: https://github.com/attomq/atto-ci/actions/runs/49217548808.

Unchanged-source rejection was observed on JS `c34b7618a6c68110b3bd182c5e5b0a9d76aabd3c` (expanded expression depth), Forge `3028e7e6759b083134089b299b435fc088df53ef` (E_PARSE_LEXICAL), and Cranelift `3d6d448f6df909dc4717e564557226743174933b` (E_PIPE_TOKEN_LIMIT). Java, .NET and a separate Wasm host were not executed. None is counted as a pass. The new workflow gates only the two demonstrated compiler targets; do not silently rewrite or shard the canonical source when reporting full-fixture admission.

## Additional executed qualification (2026-12-14)

Unchanged canonical source blob: `e671d1340a5516ce35fe93b0ce61399f71460a00`.

| Target | Exact compiler or host head | Observed result | Evidence |
| --- | --- | --- | --- |
| Rust-Wasm | `ceb4adf4f2be69348e77d38fca2dbc0049ae135e` | 42, zero panic code; negative source rejected | https://github.com/zed-pkg/atto-ci/actions/runs/49217860359/job/151412387886 |
| LLVM native | `5ecc6e65f82a093790495217dc1c1fff0f3c8416` | 42 at O0 and O2; negative source rejected | https://github.com/zed-pkg/atto-ci/actions/runs/49217860359/job/151412387457 |
| Java JVM | `a606d9d777e666fe9dd06e61496fbd5e3f8d679e` | 42; check-only negative source rejected | https://github.com/zed-pkg/atto-ci/actions/runs/49316488263/job/151747797057 |
| JavaScript | `7b4f4fae5dac836efdd386aa82ad1410b5531ff0` | FAIL: expanded expression depth exceeded | https://github.com/atto-lang/atto-source.js/issues/1180 |
| Forge | `0ab350ad2288b3f670d5c44ddfec6e4401b2597b` | FAIL: E_PARSE_LEXICAL at byte 1718 | https://github.com/atto-lang/atto-source.forge/issues/1224 |
| Cranelift | `e15db9f744daaa58ef8975d2f4c3bcb6b5da5f8d` | FAIL: E_PIPE_TOKEN_LIMIT | https://github.com/atto-lang/atto-source.cranelift/issues/1063 |
| .NET NativeAOT compiler | `bd6be0f754b0f507e84c778064020b0d6da19103` | FAIL: structured CFG block budget exceeded; compiler published but no guest qualified | https://github.com/atto-lang/atto-source.net/issues/1130 |
| Browser-compatible Wasm tenant runtime under Node Worker | `694388a829dce719f034a236ba24b4efebc9f145` | 42; stale pin and malformed module rejected; strict memory-profile rejection preserved | https://github.com/zed-pkg/atto-ci/actions/runs/49320817385/job/151763274577 |

The Wasm host run built the pinned Rust-Wasm producer above, compiled the unchanged fixture twice, compared output bytes, rejected an unbound symbol, then executed the guest through the host's actual browser admission and tenant runtime functions in a disposable Node Worker. Artifact SHA-256: `3da5bc63ef6f2665c35bd66211b28f02137180bc97e826bfee144094ba8c3911`. The strict isolated-core profile rejects this memoryless scalar module by design. The browser-compatible lane is not a real browser test, an independent source compiler, or a strict AOT/OS-isolation proof. The exact carrier commit is `0185f0bfc88e642c921ec6d898b120f3967dd667`.

Three distinct source compiler targets passed this unchanged fixture, plus a separate execution-host profile. Derived bounded-method or sharded programs must remain separately classified; they do not qualify the unchanged source. Earlier entries above describe historical observations, not the latest state.
