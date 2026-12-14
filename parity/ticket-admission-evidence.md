# Ticket admission scalar projection

Scope: sequential bounded generation/active-ticket transition, not an actor runtime, concurrent lease, or network proof.

Exact source blob `e671d1340a5516ce35fe93b0ce61399f71460a00`; 250 assertions over 125 abstract inputs. Rust/Wasm compiler `e76375c6708bf311962d42d8e002ab80480a3680` returned 42 with zero panic code; LLVM `8855adea46ddf9e4e832d632b77d7f7b01b1a761` returned 42 at O0 and O2. The alternate private runner actually executed these lanes, verified the source blob, and ran an unbound-symbol negative control: https://github.com/attomq/atto-ci/actions/runs/49217548808.

Unchanged-source rejection was observed on JS `c34b7618a6c68110b3bd182c5e5b0a9d76aabd3c` (expanded expression depth), Forge `3028e7e6759b083134089b299b435fc088df53ef` (E_PARSE_LEXICAL), and Cranelift `3d6d448f6df909dc4717e564557226743174933b` (E_PIPE_TOKEN_LIMIT). Java, .NET and a separate Wasm host were not executed. None is counted as a pass. The new workflow gates only the two demonstrated compiler targets; do not silently rewrite or shard the canonical source when reporting full-fixture admission.
