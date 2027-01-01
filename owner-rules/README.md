# Owner rules

The language owner's source rules, checked over the demo repositories:

- **R1:** a value-producing `{ ... }` block (a match or switch arm block, a
  lambda body, a `maybe ... else` arm) ends with an explicit `^ value` or
  `return`. Implicit results are allowed only for `if ... then ... else ... fi`
  and `::` callable bodies.
- **R2:** `using <resource> as @name` (const) or `as mut @name` (const mut),
  never a bare `as name`.
- **R3:** ownership operators (`borrow!`, `take!`, `share!`, `copy!`, `copy!!`,
  `move!`) appear only at call sites, never in a signature. At a call site
  `mut x` is rejected; lend with `borrow! x` (atto-spec
  `decisions/2026-12-31-ownership-operators-call-site-only.md`).

Files:
- `lint.py` is the lint. It strips comments and strings while keeping columns,
  and `--fix` rewrites R1 and R2.
- `check.py` runs it over repositories. It gates every file outside the
  CI-compiled lanes of `grammar-corpus/lanes.json` and reports the lanes
  separately, because they keep their pinned compiler's syntax and migrate
  with it.
- `test_lint.py` is the self-test: each rule fires where it should and stays
  quiet on allowed forms, comments and strings.

The `check` job in `.github/workflows/owner-rules.yml` runs daily and on pushes
to `main`.

## Report, 2027-01-01

0 findings in gated files. 40 R3 findings remain in compiled lanes, all
ownership operators in signatures: 12 in atto-streaming-graph.atto
`src/main.atto` and 28 in atto-stdio-cli-demo.atto's natively compiled files.
They migrate when those files' pinned compilers move.
