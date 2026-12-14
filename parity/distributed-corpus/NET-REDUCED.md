# Reduced distributed scalar NativeAOT gate

The seven original distributed source files remain byte-identical. The generator validates their Git blob hashes, parses their assertion inventories without rewriting helper bodies, and retains two original assertions per fixture. Each altered-result control must return its original failure code rather than 42. The compiler and every generated app must pass the checked-in Linux native release assertion. The negative unbound-source case must fail with no emitted artifact.

Pinned .NET compiler: `622f5cdc2fce293d357d9a9a53b5c8ea824e3300`. Earlier diagnostic evidence: https://github.com/attomq/atto-ci/actions/runs/49220495726, 7 baseline and 7 mutated programs passed. Complete original programs remain over the structured CFG block budget (https://github.com/attomq/atto-ci/actions/runs/49219181462). No full assertion inventory, native actors, persistence, or network claim.
