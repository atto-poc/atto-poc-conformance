# Distributed scalar JVM and NativeAOT results

Source corpus: seven unchanged Atto scalar files with 2,353 literal assertions; original corpus tree `8dddb8e263a04418ac30d9cf7b585c59d54082ce`. Exact source blobs are listed in manifest.json.

- JVM: compiler `b47771027a7045708f531995490c4f34a4c335b5`, JDK 25, Truffle Context evaluation returned 42 for all seven files; unbound symbol rejected. This is JVM guest execution, not Graal Native Image.
- .NET: compiler `622f5cdc2fce293d357d9a9a53b5c8ea824e3300` built as NativeAOT; all seven unchanged inputs rejected with "Structured CFG block budget exceeded". No native guest was produced or executed for these fixtures. The negative control rejected with no output artifact. No fallback to a host interpretation.
- Exact alternate private CI: https://github.com/attomq/atto-ci/actions/runs/49219181462, Java job 151416602751, .NET job 151416603283. The matrix overall failed due to the .NET admission gap.

The new workflow gates the verified JVM lane only; this is not actor/persistence or production qualification. Resource limits remain intact.
