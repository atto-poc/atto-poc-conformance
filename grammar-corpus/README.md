# Grammar corpus

atto-spec's grammar (`grammar/grammar.ebnf`) must not lag the spec. This check
runs the demo repositories through atto-spec's own recognizer
(`tools/grammar-recognizer.mjs`). Every tracked `*.atto` / `*.ores` file
outside a CI-compiled lane must parse as a whole file. A failure means either
the code is wrong or the grammar lacks a form the spec defines, and the two
have different fixes: rewrite the code, or add the form to the grammar with a
dated decision (atto-spec `decisions/2026-12-26-grammar-tip-sync.md`).

- `corpus.mjs`: the check. It reports, for each failing file, the line of the
  first top-level declaration that fails and the token where it stops.
- `lanes.json`:
  - `compiled`: paths each repository's CI compiles with pinned backends, or
    its tests read as text. These keep the syntax their pinned compiler
    accepts and migrate with it (atto-spec
    `decisions/2026-12-31-open-surface-forms.md`, Q11), so they are reported,
    not gated.
  - `pending`: files that fail today and whose fix is in an open pull request.
    A pending file that starts to parse fails the check until its entry is
    removed, so the list cannot go stale.
- `corpus.test.mjs`: self-test. It checks glob matching, the `lanes.json` shape,
  and, with `ATTO_SPEC_DIR` set, an end-to-end run over throwaway repositories.
- `CORPUS.md` / `corpus.json`: the last report.

The `corpus` job in `.github/workflows/grammar-corpus.yml` runs daily and on
pushes to `main`, against atto-spec `main` and the demo repositories' `main`
branches.

## Running it

```bash
node grammar-corpus/corpus.mjs --spec ../atto-spec --md grammar-corpus/CORPUS.md --json grammar-corpus/corpus.json \
  ../atto-durable-objects.atto ../atto-pingora-clone.atto ../atto-streaming-graph.atto ../atto-kafka-clone.atto \
  ../atto-orleans-demo.atto ../atto-saga-engine.atto ../atto-event-sourcing.atto ../atto-stdio-cli-demo.atto
```

## Report, 2027-01-01

101 files. 64 of the 64 gated files parse. Six durable files fail until
atto-poc/atto-durable-objects.atto#30 and #31 land; with both merged, all six
parse. Four of the 31 compiled-lane files parse; the others use the syntax
their pinned compilers accept.
