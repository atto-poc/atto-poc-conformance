# Feature coverage

Rule: every feature is used by at least 2 of these 8 repositories.

Repositories: `atto-durable-objects.atto`, `atto-pingora-clone.atto`, `atto-streaming-graph.atto`, `atto-kafka-clone.atto`, `atto-orleans-demo.atto`, `atto-saga-engine.atto`, `atto-event-sourcing.atto`, `atto-stdio-cli-demo.atto`

Result: **192 / 192 features covered**.

| Feature | Area | Repos | Used in | Spec |
| --- | --- | --- | --- | --- |
| `import-namespace-default` | imports | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/static-imports-v2.md` |
| `import-ns-synonym` | imports | 5 | durable-objects, pingora-clone, kafka-clone, orleans-demo, stdio-cli-demo | `language/static-imports-v2.md` |
| `import-project-root` | imports | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/static-imports-v2.md` |
| `define-module` | imports | 2 | kafka-clone, orleans-demo | `spec/09-modules-and-aot.md` |
| `annotation-java-style` | annotations | 3 | kafka-clone, saga-engine, event-sourcing | `language/unified-annotations-attributes-v1.md` |
| `annotation-declaration` | annotations | 2 | saga-engine, event-sourcing | `language/unified-annotations-attributes-v1.md` |
| `annotation-retention-target` | annotations | 2 | saga-engine, event-sourcing | `language/unified-annotations-attributes-v1.md` |
| `attribute-outer` | annotations | 6 | durable-objects, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing | `language/unified-annotations-attributes-v1.md` |
| `attribute-inner` | annotations | 5 | durable-objects, pingora-clone, kafka-clone, saga-engine, event-sourcing | `language/unified-annotations-attributes-v1.md` |
| `annotation-contract` | annotations | 2 | saga-engine, event-sourcing | `language/unified-annotations-attributes-v1.md` |
| `annotation-actor-policy` | annotations | 2 | saga-engine, event-sourcing | `language/actor-scheduling-policy-v1.md` |
| `annotation-deprecated` | annotations | 2 | saga-engine, event-sourcing | `language/unified-annotations-attributes-v1.md` |
| `annotation-override-throws` | annotations | 2 | kafka-clone, saga-engine | `language/java-style-failure-signature-bodies-v1.md` |
| `newtype` | types | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing | `language/opaque-newtypes-bounds-const-generics-v1.md` |
| `newtype-where-bound` | types | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing | `language/opaque-newtypes-bounds-const-generics-v1.md` |
| `const-generics` | types | 2 | streaming-graph, kafka-clone | `language/opaque-newtypes-bounds-const-generics-v1.md` |
| `option-sugar` | types | 2 | pingora-clone, orleans-demo | `spec/27-optional-and-named-arguments.md` |
| `result-type` | types | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `spec/02-types-and-patterns.md` |
| `callable-type-fnc` | types | 6 | pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing | `language/canonical-lambdas-and-closures-v1.md` |
| `callable-type-Fnc` | types | 4 | pingora-clone, streaming-graph, orleans-demo, saga-engine | `language/unit-tuple-record-v3.md` |
| `tuple-bracket-type` | types | 2 | streaming-graph, orleans-demo | `language/unit-tuple-record-v3.md` |
| `refined-type` | types | 2 | pingora-clone, kafka-clone | `language/contract-refinement-v1.md` |
| `union-type` | types | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, event-sourcing, stdio-cli-demo | `grammar/grammar.ebnf union_type` |
| `type-alias` | types | 2 | pingora-clone, streaming-graph | `grammar/grammar.ebnf type_alias` |
| `sized-integers` | types | 5 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo | `decisions/2026-12-22-arithmetic.md` |
| `decimal-double` | types | 2 | pingora-clone, orleans-demo | `language/numeric-semantics-v1.md` |
| `struct` | declarations | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/struct-construction-v2.md` |
| `value-class` | declarations | 3 | durable-objects, streaming-graph, orleans-demo | `language/value-classes-v1.md` |
| `sealed-class` | declarations | 2 | pingora-clone, event-sourcing | `language/sealed-class-hierarchies-v1.md` |
| `final-class` | declarations | 3 | durable-objects, pingora-clone, event-sourcing | `language/sealed-class-hierarchies-v1.md` |
| `abstract-class` | declarations | 2 | pingora-clone, saga-engine | `grammar/grammar.ebnf class_modifier` |
| `class-extends-implements` | declarations | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/implements-receiver-conformance-v1.md` |
| `interface` | declarations | 4 | durable-objects, kafka-clone, saga-engine, stdio-cli-demo | `language/implements-receiver-conformance-v1.md` |
| `trait` | declarations | 3 | durable-objects, pingora-clone, stdio-cli-demo | `grammar/grammar.ebnf trait_decl` |
| `enum-adt` | declarations | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing | `spec/02-types-and-patterns.md` |
| `pattern-enum` | declarations | 3 | durable-objects, pingora-clone, kafka-clone | `language/pattern-enums-v1.md` |
| `record-decl` | declarations | 2 | pingora-clone, streaming-graph | `grammar/grammar.ebnf record_decl` |
| `define-const` | declarations | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/compile-time-constants-v1.md` |
| `constructor-overload` | declarations | 6 | durable-objects, pingora-clone, streaming-graph, kafka-clone, saga-engine, event-sourcing | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| `constructor-chaining` | declarations | 4 | durable-objects, pingora-clone, streaming-graph, kafka-clone | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| `fnc-overload-arity` | declarations | 4 | durable-objects, pingora-clone, kafka-clone, saga-engine | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| `class-invariant` | declarations | 3 | durable-objects, streaming-graph, kafka-clone | `language/design-by-contract-v1.md` |
| `protocol` | declarations | 3 | durable-objects, kafka-clone, saga-engine | `language/actor-protocol-typestate-v1.md` |
| `schema` | declarations | 2 | durable-objects, event-sourcing | `language/schema-contracts-migrations-v1.md` |
| `layout` | declarations | 2 | streaming-graph, kafka-clone | `language/define-layout-v1.md` |
| `capability` | declarations | 2 | durable-objects, stdio-cli-demo | `language/capability-declarations-v1.md` |
| `contract-block` | declarations | 2 | durable-objects, saga-engine | `language/reusable-contracts-v1.md` |
| `topic-decl` | declarations | 2 | streaming-graph, kafka-clone | `architecture/distributed-architecture-declarations-v1.md` |
| `ontology-decl` | declarations | 2 | orleans-demo, event-sourcing | `language/finite-ontology-concepts-v1.md` |
| `keyword-decl` | declarations | 2 | orleans-demo, saga-engine | `language/extensible-declarations-full-aot-v1.md` |
| `marker-brand` | declarations | 2 | kafka-clone, event-sourcing | `language/markers-brands-and-structural-identity-v1.md` |
| `state-container` | declarations | 2 | durable-objects, pingora-clone | `spec/state-containers-and-virtual-actors.md` |
| `static-method` | declarations | 2 | pingora-clone, stdio-cli-demo | `grammar/grammar.ebnf member` |
| `susp-effect` | callables | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/susp-effect-shorthand-v1.md` |
| `generator` | callables | 3 | durable-objects, streaming-graph, stdio-cli-demo | `language/iterator-stream-lazy-v1.md` |
| `yield-delegate` | callables | 2 | streaming-graph, stdio-cli-demo | `language/iterator-stream-lazy-v1.md` |
| `return-first-header` | callables | 2 | durable-objects, event-sourcing | `language/return-first-and-begin-callables-v1.md` |
| `colon-colon-body` | callables | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/callable-body-styles-v1.md` |
| `begin-body` | callables | 2 | pingora-clone, saga-engine | `language/return-first-and-begin-callables-v1.md` |
| `mtd-receiver` | callables | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing | `language/callable-body-styles-v1.md` |
| `contract-requires` | callables | 5 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo | `language/design-by-contract-v1.md` |
| `contract-ensures` | callables | 4 | durable-objects, streaming-graph, kafka-clone, orleans-demo | `language/design-by-contract-v1.md` |
| `raises-clause` | callables | 2 | durable-objects, stdio-cli-demo | `language/checked-throws-annotation-v1.md` |
| `omittable-param` | callables | 2 | durable-objects, kafka-clone | `spec/27-optional-and-named-arguments.md` |
| `using-capability-param` | callables | 2 | durable-objects, stdio-cli-demo | `language/capability-declarations-v1.md` |
| `mut-param` | callables | 3 | pingora-clone, streaming-graph, kafka-clone | `language/implicit-argument-borrow-v1.md` |
| `rebind-param` | callables | 2 | streaming-graph, kafka-clone | `language/implicit-argument-borrow-v1.md` |
| `named-args` | callables | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `spec/27-optional-and-named-arguments.md` |
| `named-arg-pun` | callables | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/named-argument-punning-v1.md` |
| `lambda-expression` | callables | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/canonical-lambdas-and-closures-v1.md` |
| `lambda-block` | callables | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/canonical-lambdas-and-closures-v1.md` |
| `suspending-lambda` | callables | 2 | streaming-graph, stdio-cli-demo | `language/suspending-pipeline-stage-v1.md` |
| `paren-free-do` | callables | 3 | orleans-demo, saga-engine, event-sourcing | `language/callable-invocation-intrinsics-v1.md` |
| `callable-call-member` | callables | 2 | orleans-demo, saga-engine | `language/callable-invocation-intrinsics-v1.md` |
| `callable-apply` | callables | 3 | streaming-graph, orleans-demo, event-sourcing | `language/callable-invocation-intrinsics-v1.md` |
| `callable-partial-hole` | callables | 2 | orleans-demo, saga-engine | `language/explicit-invocation-v1.md` |
| `callable-curry` | callables | 2 | saga-engine, event-sourcing | `language/explicit-invocation-v1.md` |
| `callable-signature-bang` | callables | 2 | orleans-demo, event-sourcing | `language/explicit-invocation-v1.md` |
| `callable-ref` | callables | 2 | saga-engine, event-sourcing | `language/explicit-invocation-v1.md` |
| `callable-compose` | callables | 2 | pingora-clone, saga-engine | `language/explicit-invocation-v1.md` |
| `paren-free-plain-call` | callables | 6 | durable-objects, pingora-clone, streaming-graph, orleans-demo, saga-engine, event-sourcing | `language/unparenthesized-invocation-v1.md` |
| `set-arrow-local` | mutation | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `spec/27-optional-and-named-arguments.md` |
| `set-arrow-field` | mutation | 6 | durable-objects, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `decisions/2026-12-26-field-writes-name-receiver.md` |
| `set-compound` | mutation | 5 | streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing | `language/math-mutation-named-shapes-v1.md` |
| `set-increment` | mutation | 2 | pingora-clone, streaming-graph | `language/math-mutation-named-shapes-v1.md` |
| `let-mut` | mutation | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/local-binding-mutability-v1.md` |
| `val-binding` | mutation | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/local-binding-mutability-v1.md` |
| `const-local` | mutation | 3 | pingora-clone, kafka-clone, stdio-cli-demo | `spec/27-implicit-const-and-const-mut.md` |
| `tuple-destructure` | mutation | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing | `language/tuple-destructuring-v1.md` |
| `caret-return` | control | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/return-shorthand-and-sequences-v1.md` |
| `value-if` | control | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing | `spec/27-value-conditionals-and-do-if.md` |
| `imperative-if-do` | control | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `spec/27-value-conditionals-and-do-if.md` |
| `elif` | control | 2 | pingora-clone, orleans-demo | `spec/27-value-conditionals-and-do-if.md` |
| `unless` | control | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing | `spec/ifnot-unless.md` |
| `guard` | control | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `spec/29-guard.md` |
| `while-do-done` | control | 6 | pingora-clone, streaming-graph, kafka-clone, saga-engine, event-sourcing, stdio-cli-demo | `spec/27-loops-and-iteration.md` |
| `for-in-do` | control | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `spec/27-loops-and-iteration.md` |
| `for-range` | control | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `spec/23-range-iteration-and-value-blocks.md` |
| `loop` | control | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, stdio-cli-demo | `spec/27-loops-and-iteration.md` |
| `for-await` | control | 2 | streaming-graph, kafka-clone | `language/iterator-stream-lazy-v1.md` |
| `match-over-typed` | control | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/typed-match-switch-arms-v1.md` |
| `do-match-void` | control | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/typed-match-switch-arms-v1.md` |
| `match-arm-type` | control | 2 | durable-objects, event-sourcing | `language/typed-match-switch-arms-v1.md` |
| `match-guard-when` | control | 6 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, event-sourcing | `language/typed-match-switch-arms-v1.md` |
| `switch-case-default` | control | 2 | durable-objects, pingora-clone | `language/typed-match-switch-arms-v1.md` |
| `is-narrowing-arm` | control | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, event-sourcing, stdio-cli-demo | `language/type-tests-casts-and-using-v1.md` |
| `pipeline-subject-match` | control | 2 | durable-objects, pingora-clone | `language/pipeline-control-subject-patterns-v1.md` |
| `pipe-operator` | control | 6 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, stdio-cli-demo | `language/pipeline-control-subject-patterns-v1.md` |
| `seq-block` | control | 4 | durable-objects, pingora-clone, kafka-clone, event-sourcing | `language/return-shorthand-and-sequences-v1.md` |
| `maybe-else` | control | 2 | durable-objects, kafka-clone | `language/maybe-else-defer-v1.md` |
| `defer` | control | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, event-sourcing, stdio-cli-demo | `decisions/2026-12-22-drop-cleanup-ordering.md` |
| `try-catch-finally` | control | 3 | pingora-clone, orleans-demo, stdio-cli-demo | `language/imperative-try-blocks-v1.md` |
| `throw-bang` | control | 5 | pingora-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `spec/07-errors-and-failure.md` |
| `raise-bang` | control | 5 | durable-objects, pingora-clone, streaming-graph, orleans-demo, stdio-cli-demo | `spec/07-errors-and-failure.md` |
| `trap-bang` | control | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/trap-result-v1.md` |
| `question-propagation` | control | 6 | durable-objects, pingora-clone, kafka-clone, orleans-demo, saga-engine, event-sourcing | `spec/07-errors-and-failure.md` |
| `recover` | control | 3 | pingora-clone, orleans-demo, stdio-cli-demo | `language/defer-recover-unwind-v1.md` |
| `with-timeout` | control | 2 | durable-objects, pingora-clone | `language/scoped-resource-timeout-v1.md` |
| `using-const-alias` | control | 3 | pingora-clone, orleans-demo, stdio-cli-demo | `owner rule R2 (decisions/2026-12-26-grammar-tip-sync.md)` |
| `using-mut-alias` | control | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing | `owner rule R2 (decisions/2026-12-26-grammar-tip-sync.md)` |
| `with-copy-update` | expressions | 6 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, event-sourcing | `language/with-copy-update-v1.md` |
| `map-literal-entry` | expressions | 5 | durable-objects, pingora-clone, kafka-clone, orleans-demo, saga-engine | `language/inline-collection-literals-v1.md` |
| `brace-bar-record` | expressions | 2 | durable-objects, pingora-clone | `language/unit-tuple-record-v3.md` |
| `list-spread` | expressions | 5 | durable-objects, streaming-graph, orleans-demo, saga-engine, event-sourcing | `language/collection-slice-spread-v1.md` |
| `tuple-literal` | expressions | 2 | pingora-clone, orleans-demo | `language/unit-tuple-record-v3.md` |
| `duration-literal` | expressions | 6 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine | `language/timers-and-sleep-v1.md` |
| `symbol-literal` | expressions | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `grammar/grammar.ebnf symbol_literal` |
| `string-interpolation` | expressions | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing | `grammar/grammar.ebnf interpolation` |
| `template-literal` | expressions | 2 | durable-objects, event-sourcing | `language/checked-template-literals-v1.md` |
| `regex-bang` | expressions | 2 | pingora-clone, stdio-cli-demo | `language/regex-bang-patterns-v1.md` |
| `word-comparisons` | expressions | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing | `grammar/grammar.ebnf comparison` |
| `eq-operator` | expressions | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `proposals/equality-value-vs-identity.md` |
| `boolean-words` | expressions | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `owner decision (and/or/xor)` |
| `bool-builtins` | expressions | 2 | orleans-demo, saga-engine | `owner decision (And/Or/Xor)` |
| `bitwise-shift` | expressions | 4 | kafka-clone, orleans-demo, saga-engine, stdio-cli-demo | `language/bitwise-and-stream-operators-v1.md` |
| `unicode-identifiers` | expressions | 2 | pingora-clone, orleans-demo | `spec/16-lexical-and-grammar-reference.md` |
| `nested-block-comment` | expressions | 2 | pingora-clone, kafka-clone | `spec/16-lexical-and-grammar-reference.md` |
| `is-type-test` | expressions | 2 | pingora-clone, orleans-demo | `language/type-tests-casts-and-using-v1.md` |
| `null-coalesce` | expressions | 3 | durable-objects, kafka-clone, orleans-demo | `spec/27-optional-and-named-arguments.md` |
| `lazy-iterator-collect` | expressions | 6 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, event-sourcing | `language/iterator-stream-lazy-v1.md` |
| `list-head-tail-pattern` | patterns | 3 | durable-objects, streaming-graph, kafka-clone | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| `record-pattern` | patterns | 2 | pingora-clone, streaming-graph | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| `adt-discard-pattern` | patterns | 5 | durable-objects, pingora-clone, kafka-clone, orleans-demo, event-sourcing | `language/adt-payload-discard-patterns-v1.md` |
| `range-pattern` | patterns | 2 | durable-objects, pingora-clone | `language/pattern-enums-v1.md` |
| `binary-packet-pattern` | patterns | 3 | durable-objects, pingora-clone, kafka-clone | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| `bytes-sequence-pattern` | patterns | 2 | durable-objects, pingora-clone | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| `bits-segment` | patterns | 2 | durable-objects, pingora-clone | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| `endian-segment` | patterns | 3 | durable-objects, pingora-clone, kafka-clone | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| `pattern-typed-arm` | patterns | 2 | pingora-clone, stdio-cli-demo | `language/first-class-pattern-values-v1.md` |
| `take-callsite` | ownership | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, stdio-cli-demo | `language/ownership-vocabulary-v1.md` |
| `share-callsite` | ownership | 4 | pingora-clone, streaming-graph, kafka-clone, orleans-demo | `language/ownership-vocabulary-v1.md` |
| `copy-callsite` | ownership | 4 | durable-objects, pingora-clone, kafka-clone, orleans-demo | `language/ownership-vocabulary-v1.md` |
| `copy-deep` | ownership | 2 | durable-objects, streaming-graph | `language/ownership-vocabulary-v1.md` |
| `drop-bang` | ownership | 3 | durable-objects, pingora-clone, orleans-demo | `decisions/2026-12-22-drop-cleanup-ordering.md` |
| `mut-callsite-loan` | ownership | 2 | pingora-clone, streaming-graph | `language/implicit-argument-borrow-v1.md` |
| `ownership-bang-intrinsics` | ownership | 2 | streaming-graph, kafka-clone | `language/ownership-vocabulary-v1.md` |
| `lifetime-relation` | ownership | 2 | streaming-graph, stdio-cli-demo | `spec/27-inferred-lifetimes.md` |
| `macro-expand` | ownership | 2 | durable-objects, stdio-cli-demo | `language/macro-invocation-expand-bang-v1.md` |
| `type-query` | ownership | 2 | kafka-clone, stdio-cli-demo | `language/return-type-queries-and-inference-v1.md` |
| `define-actor` | actors | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `spec/05-actors-and-state.md` |
| `serial-actor` | actors | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `spec/05-actors-and-state.md` |
| `durable-actor` | actors | 4 | durable-objects, pingora-clone, saga-engine, event-sourcing | `language/actor-persistence-v1.md` |
| `persistent-actor` | actors | 2 | durable-objects, pingora-clone | `language/actor-persistence-v1.md` |
| `virtual-actor` | actors | 2 | pingora-clone, orleans-demo | `spec/20-virtual-actors-directory-inspection.md` |
| `execution-class-actor` | actors | 2 | pingora-clone, stdio-cli-demo | `language/actor-execution-classes-v1.md` |
| `supervisor` | actors | 5 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo | `spec/13-supervisor-hierarchies.md` |
| `actor-receives-emits` | actors | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/declared-actor-pipe-signatures-v1.md` |
| `actor-mail-union` | actors | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, event-sourcing, stdio-cli-demo | `decisions/2026-12-22-actor-hop-fences.md` |
| `handle-state` | actors | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `decisions/2026-12-22-actor-hop-fences.md` |
| `state-block` | actors | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `spec/05-actors-and-state.md` |
| `init-block-take-init` | actors | 5 | durable-objects, streaming-graph, kafka-clone, orleans-demo, saga-engine | `language/actor-spawn-options-v1.md` |
| `spawn-with-options` | actors | 6 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine | `language/actor-spawn-options-v1.md` |
| `unary-request-reply` | actors | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/actor-job-envelope-v1.md` |
| `respond-with` | actors | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `language/actor-job-envelope-v1.md` |
| `detached-reply` | actors | 2 | kafka-clone, orleans-demo | `language/actor-job-envelope-v1.md` |
| `send-to` | actors | 4 | pingora-clone, streaming-graph, kafka-clone, orleans-demo | `spec/05-actors-and-state.md` |
| `emit` | actors | 4 | durable-objects, streaming-graph, event-sourcing, stdio-cli-demo | `language/declared-actor-pipe-signatures-v1.md` |
| `actor-pipe-graph` | actors | 3 | pingora-clone, streaming-graph, stdio-cli-demo | `language/actor-pipe-port-contracts-v1.md` |
| `lifecycle-bang` | actors | 5 | durable-objects, streaming-graph, kafka-clone, orleans-demo, event-sourcing | `language/actor-lifecycle-bang-v1.md` |
| `virtual-actor-get` | actors | 2 | durable-objects, pingora-clone | `spec/20-virtual-actors-directory-inspection.md` |
| `pubsub-topic` | actors | 2 | streaming-graph, kafka-clone | `language/actor-pubsub-v1.md` |
| `task-typed` | actors | 4 | streaming-graph, kafka-clone, orleans-demo, stdio-cli-demo | `language/typed-task-payload-sync-v1.md` |
| `do-nb` | actors | 3 | durable-objects, streaming-graph, kafka-clone | `decisions/2026-12-22-suspension.md` |
| `await` | actors | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `decisions/2026-12-22-suspension.md` |
| `select-arm-policies` | actors | 3 | durable-objects, pingora-clone, streaming-graph | `language/select-arm-policies-v1.md` |
| `counted-select` | actors | 2 | streaming-graph, kafka-clone | `language/counted-select-v1.md` |
| `channel-io-direction` | actors | 7 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing | `language/io-direction-shorthand-v1.md` |
| `channel-immediate-probe` | actors | 2 | pingora-clone, streaming-graph | `spec/27-channel-immediate-probes.md` |
| `postfix-channel-read` | actors | 2 | durable-objects, kafka-clone | `language/postfix-channel-read-expression-v1.md` |
| `telemetry-span` | actors | 8 | durable-objects, pingora-clone, streaming-graph, kafka-clone, orleans-demo, saga-engine, event-sourcing, stdio-cli-demo | `spec/27-telemetry-source-identity-and-tracing.md` |
| `permissions-attribute` | actors | 3 | durable-objects, pingora-clone, kafka-clone | `language/host-permissions-v1.md` |
| `event-sourcing-decide-apply` | actors | 2 | kafka-clone, event-sourcing | `architecture/event-sourced-actors-v1.md` |
