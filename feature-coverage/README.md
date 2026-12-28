# Feature coverage

Owner rule (2026-12-26): every language feature in atto-spec and
atto-platform-conformance is used by at least **2** of the 8+ most recently
updated atto-poc repositories.

- `features.mjs`: the feature list. Each entry has an id, an area, the spec
  document that defines it, a regular expression, and an example that must match.
- `coverage.mjs`: scans local checkouts and counts the repositories that use
  each feature. Comments are stripped and string contents blanked first, so a
  mention in prose does not count. Exits 1 when a feature is below `--min`.
- `coverage.test.mjs`: self-test (unique ids, every example matches, comments
  and strings are ignored). CI runs it.
- `COVERAGE.md` / `coverage.json`: the last report.

A match is evidence of use in source, not proof that a compiler accepts the
code. Most of these uses are in tip lanes (files that CI does not compile)
written against atto-spec main ahead of the compilers.

## Running it

Check out the repositories side by side, then:

```bash
node feature-coverage/coverage.mjs --min 2 --md feature-coverage/COVERAGE.md --json feature-coverage/coverage.json \
  ../atto-durable-objects.atto ../atto-pingora-clone.atto ../atto-streaming-graph.atto ../atto-kafka-clone.atto \
  ../atto-orleans-demo.atto ../atto-saga-engine.atto ../atto-event-sourcing.atto ../atto-stdio-cli-demo.atto
```

## The 2026-12-27 report

192 / 192 features are covered. The report was taken from these branches,
which are open as draft PRs and not yet merged:

| Repository | Branch |
| --- | --- |
| atto-durable-objects.atto | `fix/owner-rules-20261226` |
| atto-pingora-clone.atto | `fix/owner-rules-20261226` |
| atto-streaming-graph.atto | `fix/owner-rules-20261226` |
| atto-kafka-clone.atto | `fix/owner-rules-20261226` |
| atto-orleans-demo.atto | `feat/atto-tip-constructs-20261226` |
| atto-saga-engine.atto | `feat/atto-tip-constructs-20261226` |
| atto-event-sourcing.atto | `feat/atto-tip-constructs-20261226` |
| atto-stdio-cli-demo.atto | `feat/feature-coverage-20261226` |

When a feature is added to atto-spec (and to `grammar/grammar.ebnf`, which
must not lag the spec), add it to `features.mjs` and rerun the scan.
