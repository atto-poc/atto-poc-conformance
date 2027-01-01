# Feature coverage

Rule: every feature is used by at least 2 of these 8 repositories.

Repositories: `atto-durable-objects.atto`, `atto-pingora-clone.atto`, `atto-streaming-graph.atto`, `atto-kafka-clone.atto`, `atto-orleans-demo.atto`, `atto-saga-engine.atto`, `atto-event-sourcing.atto`, `atto-stdio-cli-demo.atto`

Result: **209 / 209 features covered**.

Comments and string contents do not count. "App repos" counts repos that use the feature outside `tests/`, `verification/` and `scenarios/` fixtures. 30 covered features reach 2 only through fixtures: `option-sugar`, `tuple-bracket-type`, `refined-type`, `type-alias`, `decimal-double`, `abstract-class`, `record-decl`, `state-container`, `static-method`, `callable-call-member`, `callable-apply`, `callable-partial-hole`, `callable-signature-bang`, `const-local`, `match-arm-type`, `try-catch-finally`, `recover`, `using-const-alias`, `brace-bar-record`, `tuple-literal`, `bool-builtins`, `unicode-identifiers`, `nested-block-comment`, `is-type-test`, `persistent-actor`, `virtual-actor`, `virtual-actor-get`, `state-container-state-block`, `unary-actor`, `infer-binder`.

