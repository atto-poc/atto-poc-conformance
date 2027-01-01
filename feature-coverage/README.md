# Feature coverage

Owner rule (2026-12-26): every language feature in atto-spec and
atto-platform-conformance is used by at least **2** of the 8+ most recently
updated atto-poc repositories.

- `features.mjs`: the feature list. Each entry has an id, an area, the spec
  document that defines it, and either a regular expression (`pattern`,
  optionally with `skipLine` for lines whose matches do not count) or a `check`
  function for what a regular expression cannot express: nested comments,
  overloads, constructors of one class. Each entry has an `example` that must
  match, and usually `negatives` that must not.
- `coverage.mjs`: scans local checkouts and counts the repositories that use
  each feature. Comments are stripped and string contents blanked first, so a
  mention in prose does not count; `${...}` inside a string is code. Exits 1
  when a feature is below `--min`.
- `coverage.test.mjs`: unique ids, every example matches, no negative matches,
  comment and string handling. With `ATTO_SPEC_DIR` set to an atto-spec
  checkout it also checks that every cited document exists and that a
  `grammar/grammar.ebnf name` citation names a real production. CI runs it
  against atto-spec `main`.
- `COVERAGE.md` / `coverage.json`: the last report. For each feature it gives
  the file and line of the first use in each repository, preferring application
  code, so any count can be checked by hand. "App repos" counts repositories
  that use the feature outside `tests/`, `verification/` and `scenarios/`.

A match is evidence of use in source, not proof that a compiler accepts the
code. Most of these uses are in tip lanes (files that CI does not compile)
written against atto-spec main ahead of the compilers. They are also checked
with atto-spec's `tools/grammar-recognizer.mjs`.

## Running it

Check out the repositories side by side, then:

```bash
node feature-coverage/coverage.mjs --min 2 --md feature-coverage/COVERAGE.md --json feature-coverage/coverage.json \
  ../atto-durable-objects.atto ../atto-pingora-clone.atto ../atto-streaming-graph.atto ../atto-kafka-clone.atto \
  ../atto-orleans-demo.atto ../atto-saga-engine.atto ../atto-event-sourcing.atto ../atto-stdio-cli-demo.atto
```

The `gate` job in `.github/workflows/feature-coverage.yml` does the same daily,
and on each push to `main`, against the eight repositories' `main` branches.

## Audit, 2026-12-31

The 2026-12-27 report counted some things that were not the feature. Fixed
patterns, each with the false positives as negatives:

| Feature | Counted by mistake |
| --- | --- |
| `bitwise-shift` | nested generic closers such as `Option<Bytes>>>` |
| `seq-block` | the word `sequence` |
| `callable-apply` | ordinary methods and functions named `apply` |
| `paren-free-plain-call` | `end`, `done`, declarations, schema columns, `writech`, continuation lines |
| `nested-block-comment` | `/*` inside a `//` comment |
| `fnc-overload-arity`, `constructor-overload` | an interface and its implementation; two different classes |
| `named-args` | `name: Type` parameters |
| `borrow-callsite` (was `mut-callsite-loan`) | `f(mut x)`, which `decisions/2026-12-31-ownership-operators-call-site-only.md` now rejects; `borrow!` in signatures |

Five citations that named no document now name one.

## The 2026-12-31 report

192 / 192 features are covered. Seven demo repositories reach that only with
their open audit pull requests (branch `fix/tip-audit-20261231`), which add
the real uses the corrected patterns require. `atto-orleans-demo.atto` needs no
change. 25 features still reach two repositories only through test fixtures;
`COVERAGE.md` lists them.

## 2027-01-01: the 2026-12-31 forms

Seventeen entries track the forms that the atto-spec decisions of 2026-12-31
made part of the language: tuple `t.0`, dotted builtin imports, `using`
capability arguments, a `state { }` block in a state container, supervisor
spawn options, the `unary` actor, written receivers `name(mut self)(...)`,
first-class pattern values, the `assert` module, parametric bundles (alias,
derivation, `infer` binders, specialized literals), `make {...}` / `new {...}`
construction, `Integer.div_trunc`, dotted module names and `byval` parameters.
Each has an example and negatives. 209 / 209 features are covered with the
demo repositories' `feat/forms-20261231` pull requests, which add the real
uses and fix `int / int` sites that the new division rule broke. 30 features
reach two repositories only through test fixtures.

When a feature is added to atto-spec (and to `grammar/grammar.ebnf`, which
must not lag the spec), add it to `features.mjs` with an example and
negatives, and rerun the scan.