| Feature | Area | Repos | App repos | Spec |
| --- | --- | --- | --- | --- |
| [`import-namespace-default`](#import-namespace-default) | imports | 8 | 8 | `language/static-imports-v2.md` |
| [`import-ns-synonym`](#import-ns-synonym) | imports | 5 | 4 | `language/static-imports-v2.md` |
| [`import-project-root`](#import-project-root) | imports | 8 | 8 | `language/static-imports-v2.md` |
| [`define-module`](#define-module) | imports | 3 | 3 | `spec/09-modules-and-aot.md` |
| [`annotation-java-style`](#annotation-java-style) | annotations | 3 | 3 | `language/unified-annotations-attributes-v1.md` |
| [`annotation-declaration`](#annotation-declaration) | annotations | 2 | 2 | `language/unified-annotations-attributes-v1.md` |
| [`annotation-retention-target`](#annotation-retention-target) | annotations | 2 | 2 | `language/unified-annotations-attributes-v1.md` |
| [`attribute-outer`](#attribute-outer) | annotations | 6 | 2 | `language/unified-annotations-attributes-v1.md` |
| [`attribute-inner`](#attribute-inner) | annotations | 5 | 5 | `language/unified-annotations-attributes-v1.md` |
| [`annotation-contract`](#annotation-contract) | annotations | 2 | 2 | `language/unified-annotations-attributes-v1.md` |
| [`annotation-actor-policy`](#annotation-actor-policy) | annotations | 2 | 2 | `language/actor-scheduling-policy-v1.md` |
| [`annotation-deprecated`](#annotation-deprecated) | annotations | 2 | 2 | `language/unified-annotations-attributes-v1.md` |
| [`annotation-override-throws`](#annotation-override-throws) | annotations | 2 | 2 | `language/java-style-failure-signature-bodies-v1.md` |
| [`newtype`](#newtype) | types | 7 | 7 | `language/opaque-newtypes-bounds-const-generics-v1.md` |
| [`newtype-where-bound`](#newtype-where-bound) | types | 7 | 7 | `language/opaque-newtypes-bounds-const-generics-v1.md` |
| [`const-generics`](#const-generics) | types | 2 | 2 | `language/opaque-newtypes-bounds-const-generics-v1.md` |
| [`option-sugar`](#option-sugar) | types | 2 | 0 | `spec/27-optional-and-named-arguments.md` |
| [`result-type`](#result-type) | types | 8 | 8 | `spec/02-types-and-patterns.md` |
| [`callable-type-fnc`](#callable-type-fnc) | types | 6 | 5 | `language/canonical-lambdas-and-closures-v1.md` |
| [`callable-type-Fnc`](#callable-type-Fnc) | types | 4 | 3 | `language/unit-tuple-record-v3.md` |
| [`tuple-bracket-type`](#tuple-bracket-type) | types | 2 | 1 | `language/unit-tuple-record-v3.md` |
| [`refined-type`](#refined-type) | types | 2 | 1 | `language/contract-refinement-v1.md` |
| [`union-type`](#union-type) | types | 7 | 7 | `grammar/grammar.ebnf union_type` |
| [`type-alias`](#type-alias) | types | 2 | 1 | `grammar/grammar.ebnf type_alias` |
| [`sized-integers`](#sized-integers) | types | 5 | 5 | `decisions/2026-12-22-arithmetic.md` |
| [`decimal-double`](#decimal-double) | types | 2 | 0 | `language/numeric-semantics-v1.md` |
| [`struct`](#struct) | declarations | 8 | 8 | `language/struct-construction-v2.md` |
| [`value-class`](#value-class) | declarations | 3 | 3 | `language/value-classes-v1.md` |
| [`sealed-class`](#sealed-class) | declarations | 2 | 2 | `language/sealed-class-hierarchies-v1.md` |
| [`final-class`](#final-class) | declarations | 3 | 3 | `language/sealed-class-hierarchies-v1.md` |
| [`abstract-class`](#abstract-class) | declarations | 2 | 1 | `grammar/grammar.ebnf class_modifier` |
| [`class-extends-implements`](#class-extends-implements) | declarations | 8 | 8 | `language/implements-receiver-conformance-v1.md` |
| [`interface`](#interface) | declarations | 4 | 4 | `language/implements-receiver-conformance-v1.md` |
| [`trait`](#trait) | declarations | 3 | 2 | `grammar/grammar.ebnf trait_decl` |
| [`enum-adt`](#enum-adt) | declarations | 7 | 7 | `spec/02-types-and-patterns.md` |
| [`pattern-enum`](#pattern-enum) | declarations | 3 | 3 | `language/pattern-enums-v1.md` |
| [`record-decl`](#record-decl) | declarations | 2 | 1 | `grammar/grammar.ebnf record_decl` |
| [`define-const`](#define-const) | declarations | 8 | 8 | `language/compile-time-constants-v1.md` |
| [`constructor-overload`](#constructor-overload) | declarations | 4 | 4 | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| [`constructor-chaining`](#constructor-chaining) | declarations | 4 | 4 | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| [`fnc-overload-arity`](#fnc-overload-arity) | declarations | 2 | 2 | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| [`class-invariant`](#class-invariant) | declarations | 3 | 3 | `language/design-by-contract-v1.md` |
| [`protocol`](#protocol) | declarations | 3 | 3 | `language/actor-protocol-typestate-v1.md` |
| [`schema`](#schema) | declarations | 2 | 2 | `language/schema-contracts-migrations-v1.md` |
| [`layout`](#layout) | declarations | 2 | 2 | `language/define-layout-v1.md` |
| [`capability`](#capability) | declarations | 2 | 2 | `language/capability-declarations-v1.md` |
| [`contract-block`](#contract-block) | declarations | 2 | 2 | `language/reusable-contracts-v1.md` |
| [`topic-decl`](#topic-decl) | declarations | 2 | 2 | `architecture/distributed-architecture-declarations-v1.md` |
| [`ontology-decl`](#ontology-decl) | declarations | 2 | 2 | `language/finite-ontology-concepts-v1.md` |
| [`keyword-decl`](#keyword-decl) | declarations | 2 | 2 | `language/extensible-declarations-full-aot-v1.md` |
| [`marker-brand`](#marker-brand) | declarations | 2 | 2 | `language/markers-brands-and-structural-identity-v1.md` |
| [`state-container`](#state-container) | declarations | 2 | 1 | `spec/state-containers-and-virtual-actors.md` |
| [`static-method`](#static-method) | declarations | 2 | 1 | `grammar/grammar.ebnf member` |
| [`susp-effect`](#susp-effect) | callables | 8 | 8 | `language/susp-effect-shorthand-v1.md` |
| [`generator`](#generator) | callables | 3 | 2 | `language/iterator-stream-lazy-v1.md` |
| [`yield-delegate`](#yield-delegate) | callables | 2 | 2 | `language/iterator-stream-lazy-v1.md` |
| [`return-first-header`](#return-first-header) | callables | 2 | 2 | `language/return-first-and-begin-callables-v1.md` |
| [`colon-colon-body`](#colon-colon-body) | callables | 8 | 8 | `language/callable-body-styles-v1.md` |
| [`begin-body`](#begin-body) | callables | 2 | 2 | `language/return-first-and-begin-callables-v1.md` |
| [`mtd-receiver`](#mtd-receiver) | callables | 7 | 7 | `language/callable-body-styles-v1.md` |
| [`contract-requires`](#contract-requires) | callables | 5 | 5 | `language/design-by-contract-v1.md` |
| [`contract-ensures`](#contract-ensures) | callables | 4 | 4 | `language/design-by-contract-v1.md` |
| [`raises-clause`](#raises-clause) | callables | 2 | 2 | `language/checked-throws-annotation-v1.md` |
| [`omittable-param`](#omittable-param) | callables | 2 | 2 | `spec/27-optional-and-named-arguments.md` |
| [`using-capability-param`](#using-capability-param) | callables | 2 | 2 | `language/capability-declarations-v1.md` |
| [`mut-param`](#mut-param) | callables | 3 | 2 | `language/implicit-argument-borrow-v1.md` |
| [`rebind-param`](#rebind-param) | callables | 2 | 2 | `language/implicit-argument-borrow-v1.md` |
| [`named-args`](#named-args) | callables | 8 | 8 | `spec/27-optional-and-named-arguments.md` |
| [`named-arg-pun`](#named-arg-pun) | callables | 7 | 7 | `language/named-argument-punning-v1.md` |
| [`lambda-expression`](#lambda-expression) | callables | 8 | 8 | `language/canonical-lambdas-and-closures-v1.md` |
| [`lambda-block`](#lambda-block) | callables | 8 | 8 | `language/canonical-lambdas-and-closures-v1.md` |
| [`suspending-lambda`](#suspending-lambda) | callables | 2 | 2 | `language/suspending-pipeline-stage-v1.md` |
| [`paren-free-do`](#paren-free-do) | callables | 3 | 3 | `language/callable-invocation-intrinsics-v1.md` |
| [`callable-call-member`](#callable-call-member) | callables | 2 | 1 | `language/callable-invocation-intrinsics-v1.md` |
| [`callable-apply`](#callable-apply) | callables | 2 | 1 | `language/callable-invocation-intrinsics-v1.md` |
| [`callable-partial-hole`](#callable-partial-hole) | callables | 2 | 1 | `language/explicit-invocation-v1.md` |
| [`callable-curry`](#callable-curry) | callables | 2 | 2 | `language/explicit-invocation-v1.md` |
| [`callable-signature-bang`](#callable-signature-bang) | callables | 2 | 1 | `language/explicit-invocation-v1.md` |
| [`callable-ref`](#callable-ref) | callables | 2 | 2 | `language/explicit-invocation-v1.md` |
| [`callable-compose`](#callable-compose) | callables | 2 | 2 | `language/explicit-invocation-v1.md` |
| [`paren-free-plain-call`](#paren-free-plain-call) | callables | 2 | 2 | `language/unparenthesized-invocation-v1.md` |
| [`set-arrow-local`](#set-arrow-local) | mutation | 8 | 7 | `spec/27-optional-and-named-arguments.md` |
| [`set-arrow-field`](#set-arrow-field) | mutation | 8 | 8 | `decisions/2026-12-31-method-receivers-and-field-writes.md` |
| [`set-compound`](#set-compound) | mutation | 6 | 6 | `language/math-mutation-named-shapes-v1.md` |
| [`set-increment`](#set-increment) | mutation | 2 | 2 | `language/math-mutation-named-shapes-v1.md` |
| [`let-mut`](#let-mut) | mutation | 8 | 8 | `language/local-binding-mutability-v1.md` |
| [`val-binding`](#val-binding) | mutation | 8 | 8 | `language/local-binding-mutability-v1.md` |
| [`const-local`](#const-local) | mutation | 2 | 0 | `spec/27-implicit-const-and-const-mut.md` |
| [`tuple-destructure`](#tuple-destructure) | mutation | 7 | 7 | `language/tuple-destructuring-v1.md` |
| [`caret-return`](#caret-return) | control | 8 | 8 | `language/return-shorthand-and-sequences-v1.md` |
| [`value-if`](#value-if) | control | 7 | 7 | `spec/27-value-conditionals-and-do-if.md` |
| [`imperative-if-do`](#imperative-if-do) | control | 8 | 8 | `spec/27-value-conditionals-and-do-if.md` |
| [`elif`](#elif) | control | 4 | 3 | `spec/27-value-conditionals-and-do-if.md` |
| [`unless`](#unless) | control | 7 | 7 | `spec/ifnot-unless.md` |
| [`guard`](#guard) | control | 8 | 8 | `spec/29-guard.md` |
| [`while-do-done`](#while-do-done) | control | 6 | 5 | `spec/27-loops-and-iteration.md` |
| [`for-in-do`](#for-in-do) | control | 8 | 8 | `spec/27-loops-and-iteration.md` |
| [`for-range`](#for-range) | control | 7 | 5 | `spec/23-range-iteration-and-value-blocks.md` |
| [`loop`](#loop) | control | 7 | 6 | `spec/27-loops-and-iteration.md` |
| [`for-await`](#for-await) | control | 2 | 2 | `language/iterator-stream-lazy-v1.md` |
| [`match-over-typed`](#match-over-typed) | control | 8 | 8 | `language/typed-match-switch-arms-v1.md` |
| [`do-match-void`](#do-match-void) | control | 8 | 8 | `language/typed-match-switch-arms-v1.md` |
| [`match-arm-type`](#match-arm-type) | control | 2 | 1 | `language/typed-match-switch-arms-v1.md` |
| [`match-guard-when`](#match-guard-when) | control | 6 | 6 | `language/typed-match-switch-arms-v1.md` |
| [`switch-case-default`](#switch-case-default) | control | 2 | 2 | `language/typed-match-switch-arms-v1.md` |
| [`is-narrowing-arm`](#is-narrowing-arm) | control | 6 | 6 | `language/type-tests-casts-and-using-v1.md` |
| [`pipeline-subject-match`](#pipeline-subject-match) | control | 2 | 2 | `language/pipeline-control-subject-patterns-v1.md` |
| [`pipe-operator`](#pipe-operator) | control | 6 | 5 | `language/pipeline-control-subject-patterns-v1.md` |
| [`seq-block`](#seq-block) | control | 2 | 2 | `language/return-shorthand-and-sequences-v1.md` |
| [`maybe-else`](#maybe-else) | control | 2 | 2 | `language/maybe-else-defer-v1.md` |
| [`defer`](#defer) | control | 6 | 6 | `decisions/2026-12-22-drop-cleanup-ordering.md` |
| [`try-catch-finally`](#try-catch-finally) | control | 3 | 1 | `language/imperative-try-blocks-v1.md` |
| [`throw-bang`](#throw-bang) | control | 6 | 5 | `spec/07-errors-and-failure.md` |
| [`raise-bang`](#raise-bang) | control | 5 | 3 | `spec/07-errors-and-failure.md` |
| [`trap-bang`](#trap-bang) | control | 8 | 7 | `language/trap-result-v1.md` |
| [`question-propagation`](#question-propagation) | control | 6 | 6 | `spec/07-errors-and-failure.md` |
| [`recover`](#recover) | control | 3 | 1 | `language/defer-recover-unwind-v1.md` |
| [`with-timeout`](#with-timeout) | control | 2 | 2 | `language/scoped-resource-timeout-v1.md` |
| [`using-const-alias`](#using-const-alias) | control | 2 | 0 | `decisions/2026-12-26-grammar-tip-sync.md` |
| [`using-mut-alias`](#using-mut-alias) | control | 8 | 8 | `decisions/2026-12-26-grammar-tip-sync.md` |
| [`with-copy-update`](#with-copy-update) | expressions | 6 | 6 | `language/with-copy-update-v1.md` |
| [`map-literal-entry`](#map-literal-entry) | expressions | 5 | 5 | `language/inline-collection-literals-v1.md` |
| [`brace-bar-record`](#brace-bar-record) | expressions | 2 | 1 | `language/unit-tuple-record-v3.md` |
| [`list-spread`](#list-spread) | expressions | 5 | 5 | `language/collection-slice-spread-v1.md` |
| [`tuple-literal`](#tuple-literal) | expressions | 3 | 1 | `language/unit-tuple-record-v3.md` |
| [`duration-literal`](#duration-literal) | expressions | 5 | 5 | `language/timers-and-sleep-v1.md` |
| [`symbol-literal`](#symbol-literal) | expressions | 8 | 8 | `grammar/grammar.ebnf symbol_literal` |
| [`string-interpolation`](#string-interpolation) | expressions | 7 | 7 | `grammar/grammar.ebnf interpolation` |
| [`template-literal`](#template-literal) | expressions | 2 | 2 | `language/checked-template-literals-v1.md` |
| [`regex-bang`](#regex-bang) | expressions | 2 | 2 | `language/regex-bang-patterns-v1.md` |
| [`word-comparisons`](#word-comparisons) | expressions | 8 | 7 | `grammar/grammar.ebnf comparison` |
| [`eq-operator`](#eq-operator) | expressions | 8 | 8 | `proposals/equality-value-vs-identity.md` |
| [`boolean-words`](#boolean-words) | expressions | 7 | 7 | `docs/CANONICAL_BOOLEAN_OPERATORS_V1.md` |
| [`bool-builtins`](#bool-builtins) | expressions | 2 | 1 | `docs/CANONICAL_BOOLEAN_OPERATORS_V1.md` |
| [`bitwise-shift`](#bitwise-shift) | expressions | 2 | 2 | `language/bitwise-and-stream-operators-v1.md` |
| [`unicode-identifiers`](#unicode-identifiers) | expressions | 2 | 1 | `spec/16-lexical-and-grammar-reference.md` |
| [`nested-block-comment`](#nested-block-comment) | expressions | 2 | 1 | `spec/16-lexical-and-grammar-reference.md` |
| [`is-type-test`](#is-type-test) | expressions | 2 | 0 | `language/type-tests-casts-and-using-v1.md` |
| [`null-coalesce`](#null-coalesce) | expressions | 3 | 3 | `spec/27-optional-and-named-arguments.md` |
| [`lazy-iterator-collect`](#lazy-iterator-collect) | expressions | 6 | 6 | `language/iterator-stream-lazy-v1.md` |
| [`list-head-tail-pattern`](#list-head-tail-pattern) | patterns | 3 | 3 | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| [`record-pattern`](#record-pattern) | patterns | 2 | 2 | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| [`adt-discard-pattern`](#adt-discard-pattern) | patterns | 5 | 5 | `language/adt-payload-discard-patterns-v1.md` |
| [`range-pattern`](#range-pattern) | patterns | 2 | 2 | `language/pattern-enums-v1.md` |
| [`binary-packet-pattern`](#binary-packet-pattern) | patterns | 3 | 3 | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| [`bytes-sequence-pattern`](#bytes-sequence-pattern) | patterns | 2 | 2 | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| [`bits-segment`](#bits-segment) | patterns | 2 | 2 | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| [`endian-segment`](#endian-segment) | patterns | 3 | 3 | `spec/27-aot-overloads-nested-and-binary-patterns.md` |
| [`pattern-typed-arm`](#pattern-typed-arm) | patterns | 2 | 2 | `language/first-class-pattern-values-v1.md` |
| [`take-callsite`](#take-callsite) | ownership | 7 | 7 | `language/ownership-vocabulary-v1.md` |
| [`share-callsite`](#share-callsite) | ownership | 4 | 2 | `language/ownership-vocabulary-v1.md` |
| [`copy-callsite`](#copy-callsite) | ownership | 4 | 3 | `language/ownership-vocabulary-v1.md` |
| [`copy-deep`](#copy-deep) | ownership | 2 | 2 | `language/ownership-vocabulary-v1.md` |
| [`drop-bang`](#drop-bang) | ownership | 3 | 2 | `decisions/2026-12-22-drop-cleanup-ordering.md` |
| [`borrow-callsite`](#borrow-callsite) | ownership | 3 | 3 | `decisions/2026-12-31-ownership-operators-call-site-only.md` |
| [`ownership-bang-intrinsics`](#ownership-bang-intrinsics) | ownership | 2 | 2 | `language/ownership-vocabulary-v1.md` |
| [`lifetime-relation`](#lifetime-relation) | ownership | 3 | 2 | `spec/27-inferred-lifetimes.md` |
| [`macro-expand`](#macro-expand) | ownership | 2 | 2 | `language/macro-invocation-expand-bang-v1.md` |
| [`type-query`](#type-query) | ownership | 2 | 2 | `language/return-type-queries-and-inference-v1.md` |
| [`define-actor`](#define-actor) | actors | 8 | 8 | `spec/05-actors-and-state.md` |
| [`serial-actor`](#serial-actor) | actors | 8 | 7 | `spec/05-actors-and-state.md` |
| [`durable-actor`](#durable-actor) | actors | 4 | 3 | `language/actor-persistence-v1.md` |
| [`persistent-actor`](#persistent-actor) | actors | 2 | 1 | `language/actor-persistence-v1.md` |
| [`virtual-actor`](#virtual-actor) | actors | 2 | 1 | `spec/20-virtual-actors-directory-inspection.md` |
| [`execution-class-actor`](#execution-class-actor) | actors | 2 | 2 | `language/actor-execution-classes-v1.md` |
| [`supervisor`](#supervisor) | actors | 5 | 5 | `spec/13-supervisor-hierarchies.md` |
| [`actor-receives-emits`](#actor-receives-emits) | actors | 8 | 8 | `language/declared-actor-pipe-signatures-v1.md` |
| [`actor-mail-union`](#actor-mail-union) | actors | 7 | 7 | `decisions/2026-12-22-actor-hop-fences.md` |
| [`handle-state`](#handle-state) | actors | 8 | 8 | `decisions/2026-12-22-actor-hop-fences.md` |
| [`state-block`](#state-block) | actors | 8 | 8 | `spec/05-actors-and-state.md` |
| [`init-block-take-init`](#init-block-take-init) | actors | 5 | 5 | `language/actor-spawn-options-v1.md` |
| [`spawn-with-options`](#spawn-with-options) | actors | 7 | 7 | `language/actor-spawn-options-v1.md` |
| [`unary-request-reply`](#unary-request-reply) | actors | 8 | 8 | `language/actor-job-envelope-v1.md` |
| [`respond-with`](#respond-with) | actors | 8 | 8 | `language/actor-job-envelope-v1.md` |
| [`detached-reply`](#detached-reply) | actors | 2 | 2 | `language/actor-job-envelope-v1.md` |
| [`send-to`](#send-to) | actors | 4 | 2 | `spec/05-actors-and-state.md` |
| [`emit`](#emit) | actors | 4 | 4 | `language/declared-actor-pipe-signatures-v1.md` |
| [`actor-pipe-graph`](#actor-pipe-graph) | actors | 3 | 2 | `language/actor-pipe-port-contracts-v1.md` |
| [`lifecycle-bang`](#lifecycle-bang) | actors | 5 | 5 | `language/actor-lifecycle-bang-v1.md` |
| [`virtual-actor-get`](#virtual-actor-get) | actors | 2 | 1 | `spec/20-virtual-actors-directory-inspection.md` |
| [`pubsub-topic`](#pubsub-topic) | actors | 2 | 2 | `language/actor-pubsub-v1.md` |
| [`task-typed`](#task-typed) | actors | 4 | 4 | `language/typed-task-payload-sync-v1.md` |
| [`do-nb`](#do-nb) | actors | 3 | 3 | `decisions/2026-12-22-suspension.md` |
| [`await`](#await) | actors | 8 | 8 | `decisions/2026-12-22-suspension.md` |
| [`select-arm-policies`](#select-arm-policies) | actors | 3 | 3 | `language/select-arm-policies-v1.md` |
| [`counted-select`](#counted-select) | actors | 2 | 2 | `language/counted-select-v1.md` |
| [`channel-io-direction`](#channel-io-direction) | actors | 7 | 7 | `language/io-direction-shorthand-v1.md` |
| [`channel-immediate-probe`](#channel-immediate-probe) | actors | 2 | 2 | `spec/27-channel-immediate-probes.md` |
| [`postfix-channel-read`](#postfix-channel-read) | actors | 2 | 2 | `language/postfix-channel-read-expression-v1.md` |
| [`telemetry-span`](#telemetry-span) | actors | 8 | 8 | `spec/27-telemetry-source-identity-and-tracing.md` |
| [`permissions-attribute`](#permissions-attribute) | actors | 3 | 3 | `language/host-permissions-v1.md` |
| [`event-sourcing-decide-apply`](#event-sourcing-decide-apply) | actors | 2 | 2 | `architecture/event-sourced-actors-v1.md` |
| [`tuple-element-select`](#tuple-element-select) | expressions | 4 | 3 | `decisions/2026-12-31-open-surface-forms.md` |
| [`dotted-builtin-import`](#dotted-builtin-import) | imports | 3 | 3 | `decisions/2026-12-31-open-surface-forms.md` |
| [`using-capability-arg`](#using-capability-arg) | callables | 2 | 2 | `decisions/2026-12-31-open-surface-forms.md` |
| [`state-container-state-block`](#state-container-state-block) | declarations | 2 | 1 | `decisions/2026-12-31-open-surface-forms.md` |
| [`supervisor-spawn-options`](#supervisor-spawn-options) | actors | 2 | 2 | `decisions/2026-12-31-open-surface-forms.md` |
| [`unary-actor`](#unary-actor) | actors | 2 | 1 | `decisions/2026-12-31-open-surface-forms.md` |
| [`written-receiver`](#written-receiver) | callables | 2 | 2 | `decisions/2026-12-31-method-receivers-and-field-writes.md` |
| [`pattern-value`](#pattern-value) | patterns | 2 | 2 | `language/first-class-pattern-values-v1.md` |
| [`assert-module`](#assert-module) | testing | 6 | 3 | `language/standard-assert-module-v1.md` |
| [`bundle-alias`](#bundle-alias) | types | 2 | 2 | `language/parametric-bundles-inference-v1.md` |
| [`bundle-derive`](#bundle-derive) | types | 2 | 2 | `language/parametric-bundles-inference-v1.md` |
| [`infer-binder`](#infer-binder) | types | 2 | 1 | `language/parametric-bundles-inference-v1.md` |
| [`bundle-specialized-literal`](#bundle-specialized-literal) | expressions | 2 | 2 | `language/parametric-bundles-inference-v1.md` |
| [`contextual-construct`](#contextual-construct) | expressions | 2 | 2 | `language/parametric-bundles-inference-v1.md` |
| [`integer-div-trunc`](#integer-div-trunc) | expressions | 4 | 4 | `decisions/2026-12-31-int-division.md` |
| [`dotted-module-name`](#dotted-module-name) | imports | 2 | 2 | `decisions/2026-12-31-dotted-module-names.md` |
| [`byval-param`](#byval-param) | ownership | 2 | 2 | `decisions/2026-12-31-ownership-operators-call-site-only.md` |

## Where each feature is used

The first use in each repository, preferring application code.

### import-namespace-default

- durable-objects: `src/durable/contracts.atto:12` `import ids from +src/durable/ids;`
- pingora-clone: `src/gap-fill.atto:20` `import stdio from std.io;`
- streaming-graph: `bench/workload.atto:16` `import stdio from std.io;`
- kafka-clone: `src/admin/topics.atto:12` `import actors from std.actors;`
- orleans-demo: `src/gap-fill.atto:12` `import ids from +src/identity;`
- saga-engine: `tip/coordinator.atto:20` `import actors from std.actors;`
- event-sourcing: `tip/main.atto:5` `import stdio from std.io;`
- stdio-cli-demo: `src/capabilities.atto:10` `import fs from std.fs;`

### import-ns-synonym

- durable-objects: `src/durable/ids.atto:13` `import ns text from std.text;          // 'ns' is an exact synonym for 'namespace'`
- pingora-clone: `src/main.atto:26` `import ns text from std.text;`
- kafka-clone: `src/partition/stdio_bridge.atto:22` `import ns text from std.text;`
- orleans-demo: `tests/scenarios/features.atto:4` `import namespace stdio from std.io;`
- stdio-cli-demo: `src/batch_data.atto:2` `import namespace sqlite from std.db.sqlite;`

### import-project-root

- durable-objects: `src/durable/contracts.atto:12` `import ids from +src/durable/ids;`
- pingora-clone: `src/gap-fill.atto:21` `import policy from +src/policy;`
- streaming-graph: `bench/workload.atto:19` `import g from +src/graph_domain;`
- kafka-clone: `src/broker.atto:22` `import wire from +src/protocol/wire;`
- orleans-demo: `src/gap-fill.atto:12` `import ids from +src/identity;`
- saga-engine: `tip/coordinator.atto:22` `import s from +tip/saga;`
- event-sourcing: `tip/main.atto:7` `import c from +tip/cart;`
- stdio-cli-demo: `src/latest-idioms.atto:8` `import caps from +src/capabilities;`

### define-module

- kafka-clone: `src/admin/topics.atto:19` `define pub module kafka.admin as`
- orleans-demo: `src/ontology.atto:27` `define pub module orleans.catalogue as`
- stdio-cli-demo: `src/batch_data.atto:6` `define pub module batch_data as`

### annotation-java-style

- kafka-clone: `src/admin/topics.atto:134` `@Override`
- saga-engine: `tip/coordinator.atto:27` `@retention(#runtime)`
- event-sourcing: `tip/cart.atto:18` `@retention(#binary)`

### annotation-declaration

- saga-engine: `tip/coordinator.atto:29` `define annotation SagaStep {`
- event-sourcing: `tip/cart.atto:20` `define annotation EventSchema {`

### annotation-retention-target

- saga-engine: `tip/coordinator.atto:27` `@retention(#runtime)`
- event-sourcing: `tip/cart.atto:18` `@retention(#binary)`

### attribute-outer

- durable-objects: `tests/scenarios/durable_tip_self_test.atto:38` `#[test]`
- streaming-graph: `tests/scenarios/streaming_graph_fixture.atto:18` `#[test]`
- kafka-clone: `tests/scenarios/kafka_tip_self_test.atto:24` `#[test]`
- orleans-demo: `tests/scenarios/orleans_fixture.atto:24` `#[test]`
- saga-engine: `tip/coordinator.atto:47` `#[derive(Debug, Clone, Eq)]`
- event-sourcing: `tip/cart.atto:32` `#[derive(Debug, Eq)]`

### attribute-inner

- durable-objects: `src/main.atto:22` `#![permissions(net.listen("127.0.0.1:18790"), fs.read_write("./data"))]`
- pingora-clone: `src/main.atto:19` `#![permissions(net.listen("127.0.0.1:18080"), net.connect("127.0.0.1:18081"))]`
- kafka-clone: `src/main.atto:10` `#![permissions(net.listen("127.0.0.1:19092"))]`
- saga-engine: `tip/coordinator.atto:18` `#![deny(unsafe)]`
- event-sourcing: `tip/cart.atto:10` `#![deny(unsafe)]`

### annotation-contract

- saga-engine: `tip/coordinator.atto:61` `@pure`
- event-sourcing: `tip/cart.atto:53` `@pure`

### annotation-actor-policy

- saga-engine: `tip/coordinator.atto:97` `@mailbox_capacity(16)`
- event-sourcing: `tip/stream.atto:74` `@mailbox_capacity(32)`

### annotation-deprecated

- saga-engine: `tip/parity_test.atto:17` `@deprecated("use s.transition(Phase, Op); integer codes are kept for parity only")`
- event-sourcing: `tip/cart.atto:109` `@deprecated("v1 integer codes are read-only history; append typed CartEvent values")`

### annotation-override-throws

- kafka-clone: `src/admin/topics.atto:134` `@Override`
- saga-engine: `tip/policies.atto:35` `@Throws(PolicyViolation)`

### newtype

- durable-objects: `src/durable/directory.atto:44` `define pub newtype AlarmId(string);`
- pingora-clone: `src/policy.atto:25` `define pub newtype Port(i64)`
- streaming-graph: `src/graph_domain.atto:22` `define pub newtype VertexId(i64)`
- kafka-clone: `src/controller/raft.atto:20` `define pub newtype Term(u64);`
- orleans-demo: `src/gap-fill.atto:14` `define pub newtype CodeGeneration(u32);`
- saga-engine: `tip/participants.atto:13` `define pub newtype OrderId(string)`
- event-sourcing: `tip/stream.atto:19` `define pub newtype Revision(int)`

### newtype-where-bound

- durable-objects: `src/durable/ids.atto:20` `define pub newtype TenantId(string)`
- pingora-clone: `src/policy.atto:25` `define pub newtype Port(i64)`
- streaming-graph: `src/graph_domain.atto:22` `define pub newtype VertexId(i64)`
- kafka-clone: `src/controller/raft.atto:21` `define pub newtype NodeId(i32) where value gte 0; end`
- orleans-demo: `src/identity.atto:5` `define pub newtype GrainType(string)`
- saga-engine: `tip/participants.atto:13` `define pub newtype OrderId(string)`
- event-sourcing: `tip/stream.atto:19` `define pub newtype Revision(int)`

### const-generics

- streaming-graph: `src/shapes.atto:19` `define pub struct Tile<const usize W> as`
- kafka-clone: `src/admin/topics.atto:90` `define pub struct Assignment<const usize B, const usize P> as`

### option-sugar

- pingora-clone: `tests/scenarios/features.atto:176` `val int? maybe2 = 5;`
- orleans-demo: `tests/scenarios/features.atto:132` `val int? maybe2 = 5;`

### result-type

- durable-objects: `src/durable/contracts.atto:57` `pub susp fnc load_state(ids.DurableObjectId stream) -> Result<Option<storage.Snapshot<AlarmIndexStat`
- pingora-clone: `src/policy.atto:152` `pub fnc media_of(List<string> content_types) -> Result<Media, string> {`
- streaming-graph: `bench/workload.atto:65` `pub fnc run_pure(List<g.EdgeUpdate> log) -> Result<BenchReport, string> {`
- kafka-clone: `src/broker.atto:108` `val Result<Option<Bytes>, IoError> read = (socket.reader(max_bytes = READ_CHUNK) >>);`
- orleans-demo: `src/gap-fill.atto:33` `pub fnc upgrade(GrainVersion live, GrainVersion offered) -> Result<GrainVersion, UpgradeError>`
- saga-engine: `tip/coordinator.atto:55` `susp fnc append(p.OrderId order, SagaEvent event) -> Result<void, string>;`
- event-sourcing: `tip/cart.atto:54` `pub fnc decide(CartState state, CartCommand command) -> Result<CartEvent, Rejection> ::`
- stdio-cli-demo: `src/actor_pipeline.atto:128` `val Channel<Result<bool, String>> seeded = Channel<Result<bool, String>>.bounded(1);`

### callable-type-fnc

- pingora-clone: `src/pool.atto:242` `susp fnc(mut Lease) -> (R, Option<policy.ReleaseObservation>) body`
- streaming-graph: `src/adapters.atto:131` `susp fnc(op.Checkpoint) -> void on_checkpoint`
- kafka-clone: `src/protocol/wire.atto:206` `fnc(ByteView) -> Result<(T, ByteView), WireError> element`
- orleans-demo: `tests/scenarios/orleans_fixture.atto:94` `val tests: List<(string, fnc() -> void)> = [`
- saga-engine: `tip/parity_test.atto:85` `val tests: List<(string, fnc() -> void)> = [`
- event-sourcing: `tip/parity_test.atto:94` `val tests: List<(string, fnc() -> void)> = [`

### callable-type-Fnc

- pingora-clone: `src/limits.atto:31` `define pub const PULL_SIZE: Fnc<int, int> = clamp_pull::compose round_to_kib;`
- streaming-graph: `src/shapes.atto:38` `define pub const UNIT: Fnc<Weight, EdgeKey> = |EdgeKey key| -> 1;`
- orleans-demo: `tests/scenarios/globals.atto:45` `val Fnc<int, int> doubler = |int x| -> x * 2;`
- saga-engine: `tip/policies.atto:75` `define pub const BACKOFF_FROM_50: Fnc<int, int> = backoff_ms::partial ::, 50;`

### tuple-bracket-type

- streaming-graph: `src/shapes.atto:15` `define pub type EdgeKey = Tuple[g.VertexId, g.VertexId];`
- orleans-demo: `tests/scenarios/tuples.atto:11` `fnc take(int n, int k): Tuple[int, int] {`

### refined-type

- pingora-clone: `tests/scenarios/features.atto:96` `type Positive = i32 where self > 0;`
- kafka-clone: `src/admin/topics.atto:37` `type RetentionMs = i64 where self >= 60000;               // at least a minute`

### union-type

- durable-objects: `src/durable/directory.atto:98` `susp receive(ActorMail<Route | SetAlarm | PassivateIdle> mail) -> void using state.read, state.write`
- pingora-clone: `src/main.atto:155` `receive(ActorMail<Observe | Admit> mail) -> void using state.read, state.write {`
- streaming-graph: `src/main.atto:156` `receive(ActorMail<Update | Snapshot> mail): void using state.read, state.write {`
- kafka-clone: `src/controller/raft.atto:130` `susp receive(ActorMail<RequestVote | ElectionTimeout | VoteResult> mail) -> void using state.read, s`
- orleans-demo: `src/grains.atto:84` `susp receive(ActorMail<CounterRequest | Deactivate> mail) -> void using state.read, state.write {`
- event-sourcing: `tip/stream.atto:80` `receive(ActorMail<Command | ReadModel> mail) -> void using state.read, state.write {`
- stdio-cli-demo: `src/services.atto:40` `receive(ActorMail<AppendLog | FindLogs | FindGrouped> mail): void using state.read, state.write {`

### type-alias

- pingora-clone: `tests/scenarios/features.atto:25` `define type Port = int;`
- streaming-graph: `src/shapes.atto:14` `define pub type Weight = i64;`

### sized-integers

- durable-objects: `src/durable/directory.atto:75` `let u64 next_epoch: 1;`
- pingora-clone: `src/policy.atto:265` `pub fnc expiry_decision(i64 now, i64 opened, i64 last_idle, i64 age_limit, i64 idle_limit) -> Expiry`
- streaming-graph: `bench/workload.atto:29` `private i64 state = 20261223;`
- kafka-clone: `src/admin/topics.atto:33` `i64 amount;`
- orleans-demo: `src/grains.atto:32` `pub fnc decide(i64 current, CounterOp op) -> Result<i64, GrainError>`

### decimal-double

- pingora-clone: `tests/scenarios/features.atto:150` `val float rate = 1.5;`
- orleans-demo: `tests/scenarios/features.atto:121` `val float rate = 1.5;`

### struct

- durable-objects: `src/durable/contracts.atto:47` `define pub struct AlarmIndexState as`
- pingora-clone: `src/main.atto:137` `define pub struct Observe as`
- streaming-graph: `bench/workload.atto:56` `define pub struct BenchReport as`
- kafka-clone: `src/admin/topics.atto:31` `define pub struct OrderPlaced as`
- orleans-demo: `src/silo.atto:30` `define pub struct Parked as`
- saga-engine: `tip/coordinator.atto:48` `define pub struct SagaReceipt as`
- event-sourcing: `tip/stream.atto:30` `define pub struct Stream as`
- stdio-cli-demo: `src/gap-fill.atto:37` `define pub struct BuildProfile as`

### value-class

- durable-objects: `src/durable/ids.atto:50` `define pub value class DurableObjectId as`
- streaming-graph: `src/graph_domain.atto:32` `define pub value class Edge as`
- orleans-demo: `src/gap-fill.atto:16` `define pub value class GrainVersion as`

### sealed-class

- pingora-clone: `src/policy.atto:75` `define pub sealed class Verdict permits Forward, Refuse as end`
- event-sourcing: `tip/schema.atto:40` `define pub sealed class StoredEvent permits AddedRow, RemovedRow, CheckedOutRow as`

### final-class

- durable-objects: `src/durable/lock_queue.atto:43` `define pub final class Ticket<State> as`
- pingora-clone: `src/policy.atto:77` `define pub final class Forward extends Verdict as`
- event-sourcing: `tip/schema.atto:43` `define pub final class AddedRow extends StoredEvent as`

### abstract-class

- pingora-clone: `tests/scenarios/features.atto:78` `define abstract class Backend as`
- saga-engine: `tip/policies.atto:29` `define pub abstract class FailurePolicy as`

### class-extends-implements

- durable-objects: `src/durable/contracts.atto:25` `define pub class EpochRegression extends Error as`
- pingora-clone: `src/limits.atto:64` `define pub class FilterHeaders implements actors.UnaryRequest<List<(string, string)>> as`
- streaming-graph: `src/main.atto:2` `define class Update implements UnaryRequest<int> as`
- kafka-clone: `src/admin/topics.atto:130` `define pub class StaticMetadata implements MetadataSource as`
- orleans-demo: `src/grains.atto:46` `define pub class CounterRequest implements actors.UnaryRequest<Result<i64, GrainError>> as`
- saga-engine: `tip/coordinator.atto:77` `define pub class RunSaga implements actors.UnaryRequest<Result<SagaReceipt, string>> as`
- event-sourcing: `tip/schema.atto:43` `define pub final class AddedRow extends StoredEvent as`
- stdio-cli-demo: `src/capabilities.atto:77` `define pub class ValidateLine implements actors.UnaryRequest<Result<string, string>> as`

### interface

- durable-objects: `src/durable/directory.atto:280` `define pub interface AlarmIndex as`
- kafka-clone: `src/admin/topics.atto:126` `define pub interface MetadataSource as`
- saga-engine: `tip/coordinator.atto:54` `define pub interface SagaJournal as`
- stdio-cli-demo: `src/latest-idioms.atto:121` `define pub interface Schedulable as`

### trait

- durable-objects: `src/durable/storage.atto:123` `define pub trait ActorPersistence<S> as`
- pingora-clone: `tests/scenarios/features.atto:21` `define trait Handler as`
- stdio-cli-demo: `src/latest-idioms.atto:125` `define pub trait Audited as`

### enum-adt

- durable-objects: `src/durable/counter.atto:23` `define pub enum CounterCommand as`
- pingora-clone: `src/policy.atto:146` `define pub enum Media as`
- streaming-graph: `src/adapters.atto:117` `define pub enum SinkStop as`
- kafka-clone: `src/groups/coordinator.atto:49` `define pub enum GroupError as`
- orleans-demo: `src/gap-fill.atto:26` `define pub enum UpgradeError as`
- saga-engine: `tip/coordinator.atto:42` `define pub enum SagaEvent as`
- event-sourcing: `tip/cart.atto:25` `define pub enum CartCommand as`

### pattern-enum

- durable-objects: `src/durable/counter.atto:44` `Negative -> on < 0`
- pingora-clone: `src/policy.atto:138` `Informational -> on 100..=199`
- kafka-clone: `src/broker.atto:36` `None_ -> on 0`

### record-decl

- pingora-clone: `tests/scenarios/features.atto:11` `define record Route as {`
- streaming-graph: `src/shapes.atto:54` `define record CheckpointSummary as {`

### define-const

- durable-objects: `src/durable/counter.atto:18` `define pub const MAX_COUNT: int = 1000000000;`
- pingora-clone: `src/limits.atto:31` `define pub const PULL_SIZE: Fnc<int, int> = clamp_pull::compose round_to_kib;`
- streaming-graph: `bench/workload.atto:22` `define pub const UPDATES: int = 1000;`
- kafka-clone: `src/admin/topics.atto:58` `define pub const RETRIABLE: Pattern[] = [on 6, on 7];`
- orleans-demo: `src/silo.atto:26` `define pub const IDLE_AFTER: Duration = 30s;`
- saga-engine: `tip/policies.atto:75` `define pub const BACKOFF_FROM_50: Fnc<int, int> = backoff_ms::partial ::, 50;`
- event-sourcing: `tip/cart.atto:12` `define pub const MAX_ITEMS: int = 3;`
- stdio-cli-demo: `src/capabilities.atto:33` `define pub const LEVEL_RE: Regex = Regex.compile("debug|info|warn|error");`

### constructor-overload

- durable-objects: `src/durable/storage.atto:203` `constructor(sqlite.SerialService db) {`
- pingora-clone: `src/gap-fill.atto:60` `constructor() { self(1048576); }`
- streaming-graph: `src/adapters.atto:51` `constructor() { self(10); }                   // arity overload, spec/27 §1`
- kafka-clone: `src/partition/log.atto:46` `constructor() { self(1048576); }`

### constructor-chaining

- durable-objects: `src/durable/storage.atto:204` `self(take! db, 64);`
- pingora-clone: `src/gap-fill.atto:60` `constructor() { self(1048576); }`
- streaming-graph: `src/adapters.atto:51` `constructor() { self(10); }                   // arity overload, spec/27 §1`
- kafka-clone: `src/partition/log.atto:46` `constructor() { self(1048576); }`

### fnc-overload-arity

- pingora-clone: `src/gap-fill.atto:29` `fnc respond(int status, int body_len) -> int {`
- kafka-clone: `src/admin/topics.atto:83` `pub fnc topic_config(string name) -> TopicConfig {`

### class-invariant

- durable-objects: `src/durable/lock_queue.atto:119` `invariant handle_state(critical-read |s| ->`
- streaming-graph: `src/graph_domain.atto:101` `invariant self.live eq self.out.values().iter().map(|targets| -> targets.length).sum();`
- kafka-clone: `src/partition/log.atto:41` `invariant self.log_start_offset lte self.high_watermark;`

### protocol

- durable-objects: `src/durable/lock_queue.atto:86` `define pub protocol TenantQueueProtocol as`
- kafka-clone: `src/groups/coordinator.atto:26` `define pub protocol GroupProtocol as`
- saga-engine: `tip/saga.atto:115` `define pub protocol OrderSagaProtocol as`

### schema

- durable-objects: `src/durable/storage.atto:132` `define pub schema DurableJournalDb`
- event-sourcing: `tip/schema.atto:19` `define pub schema CartJournal as`

### layout

- streaming-graph: `src/graph_domain.atto:71` `define pub layout EdgeLogColumns for EdgeUpdate as`
- kafka-clone: `src/admin/topics.atto:109` `define pub layout OffsetIndexColumns for IndexEntry as`

### capability

- durable-objects: `src/durable/ids.atto:108` `define pub capability TenantAuthority for durable.tenant.authenticate as`
- stdio-cli-demo: `src/capabilities.atto:16` `define pub capability LogTailRead for filesystem.read as`

### contract-block

- durable-objects: `src/durable/contracts.atto:18` `define contract DurableObjectType as`
- saga-engine: `tip/policies.atto:14` `define contract CompensatingSaga as`

### topic-decl

- streaming-graph: `src/shapes.atto:60` `define topic Summaries as`
- kafka-clone: `src/admin/topics.atto:25` `define topic OrdersTopic as`

### ontology-decl

- orleans-demo: `src/ontology.atto:13` `define ontology GrainCatalogue as`
- event-sourcing: `tip/schema.atto:82` `define ontology CartDomain as`

### keyword-decl

- orleans-demo: `src/ontology.atto:23` `define keyword grain as class`
- saga-engine: `tip/policies.atto:20` `define keyword saga_step as class`

### marker-brand

- kafka-clone: `src/admin/topics.atto:16` `define pub marker #replicated;`
- event-sourcing: `tip/schema.atto:14` `define pub marker #event_sourced;`

### state-container

- durable-objects: `src/durable/lock_queue.atto:104` `define pub state container TenantLockQueues implements TenantQueueProtocol as`
- pingora-clone: `tests/scenarios/features.atto:28` `define state container Pool as`

### static-method

- pingora-clone: `tests/scenarios/features.atto:85` `pub static fnc make(int v): Wrap<int> { return new Wrap<int>(v); }`
- stdio-cli-demo: `src/latest-idioms.atto:144` `pub static fnc nightly(): SyncJob {`

### susp-effect

- durable-objects: `src/durable/contracts.atto:57` `pub susp fnc load_state(ids.DurableObjectId stream) -> Result<Option<storage.Snapshot<AlarmIndexStat`
- pingora-clone: `guest/v0/main.atto:6` `susp receive(ActorMail<String> mail): void {`
- streaming-graph: `bench/workload.atto:96` `pub susp fnc main() -> int {`
- kafka-clone: `src/admin/topics.atto:127` `susp fnc topics() -> List<TopicConfig>;`
- orleans-demo: `src/grains.atto:84` `susp receive(ActorMail<CounterRequest | Deactivate> mail) -> void using state.read, state.write {`
- saga-engine: `tip/coordinator.atto:55` `susp fnc append(p.OrderId order, SagaEvent event) -> Result<void, string>;`
- event-sourcing: `tip/main.atto:14` `susp fnc send(ActorRef<es.CartAggregate> cart, int expected, c.CartCommand command) -> Result<es.Rev`
- stdio-cli-demo: `src/actor_pipeline.atto:9` `susp receive(ActorMail<String> mail): void {`

### generator

- durable-objects: `tests/scenarios/durable_tip_self_test.atto:52` `fnc *gen deltas(int seed, int n): Generator<int> {`
- streaming-graph: `bench/workload.atto:37` `pub fnc *gen seeded_log(int updates): Generator<g.EdgeUpdate> {`
- stdio-cli-demo: `src/latest-idioms.atto:63` `fnc *gen countdown(int n): Generator<int> {`

### yield-delegate

- streaming-graph: `src/adapters.atto:82` `yield* final_barrier(high, last_barrier);`
- stdio-cli-demo: `src/latest-idioms.atto:73` `yield* countdown(n);`

### return-first-header

- durable-objects: `src/durable/counter.atto:53` `pub fnc Result<List<CounterEvent>, Rejection> <- decide(int committed, CounterCommand command)`
- event-sourcing: `tip/schema.atto:72` `pub fnc StoredEvent <- encode(int seq, c.CartEvent event) ::`

### colon-colon-body

- durable-objects: `src/durable/ids.atto:94` `mtd (self: DurableObjectId) same_tenant(TenantId other) -> bool :: self.tenant eq other end`
- pingora-clone: `src/limits.atto:34` `pub fnc pull_size(int requested) -> int :: PULL_SIZE(requested) end`
- streaming-graph: `bench/workload.atto:34` `pub fnc below(i64 bound) -> i64 :: self.next() % bound end`
- kafka-clone: `src/admin/topics.atto:54` `pub fnc key_bytes(byval OrderPlaced order) -> int :: order.order_id.length + 8 end`
- orleans-demo: `src/identity.atto:19` `pub fnc counter_id(i64 key) -> GrainId :: new GrainId(GrainType("counter"), key) end`
- saga-engine: `tip/coordinator.atto:63` `pub fnc apply_event(s.Phase phase, SagaEvent event) -> s.Phase ::`
- event-sourcing: `tip/cart.atto:50` `pub fnc initial() -> CartState :: CartState.Open(0) end`
- stdio-cli-demo: `src/capabilities.atto:70` `pub fnc level_type_name() -> string :: typeof!(level_flag("info")).name end`

### begin-body

- pingora-clone: `src/limits.atto:15` `begin`
- saga-engine: `tip/policies.atto:31` `begin`

### mtd-receiver

- durable-objects: `src/durable/counter.atto:147` `mtd (self: CounterRequest) request_digest() -> string {`
- pingora-clone: `src/gap-fill.atto:63` `mtd (mut self: Budget) charge(int bytes) -> bool {`
- streaming-graph: `src/graph_domain.atto:28` `mtd (self: Revision) next() -> Revision :: Revision(self.value + 1) end`
- kafka-clone: `src/protocol/records.atto:241` `mtd (self: RecordBatch) last_offset() -> i64 :: self.header.base_offset + self.header.last_offset_de`
- orleans-demo: `src/identity.atto:21` `mtd (self: GrainId) display() -> string :: "${self.grain_type.value}/${self.key}" end`
- saga-engine: `tip/participants.atto:93` `mtd (self: Participants) for_op(s.Op op) -> ActorRef<Participant> ::`
- event-sourcing: `tip/stream.atto:37` `mtd (self: Stream) revision() -> Revision :: Revision(self.events.length) end`

### contract-requires

- durable-objects: `src/durable/counter.atto:54` `requires committed gte 0 and committed lte MAX_COUNT;`
- pingora-clone: `src/policy.atto:214` `requires consecutive_failures gte 0 and threshold gte 1;`
- streaming-graph: `src/adapters.atto:54` `requires amount gte 0;`
- kafka-clone: `src/partition/log.atto:70` `requires stamped.header.base_offset eq self.log_end_offset;`
- orleans-demo: `src/grains.atto:33` `requires current gte 0;`

### contract-ensures

- durable-objects: `src/durable/counter.atto:55` `ensures |result| -> result.is_err() or result.unwrap().length lte 1;`
- streaming-graph: `src/graph_domain.atto:107` `ensures |result| -> self.watermark.value gte update.revision.value`
- kafka-clone: `src/controller/raft.atto:60` `ensures |result| -> result.0.current_term.value gte state.current_term.value;`
- orleans-demo: `src/gap-fill.atto:34` `ensures |result| -> result.is_err() or result.unwrap().generation.value gt live.generation.value;`

### raises-clause

- durable-objects: `src/durable/contracts.atto:35` `pub fnc next_epoch(ids.Epoch current, ids.Epoch proposed) -> ids.Epoch raises(EpochRegression) {`
- stdio-cli-demo: `src/latest-idioms.atto:90` `fnc escalate(int window): int raises(Error) {`

### omittable-param

- durable-objects: `src/durable/lock_queue.atto:124` `constructor(ids.TenantId tenant, ids.IsolateGeneration generation, QueueLimits limits?) {`
- kafka-clone: `src/admin/topics.atto:77` `pub fnc topic_config(string name, PartitionCount partitions, RetentionMs retention_ms?) -> TopicConf`

### using-capability-param

- durable-objects: `src/durable/ids.atto:130` `using TenantAuthority authority,`
- stdio-cli-demo: `src/capabilities.atto:56` `pub susp fnc first_line(using LogTailRead tail, string path) -> Option<string> {`

### mut-param

- pingora-clone: `tests/scenarios/features.atto:106` `fnc bump(mut int n): int { n = n + 1; return n; }`
- streaming-graph: `src/adapters.atto:93` `mut BackpressureLedger ledger,`
- kafka-clone: `src/broker.atto:149` `susp fnc write_next(mut net.TcpStream socket, mut collections.Deque<TaskFuture<Option<Bytes>>> pendi`

### rebind-param

- streaming-graph: `src/shapes.atto:108` `pub fnc push(rebind Window window, CheckpointSummary next) -> Window {`
- kafka-clone: `src/admin/topics.atto:117` `pub fnc rebalance(rebind TopicConfig config, int brokers) -> TopicConfig {`

### named-args

- durable-objects: `src/durable/contracts.atto:53` `let AlarmIndexState index: AlarmIndexState(due_by_name: {});`
- pingora-clone: `src/gap-fill.atto:79` `val int b = respond(status: 200, body_len: 5);`
- streaming-graph: `bench/workload.atto:86` `^ Ok(BenchReport(`
- kafka-clone: `src/broker.atto:70` `send leader.BecomeLeader(epoch: plog.LeaderEpoch(1), in_sync_replicas: Set.of(BROKER_ID), min_in_syn`
- orleans-demo: `src/main.atto:55` `val evicted = await s.request(silo.Evict(id: a));`
- saga-engine: `tip/main.atto:16` `^ p.Participants(`
- event-sourcing: `tip/cart.atto:31` `@EventSchema(stream: #cart, version: 2)`
- stdio-cli-demo: `src/gap-fill.atto:46` `return BuildProfile(aot: false, zero_gc: false, jit: true);`

### named-arg-pun

- durable-objects: `src/durable/directory.atto:312` `val request = counter.CounterRequest(operation: idempotency_key, :command);`
- pingora-clone: `src/pool.atto:244` `let mut lease = (await pool.request(Checkout(:wait_at_most)))?;`
- streaming-graph: `bench/workload.atto:89` `:checkpoints,`
- kafka-clone: `src/admin/topics.atto:78` `^ TopicConfig(:name, :partitions, retention_ms: retention_ms ?? RetentionMs(604800000));`
- orleans-demo: `src/grains.atto:114` `val saved = await ledger.request(store.Save(:id, value: next, expected: version));`
- saga-engine: `tip/coordinator.atto:149` `^ Ok(SagaReceipt(:order, :phase, :compensated));`
- event-sourcing: `tip/main.atto:15` `^ await cart.request(es.Command(expected: es.Revision(expected), :command));`

### lambda-expression

- durable-objects: `src/durable/counter.atto:55` `ensures |result| -> result.is_err() or result.unwrap().length lte 1;`
- pingora-clone: `src/limits.atto:79` `.filter(|(name, _)| -> name eq "Content-Type" or name eq "Cache-Control")`
- streaming-graph: `src/graph_domain.atto:101` `invariant self.live eq self.out.values().iter().map(|targets| -> targets.length).sum();`
- kafka-clone: `src/broker.atto:128` `.map(|(header, _)| -> header.api_key eq 0).unwrap_or(false);`
- orleans-demo: `src/gap-fill.atto:34` `ensures |result| -> result.is_err() or result.unwrap().generation.value gt live.generation.value;`
- saga-engine: `tip/coordinator.atto:72` `events.iter().fold(s.Phase.Empty, |phase, event| -> apply_event(phase, event))`
- event-sourcing: `tip/cart.atto:80` `events.iter().fold(start, |state, event| -> apply(state, event))`
- stdio-cli-demo: `src/actor_pipeline.atto:24` `val accepted = self.handle_state(critical-read |s| -> mail.value.level eq s.level);`

### lambda-block

- durable-objects: `src/durable/contracts.atto:65` `self.handle_state(critical-write |mut s| -> { s.last_saved = Some(detached); });`
- pingora-clone: `src/main.atto:158` `self.handle_state(critical-write |mut s| -> {`
- streaming-graph: `src/main.atto:151` `self.handle_state(critical-write |s| -> {`
- kafka-clone: `src/controller/raft.atto:120` `val term = self.handle_state(critical-write |mut s| -> {`
- orleans-demo: `src/grains.atto:76` `self.handle_state(critical-write |mut s| -> {`
- saga-engine: `tip/coordinator.atto:112` `self.handle_state(critical-write |mut st| -> {`
- event-sourcing: `tip/main.atto:20` `defer || -> { terminate! cart; };`
- stdio-cli-demo: `src/actor_pipeline.atto:20` `self.handle_state(critical-write |s| -> { set s.level <- level; });`

### suspending-lambda

- event-sourcing: `tip/schema.atto:106` `^ await rows.map_async(susp |row| -> { ^ decode(row); }).collect(max_items = es.MAX_EVENTS);`
- stdio-cli-demo: `src/functional.atto:14` `|> stream.map_async(susp |event| -> {`

### paren-free-do

- orleans-demo: `src/main.atto:41` `val a = (ids.counter_id::do 1);`
- saga-engine: `tip/main.atto:39` `check::do shipped.phase eq s.Phase.Shipped and shipped.compensated.is_empty(), "happy path ships";`
- event-sourcing: `tip/main.atto:24` `check::do first eq Ok(es.Revision(1)), "first add appends at revision 1";`

### callable-call-member

- orleans-demo: `tests/scenarios/tuples.atto:46` `val int via_call = (add::call 20, 22);`
- saga-engine: `tip/policies.atto:84` `pub fnc delay_direct(int attempt) -> int :: (backoff_ms::call attempt, 50).min(5000) end`

### callable-apply

- orleans-demo: `tests/scenarios/tuples.atto:30` `check(doubler.apply(tuple(21)) == 42, "apply with tuple()");`
- saga-engine: `tip/policies.atto:88` `pub fnc delay_applied(int attempt) -> int :: backoff_ms.apply(tuple(attempt, 50)).min(5000) end`

### callable-partial-hole

- orleans-demo: `tests/scenarios/tuples.atto:49` `val Fnc<int, int> add_22 = add::partial ::, 22;       // '::' marks the hole`
- saga-engine: `tip/policies.atto:75` `define pub const BACKOFF_FROM_50: Fnc<int, int> = backoff_ms::partial ::, 50;`

### callable-curry

- saga-engine: `tip/policies.atto:78` `define pub const CURRIED_BACKOFF = backoff_ms::curry $, $;`
- event-sourcing: `tip/schema.atto:98` `define pub const CURRIED_WEIGHT = weighted_items::curry $, $;`

### callable-signature-bang

- orleans-demo: `tests/scenarios/tuples.atto:51` `check(add::signature!.arity eq 2, "::signature! (zero operands use an attached bang)");`
- event-sourcing: `tip/schema.atto:101` `pub fnc projection_arity() -> int :: weighted_items::signature!.arity end`

### callable-ref

- saga-engine: `tip/policies.atto:79` `define pub const BACKOFF_REF = backoff_ms::ref;`
- event-sourcing: `tip/schema.atto:99` `define pub const WEIGHT_REF = weighted_items::ref;`

### callable-compose

- pingora-clone: `src/limits.atto:31` `define pub const PULL_SIZE: Fnc<int, int> = clamp_pull::compose round_to_kib;`
- saga-engine: `tip/policies.atto:77` `define pub const DELAY_FOR_ATTEMPT: Fnc<int, int> = CAP_5S::compose BACKOFF_FROM_50;`

### paren-free-plain-call

- pingora-clone: `src/limits.atto:83` `note_filtered mail.value.headers.length, kept.length;`
- kafka-clone: `src/admin/topics.atto:162` `note_change config.name, published;`

### set-arrow-local

- durable-objects: `src/durable/counter.atto:196` `set head <- storage.verify_chain(startup.id, head, page).or_raise();`
- pingora-clone: `guest/v0/main.atto:60` `set content_type <- "text/plain";`
- streaming-graph: `bench/workload.atto:47` `set rev <- rev + 1;`
- kafka-clone: `src/admin/topics.atto:119` `set config <- config with {partitions: PartitionCount(brokers)};`
- orleans-demo: `tests/scenarios/features.atto:148` `set grade <- 0;`
- saga-engine: `tip/coordinator.atto:139` `set phase <- apply_event(phase, event);`
- event-sourcing: `tip/main.atto:45` `set stats <- es.project(stats, sequence, event);`
- stdio-cli-demo: `src/actor_pipeline.atto:157` `if follower_status != 0 do set outcome <- 2; fi`

### set-arrow-field

- durable-objects: `guest/durable_counter_actor.atto:31` `set self.count <- self.count + delta;`
- pingora-clone: `src/gap-fill.atto:58` `constructor(int remaining) { set self.remaining <- remaining; }`
- streaming-graph: `bench/workload.atto:31` `set self.state <- (self.state * 1103515245 + 12345) % 2147483647;`
- kafka-clone: `src/admin/topics.atto:132` `constructor(List<TopicConfig> known) { set self.known <- known; }`
- orleans-demo: `src/gap-fill.atto:21` `set self.grain_type <- grain_type;`
- saga-engine: `tip/coordinator.atto:200` `set self.events <- self.events.with_entry(order => [...self.events.get(order).unwrap_or([]), event])`
- event-sourcing: `tip/schema.atto:45` `constructor(int seq) { set self.seq <- seq; }`
- stdio-cli-demo: `src/common.atto:172` `set self.next_index <- self.next_index + 1;`

### set-compound

- pingora-clone: `src/main.atto:163` `set s.readmissions += 1;`
- streaming-graph: `src/adapters.atto:36` `pub fnc note_producer_park() -> void { set self.producer_parks += 1; }`
- kafka-clone: `src/admin/topics.atto:159` `set published += 1;`
- orleans-demo: `src/main.atto:65` `if (await p).is_ok() do set acknowledged += 1; fi`
- saga-engine: `tip/coordinator.atto:161` `set attempt += 1;`
- event-sourcing: `tip/parity_test.atto:62` `set histories += 1;`

### set-increment

- pingora-clone: `src/limits.atto:46` `set self.requests++;`
- streaming-graph: `src/shapes.atto:47` `if w gt 0 do set weighted++; fi`

### let-mut

- durable-objects: `src/durable/counter.atto:188` `let mut count = base;`
- pingora-clone: `src/gap-fill.atto:83` `let mut budget = new Budget();`
- streaming-graph: `bench/workload.atto:38` `let mut rng = new Lcg();`
- kafka-clone: `guest/kafka_native_async_frame_preflight.atto:13` `let mut List<int> length_bytes = [];`
- orleans-demo: `src/main.atto:59` `let mut pending = List<TaskFuture<Result<i64, g.GrainError>>>.empty();`
- saga-engine: `tip/coordinator.atto:126` `let mut phase = replay((await journal.load(order))?);`
- event-sourcing: `src/main.atto:10` `let mut Array<int> events = [0,0,0,0];`
- stdio-cli-demo: `src/latest-idioms.atto:64` `let mut int i = n;`

### val-binding

- durable-objects: `guest/durable_counter_actor.atto:20` `val (mail_epoch, delta) = mail.value;`
- pingora-clone: `guest/v0/main.atto:7` `val request = http.claim(mail.value);`
- streaming-graph: `bench/workload.atto:48` `val src = rng.below(VERTICES);`
- kafka-clone: `guest/kafka_native_async_frame_preflight.atto:11` `val listener = await network.listen_async("127.0.0.1", 19093);`
- orleans-demo: `src/gap-fill.atto:42` `val counter = ids.GrainType("counter");`
- saga-engine: `src/main.atto:42` `val s1 = transition(0,a+0);`
- event-sourcing: `src/main.atto:15` `val next = next_state(self.state,event + 0);`
- stdio-cli-demo: `src/actor_pipeline.atto:24` `val accepted = self.handle_state(critical-read |s| -> mail.value.level eq s.level);`

### const-local

- pingora-clone: `tests/scenarios/features.atto:134` `const int limit = 10;`
- kafka-clone: `tests/native/net_actor_reject.atto:12` `const worker = spawn Counter();`

### tuple-destructure

- durable-objects: `guest/durable_counter_actor.atto:20` `val (mail_epoch, delta) = mail.value;`
- pingora-clone: `src/main.atto:95` `val (status, media) = match<(int, policy.Media)> admitted over`
- streaming-graph: `src/operators.atto:225` `val (prefix, duplicates) = await log.request(LogPrefix(:at));`
- kafka-clone: `src/broker.atto:125` `val (payload, consumed) = next.unwrap();`
- orleans-demo: `src/grains.atto:103` `val (id, current, version, deactivating, ledger) = self.handle_state(critical-read |s| ->`
- saga-engine: `tip/coordinator.atto:125` `val (participants, journal) = self.handle_state(critical-read |st| -> (st.participants, st.journal.c`
- event-sourcing: `tip/main.atto:33` `val (revision, state) = await cart.request(es.ReadModel());`

### caret-return

- durable-objects: `src/durable/contracts.atto:39` `^ proposed;`
- pingora-clone: `src/gap-fill.atto:26` `^ if status gte 500 then -1 else status fi;`
- streaming-graph: `bench/workload.atto:32` `^ self.state;`
- kafka-clone: `src/admin/topics.atto:49` `^ make {name: name, partitions: PartitionCount(1), retention_ms: RetentionMs(86400000)};`
- orleans-demo: `src/gap-fill.atto:48` `^ if upgraded.is_ok() and replayed.is_err() and foreign.is_err() then 0 else 1 fi;`
- saga-engine: `tip/coordinator.atto:149` `^ Ok(SagaReceipt(:order, :phase, :compensated));`
- event-sourcing: `tip/cart.atto:106` `^ command_of(code).and_then(|command| -> decide(before, command).ok());`
- stdio-cli-demo: `src/capabilities.atto:39` `^ match<Result<string, string>> raw over`

### value-if

- durable-objects: `src/durable/counter.atto:94` `^ if Integer.div_trunc(after, MILESTONE_EVERY) gt Integer.div_trunc(before, MILESTONE_EVERY)`
- pingora-clone: `src/gap-fill.atto:26` `^ if status gte 500 then -1 else status fi;`
- streaming-graph: `bench/workload.atto:50` `val update = if rng.below(4) eq 0 then g.delete(src, dst, rev) else g.insert(src, dst, rev) fi;`
- kafka-clone: `src/controller/raft.atto:63` `val stepped = if request.term.value gt state.current_term.value`
- orleans-demo: `src/gap-fill.atto:48` `^ if upgraded.is_ok() and replayed.is_err() and foreign.is_err() then 0 else 1 fi;`
- saga-engine: `tip/parity_test.atto:53` `val stock = if s.holds_stock(tip) then 1 else 0 fi;`
- event-sourcing: `tip/parity_test.atto:57` `val wrong = if snapshot eq c.CartState.CheckedOut then c.CartState.Open(0) else c.CartState.CheckedO`

### imperative-if-do

- durable-objects: `guest/tip/durable_counter.atto:7` `if committed < 0 || committed > 1000000000 do`
- pingora-clone: `guest/v0/main.atto:8` `if request.method neq "GET" do`
- streaming-graph: `bench/workload.atto:43` `if !fresh.is_empty() and rng.below(10) eq 0 do`
- kafka-clone: `guest/kafka_native_async_frame_preflight.atto:22` `if chunk.size > remaining; do`
- orleans-demo: `src/grains.atto:109` `if op eq CounterOp.Get do`
- saga-engine: `tip/participants.atto:73` `if st.attempts lte st.faults.flaky do`
- event-sourcing: `src/main.atto:68` `if accepted; do`
- stdio-cli-demo: `src/actor_pipeline.atto:87` `if setup.is_err() do`

### elif

- pingora-clone: `guest/v0/main.atto:61` `elif media eq "text/plain; charset=utf-8" do`
- streaming-graph: `src/main.atto:262` `elif shard == 1 do`
- orleans-demo: `tests/scenarios/features.atto:36` `elif mail.value.kind == 2 do`
- stdio-cli-demo: `src/common.atto:103` `elif flag eq "--tail" do`

### unless

- durable-objects: `src/durable/counter.atto:105` `unless committed |> match |c| over on CountBand.InDomain -> true, on _ -> false end {`
- pingora-clone: `src/policy.atto:301` `unless ok { ^ code; }`
- streaming-graph: `bench/workload.atto:106` `unless report.fresh_updates eq UPDATES and report.checkpoints eq Integer.div_trunc(UPDATES, CHECKPOI`
- kafka-clone: `src/controller/raft.atto:149` `unless stale { await self.start_election(); }`
- orleans-demo: `src/main.atto:20` `unless ok { throw! new Error("FAIL " + scenario); }`
- saga-engine: `tip/main.atto:12` `unless ok { throw! new Error("FAIL " + scenario); }`
- event-sourcing: `tip/main.atto:11` `unless ok { throw! new Error("FAIL " + scenario); }`

### guard

- durable-objects: `src/durable/counter.atto:81` `guard snapshot |> match |s| over`
- pingora-clone: `src/gap-fill.atto:64` `guard bytes lte self.remaining { return false; }`
- streaming-graph: `bench/workload.atto:80` `guard divergence eq oracle.Divergence.Agree {`
- kafka-clone: `src/broker.atto:114` `guard chunk.is_some() { break; }`
- orleans-demo: `src/grains.atto:105` `guard !deactivating {`
- saga-engine: `tip/participants.atto:69` `guard st.ops.contains(request.op) {`
- event-sourcing: `tip/stream.atto:42` `guard expected eq stream.revision() {`
- stdio-cli-demo: `src/latest-idioms.atto:43` `guard window >= 1 {`

### while-do-done

- pingora-clone: `tests/scenarios/features.atto:223` `while k < 3 do`
- streaming-graph: `bench/workload.atto:41` `while fresh.length lt updates do`
- kafka-clone: `src/broker.atto:130` `while pending.length gte MAX_IN_FLIGHT or (is_produce and !pending.is_empty()) do`
- saga-engine: `src/main.atto:35` `while a < 6; do`
- event-sourcing: `src/main.atto:29` `while i < self.revision; do`
- stdio-cli-demo: `src/common.atto:89` `while index < args.size do`

### for-in-do

- durable-objects: `src/durable/counter.atto:274` `for event in events do emit(event); done`
- pingora-clone: `src/main.atto:102` `for (name, value) in policy.response_headers(media).entries() do`
- streaming-graph: `bench/workload.atto:71` `for update in log do`
- kafka-clone: `src/admin/topics.atto:96` `for p in 0..P do`
- orleans-demo: `src/main.atto:48` `for _ in 0..10 do`
- saga-engine: `tip/coordinator.atto:130` `for op in [s.Op.Reserve, s.Op.Pay, s.Op.Ship] do`
- event-sourcing: `tip/parity_test.atto:27` `for a in 0..4 do`
- stdio-cli-demo: `src/latest-idioms.atto:79` `for value in countdown_with_replay(n) do`

### for-range

- durable-objects: `tests/scenarios/durable_tip_self_test.atto:54` `for _ in 0..n do`
- pingora-clone: `tests/scenarios/features.atto:218` `for j in 0..3 do`
- streaming-graph: `formal/invariants.atto:33` `for rev in 1..=length do`
- kafka-clone: `src/admin/topics.atto:96` `for p in 0..P do`
- orleans-demo: `src/main.atto:48` `for _ in 0..10 do`
- saga-engine: `tip/parity_test.atto:41` `for a in 0..6 do`
- event-sourcing: `tip/parity_test.atto:27` `for a in 0..4 do`

### loop

- durable-objects: `src/durable/counter.atto:193` `loop {`
- pingora-clone: `guest/v0/main.atto:94` `loop {`
- streaming-graph: `src/adapters.atto:133` `loop {`
- kafka-clone: `guest/kafka_native_async_frame_preflight.atto:17` `loop {`
- orleans-demo: `tests/scenarios/features.atto:157` `loop {`
- saga-engine: `tip/coordinator.atto:155` `loop {`
- stdio-cli-demo: `src/actors.atto:42` `loop {`

### for-await

- streaming-graph: `src/operators.atto:285` `for await const checkpoint of sink.tee().async_iter() {`
- kafka-clone: `src/admin/topics.atto:157` `for await const config of stream.async_iter() {`

### match-over-typed

- durable-objects: `src/durable/counter.atto:57` `^ match<Result<List<CounterEvent>, Rejection>> command over`
- pingora-clone: `src/gap-fill.atto:43` `^ match<string> kind over`
- streaming-graph: `bench/workload.atto:72` `do match<void> adjacency.apply(update) over`
- kafka-clone: `src/admin/topics.atto:61` `match<bool> code.to_int() over`
- orleans-demo: `src/grains.atto:36` `match<Result<i64, GrainError>> op over`
- saga-engine: `tip/coordinator.atto:64` `match<s.Phase> event over`
- event-sourcing: `tip/cart.atto:55` `match<Result<CartEvent, Rejection>> (state, command) over`
- stdio-cli-demo: `src/capabilities.atto:39` `^ match<Result<string, string>> raw over`

### do-match-void

- durable-objects: `src/durable/counter.atto:228` `do match<void> await journal.receipt(id, request.operation) over`
- pingora-clone: `src/main.atto:40` `do match<void> outcome over`
- streaming-graph: `bench/workload.atto:72` `do match<void> adjacency.apply(update) over`
- kafka-clone: `src/controller/raft.atto:131` `do match<void> mail.value over`
- orleans-demo: `src/grains.atto:85` `do match<void> mail.value over`
- saga-engine: `tip/coordinator.atto:157` `do match<void> result over`
- event-sourcing: `tip/parity_test.atto:101` `do match<void> trap! test() over`
- stdio-cli-demo: `src/latest-idioms.atto:29` `do match<void> command over`

### match-arm-type

- durable-objects: `tests/scenarios/durable_tip_self_test.atto:95` `on counter.CounterCommand.Increment(42) : bool -> true,`
- event-sourcing: `tip/schema.atto:74` `on c.CartEvent.ItemAdded : StoredEvent -> new AddedRow(seq),`

### match-guard-when

- durable-objects: `src/durable/counter.atto:59` `on CounterCommand.Increment(delta) when delta lte 0 -> Err(Rejection.NonPositiveDelta(delta)),`
- pingora-clone: `src/policy.atto:184` `on StatusClass.Final when ADMITTED_FINALS.contains(head.status) -> Ok((head.status, media)),`
- streaming-graph: `src/oracle.atto:74` `on (None, None) when incremental.live_edges() neq reference.live_edges() ->`
- kafka-clone: `src/groups/coordinator.atto:96` `on (_, GroupEvent.Leave(id)) when view.members.contains_key(id) -> Ok(view with {`
- orleans-demo: `src/grains.atto:39` `on CounterOp.Decrement when current eq 0 -> Err(GrainError.Underflow),`
- event-sourcing: `tip/cart.atto:57` `on (CartState.Open(n), CartCommand.AddItem) when n lt MAX_ITEMS -> Ok(CartEvent.ItemAdded),`

### switch-case-default

- durable-objects: `src/durable/counter.atto:108` `val Option<CounterCommand> command = switch<Option<CounterCommand>> (op, delta) over`
- pingora-clone: `src/policy.atto:119` `switch<Verdict> head over`

### is-narrowing-arm

- durable-objects: `src/durable/directory.atto:100` `is Route as route -> {`
- pingora-clone: `src/main.atto:65` `is policy.Forward as forward -> Some(forward.path),`
- streaming-graph: `src/main.atto:158` `is Update as request -> {`
- kafka-clone: `src/controller/raft.atto:132` `is RequestVote as request -> {`
- orleans-demo: `src/grains.atto:86` `is CounterRequest as request -> {`
- event-sourcing: `tip/stream.atto:82` `is Command as request -> {`

### pipeline-subject-match

- durable-objects: `src/durable/counter.atto:81` `guard snapshot |> match |s| over`
- pingora-clone: `src/main.atto:184` `val failed = probe |> match |p| over`

### pipe-operator

- durable-objects: `src/durable/counter.atto:81` `guard snapshot |> match |s| over`
- pingora-clone: `src/main.atto:184` `val failed = probe |> match |p| over`
- streaming-graph: `src/oracle.atto:45` `^ snapshot_at(log, at) |> |snapshot| -> snapshot.degree(v);`
- kafka-clone: `src/partition/log.atto:62` `|> |b| -> b with {`
- orleans-demo: `tests/scenarios/features.atto:125` `val int piped = 21 |> |int x| -> x * 2;`
- stdio-cli-demo: `src/functional.atto:12` `|> stream.map(|line| -> support.decode_event(line))`

### seq-block

- pingora-clone: `src/policy.atto:115` `return seq`
- kafka-clone: `src/groups/coordinator.atto:92` `on (GroupPhase.CompletingRebalance, GroupEvent.Sync(id, generation)) -> seq`

### maybe-else

- durable-objects: `src/durable/counter.atto:114` `^ maybe`
- kafka-clone: `src/partition/follower.atto:89` `val at = maybe`

### defer

- durable-objects: `src/main.atto:47` `defer || -> { terminate! dir; };`
- pingora-clone: `src/pool.atto:174` `defer || -> { self.handle_state(critical-write |mut s| -> { set s.waiting -= 1; }); };`
- kafka-clone: `src/main.atto:18` `defer || -> { terminate! supervisor; };`
- orleans-demo: `src/main.atto:40` `defer || -> { terminate! s; };`
- event-sourcing: `tip/main.atto:20` `defer || -> { terminate! cart; };`
- stdio-cli-demo: `src/latest-idioms.atto:53` `defer || -> { stdio.println("defer: close trace span"); };`

### try-catch-finally

- pingora-clone: `tests/scenarios/features.atto:249` `} finally {`
- orleans-demo: `tests/scenarios/features.atto:177` `} finally {`
- stdio-cli-demo: `src/latest-idioms.atto:112` `} finally {`

### throw-bang

- pingora-clone: `tests/scenarios/features.atto:98` `if !ok do throw! new Error(scenario); fi`
- streaming-graph: `src/main.atto:65` `if edges.size >= 2000 do throw! new Error("edge budget exhausted"); fi`
- orleans-demo: `src/main.atto:20` `unless ok { throw! new Error("FAIL " + scenario); }`
- saga-engine: `tip/main.atto:12` `unless ok { throw! new Error("FAIL " + scenario); }`
- event-sourcing: `tip/main.atto:11` `unless ok { throw! new Error("FAIL " + scenario); }`
- stdio-cli-demo: `src/latest-idioms.atto:44` `throw! new Error("window must be at least 1");`

### raise-bang

- durable-objects: `src/durable/contracts.atto:37` `raise! new EpochRegression(proposed);`
- pingora-clone: `tests/scenarios/features.atto:288` `raise! new Error("unreachable");`
- streaming-graph: `src/operators.atto:92` `guard s.log.length lt MAX_RETAINED_LOG { raise! new LogFull(MAX_RETAINED_LOG); }`
- orleans-demo: `tests/scenarios/features.atto:192` `raise! new Error("unreachable");`
- stdio-cli-demo: `src/latest-idioms.atto:92` `raise new Error("zero window escalates");`

### trap-bang

- durable-objects: `src/main.atto:25` `val Result<int, Error> outcome = trap! await serve();`
- pingora-clone: `guest/v0/main.atto:35` `val opened = trap! await client.request("GET", "http://127.0.0.1:18081" + target,`
- streaming-graph: `tests/scenarios/streaming_graph_fixture.atto:96` `do match<void> trap! test() over`
- kafka-clone: `src/controller/raft.atto:185` `val response = trap! await peer.request(RequestVote(vote: request));`
- orleans-demo: `src/main.atto:28` `val Result<int, Error> outcome = trap! await run();`
- saga-engine: `tip/parity_test.atto:92` `do match<void> trap! test() over`
- event-sourcing: `tip/parity_test.atto:101` `do match<void> trap! test() over`
- stdio-cli-demo: `src/actor_pipeline.atto:103` `val result = trap! await run(logs, db, level, matched_only);`

### question-propagation

- durable-objects: `src/durable/ids.atto:136` `.map_err(|_| -> component_error("name", raw_name))?;`
- pingora-clone: `src/policy.atto:182` `val media = media_of(head.content_types)?;`
- kafka-clone: `src/groups/coordinator.atto:93` `let checked = fence(view, id, generation)?,`
- orleans-demo: `src/grains.atto:108` `val next = decide(current, op)?;`
- saga-engine: `tip/coordinator.atto:126` `let mut phase = replay((await journal.load(order))?);`
- event-sourcing: `tip/stream.atto:48` `val event = c.decide(stream.state, command).map_err(|why| -> AppendError.Rejected(why))?;`

### recover

- pingora-clone: `tests/scenarios/features.atto:242` `recover |err, cursor| -> { return 99; };`
- orleans-demo: `tests/scenarios/features.atto:170` `recover |err, cursor| -> { return 99; };`
- stdio-cli-demo: `src/latest-idioms.atto:98` `recover (|string context| -> |err, c| -> {`

### with-timeout

- durable-objects: `src/durable/counter.atto:192` `with timeout(5s) {`
- pingora-clone: `src/main.atto:85` `with timeout(10s) {`

### using-const-alias

- pingora-clone: `tests/scenarios/features.atto:261` `using await load(1) as @scope {`
- orleans-demo: `tests/scenarios/features.atto:88` `using await load(1) as @scope {`

### using-mut-alias

- durable-objects: `src/durable/counter.atto:191` `using telemetry.span("durable.counter.recover") as mut @span {`
- pingora-clone: `src/main.atto:37` `using telemetry.span("proxy.request") as mut @span {`
- streaming-graph: `bench/workload.atto:97` `using telemetry.span("streaming-graph.bench") as mut @span {`
- kafka-clone: `src/broker.atto:84` `using await net.listen_tcp("127.0.0.1", PORT, backlog = 64) as mut @listener {`
- orleans-demo: `src/main.atto:43` `using telemetry.span("orleans.acceptance") as mut @span {`
- saga-engine: `tip/main.atto:34` `using telemetry.span("saga.demo") as mut @span {`
- event-sourcing: `tip/main.atto:22` `using telemetry.span("event-sourcing.demo") as mut @span {`
- stdio-cli-demo: `src/gap-fill.atto:19` `using telemetry.span("cli.command") as mut @span {`

### with-copy-update

- durable-objects: `src/durable/directory.atto:123` `s.active.upsert(target.digest => activation with {last_turn: time.now()});`
- pingora-clone: `src/policy.atto:288` `(!reusable(Some(all_true with {body_drained: false})), 6),`
- streaming-graph: `src/shapes.atto:110` `set window <- window with {items: window.items.slice(1, window.items.length)};`
- kafka-clone: `src/admin/topics.atto:119` `set config <- config with {partitions: PartitionCount(brokers)};`
- orleans-demo: `src/silo.atto:57` `on None -> (table with {`
- event-sourcing: `tip/stream.atto:120` `on c.CartEvent.CheckedOut(items) -> stats with {`

### map-literal-entry

- durable-objects: `src/durable/directory.atto:123` `s.active.upsert(target.digest => activation with {last_turn: time.now()});`
- pingora-clone: `src/policy.atto:44` `"/" => RouteKind.Static,`
- kafka-clone: `src/groups/coordinator.atto:85` `members: view.members.with_entry(id => Member(:id, last_heartbeat: now)),`
- orleans-demo: `src/silo.atto:58` `slots: table.slots.with_entry(id => Slot.Activating([])),`
- saga-engine: `tip/coordinator.atto:200` `set self.events <- self.events.with_entry(order => [...self.events.get(order).unwrap_or([]), event])`

### brace-bar-record

- durable-objects: `tests/scenarios/durable_tip_self_test.atto:24` `{|committed=0,          op=1, delta=1,          expect=1|},`
- pingora-clone: `src/policy.atto:193` `define pub const BASE_HEADERS: Record = {|`

### list-spread

- durable-objects: `src/durable/lock_queue.atto:261` `on [head | tail] -> [...tail, head]`
- streaming-graph: `src/shapes.atto:112` `set window <- window with {items: [...window.items, next]};`
- orleans-demo: `src/silo.atto:64` `(table with {slots: table.slots.with_entry(id => Slot.Activating([...parked, call]))}, Route.Park),`
- saga-engine: `tip/coordinator.atto:200` `set self.events <- self.events.with_entry(order => [...self.events.get(order).unwrap_or([]), event])`
- event-sourcing: `tip/stream.atto:49` `^ Ok(Stream(events: [...stream.events, event], state: c.apply(stream.state, event)));`

### tuple-literal

- pingora-clone: `tests/scenarios/features.atto:164` `val (int, string) pair = (1, "one");`
- orleans-demo: `tests/scenarios/tuples.atto:12` `return tuple(n, k);`
- saga-engine: `tip/policies.atto:88` `pub fnc delay_applied(int attempt) -> int :: backoff_ms.apply(tuple(attempt, 50)).min(5000) end`

### duration-literal

- durable-objects: `src/durable/counter.atto:192` `with timeout(5s) {`
- pingora-clone: `src/main.atto:85` `with timeout(10s) {`
- kafka-clone: `src/controller/raft.atto:197` `val delay = 150ms + Duration.milliseconds(random.below(150));`
- orleans-demo: `src/silo.atto:26` `define pub const IDLE_AFTER: Duration = 30s;`
- saga-engine: `tip/coordinator.atto:91` `then Retry.Backoff((50ms * (1 <<< attempt.min(6))).min(5s))`

### symbol-literal

- durable-objects: `src/durable/directory.atto:80` `val db = await sqlite.SerialService.open(startup.database_path, wal = true, synchronous = #full);`
- pingora-clone: `src/main.atto:152` `await self.spawn_actor(Prober(), restart: #transient);`
- streaming-graph: `src/operators.atto:262` `val log = await self.spawn_actor(EdgeLog(), restart: #permanent) with {`
- kafka-clone: `src/admin/topics.atto:16` `define pub marker #replicated;`
- orleans-demo: `src/silo.atto:137` `val ledger = await self.spawn_actor(store.VersionedStore(), restart: #permanent);`
- saga-engine: `tip/coordinator.atto:27` `@retention(#runtime)`
- event-sourcing: `tip/cart.atto:18` `@retention(#binary)`
- stdio-cli-demo: `src/rx.atto:11` `strategy: #reliable, capacity: 1, max_bytes: 65536);`

### string-interpolation

- durable-objects: `src/durable/counter.atto:150` `on CounterCommand.Increment(delta) -> "counter.increment.v1|${delta}"`
- pingora-clone: `src/gap-fill.atto:85` `stdio.out << "gap-fill: ${a} ${b} ${c} ${d} ${e} ${f}";`
- streaming-graph: `bench/workload.atto:81` `return Err("checkpoint r=${at.value}: ${divergence}");`
- kafka-clone: `src/admin/topics.atto:168` `stdio.out << "topic ${name}: change ${seq}";`
- orleans-demo: `src/identity.atto:21` `mtd (self: GrainId) display() -> string :: "${self.grain_type.value}/${self.key}" end`
- saga-engine: `tip/coordinator.atto:164` `on Retry.GiveUp -> { return Err("gave up after ${attempt} attempts: ${why}"); }`
- event-sourcing: `tip/parity_test.atto:102` `on Ok(_) -> { stdio.out << "PASS ${name}"; }`

### template-literal

- durable-objects: `src/durable/directory.atto:200` `sql<storage.DurableJournalDb>"INSERT INTO alarms(tenant, space, object_id, name, due_ms) VALUES (?1,`
- event-sourcing: `tip/schema.atto:33` `define pub const APPEND_SQL = sql<CartJournal>"INSERT INTO events(stream, seq, kind, items) VALUES (`

### regex-bang

- pingora-clone: `src/policy.atto:62` `define pub const SAFE_PATH: Pattern = regex! SAFE_PATH_RE;`
- stdio-cli-demo: `src/capabilities.atto:35` `define pub const LEVEL: Pattern = regex! LEVEL_RE;`

### word-comparisons

- durable-objects: `guest/durable_counter.atto:11` `if (delta neq 0) {`
- pingora-clone: `guest/v0/main.atto:8` `if request.method neq "GET" do`
- streaming-graph: `bench/workload.atto:41` `while fresh.length lt updates do`
- kafka-clone: `src/admin/topics.atto:118` `if config.partitions.value lt brokers do`
- orleans-demo: `src/gap-fill.atto:34` `ensures |result| -> result.is_err() or result.unwrap().generation.value gt live.generation.value;`
- saga-engine: `tip/coordinator.atto:90` `if compensating or attempt lt max_attempts`
- event-sourcing: `tip/cart.atto:57` `on (CartState.Open(n), CartCommand.AddItem) when n lt MAX_ITEMS -> Ok(CartEvent.ItemAdded),`
- stdio-cli-demo: `verification/log_cursor.atto:25` `if first_id neq stream.sequence do return 1; fi`

### eq-operator

- durable-objects: `guest/durable_counter.atto:10` `if (op eq 2) {`
- pingora-clone: `guest/v0/main.atto:14` `if !(target eq "/" || target eq "/health" || target eq "/blob" ||`
- streaming-graph: `bench/workload.atto:43` `if !fresh.is_empty() and rng.below(10) eq 0 do`
- kafka-clone: `src/broker.atto:128` `.map(|(header, _)| -> header.api_key eq 0).unwrap_or(false);`
- orleans-demo: `src/grains.atto:39` `on CounterOp.Decrement when current eq 0 -> Err(GrainError.Underflow),`
- saga-engine: `tip/coordinator.atto:62` `@ensures(!s.is_terminal(phase) or result eq phase)`
- event-sourcing: `tip/cart.atto:69` `@ensures(state neq CartState.CheckedOut or result eq CartState.CheckedOut)   // checkout is absorbin`
- stdio-cli-demo: `src/actor_pipeline.atto:24` `val accepted = self.handle_state(critical-read |s| -> mail.value.level eq s.level);`

### boolean-words

- durable-objects: `src/durable/counter.atto:54` `requires committed gte 0 and committed lte MAX_COUNT;`
- pingora-clone: `src/gap-fill.atto:70` `^ self.charge(bytes) and self.charge(chunks * 8);`
- streaming-graph: `bench/workload.atto:43` `if !fresh.is_empty() and rng.below(10) eq 0 do`
- kafka-clone: `src/admin/topics.atto:38` `type PartitionCount = i32 where self >= 1 and self <= 4096;`
- orleans-demo: `src/gap-fill.atto:34` `ensures |result| -> result.is_err() or result.unwrap().generation.value gt live.generation.value;`
- saga-engine: `tip/coordinator.atto:62` `@ensures(!s.is_terminal(phase) or result eq phase)`
- event-sourcing: `tip/cart.atto:69` `@ensures(state neq CartState.CheckedOut or result eq CartState.CheckedOut)   // checkout is absorbin`

### bool-builtins

- orleans-demo: `tests/scenarios/globals.atto:19` `check(And(true, true) && !And(true, false), "And scalar");`
- saga-engine: `tip/policies.atto:53` `^ And(transient, attempt lt self.limit);`

### bitwise-shift

- kafka-clone: `src/protocol/records.atto:194` `set raw <- raw | ((b & 127).to_int() <<< (7 * i));`
- saga-engine: `tip/coordinator.atto:91` `then Retry.Backoff((50ms * (1 <<< attempt.min(6))).min(5s))`

### unicode-identifiers

- pingora-clone: `tests/scenarios/features.atto:160` `let int α = 1;`
- orleans-demo: `src/ontology.atto:34` `let int α = 5;                      // base cost of a cold activation`

### nested-block-comment

- pingora-clone: `tests/scenarios/features.atto:9` `/* Block /* nested */ comments. */`
- saga-engine: `tip/policies.atto:92` `/* Jitter spreads the retries of sagas that failed together. */`

### is-type-test

- pingora-clone: `tests/scenarios/features.atto:240` `guard maybe is Some { return; }`
- orleans-demo: `tests/scenarios/features.atto:168` `guard maybe is Some { return; }                    // a guard block must leave the scope`

### null-coalesce

- durable-objects: `src/durable/lock_queue.atto:129` `s.limits = limits ?? DEFAULT_LIMITS;`
- kafka-clone: `src/admin/topics.atto:78` `^ TopicConfig(:name, :partitions, retention_ms: retention_ms ?? RetentionMs(604800000));`
- orleans-demo: `src/ontology.atto:37` `val heap = heap_megabytes ?? 1;`

### lazy-iterator-collect

- durable-objects: `src/durable/counter.atto:199` `.collect(max_items = 64)).or_raise();`
- pingora-clone: `src/limits.atto:80` `.collect(max_items = 16);`
- streaming-graph: `bench/workload.atto:101` `val List<g.EdgeUpdate> log = seeded_log(UPDATES).collect(max_items = 2 * UPDATES);`
- kafka-clone: `src/protocol/records.atto:236` `.collect(max_items = MAX_RECORDS),`
- orleans-demo: `src/silo.atto:223` `.collect(max_items = 1024));`
- event-sourcing: `tip/schema.atto:106` `^ await rows.map_async(susp |row| -> { ^ decode(row); }).collect(max_items = es.MAX_EVENTS);`

### list-head-tail-pattern

- durable-objects: `src/durable/lock_queue.atto:261` `on [head | tail] -> [...tail, head]`
- streaming-graph: `src/graph_domain.atto:197` `on [v | rest] -> {`
- kafka-clone: `src/protocol/records.atto:137` `on bytes[a | rest] -> Ok((a, rest)),`

### record-pattern

- pingora-clone: `src/policy.atto:120` `case {method: m} when m neq "GET" -> new Refuse(405, "method not supported", Some(("Allow", "GET")))`
- streaming-graph: `docs/evidence.atto:50` `on {status: EvidenceStatus.Executed, receipt: None} -> false,`

### adt-discard-pattern

- durable-objects: `src/main.atto:71` `on Err() -> None`
- pingora-clone: `src/main.atto:186` `on Err() -> true`
- kafka-clone: `src/broker.atto:112` `on Err() -> None`
- orleans-demo: `src/store.atto:69` `on Err() -> { set s.fenced += 1; }`
- event-sourcing: `tip/stream.atto:87` `on Err() -> {}`

### range-pattern

- durable-objects: `src/durable/counter.atto:45` `InDomain -> on 0..=1000000000`
- pingora-clone: `src/policy.atto:138` `Informational -> on 100..=199`

### binary-packet-pattern

- durable-objects: `src/durable/wire.atto:55` `on packet {`
- pingora-clone: `src/wire.atto:62` `on packet {`
- kafka-clone: `src/protocol/records.atto:66` `on packet {`

### bytes-sequence-pattern

- durable-objects: `src/durable/wire.atto:48` `on bytes[65, 68, 79, 49 | frame] -> decode_body(frame),`
- pingora-clone: `src/wire.atto:24` `on bytes[71, 69, 84, 32 | rest] -> EarlyMethod.Get(rest),`

### bits-segment

- durable-objects: `src/durable/wire.atto:58` `flags: bits[3],`
- pingora-clone: `src/wire.atto:63` `version: bits[4],`

### endian-segment

- durable-objects: `src/durable/wire.atto:60` `delta: u32be,`
- pingora-clone: `src/wire.atto:67` `length: u16be,`
- kafka-clone: `src/protocol/records.atto:67` `base_offset: i64be,`

### pattern-typed-arm

- pingora-clone: `src/policy.atto:125` `SAFE_PATH -> match<Verdict> ROUTES.get(t) over`
- stdio-cli-demo: `src/capabilities.atto:40` `LEVEL -> Ok(raw),`

### take-callsite

- durable-objects: `src/durable/counter.atto:208` `s.journal = take! startup.journal;`
- pingora-clone: `guest/v0/main.atto:42` `val response = (take! opened).unwrap();`
- streaming-graph: `src/adapters.atto:104` `ingress << take! returned;          // suspends the task, never the carrier`
- kafka-clone: `src/broker.atto:88` `init { socket = take! socket; }`
- orleans-demo: `src/silo.atto:234` `grain.request_to(g.CounterRequest(op: call.op), take! call.reply);`
- saga-engine: `tip/coordinator.atto:114` `set st.journal <- take! startup.journal;`
- stdio-cli-demo: `src/actor_pipeline.atto:25` `if accepted do await emit(take! mail.value); fi`

### share-callsite

- pingora-clone: `tests/scenarios/features.atto:279` `val int shared = share! xs.get(2);`
- streaming-graph: `src/operators.atto:286` `topic.try_publish(share! checkpoint).or_throw();`
- kafka-clone: `src/admin/topics.atto:158` `topic.try_publish(share! config).or_throw();`
- orleans-demo: `tests/scenarios/features.atto:187` `val int shared = share! xs.get(2);`

### copy-callsite

- durable-objects: `src/durable/wire.atto:75` `val op_text = text.utf8(copy! operation).map_err(|_| -> FrameError.InvalidUtf8("operation"))?;`
- pingora-clone: `src/wire.atto:95` `source_addr: copy! src,        // explicit owned copy; the view cannot escape`
- kafka-clone: `src/broker.atto:120` `on Ok(Some((payload, rest))) -> Some((copy! payload, buffer.size - rest.size)),`
- orleans-demo: `tests/scenarios/features.atto:189` `val int copied = copy! xs.get(0);`

### copy-deep

- durable-objects: `src/durable/contracts.atto:64` `val detached = copy!! snapshot.state;`
- streaming-graph: `src/shapes.atto:96` `topic.try_publish(copy!! summary).or_throw();`

### drop-bang

- durable-objects: `src/durable/lock_queue.atto:205` `drop! ticket;                          // replay-reject: the ticket no longer exists`
- pingora-clone: `src/pool.atto:136` `drop! conn;                     // expired or stale: close, never reuse`
- orleans-demo: `tests/scenarios/features.atto:166` `drop! temp;`

### borrow-callsite

- pingora-clone: `guest/v0/main.atto:127` `val sent = trap! await request.respond_bytes(status, content_type, borrow! buffered);`
- streaming-graph: `src/main.atto:86` `if !contains(borrow! seen, edge) do`
- stdio-cli-demo: `src/batch_data.atto:119` `val result = read_users(borrow! statement, ids);`

### ownership-bang-intrinsics

- streaming-graph: `src/shapes.atto:131` `^ pin! tile;`
- kafka-clone: `src/admin/topics.atto:137` `^ freeze! self.known;`

### lifetime-relation

- pingora-clone: `tests/scenarios/pool_expiry.atto:7` `fnc expires_first<lt! limit>(`
- streaming-graph: `src/checkpoint_view.atto:8` `fnc visible_at<lt! snapshot>(`
- stdio-cli-demo: `src/capabilities.atto:83` `fnc line_of<lt! a>(Borrow<ValidateLine, lt=a> request) -> Borrow<string, lt=a> {`

### macro-expand

- durable-objects: `src/durable/contracts.atto:75` `^ expand! dbg(next_epoch(current, proposed));`
- stdio-cli-demo: `src/capabilities.atto:67` `^ expand! dbg(level_flag(raw));`

### type-query

- kafka-clone: `src/admin/topics.atto:172` `pub fnc config_type_name() -> string :: typeof!(topic_config("t", PartitionCount(1))).name end`
- stdio-cli-demo: `src/capabilities.atto:70` `pub fnc level_type_name() -> string :: typeof!(level_flag("info")).name end`

### define-actor

- durable-objects: `guest/durable_counter_actor.atto:8` `define durable actor Counter as`
- pingora-clone: `guest/v0/main.atto:5` `define actor ProxyWorker as`
- streaming-graph: `src/main.atto:147` `define serial actor EdgeLog receives Update | Snapshot sends int | Array<int> as`
- kafka-clone: `guest/kafka_partition_stdio.atto:9` `define actor KafkaPartitionActor as`
- orleans-demo: `src/grains.atto:58` `define pub serial virtual actor CounterGrain receives CounterRequest | Deactivate as`
- saga-engine: `tip/coordinator.atto:99` `define pub serial durable actor SagaCoordinator receives RunSaga implements s.OrderSagaProtocol as`
- event-sourcing: `tip/stream.atto:75` `define pub serial durable actor CartAggregate receives Command | ReadModel emits c.CartEvent as`
- stdio-cli-demo: `src/actor_pipeline.atto:8` `define serial actor JsonDecoder receives String emits demo.Event as`

### serial-actor

- durable-objects: `src/durable/counter.atto:161` `define pub serial durable actor Counter receives CounterRequest emits CounterEvent as`
- pingora-clone: `tests/scenarios/features.atto:49` `define serial actor Proxy receives string emits string as`
- streaming-graph: `src/main.atto:147` `define serial actor EdgeLog receives Update | Snapshot sends int | Array<int> as`
- kafka-clone: `src/controller/raft.atto:99` `define pub serial actor MetadataController receives RequestVote | ElectionTimeout | VoteResult as`
- orleans-demo: `src/grains.atto:58` `define pub serial virtual actor CounterGrain receives CounterRequest | Deactivate as`
- saga-engine: `tip/coordinator.atto:99` `define pub serial durable actor SagaCoordinator receives RunSaga implements s.OrderSagaProtocol as`
- event-sourcing: `tip/stream.atto:75` `define pub serial durable actor CartAggregate receives Command | ReadModel emits c.CartEvent as`
- stdio-cli-demo: `src/actor_pipeline.atto:8` `define serial actor JsonDecoder receives String emits demo.Event as`

### durable-actor

- durable-objects: `guest/durable_counter_actor.atto:8` `define durable actor Counter as`
- pingora-clone: `tests/scenarios/features.atto:69` `define durable actor StoreActor as`
- saga-engine: `tip/coordinator.atto:99` `define pub serial durable actor SagaCoordinator receives RunSaga implements s.OrderSagaProtocol as`
- event-sourcing: `tip/stream.atto:75` `define pub serial durable actor CartAggregate receives Command | ReadModel emits c.CartEvent as`

### persistent-actor

- durable-objects: `src/durable/contracts.atto:51` `define pub persistent actor AlarmIndexActor implements storage.ActorPersistence<AlarmIndexState> as`
- pingora-clone: `tests/scenarios/features.atto:60` `define persistent actor CacheActor as`

### virtual-actor

- pingora-clone: `tests/scenarios/features.atto:40` `define virtual actor Upstream receives int as`
- orleans-demo: `src/grains.atto:58` `define pub serial virtual actor CounterGrain receives CounterRequest | Deactivate as`

### execution-class-actor

- pingora-clone: `src/limits.atto:88` `define pub untrusted actor PluginFilter receives FilterHeaders as`
- stdio-cli-demo: `src/capabilities.atto:87` `define pub isolated actor LineValidator receives ValidateLine as`

### supervisor

- durable-objects: `src/durable/directory.atto:63` `define pub supervisor DurableDirectory receives Route | SetAlarm | PassivateIdle as`
- pingora-clone: `src/main.atto:143` `define pub supervisor UpstreamHealth receives Observe | Admit as`
- streaming-graph: `src/operators.atto:258` `define pub supervisor GraphPipeline receives Start as`
- kafka-clone: `src/broker.atto:63` `define pub supervisor BrokerSupervisor as`
- orleans-demo: `src/silo.atto:130` `define pub supervisor Silo receives Call | Evict | GetStats | Sweep as`

### actor-receives-emits

- durable-objects: `src/durable/counter.atto:161` `define pub serial durable actor Counter receives CounterRequest emits CounterEvent as`
- pingora-clone: `src/limits.atto:75` `define pub isolated unary actor HeaderFilter receives FilterHeaders as`
- streaming-graph: `src/main.atto:147` `define serial actor EdgeLog receives Update | Snapshot sends int | Array<int> as`
- kafka-clone: `src/controller/raft.atto:99` `define pub serial actor MetadataController receives RequestVote | ElectionTimeout | VoteResult as`
- orleans-demo: `src/grains.atto:58` `define pub serial virtual actor CounterGrain receives CounterRequest | Deactivate as`
- saga-engine: `tip/coordinator.atto:99` `define pub serial durable actor SagaCoordinator receives RunSaga implements s.OrderSagaProtocol as`
- event-sourcing: `tip/stream.atto:75` `define pub serial durable actor CartAggregate receives Command | ReadModel emits c.CartEvent as`
- stdio-cli-demo: `src/actor_pipeline.atto:8` `define serial actor JsonDecoder receives String emits demo.Event as`

### actor-mail-union

- durable-objects: `src/durable/directory.atto:98` `susp receive(ActorMail<Route | SetAlarm | PassivateIdle> mail) -> void using state.read, state.write`
- pingora-clone: `src/main.atto:155` `receive(ActorMail<Observe | Admit> mail) -> void using state.read, state.write {`
- streaming-graph: `src/main.atto:156` `receive(ActorMail<Update | Snapshot> mail): void using state.read, state.write {`
- kafka-clone: `src/controller/raft.atto:130` `susp receive(ActorMail<RequestVote | ElectionTimeout | VoteResult> mail) -> void using state.read, s`
- orleans-demo: `src/grains.atto:84` `susp receive(ActorMail<CounterRequest | Deactivate> mail) -> void using state.read, state.write {`
- event-sourcing: `tip/stream.atto:80` `receive(ActorMail<Command | ReadModel> mail) -> void using state.read, state.write {`
- stdio-cli-demo: `src/services.atto:40` `receive(ActorMail<AppendLog | FindLogs | FindGrouped> mail): void using state.read, state.write {`

### handle-state

- durable-objects: `src/durable/contracts.atto:65` `self.handle_state(critical-write |mut s| -> { s.last_saved = Some(detached); });`
- pingora-clone: `src/main.atto:158` `self.handle_state(critical-write |mut s| -> {`
- streaming-graph: `src/main.atto:151` `self.handle_state(critical-write |s| -> {`
- kafka-clone: `src/controller/raft.atto:120` `val term = self.handle_state(critical-write |mut s| -> {`
- orleans-demo: `src/grains.atto:76` `self.handle_state(critical-write |mut s| -> {`
- saga-engine: `tip/coordinator.atto:112` `self.handle_state(critical-write |mut st| -> {`
- event-sourcing: `tip/stream.atto:83` `val (result, emitted) = self.handle_state(critical-write |mut st| -> {`
- stdio-cli-demo: `src/actor_pipeline.atto:20` `self.handle_state(critical-write |s| -> { set s.level <- level; });`

### state-block

- durable-objects: `src/durable/contracts.atto:52` `state {`
- pingora-clone: `src/main.atto:144` `state {`
- streaming-graph: `src/main.atto:148` `state { let Array<int> prefix; let int watermark; }`
- kafka-clone: `src/controller/raft.atto:105` `state {`
- orleans-demo: `src/grains.atto:66` `state {`
- saga-engine: `tip/coordinator.atto:105` `state {`
- event-sourcing: `tip/stream.atto:76` `state {`
- stdio-cli-demo: `src/actor_pipeline.atto:15` `state {`

### init-block-take-init

- durable-objects: `src/durable/counter.atto:182` `val startup = self.take_init();`
- streaming-graph: `src/operators.atto:122` `val startup = self.take_init();`
- kafka-clone: `src/broker.atto:102` `val startup = self.take_init();`
- orleans-demo: `src/grains.atto:75` `val startup = self.take_init();`
- saga-engine: `tip/coordinator.atto:111` `val startup = self.take_init();`

### spawn-with-options

- durable-objects: `src/durable/directory.atto:147` `val ref = await spawn counter.Counter() with {`
- pingora-clone: `src/main.atto:201` `val health = await spawn UpstreamHealth() with {`
- streaming-graph: `src/operators.atto:269` `shards.push(await spawn VertexShard() with {`
- kafka-clone: `src/broker.atto:87` `await spawn ConnectionActor() with {`
- orleans-demo: `src/silo.atto:182` `val grain = await spawn g.CounterGrain() with {`
- saga-engine: `tip/main.atto:17` `inventory: await spawn p.Participant() with { init { role = "inventory"; ops = Set.of(s.Op.Reserve, `
- stdio-cli-demo: `src/actor_pipeline.atto:71` `val decoder = spawn JsonDecoder() with { supervisor = workers; resources { mailbox_capacity = 1; } }`

### unary-request-reply

- durable-objects: `src/durable/counter.atto:141` `define pub class CounterRequest implements actors.UnaryRequest<Result<CounterReply, CounterFailure>>`
- pingora-clone: `src/limits.atto:64` `define pub class FilterHeaders implements actors.UnaryRequest<List<(string, string)>> as`
- streaming-graph: `src/main.atto:2` `define class Update implements UnaryRequest<int> as`
- kafka-clone: `src/controller/raft.atto:84` `define pub class RequestVote implements actors.UnaryRequest<VoteResponse> as`
- orleans-demo: `src/grains.atto:46` `define pub class CounterRequest implements actors.UnaryRequest<Result<i64, GrainError>> as`
- saga-engine: `tip/coordinator.atto:77` `define pub class RunSaga implements actors.UnaryRequest<Result<SagaReceipt, string>> as`
- event-sourcing: `tip/stream.atto:67` `define pub class Command implements actors.UnaryRequest<Result<Revision, AppendError>> as`
- stdio-cli-demo: `src/capabilities.atto:77` `define pub class ValidateLine implements actors.UnaryRequest<Result<string, string>> as`

### respond-with

- durable-objects: `src/durable/counter.atto:223` `mail.respond_with(Err(CounterFailure.NotReady)).or_throw();`
- pingora-clone: `src/limits.atto:84` `mail.respond_with(kept).or_throw();`
- streaming-graph: `src/main.atto:173` `mail.respond_with(admitted).unwrap();`
- kafka-clone: `src/controller/raft.atto:144` `mail.respond_with(response).or_throw();`
- orleans-demo: `src/grains.atto:87` `mail.respond_with(await self.handle(request.op)).or_throw();`
- saga-engine: `tip/coordinator.atto:119` `mail.respond_with(await self.run(mail.value.order)).or_throw();`
- event-sourcing: `tip/stream.atto:96` `mail.respond_with(result).or_throw();`
- stdio-cli-demo: `src/capabilities.atto:90` `mail.respond_with(level_flag(level)).or_throw();`

### detached-reply

- kafka-clone: `src/partition/leader.atto:196` `val reply = mail.detach_reply();`
- orleans-demo: `src/silo.atto:145` `await self.dispatch(call.id, Parked(op: call.op, reply: mail.detach_reply()));`

### send-to

- pingora-clone: `tests/scenarios/features.atto:204` `send 1 to upstream;`
- streaming-graph: `src/operators.atto:131` `send mail.value to shards[index];`
- kafka-clone: `src/broker.atto:70` `send leader.BecomeLeader(epoch: plog.LeaderEpoch(1), in_sync_replicas: Set.of(BROKER_ID), min_in_syn`
- orleans-demo: `tests/scenarios/features.atto:92` `send 7 to echo;`

### emit

- durable-objects: `src/durable/counter.atto:274` `for event in events do emit(event); done`
- streaming-graph: `src/operators.atto:98` `if fresh do emit(item); fi`
- event-sourcing: `tip/stream.atto:93` `on Some(event) -> { emit(event); }`
- stdio-cli-demo: `src/actor_pipeline.atto:10` `await emit(support.decode_event(mail.value));`

### actor-pipe-graph

- pingora-clone: `tests/scenarios/features.atto:170` `val int piped2 = 7 pipe doubler;`
- streaming-graph: `src/operators.atto:278` `log pipe router;`
- stdio-cli-demo: `src/actor_pipeline.atto:79` `pipe decoder`

### lifecycle-bang

- durable-objects: `src/durable/counter.atto:280` `terminate! self;   // language/actor-lifecycle-bang-v1.md`
- streaming-graph: `src/operators.atto:246` `if all_drained do terminate! self; fi`
- kafka-clone: `src/main.atto:18` `defer || -> { terminate! supervisor; };`
- orleans-demo: `src/grains.atto:97` `terminate! self;`
- event-sourcing: `tip/main.atto:20` `defer || -> { terminate! cart; };`

### virtual-actor-get

- durable-objects: `src/durable/directory.atto:328` `^ VirtualActor.get<counter.Counter>(namespace: object_namespace, key: key);`
- pingora-clone: `tests/scenarios/features.atto:203` `val ActorRef<Upstream> upstream = VirtualActor.get<Upstream>(namespace: "proxy", key: "origin-1");`

### pubsub-topic

- streaming-graph: `src/operators.atto:283` `val topic = actors.group("graph").topic<Checkpoint>("checkpoints");`
- kafka-clone: `src/admin/topics.atto:152` `val topic = actors.group("kafka.admin").topic<TopicConfig>("topic.changes");`

### task-typed

- streaming-graph: `src/main.atto:385` `val logging = task<int> { return await log_stage(log, ingress, route); };`
- kafka-clone: `src/broker.atto:133` `pending.push_back(task<Option<Bytes>> { return await handle(payload, partition); });`
- orleans-demo: `src/main.atto:61` `pending.push(task<Result<i64, g.GrainError>> { ^ await increment(s, a); });`
- stdio-cli-demo: `src/actor_pipeline.atto:102` `val work = task<int> {`

### do-nb

- durable-objects: `src/durable/directory.atto:224` `do nb task { await scan_due_alarms(due); };`
- streaming-graph: `src/operators.atto:284` `do nb task {`
- kafka-clone: `src/controller/raft.atto:184` `do nb task {`

### await

- durable-objects: `src/durable/counter.atto:183` `val (base, base_rev, base_head) = match<(int, ids.Revision, string)> await startup.journal.latest_sn`
- pingora-clone: `guest/v0/main.atto:10` `await request.respond(405, "text/plain", "method not supported");`
- streaming-graph: `src/adapters.atto:134` `val Option<SinkStop> stop = await select<Option<SinkStop>> {`
- kafka-clone: `guest/kafka_native_async_frame_preflight.atto:11` `val listener = await network.listen_async("127.0.0.1", 19093);`
- orleans-demo: `src/grains.atto:87` `mail.respond_with(await self.handle(request.op)).or_throw();`
- saga-engine: `tip/coordinator.atto:119` `mail.respond_with(await self.run(mail.value.order)).or_throw();`
- event-sourcing: `tip/main.atto:15` `^ await cart.request(es.Command(expected: es.Revision(expected), :command));`
- stdio-cli-demo: `src/actor_pipeline.atto:10` `await emit(support.decode_event(mail.value));`

### select-arm-policies

- durable-objects: `src/durable/directory.atto:227` `once control >> val reason -> {`
- pingora-clone: `src/pool.atto:182` `once shutdown >> val _ -> Err(PoolError.ShuttingDown);`
- streaming-graph: `src/adapters.atto:135` `once cancel >> val _ -> Some(SinkStop.Cancelled);`

### counted-select

- streaming-graph: `src/adapters.atto:148` `val Future<Array<op.Checkpoint>> pending = select<op.Checkpoint>(batch) over`
- kafka-clone: `src/admin/topics.atto:145` `val Future<Array<TopicConfig>> batch = select<TopicConfig>(4) over`

### channel-io-direction

- durable-objects: `src/durable/directory.atto:243` `control << mail.value;`
- pingora-clone: `src/gap-fill.atto:85` `stdio.out << "gap-fill: ${a} ${b} ${c} ${d} ${e} ${f}";`
- streaming-graph: `bench/workload.atto:104` `on Err(reason) -> { stdio.err << "bench parity failure: ${reason}"; ^ 1; }`
- kafka-clone: `src/admin/topics.atto:168` `stdio.out << "topic ${name}: change ${seq}";`
- orleans-demo: `src/main.atto:32` `stdio.err << error.message;`
- saga-engine: `tip/main.atto:71` `stdio.out << "PASS saga-engine tip";`
- event-sourcing: `tip/main.atto:50` `stdio.out << "PASS event-sourcing tip";`

### channel-immediate-probe

- pingora-clone: `src/pool.atto:207` `do match<void> actors.local_signal<Unit>("pool.released").try_send(unit) over`
- streaming-graph: `src/adapters.atto:99` `do match<void> ingress.try_send(item) over`

### postfix-channel-read

- durable-objects: `src/main.atto:67` `val Result<Option<Bytes>, IoError> next = (stream.frames(max_bytes = 4096) >>);`
- kafka-clone: `src/broker.atto:108` `val Result<Option<Bytes>, IoError> read = (socket.reader(max_bytes = READ_CHUNK) >>);`

### telemetry-span

- durable-objects: `src/durable/counter.atto:191` `using telemetry.span("durable.counter.recover") as mut @span {`
- pingora-clone: `src/main.atto:37` `using telemetry.span("proxy.request") as mut @span {`
- streaming-graph: `bench/workload.atto:97` `using telemetry.span("streaming-graph.bench") as mut @span {`
- kafka-clone: `src/broker.atto:161` `using telemetry.span("kafka.request") as mut @span {`
- orleans-demo: `src/main.atto:43` `using telemetry.span("orleans.acceptance") as mut @span {`
- saga-engine: `tip/main.atto:34` `using telemetry.span("saga.demo") as mut @span {`
- event-sourcing: `tip/main.atto:22` `using telemetry.span("event-sourcing.demo") as mut @span {`
- stdio-cli-demo: `src/gap-fill.atto:19` `using telemetry.span("cli.command") as mut @span {`

### permissions-attribute

- durable-objects: `src/main.atto:22` `#![permissions(net.listen("127.0.0.1:18790"), fs.read_write("./data"))]`
- pingora-clone: `src/main.atto:19` `#![permissions(net.listen("127.0.0.1:18080"), net.connect("127.0.0.1:18081"))]`
- kafka-clone: `src/main.atto:10` `#![permissions(net.listen("127.0.0.1:19092"))]`

### event-sourcing-decide-apply

- kafka-clone: `src/transactions/coordinator.atto:60` `pub fnc decide(Option<TxnMetadata> current, TxnCommand command, ProducerId next_id)`
- event-sourcing: `tip/cart.atto:54` `pub fnc decide(CartState state, CartCommand command) -> Result<CartEvent, Rejection> ::`

### tuple-element-select

- pingora-clone: `src/pool.atto:251` `^ Ok(outcome.or_throw().0);`
- streaming-graph: `src/shapes.atto:90` `^ key.0.value.to_u64() * 31 + key.1.value.to_u64();`
- kafka-clone: `src/controller/raft.atto:60` `ensures |result| -> result.0.current_term.value gte state.current_term.value;`
- orleans-demo: `tests/scenarios/tuples.atto:17` `check(a.0 == 20 && a.1 == 22, "tuple() with .0/.1");`

### dotted-builtin-import

- durable-objects: `src/durable/directory.atto:21` `import sqlite from std.db.sqlite;`
- kafka-clone: `src/main.atto:13` `import signals from std.process.signals;`
- stdio-cli-demo: `src/batch_data.atto:2` `import namespace sqlite from std.db.sqlite;`

### using-capability-arg

- durable-objects: `src/durable/ids.atto:149` `^ id_from_name(using authority, object_namespace, name_text);`
- stdio-cli-demo: `src/latest-idioms.atto:14` `^ await caps.first_line(using tail, "./logs/app.log");`

### state-container-state-block

- durable-objects: `src/durable/lock_queue.atto:104` `define pub state container TenantLockQueues implements TenantQueueProtocol as`
- pingora-clone: `tests/scenarios/features.atto:28` `define state container Pool as`

### supervisor-spawn-options

- streaming-graph: `src/operators.atto:262` `val log = await self.spawn_actor(EdgeLog(), restart: #permanent) with {`
- kafka-clone: `src/broker.atto:65` `val partition = await self.spawn_actor(leader.PartitionLeader(), restart: #permanent) with {`

### unary-actor

- pingora-clone: `src/limits.atto:75` `define pub isolated unary actor HeaderFilter receives FilterHeaders as`
- stdio-cli-demo: `verification/structured_lookup_tasks.atto:8` `define unary actor LookupService receives LookupRequest sends int as`

### written-receiver

- pingora-clone: `src/limits.atto:52` `pub release(mut this)() -> void {`
- stdio-cli-demo: `src/batch_data.atto:26` `pub append(mut self)(String line, String level) -> Result<bool, String> {`

### pattern-value

- pingora-clone: `src/policy.atto:103` `define pub const CACHEABLE: Pattern[] = [on 200, on 203, on 301];`
- kafka-clone: `src/admin/topics.atto:58` `define pub const RETRIABLE: Pattern[] = [on 6, on 7];`

### assert-module

- durable-objects: `tests/scenarios/durable_tip_self_test.atto:71` `assert.equal(from_snapshot, live);`
- streaming-graph: `formal/invariants.atto:89` `assert.true(I4_INGRESS_BOUNDED);`
- kafka-clone: `tests/scenarios/kafka_tip_self_test.atto:27` `assert.equal(batch.header.records_count, 1);`
- orleans-demo: `tests/scenarios/globals.atto:32` `assert.true(true);`
- saga-engine: `tip/parity_test.atto:51` `assert.equal::do s.phase_code(tip), executed;`
- event-sourcing: `tip/parity_test.atto:37` `assert.equal::do accepted, next.is_ok();`

### bundle-alias

- streaming-graph: `src/shapes.atto:68` `type SummaryBatch = <type=CheckpointSummary, size=4>;`
- kafka-clone: `src/admin/topics.atto:70` `type Placement = <type=int, size=3>;             // broker ids of three replicas`

### bundle-derive

- streaming-graph: `src/shapes.atto:69` `type SummaryPair = SummaryBatch with {size=2};`
- kafka-clone: `src/admin/topics.atto:71` `type LeaderOnly = Placement with {size=1};`

### infer-binder

- streaming-graph: `src/shapes.atto:82` `const Array<infer B from SummaryBatch> seeded = [`
- orleans-demo: `tests/scenarios/tuples.atto:20` `val Tuple<infer T> c = .(1, true);`

### bundle-specialized-literal

- streaming-graph: `src/shapes.atto:77` `] with SummaryPair;`
- kafka-clone: `src/admin/topics.atto:73` `pub fnc default_placement() -> Array<Placement> :: [0, 1, 2] as Placement end`

### contextual-construct

- streaming-graph: `src/shapes.atto:75` `make {revision: revision - 1, live_edges: live_edges, affected: 0},`
- kafka-clone: `src/admin/topics.atto:49` `^ make {name: name, partitions: PartitionCount(1), retention_ms: RetentionMs(86400000)};`

### integer-div-trunc

- durable-objects: `src/durable/counter.atto:94` `^ if Integer.div_trunc(after, MILESTONE_EVERY) gt Integer.div_trunc(before, MILESTONE_EVERY)`
- pingora-clone: `src/limits.atto:23` `^ Integer.div_trunc(bytes + 1023, 1024) * 1024;`
- streaming-graph: `bench/workload.atto:106` `unless report.fresh_updates eq UPDATES and report.checkpoints eq Integer.div_trunc(UPDATES, CHECKPOI`
- kafka-clone: `src/controller/raft.atto:73` `pub fnc majority(int voters) -> int :: Integer.div_trunc(voters, 2) + 1 end   // '/' would give a do`

### dotted-module-name

- kafka-clone: `src/admin/topics.atto:19` `define pub module kafka.admin as`
- orleans-demo: `src/ontology.atto:27` `define pub module orleans.catalogue as`

### byval-param

- streaming-graph: `src/shapes.atto:89` `pub fnc edge_hash(byval EdgeKey key) -> u64 {`
- kafka-clone: `src/admin/topics.atto:54` `pub fnc key_bytes(byval OrderPlaced order) -> int :: order.order_id.length + 8 end`
