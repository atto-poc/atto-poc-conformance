// Language feature inventory for the atto-poc coverage gate.
//
// One entry per surface feature of AttoLang as specified in atto-spec
// (grammar/grammar.ebnf, synced 2026-12-26, plus the language/ and spec/
// documents it cites) and exercised by atto-platform-conformance fixtures.
//
// Fields:
//   id       stable feature id
//   area     grouping for the report
//   spec     normative source (atto-spec path or decision)
//   view     "code": comments removed and string contents blanked (default)
//            "raw":  comments removed, strings kept (for string-level features)
//   pattern  JavaScript regular expression source, matched per file
//   example  a snippet the pattern MUST match (checked by coverage.test.mjs)

// --- checks a regular expression cannot express ----------------------------------------
// Each takes the selected view (and the untouched source) and returns the
// offset of the first use, or -1.

// A block comment opened inside another one. Only code counts: `/*` inside a
// line comment or a string does not open anything.
function nestedBlockComment(_view, source) {
  let depth = 0;
  for (let i = 0; i < source.length; i++) {
    const two = source.slice(i, i + 2);
    if (depth === 0 && two === "//") { while (i < source.length && source[i] !== "\n") i++; continue; }
    if (depth === 0 && source[i] === '"') {
      i++;
      while (i < source.length && source[i] !== '"' && source[i] !== "\n") i += source[i] === "\\" ? 2 : 1;
      continue;
    }
    if (two === "/*") { depth++; if (depth === 2) return i; i++; continue; }
    if (depth > 0 && two === "*/") { depth--; i++; }
  }
  return -1;
}

// Count the formals of a parameter list, ignoring commas nested in (), <>, [].
function arity(params) {
  if (!params.trim()) return 0;
  let n = 1, level = 0;
  for (const c of params) {
    if ("(<[".includes(c)) level++;
    else if (")>]".includes(c)) level--;
    else if (c === "," && level === 0) n++;
  }
  return n;
}

// Definitions (with a body, not `;`-terminated declarations) that `head`
// matches, grouped by name and by the enclosing `define`. Returns the first
// definition whose name already has a definition of another arity.
function overloadByArity(view, head) {
  const re = new RegExp(head + String.raw`\s*\(((?:[^()]|\([^()]*\))*)\)`, "g");
  const seen = new Map();
  for (let m; (m = re.exec(view));) {
    const rest = view.slice(re.lastIndex, re.lastIndex + 400);
    const end = rest.search(/[{;]|::|\bbegin\b/);
    if (end < 0 || rest[end] === ";") continue;
    const scope = view.slice(0, m.index).lastIndexOf("define ");
    const name = m.length > 2 ? m[1] : "constructor";
    const key = `${scope}:${name}`;
    const n = arity(m[m.length - 1]);
    if (!seen.has(key)) seen.set(key, new Set());
    const arities = seen.get(key);
    if (arities.size && !arities.has(n)) return m.index;
    arities.add(n);
  }
  return -1;
}

export const FEATURES = [
  // --- imports and modules -----------------------------------------------------------
  {id: "import-namespace-default", area: "imports", spec: "language/static-imports-v2.md", pattern: String.raw`\bimport\s+[a-z_]\w*\s+from\s+[A-Za-z_+]`, example: "import stdio from std.io;"},
  {id: "import-ns-synonym", area: "imports", spec: "language/static-imports-v2.md", pattern: String.raw`\bimport\s+(ns|namespace)\s+\w+\s+from\b`, example: "import ns text from std.text;"},
  {id: "import-project-root", area: "imports", spec: "language/static-imports-v2.md", pattern: String.raw`\bfrom\s+\+[\w/.-]+`, example: "import g from +src/graph;"},
  {id: "define-module", area: "imports", spec: "spec/09-modules-and-aot.md", pattern: String.raw`\bdefine\s+(pub\s+)?module\s+\w+`, example: "define pub module math as end"},

  // --- annotations and attributes ------------------------------------------------------
  {id: "annotation-java-style", area: "annotations", spec: "language/unified-annotations-attributes-v1.md", pattern: String.raw`(^|\n)\s*@[A-Za-z_][\w.]*(\(|\s*\n)`, example: "@deprecated(\"x\")\nfnc f() -> void {}"},
  {id: "annotation-declaration", area: "annotations", spec: "language/unified-annotations-attributes-v1.md", pattern: String.raw`\bdefine\s+annotation\s+\w+`, example: "define annotation SagaStep { Symbol step; }"},
  {id: "annotation-retention-target", area: "annotations", spec: "language/unified-annotations-attributes-v1.md", pattern: String.raw`@(retention|target)\(`, example: "@retention(#runtime)"},
  {id: "attribute-outer", area: "annotations", spec: "language/unified-annotations-attributes-v1.md", pattern: String.raw`#\[\s*\w+`, example: "#[test]"},
  {id: "attribute-inner", area: "annotations", spec: "language/unified-annotations-attributes-v1.md", pattern: String.raw`#!\[\s*\w+`, example: "#![deny(unsafe)]"},
  {id: "annotation-contract", area: "annotations", spec: "language/unified-annotations-attributes-v1.md", pattern: String.raw`@(pure|requires|ensures|noalloc|nocopy)\b`, example: "@pure"},
  {id: "annotation-actor-policy", area: "annotations", spec: "language/actor-scheduling-policy-v1.md", pattern: String.raw`@(mailbox_capacity|supervision|actor_schedule|priority|deadline)\b`, example: "@mailbox_capacity(16)"},
  {id: "annotation-deprecated", area: "annotations", spec: "language/unified-annotations-attributes-v1.md", pattern: String.raw`@deprecated\b`, example: "@deprecated(\"use x\")"},
  {id: "annotation-override-throws", area: "annotations", spec: "language/java-style-failure-signature-bodies-v1.md", pattern: String.raw`@(Override|Throws|Raises|Implements)\b`, example: "@Override"},

  // --- types ---------------------------------------------------------------------------
  {id: "newtype", area: "types", spec: "language/opaque-newtypes-bounds-const-generics-v1.md", pattern: String.raw`\bdefine\s+(pub\s+)?newtype\s+\w+\s*\(`, example: "define pub newtype Port(i64);"},
  {id: "newtype-where-bound", area: "types", spec: "language/opaque-newtypes-bounds-const-generics-v1.md", pattern: String.raw`\bnewtype\s+\w+\([^)]*\)\s*\n?\s*where\b`, example: "define newtype Port(i64)\n  where value gte 1;\nend"},
  {id: "const-generics", area: "types", spec: "language/opaque-newtypes-bounds-const-generics-v1.md", pattern: String.raw`<[^<>]*\bconst\s+\w+\s+[A-Z]\w*[^<>]*>`, example: "define struct Matrix<T, const usize R> as end"},
  {id: "option-sugar", area: "types", spec: "spec/27-optional-and-named-arguments.md", pattern: String.raw`\b[A-Za-z_][\w.]*\?\s+[a-z_]\w*\s*[=;,)]`, example: "val int? maybe2 = 5;"},
  {id: "result-type", area: "types", spec: "spec/02-types-and-patterns.md", pattern: String.raw`\bResult<`, example: "Result<int, Error>"},
  {id: "callable-type-fnc", area: "types", spec: "language/canonical-lambdas-and-closures-v1.md", pattern: String.raw`\b(susp\s+)?fnc\s*\([^)]*\)\s*->`, example: "susp fnc(int) -> void body"},
  {id: "callable-type-Fnc", area: "types", spec: "language/unit-tuple-record-v3.md", pattern: String.raw`\bFnc<`, example: "val Fnc<int, int> f = g;"},
  {id: "tuple-bracket-type", area: "types", spec: "language/unit-tuple-record-v3.md", pattern: String.raw`\bTuple\[`, example: "Tuple[int, int]"},
  {id: "refined-type", area: "types", spec: "language/contract-refinement-v1.md", pattern: String.raw`\btype\s+\w+\s*=\s*\w+\s+where\b`, example: "type Positive = i32 where self > 0;"},
  {id: "union-type", area: "types", spec: "grammar/grammar.ebnf union_type", pattern: String.raw`<\s*[A-Z]\w*(\.\w+)?\s*\|\s*[A-Z]\w*`, example: "ActorMail<Append | FindAll>"},
  {id: "type-alias", area: "types", spec: "grammar/grammar.ebnf type_alias", pattern: String.raw`\bdefine\s+(pub\s+)?type\s+\w+\s*=`, example: "define type Port = int;"},
  {id: "sized-integers", area: "types", spec: "decisions/2026-12-22-arithmetic.md", pattern: String.raw`\b(i8|i16|i32|i64|u8|u16|u32|u64)\s+[a-z_]\w*`, example: "val u32 small = 3;"},
  {id: "decimal-double", area: "types", spec: "language/numeric-semantics-v1.md", pattern: String.raw`\b(decimal|double|float)\s+[a-z_]\w*`, example: "val decimal price = 2.5;"},

  // --- declarations ---------------------------------------------------------------------
  {id: "struct", area: "declarations", spec: "language/struct-construction-v2.md", pattern: String.raw`\bdefine\s+(pub\s+)?(inverted\s+)?struct\s+\w+`, example: "define pub struct Event as end"},
  {id: "value-class", area: "declarations", spec: "language/value-classes-v1.md", pattern: String.raw`\bdefine\s+(pub\s+)?value\s+class\b`, example: "define pub value class Edge as end"},
  {id: "sealed-class", area: "declarations", spec: "language/sealed-class-hierarchies-v1.md", pattern: String.raw`\bsealed\s+class\b[^\n]*\bpermits\b`, example: "define pub sealed class Verdict permits Forward, Refuse as end"},
  {id: "final-class", area: "declarations", spec: "language/sealed-class-hierarchies-v1.md", pattern: String.raw`\bdefine\s+(pub\s+)?final\s+class\b`, example: "define pub final class Forward extends Verdict as end"},
  {id: "abstract-class", area: "declarations", spec: "grammar/grammar.ebnf class_modifier", pattern: String.raw`\babstract\s+class\b`, example: "define abstract class Backend as end"},
  {id: "class-extends-implements", area: "declarations", spec: "language/implements-receiver-conformance-v1.md", pattern: String.raw`\bclass\s+\w+[^\n]*\b(extends|implements)\b`, example: "define class HttpBackend extends Backend implements Handler as"},
  {id: "interface", area: "declarations", spec: "language/implements-receiver-conformance-v1.md", pattern: String.raw`\bdefine\s+(pub\s+)?interface\s+\w+`, example: "define pub interface SegmentStore as end"},
  {id: "trait", area: "declarations", spec: "grammar/grammar.ebnf trait_decl", pattern: String.raw`\bdefine\s+(pub\s+)?trait\s+\w+`, example: "define pub trait Audited as end"},
  {id: "enum-adt", area: "declarations", spec: "spec/02-types-and-patterns.md", pattern: String.raw`\bdefine\s+(pub\s+)?enum\s+\w+[\s\S]{0,200}?\b[A-Z]\w*\(`, example: "define pub enum E as\n  Fenced(Version)\nend"},
  {id: "pattern-enum", area: "declarations", spec: "language/pattern-enums-v1.md", pattern: String.raw`\b[A-Z]\w*\s*->\s*on\s+(<|>|<=|>=|_|\d)`, example: "  Negative -> on < 0"},
  {id: "record-decl", area: "declarations", spec: "grammar/grammar.ebnf record_decl", pattern: String.raw`\bdefine\s+(pub\s+)?record\s+\w+`, example: "define record Route as {"},
  {id: "define-const", area: "declarations", spec: "language/compile-time-constants-v1.md", pattern: String.raw`\bdefine\s+(pub\s+)?const\s+\w+`, example: "define pub const MAX: int = 3;"},
  {id: "constructor-overload", area: "declarations", spec: "spec/27-aot-overloads-nested-and-binary-patterns.md", check: (v) => overloadByArity(v, String.raw`\bconstructor`), example: "define class A as\n  constructor(int a) { }\n  constructor() { self(1); }\nend", negatives: ["define class A as constructor(int a) { } end\ndefine class B as constructor() { } end", "define class A as constructor(int a) { } constructor(int b) { } end"]},
  {id: "constructor-chaining", area: "declarations", spec: "spec/27-aot-overloads-nested-and-binary-patterns.md", pattern: String.raw`\bself\(`, example: "constructor() { self(1048576); }"},
  {id: "fnc-overload-arity", area: "declarations", spec: "spec/27-aot-overloads-nested-and-binary-patterns.md", check: (v) => overloadByArity(v, String.raw`\bfnc\s+(\w+)`), example: "fnc respond(int s) -> int { ^ s; }\nfnc respond(int s, int b) -> int { ^ s; }", negatives: ["define interface Src as\n  susp fnc topics() -> List<T>;\nend\ndefine class S implements Src as\n  susp fnc topics() -> List<T> { ^ []; }\nend", "fnc f(Map<int, int> m) -> int { ^ 1; }\nfnc f(int a) -> int { ^ 1; }"]},
  {id: "class-invariant", area: "declarations", spec: "language/design-by-contract-v1.md", pattern: String.raw`(^|\n)\s*invariant\b`, example: "  invariant self.live gte 0;"},
  {id: "protocol", area: "declarations", spec: "language/actor-protocol-typestate-v1.md", pattern: String.raw`\bdefine\s+(pub\s+)?protocol\s+\w+`, example: "define pub protocol GroupProtocol as"},
  {id: "schema", area: "declarations", spec: "language/schema-contracts-migrations-v1.md", pattern: String.raw`\bdefine\s+(pub\s+)?schema\s+\w+`, example: "define pub schema DurableJournalDb"},
  {id: "layout", area: "declarations", spec: "language/define-layout-v1.md", pattern: String.raw`\bdefine\s+(pub\s+)?layout\s+\w+\s+for\b`, example: "define pub layout EdgeLogColumns for EdgeUpdate as"},
  {id: "capability", area: "declarations", spec: "language/capability-declarations-v1.md", pattern: String.raw`\bdefine\s+(pub\s+)?capability\s+\w+`, example: "define pub capability TenantAuthority for durable.tenant as"},
  {id: "contract-block", area: "declarations", spec: "language/reusable-contracts-v1.md", pattern: String.raw`\bdefine\s+(pub\s+)?(static\s+)?contract\s+\w+`, example: "define contract SafeWorker as"},
  {id: "topic-decl", area: "declarations", spec: "architecture/distributed-architecture-declarations-v1.md", pattern: String.raw`\bdefine\s+(pub\s+)?topic\s+\w+`, example: "define topic Event as"},
  {id: "ontology-decl", area: "declarations", spec: "language/finite-ontology-concepts-v1.md", pattern: String.raw`\bdefine\s+(pub\s+)?ontology\s+\w+`, example: "define ontology AgentDomain as"},
  {id: "keyword-decl", area: "declarations", spec: "language/extensible-declarations-full-aot-v1.md", pattern: String.raw`\bdefine\s+keyword\s+\w+\s+as\b`, example: "define keyword entity as class"},
  {id: "marker-brand", area: "declarations", spec: "language/markers-brands-and-structural-identity-v1.md", pattern: String.raw`\bdefine\s+(pub\s+)?(marker|brand)\s+#\w+`, example: "define pub marker #entity;"},
  {id: "state-container", area: "declarations", spec: "spec/state-containers-and-virtual-actors.md", pattern: String.raw`\bdefine\s+(pub\s+)?state\s+container\b`, example: "define pub state container TenantLockQueues as"},
  {id: "static-method", area: "declarations", spec: "grammar/grammar.ebnf member", pattern: String.raw`\bstatic\s+fnc\b`, example: "pub static fnc nightly(): SyncJob {"},

  // --- callables -----------------------------------------------------------------------------
  {id: "susp-effect", area: "callables", spec: "language/susp-effect-shorthand-v1.md", pattern: String.raw`\b(susp|suspends)\s+(fnc|receive|on_start|on_stop|on_panic|\|)`, example: "pub susp fnc main() -> int {"},
  {id: "generator", area: "callables", spec: "language/iterator-stream-lazy-v1.md", pattern: String.raw`\bfnc\s+\*gen\b`, example: "fnc *gen countdown(int n): Generator<int> {"},
  {id: "yield-delegate", area: "callables", spec: "language/iterator-stream-lazy-v1.md", pattern: String.raw`\byield\*\s`, example: "yield* countdown(n);"},
  {id: "return-first-header", area: "callables", spec: "language/return-first-and-begin-callables-v1.md", pattern: String.raw`\bfnc\s+[A-Z][\w.<>, ]*\s*<-\s*\w+\s*\(`, example: "pub fnc Result<int, E> <- decide(int x)"},
  {id: "colon-colon-body", area: "callables", spec: "language/callable-body-styles-v1.md", pattern: String.raw`\)\s*(->|:)\s*[\w.<>, ()?\[\]]+\s*::\s*(\n|[^:])`, example: "fnc f() -> int ::\n  1\nend"},
  {id: "begin-body", area: "callables", spec: "language/return-first-and-begin-callables-v1.md", pattern: String.raw`(^|\n)\s*begin\s*\n`, example: "fnc f() -> int\nbegin\n  ^ 1;\nend"},
  {id: "mtd-receiver", area: "callables", spec: "language/callable-body-styles-v1.md", pattern: String.raw`\bmtd\s*\(\s*(mut\s+)?(self\s*:|\w)`, example: "mtd (self: Revision) next() -> Revision :: Revision(1) end"},
  {id: "contract-requires", area: "callables", spec: "language/design-by-contract-v1.md", pattern: String.raw`(^|\n)\s*requires\s+[^;\n]+;`, example: "  requires committed gte 0;"},
  {id: "contract-ensures", area: "callables", spec: "language/design-by-contract-v1.md", pattern: String.raw`(^|\n)\s*ensures\s+\|`, example: "  ensures |result| -> result gte 0;"},
  {id: "raises-clause", area: "callables", spec: "language/checked-throws-annotation-v1.md", pattern: String.raw`\)\s*(->|:)\s*[\w.<>, ]+\s+raises\b`, example: "fnc escalate(int w): int raises(Error) {"},
  {id: "omittable-param", area: "callables", spec: "spec/27-optional-and-named-arguments.md", pattern: String.raw`[(,]\s*[A-Z]\w*\s+[a-z_]\w*\?\s*[,)]`, example: "constructor(TenantId t, QueueLimits limits?) {"},
  {id: "using-capability-param", area: "callables", spec: "language/capability-declarations-v1.md", pattern: String.raw`[(,]\s*using\s+[\w.]+\s+[a-z_]\w*\s*[,)]`, example: "fnc f(using ids.TenantAuthority authority) -> int"},
  {id: "mut-param", area: "callables", spec: "language/implicit-argument-borrow-v1.md", pattern: String.raw`[(,]\s*mut\s+[A-Za-z_][\w.<>]*\s+[a-z_]\w*\s*[,)]`, example: "fnc f(mut Ledger ledger) -> void"},
  {id: "rebind-param", area: "callables", spec: "language/implicit-argument-borrow-v1.md", pattern: String.raw`[(,]\s*rebind\s+`, example: "fnc f(rebind mut Foo f) -> void"},
  {id: "named-args", area: "callables", spec: "spec/27-optional-and-named-arguments.md", pattern: String.raw`\w\((\s*\w+\s*:\s*[^,)]+,)*\s*\w+\s*:\s*[^:)]`, skipLine: String.raw`^\s*(pub\s+)?((susp|suspends)\s+)?(fnc|mtd|constructor)\b`, example: "Edge(src: 1, dst: 2)", negatives: ["fnc load(path: Path, using storage: FileRead) -> Bytes {"]},
  {id: "named-arg-pun", area: "callables", spec: "language/named-argument-punning-v1.md", pattern: String.raw`[(,]\s*:[a-z_]\w*\s*[,)]`, example: "Checkout(:wait_at_most)"},
  {id: "lambda-expression", area: "callables", spec: "language/canonical-lambdas-and-closures-v1.md", pattern: String.raw`\|[^|\n]*\|\s*->\s*[^{\s]`, example: "|x| -> x * 2"},
  {id: "lambda-block", area: "callables", spec: "language/canonical-lambdas-and-closures-v1.md", pattern: String.raw`\|[^|\n]*\|\s*->\s*\{`, example: "|mut s| -> { s.x = 1; }"},
  {id: "suspending-lambda", area: "callables", spec: "language/suspending-pipeline-stage-v1.md", pattern: String.raw`\b(susp|suspends)\s+\|`, example: "susp |checkpoint| -> { }"},
  {id: "paren-free-do", area: "callables", spec: "language/callable-invocation-intrinsics-v1.md", pattern: String.raw`::do\s+[^\s!;]`, example: "check::do ok, \"why\";"},
  {id: "callable-call-member", area: "callables", spec: "language/callable-invocation-intrinsics-v1.md", pattern: String.raw`::call\b`, example: "(add::call 20, 22)"},
  {id: "callable-apply", area: "callables", spec: "language/callable-invocation-intrinsics-v1.md", pattern: String.raw`::apply\b|\.apply\(\s*(tuple\(|Tuple\.of\(|\.\(|\.\{)|\.apply\s+[a-z_]\w*\s*;`, example: "doubler.apply(tuple(21))", negatives: ["adjacency.apply(update)", "set state <- c.apply(state, event);"]},
  {id: "callable-partial-hole", area: "callables", spec: "language/explicit-invocation-v1.md", pattern: String.raw`::partial\s+::`, example: "add::partial ::, 22"},
  {id: "callable-curry", area: "callables", spec: "language/explicit-invocation-v1.md", pattern: String.raw`::curry\b`, example: "add::curry $, $;"},
  {id: "callable-signature-bang", area: "callables", spec: "language/explicit-invocation-v1.md", pattern: String.raw`::(signature|arity)!`, example: "add::signature!.arity"},
  {id: "callable-ref", area: "callables", spec: "language/explicit-invocation-v1.md", pattern: String.raw`::ref\b`, example: "const f = sub::ref;"},
  {id: "callable-compose", area: "callables", spec: "language/explicit-invocation-v1.md", pattern: String.raw`::(compose|and_then)\b`, example: "inc::compose twice;"},
  {id: "paren-free-plain-call", area: "callables", spec: "language/unparenthesized-invocation-v1.md", pattern: String.raw`^[ \t]*(?!(?:let|val|const|var|return|set|send|throw!?|raise!?|panic!|import|export|define|await|yield|emit|case|on|is|if|while|for|do|done|end|fi|else|elif|unless|guard|using|defer|drop!|pub|susp|suspends|fnc|mtd|type|ns|namespace|match|switch|select|loop|break|continue|requires|ensures|invariant|state|init|receive|relation|concept|and|or|xor|not|writech|readch|primary|foreign|unique|index|table|column|int|i8|i16|i32|i64|u8|u16|u32|u64|usize|bool|string|float|double|decimal|char|byte)\b)[a-z_][\w.]*[ \t]+(?![=<>!+\-*/%|&^?:.]|as\b|in\b|is\b|of\b)[a-z_0-9"(][^;=\n]*,[^;\n]*;[ \t]*$`, example: "  foo 4, 5, 8;\n", negatives: ["  end\n", "  done\n", "  let storage.EventJournal<int, i64, Bytes> journal;\n", "  i64 a, b;\n", "  send x, y to z;\n", "  primary key (stream, seq);\n", "  writech ch, 42;\n", "    or match<bool> r over on A(_) -> true, on _ -> false end;\n", "    and up_to_date(a, b);\n"]},

  // --- bindings and mutation -------------------------------------------------------------------
  {id: "set-arrow-local", area: "mutation", spec: "spec/27-optional-and-named-arguments.md", pattern: String.raw`\bset\s+[a-z_]\w*\s*<-`, example: "set i <- i + 1;"},
  {id: "set-arrow-field", area: "mutation", spec: "decisions/2026-12-31-method-receivers-and-field-writes.md", pattern: String.raw`\bset\s+self\.\w+\s*<-`, example: "set self.x <- v;"},
  {id: "set-compound", area: "mutation", spec: "language/math-mutation-named-shapes-v1.md", pattern: String.raw`\bset\s+[\w.]+\s*[-+*/]=`, example: "set x += 2;"},
  {id: "set-increment", area: "mutation", spec: "language/math-mutation-named-shapes-v1.md", pattern: String.raw`\bset\s+(\+\+|--)?[\w.]+(\+\+|--)`, example: "set x++;"},
  {id: "let-mut", area: "mutation", spec: "language/local-binding-mutability-v1.md", pattern: String.raw`\blet\s+mut\b`, example: "let mut x = 1;"},
  {id: "val-binding", area: "mutation", spec: "language/local-binding-mutability-v1.md", pattern: String.raw`\bval\s+`, example: "val x = 1;"},
  {id: "const-local", area: "mutation", spec: "spec/27-implicit-const-and-const-mut.md", pattern: String.raw`(^|\n)\s*const\s+(mut\s+)?[\w<>.]+\s*[\w<>]*\s*=`, example: "  const x = 1;"},
  {id: "tuple-destructure", area: "mutation", spec: "language/tuple-destructuring-v1.md", pattern: String.raw`\b(val|let|const)\s+\(\s*\w+\s*,`, example: "val (a, b) = pair;"},

  // --- control flow ------------------------------------------------------------------------------
  {id: "caret-return", area: "control", spec: "language/return-shorthand-and-sequences-v1.md", pattern: String.raw`(^|[;{\s])\^\s+[^\s=]`, example: "  ^ x + 1;"},
  {id: "value-if", area: "control", spec: "spec/27-value-conditionals-and-do-if.md", pattern: String.raw`=\s*if\b[^;]*\bthen\b[^;]*\belse\b[^;]*\bfi\b|\^\s*if\b[^;]*\bthen\b`, example: "val p = if x then 1 else 2 fi;"},
  {id: "imperative-if-do", area: "control", spec: "spec/27-value-conditionals-and-do-if.md", pattern: String.raw`\bif\b[^\n]*\bdo\s*\n`, example: "if x > 1 do\n  f();\nfi"},
  {id: "elif", area: "control", spec: "spec/27-value-conditionals-and-do-if.md", pattern: String.raw`\belif\b`, example: "elif x == 3 do"},
  {id: "unless", area: "control", spec: "spec/ifnot-unless.md", pattern: String.raw`\bunless\b`, example: "unless ok { return; }"},
  {id: "guard", area: "control", spec: "spec/29-guard.md", pattern: String.raw`\bguard\s+[^{]+\{`, example: "guard x > 0 { return; }"},
  {id: "while-do-done", area: "control", spec: "spec/27-loops-and-iteration.md", pattern: String.raw`\bwhile\b[^\n]*\bdo\b`, example: "while i < 3 do"},
  {id: "for-in-do", area: "control", spec: "spec/27-loops-and-iteration.md", pattern: String.raw`\bfor\s+[\w(),\s]+\s+in\s+[^\n]+\bdo\b`, example: "for x in xs do"},
  {id: "for-range", area: "control", spec: "spec/23-range-iteration-and-value-blocks.md", pattern: String.raw`\bin\s+[\w.]+\s*\.\.=?\s*[\w.]+`, example: "for j in 0..3 do"},
  {id: "loop", area: "control", spec: "spec/27-loops-and-iteration.md", pattern: String.raw`(^|\n)\s*loop\s*(\{|do)`, example: "loop {"},
  {id: "for-await", area: "control", spec: "language/iterator-stream-lazy-v1.md", pattern: String.raw`\bfor\s+await\b`, example: "for await const e of s {"},
  {id: "match-over-typed", area: "control", spec: "language/typed-match-switch-arms-v1.md", pattern: String.raw`\bmatch<[^>]+>\s*[^\n]*\bover\b`, example: "match<int> x over"},
  {id: "do-match-void", area: "control", spec: "language/typed-match-switch-arms-v1.md", pattern: String.raw`\bdo\s+match<void>`, example: "do match<void> x over"},
  {id: "match-arm-type", area: "control", spec: "language/typed-match-switch-arms-v1.md", pattern: String.raw`\bon\s+[^\n]+?\s:\s*[\w<>]+\s*->`, example: "on Ok(v) : int -> v,"},
  {id: "match-guard-when", area: "control", spec: "language/typed-match-switch-arms-v1.md", pattern: String.raw`\bon\s+[^\n]+\bwhen\b[^\n]+->`, example: "on Ok(v) when v > 1 -> v,"},
  {id: "switch-case-default", area: "control", spec: "language/typed-match-switch-arms-v1.md", pattern: String.raw`\bswitch(<[^\n]+?>)?\s+[^\n]*\bover\b[\s\S]*?\bcase\b`, example: "switch<int> x over\n  case 1 -> 2,\n  default -> 3\nend"},
  {id: "is-narrowing-arm", area: "control", spec: "language/type-tests-casts-and-using-v1.md", pattern: String.raw`\bis\s+[\w.]+\s+as\s+\w+\s*->`, example: "is Append as request -> {"},
  {id: "pipeline-subject-match", area: "control", spec: "language/pipeline-control-subject-patterns-v1.md", pattern: String.raw`\|>\s*(match|switch|if)\s*\|`, example: "x |> match |s| over"},
  {id: "pipe-operator", area: "control", spec: "language/pipeline-control-subject-patterns-v1.md", pattern: String.raw`\|>`, example: "21 |> doubler"},
  {id: "seq-block", area: "control", spec: "language/return-shorthand-and-sequences-v1.md", pattern: String.raw`\bseq\b[ \t]*(\n|\{)`, example: "return seq\n  let a = 1,\n  a", negatives: ["set revision <- page.last().sequence;", "for (sequence, event) in xs do"]},
  {id: "maybe-else", area: "control", spec: "language/maybe-else-defer-v1.md", pattern: String.raw`\bmaybe\b[\s\S]*?\?=`, example: "maybe\n  Some(x) ?= y;\n  x\nelse"},
  {id: "defer", area: "control", spec: "decisions/2026-12-22-drop-cleanup-ordering.md", pattern: String.raw`\bdefer\b`, example: "defer || -> { close(); };"},
  {id: "try-catch-finally", area: "control", spec: "language/imperative-try-blocks-v1.md", pattern: String.raw`\bfinally\b`, example: "} finally {"},
  {id: "throw-bang", area: "control", spec: "spec/07-errors-and-failure.md", pattern: String.raw`\bthrow!`, example: "throw! new Error(\"x\");"},
  {id: "raise-bang", area: "control", spec: "spec/07-errors-and-failure.md", pattern: String.raw`\braise!?\s`, example: "raise! new E();"},
  {id: "trap-bang", area: "control", spec: "language/trap-result-v1.md", pattern: String.raw`\btrap!`, example: "val r = trap! f();"},
  {id: "question-propagation", area: "control", spec: "spec/07-errors-and-failure.md", pattern: String.raw`\)\?\s*[;,)]`, example: "val x = f()?;"},
  {id: "recover", area: "control", spec: "language/defer-recover-unwind-v1.md", pattern: String.raw`\brecover\b`, example: "recover |err, c| -> { return 9; };"},
  {id: "with-timeout", area: "control", spec: "language/scoped-resource-timeout-v1.md", pattern: String.raw`\bwith\s+timeout\(`, example: "with timeout(2s) {"},
  {id: "using-const-alias", area: "control", spec: "decisions/2026-12-26-grammar-tip-sync.md", pattern: String.raw`\busing\b[^{]*\bas\s+@\w+`, example: "using conn as @stream {"},
  {id: "using-mut-alias", area: "control", spec: "decisions/2026-12-26-grammar-tip-sync.md", pattern: String.raw`\bas\s+mut\s+@\w+`, example: "using conn as mut @stream {"},

  // --- expressions and literals --------------------------------------------------------------------
  {id: "with-copy-update", area: "expressions", spec: "language/with-copy-update-v1.md", pattern: String.raw`\bwith\s*\{\s*[\w"]+\s*:`, example: "x with {age: 31}"},
  {id: "map-literal-entry", area: "expressions", spec: "language/inline-collection-literals-v1.md", pattern: String.raw`=>`, example: "{\"/\" => RouteKind.Static}"},
  {id: "brace-bar-record", area: "expressions", spec: "language/unit-tuple-record-v3.md", pattern: String.raw`\{\|`, example: "{|a=1|}"},
  {id: "list-spread", area: "expressions", spec: "language/collection-slice-spread-v1.md", pattern: String.raw`\[\s*\.\.\.\w`, example: "[...tail, head]"},
  {id: "tuple-literal", area: "expressions", spec: "language/unit-tuple-record-v3.md", pattern: String.raw`\btuple\(|=\s*\(\s*[\w"]+\s*,\s*[\w"]+`, example: "val t = (1, \"one\");"},
  {id: "duration-literal", area: "expressions", spec: "language/timers-and-sleep-v1.md", pattern: String.raw`\b\d+(ms|s|us|ns|h)\b`, example: "sleep(100ms)"},
  {id: "symbol-literal", area: "expressions", spec: "grammar/grammar.ebnf symbol_literal", pattern: String.raw`(^|[\s(,:])#[a-z_]\w*`, example: "restart: #permanent"},
  {id: "string-interpolation", area: "expressions", spec: "grammar/grammar.ebnf interpolation", view: "raw", pattern: String.raw`"[^"\n]*\$\{`, example: "\"count ${n}\""},
  {id: "template-literal", area: "expressions", spec: "language/checked-template-literals-v1.md", view: "raw", pattern: String.raw`\b[a-z]\w*<[\w.,= ]+>"`, example: "sql<Db>\"SELECT 1\""},
  {id: "regex-bang", area: "expressions", spec: "language/regex-bang-patterns-v1.md", pattern: String.raw`\bregex!\s`, example: "regex! SAFE"},
  {id: "word-comparisons", area: "expressions", spec: "grammar/grammar.ebnf comparison", pattern: String.raw`\s(gte|lte|gt|lt|neq)\s`, example: "x gte 1"},
  {id: "eq-operator", area: "expressions", spec: "proposals/equality-value-vs-identity.md", pattern: String.raw`\s(eq)\s`, example: "a eq b"},
  {id: "boolean-words", area: "expressions", spec: "docs/CANONICAL_BOOLEAN_OPERATORS_V1.md", pattern: String.raw`\s(and|or|xor)\s`, example: "a and b"},
  {id: "bool-builtins", area: "expressions", spec: "docs/CANONICAL_BOOLEAN_OPERATORS_V1.md", pattern: String.raw`\b(And|Or|Xor)\(`, example: "And(true, false)"},
  {id: "bitwise-shift", area: "expressions", spec: "language/bitwise-and-stream-operators-v1.md", pattern: String.raw`[\w)\]][ \t]+(<<<|>>>|ashr)[ \t]+[\w(-]`, example: "1 <<< 3", negatives: ["collections.Deque<TaskFuture<Option<Bytes>>>.empty()", "UnaryRequest<Map<UUID, List<LogEntry>>> as"]},
  {id: "unicode-identifiers", area: "expressions", spec: "spec/16-lexical-and-grammar-reference.md", pattern: String.raw`\b(let|val)\s+(int\s+)?[α-ωΑ-Ω一-鿿]`, example: "let int α = 1;"},
  {id: "nested-block-comment", area: "expressions", spec: "spec/16-lexical-and-grammar-reference.md", view: "source", check: nestedBlockComment, example: "/* a /* b */ c */", negatives: ["// guest/*.atto and tests/native/*.atto are executed", "val glob = \"src/*.atto /* x\";"]},
  {id: "is-type-test", area: "expressions", spec: "language/type-tests-casts-and-using-v1.md", pattern: String.raw`\bis\s+Some\b|\w\s+is\s+[A-Z]\w*\s*[;{)]`, example: "guard maybe is Some { }"},
  {id: "null-coalesce", area: "expressions", spec: "spec/27-optional-and-named-arguments.md", pattern: String.raw`\?\?`, example: "limits ?? DEFAULT"},
  {id: "lazy-iterator-collect", area: "expressions", spec: "language/iterator-stream-lazy-v1.md", pattern: String.raw`\.collect\(\s*max_items\s*=`, example: ".collect(max_items = 10)"},

  // --- patterns ----------------------------------------------------------------------------------
  {id: "list-head-tail-pattern", area: "patterns", spec: "spec/27-aot-overloads-nested-and-binary-patterns.md", pattern: String.raw`\[\s*[a-z_]\w*\s*\|\s*[a-z_]\w*\s*\]`, example: "on [head | tail] ->"},
  {id: "record-pattern", area: "patterns", spec: "spec/27-aot-overloads-nested-and-binary-patterns.md", pattern: String.raw`\b(on|case)\s+\{\s*\w+\s*:`, example: "case {method: m} when m neq \"GET\" ->"},
  {id: "adt-discard-pattern", area: "patterns", spec: "language/adt-payload-discard-patterns-v1.md", pattern: String.raw`\bon\s+(Err|Ok|Some)\(\)`, example: "on Err() -> 0,"},
  {id: "range-pattern", area: "patterns", spec: "language/pattern-enums-v1.md", pattern: String.raw`\bon\s+\d+\s*\.\.=?\s*\d+`, example: "on 100..=199"},
  {id: "binary-packet-pattern", area: "patterns", spec: "spec/27-aot-overloads-nested-and-binary-patterns.md", pattern: String.raw`\b(packet|binary)\s*\{\s*\w+\s*:`, example: "on packet { version: u8, ..rest }"},
  {id: "bytes-sequence-pattern", area: "patterns", spec: "spec/27-aot-overloads-nested-and-binary-patterns.md", pattern: String.raw`\bbytes\[\s*\d+[^\]]*\|`, example: "on bytes[71, 69, 84 | rest] ->"},
  {id: "bits-segment", area: "patterns", spec: "spec/27-aot-overloads-nested-and-binary-patterns.md", pattern: String.raw`:\s*bits\[\d+\]`, example: "flags: bits[3],"},
  {id: "endian-segment", area: "patterns", spec: "spec/27-aot-overloads-nested-and-binary-patterns.md", pattern: String.raw`:\s*(u16be|u16le|u32be|u32le|i32be|i64be|u64be|i16be)\b`, example: "length: u16be,"},
  {id: "pattern-typed-arm", area: "patterns", spec: "language/first-class-pattern-values-v1.md", pattern: String.raw`(^|\n)\s*[A-Z][A-Z_0-9]+\s*->`, example: "  SAFE_PATH -> f(),"},

  // --- ownership ----------------------------------------------------------------------------------
  {id: "take-callsite", area: "ownership", spec: "language/ownership-vocabulary-v1.md", pattern: String.raw`\btake!\s+[a-z_]`, example: "f(take! conn)"},
  {id: "share-callsite", area: "ownership", spec: "language/ownership-vocabulary-v1.md", pattern: String.raw`\bshare!\s+[a-z_]`, example: "publish(share! event)"},
  {id: "copy-callsite", area: "ownership", spec: "language/ownership-vocabulary-v1.md", pattern: String.raw`\bcopy!\s+[a-z_]`, example: "copy! src"},
  {id: "copy-deep", area: "ownership", spec: "language/ownership-vocabulary-v1.md", pattern: String.raw`\bcopy!!\s`, example: "copy!! x"},
  {id: "drop-bang", area: "ownership", spec: "decisions/2026-12-22-drop-cleanup-ordering.md", pattern: String.raw`\bdrop!\s+\w`, example: "drop! ticket;"},
  {id: "borrow-callsite", area: "ownership", spec: "decisions/2026-12-31-ownership-operators-call-site-only.md", pattern: String.raw`[(,]\s*borrow!\s+(mut\s+)?[a-z_]\w*(?![\w.<>]*\s+[a-z_]\w*\s*[,)])`, skipLine: String.raw`^\s*(pub\s+)?((susp|suspends)\s+)?(fnc|mtd|constructor)\b`, example: "consume(borrow! value)", negatives: ["f(mut ledger, x)", "fnc f(borrow! T x)", "pub fnc group_logs(borrow! demo.LogWindow recent, borrow! Array<String> ids) -> Array<G> {", "fnc apply(borrow! mut Array<int> edges, int op) -> int {", "  borrow! demo.LogWindow recent,"]},
  {id: "ownership-bang-intrinsics", area: "ownership", spec: "language/ownership-vocabulary-v1.md", pattern: String.raw`\b(deref|unref|freeze|pin|weak|move)!\s*[\w(]`, example: "freeze! cache"},
  {id: "lifetime-relation", area: "ownership", spec: "spec/27-inferred-lifetimes.md", pattern: String.raw`[<,]\s*(?:lt|lifetime)!\s+([A-Za-z_]\w*)\s*(?=[,>])[^{};]*?\blt\s*=\s*\1\b`, example: "fnc identity<T, lt! a>(Borrow<T, lt=a> x): Borrow<T, lt=a> { return x; }"},
  {id: "macro-expand", area: "ownership", spec: "language/macro-invocation-expand-bang-v1.md", pattern: String.raw`\bexpand!\s`, example: "expand! dbg(x)"},
  {id: "type-query", area: "ownership", spec: "language/return-type-queries-and-inference-v1.md", pattern: String.raw`\btypeof!\s*[\w(]`, example: "typeof!(x)"},

  // --- actors and concurrency -------------------------------------------------------------------------
  {id: "define-actor", area: "actors", spec: "spec/05-actors-and-state.md", pattern: String.raw`\bactor\s+[A-Z]\w*[^\n]*\bas\s*$`, example: "define actor ProxyWorker as\n"},
  {id: "serial-actor", area: "actors", spec: "spec/05-actors-and-state.md", pattern: String.raw`\bserial\s+(durable\s+|virtual\s+)?actor\b`, example: "define serial actor X as"},
  {id: "durable-actor", area: "actors", spec: "language/actor-persistence-v1.md", pattern: String.raw`\bdurable\s+actor\b`, example: "define pub serial durable actor Counter"},
  {id: "persistent-actor", area: "actors", spec: "language/actor-persistence-v1.md", pattern: String.raw`\bpersistent\s+actor\b`, example: "define persistent actor C as"},
  {id: "virtual-actor", area: "actors", spec: "spec/20-virtual-actors-directory-inspection.md", pattern: String.raw`\bvirtual\s+actor\b`, example: "define virtual actor Upstream as"},
  {id: "execution-class-actor", area: "actors", spec: "language/actor-execution-classes-v1.md", pattern: String.raw`\b(isolated|untrusted|shared|http)\s+(serial\s+)?actor\b`, example: "define isolated actor Worker as"},
  {id: "supervisor", area: "actors", spec: "spec/13-supervisor-hierarchies.md", pattern: String.raw`\bdefine\s+(pub\s+)?supervisor\b`, example: "define pub supervisor Silo as"},
  {id: "actor-receives-emits", area: "actors", spec: "language/declared-actor-pipe-signatures-v1.md", pattern: String.raw`\bactor\s+\w+[^\n]*\b(receives|emits)\b`, example: "define actor T receives Input emits Output as"},
  {id: "actor-mail-union", area: "actors", spec: "decisions/2026-12-22-actor-hop-fences.md", pattern: String.raw`ActorMail<[^>]*\|`, example: "ActorMail<Load | Save>"},
  {id: "handle-state", area: "actors", spec: "decisions/2026-12-22-actor-hop-fences.md", pattern: String.raw`handle_state\(critical-(read|write)`, example: "self.handle_state(critical-write |mut s| -> {"},
  {id: "state-block", area: "actors", spec: "spec/05-actors-and-state.md", pattern: String.raw`(^|\n)\s*state\s*\{`, example: "  state {"},
  {id: "init-block-take-init", area: "actors", spec: "language/actor-spawn-options-v1.md", pattern: String.raw`take_init\(\)`, example: "val startup = self.take_init();"},
  {id: "spawn-with-options", area: "actors", spec: "language/actor-spawn-options-v1.md", pattern: String.raw`spawn\s+[\w.]+\(\)\s*with\s*\{`, example: "await spawn Counter() with {"},
  {id: "unary-request-reply", area: "actors", spec: "language/actor-job-envelope-v1.md", pattern: String.raw`UnaryRequest<`, example: "implements actors.UnaryRequest<bool>"},
  {id: "respond-with", area: "actors", spec: "language/actor-job-envelope-v1.md", pattern: String.raw`\.respond_with\(`, example: "mail.respond_with(x).or_throw();"},
  {id: "detached-reply", area: "actors", spec: "language/actor-job-envelope-v1.md", pattern: String.raw`detach_reply\(`, example: "val reply = mail.detach_reply();"},
  {id: "send-to", area: "actors", spec: "spec/05-actors-and-state.md", pattern: String.raw`\bsend\s+[^\n;]+\bto\s+\w`, example: "send Tick() to actors.self_ref();"},
  {id: "emit", area: "actors", spec: "language/declared-actor-pipe-signatures-v1.md", pattern: String.raw`\bemit\(`, example: "emit(event);"},
  {id: "actor-pipe-graph", area: "actors", spec: "language/actor-pipe-port-contracts-v1.md", pattern: String.raw`\w\s+pipe\s+(spawn\s+)?\w`, example: "log pipe router;"},
  {id: "lifecycle-bang", area: "actors", spec: "language/actor-lifecycle-bang-v1.md", pattern: String.raw`\b(terminate|hibernate|checkpoint|fork|migrate|restore|suspend|resume)!\s`, example: "terminate! self;"},
  {id: "virtual-actor-get", area: "actors", spec: "spec/20-virtual-actors-directory-inspection.md", pattern: String.raw`VirtualActor\.get<`, example: "VirtualActor.get<Cart>(namespace: \"s\", key: \"k\")"},
  {id: "pubsub-topic", area: "actors", spec: "language/actor-pubsub-v1.md", pattern: String.raw`\.topic<`, example: "actors.group(\"g\").topic<Checkpoint>(\"c\")"},
  {id: "task-typed", area: "actors", spec: "language/typed-task-payload-sync-v1.md", pattern: String.raw`\btask<[^{};=]+>\s*\{`, example: "task<int> { return 1; }"},
  {id: "do-nb", area: "actors", spec: "decisions/2026-12-22-suspension.md", pattern: String.raw`\bdo\s+nb\b`, example: "do nb task { f(); };"},
  {id: "await", area: "actors", spec: "decisions/2026-12-22-suspension.md", pattern: String.raw`\bawait\s`, example: "await f();"},
  {id: "select-arm-policies", area: "actors", spec: "language/select-arm-policies-v1.md", pattern: String.raw`\b(once|ready<[^>]*>)\s+\w+\s*>>`, example: "once stop >> val _ -> x;"},
  {id: "counted-select", area: "actors", spec: "language/counted-select-v1.md", pattern: String.raw`\bselect<[^>]+>\(\s*\w+\s*\)\s*over`, example: "select<int>(3) over"},
  {id: "channel-io-direction", area: "actors", spec: "language/io-direction-shorthand-v1.md", pattern: String.raw`\w\s*<<\s*[\w"(]`, example: "stdio.out << \"x\";"},
  {id: "channel-immediate-probe", area: "actors", spec: "spec/27-channel-immediate-probes.md", pattern: String.raw`\.try_send\(`, example: "ingress.try_send(item)"},
  {id: "postfix-channel-read", area: "actors", spec: "language/postfix-channel-read-expression-v1.md", pattern: String.raw`\(\s*[\w.()= ,]+\s*>>\s*\)`, example: "(c >>)"},
  {id: "telemetry-span", area: "actors", spec: "spec/27-telemetry-source-identity-and-tracing.md", pattern: String.raw`telemetry\.span\(`, example: "using telemetry.span(\"x\") as mut @span {"},
  {id: "permissions-attribute", area: "actors", spec: "language/host-permissions-v1.md", pattern: String.raw`#!\[\s*permissions\(`, example: "#![permissions(net.listen(\"127.0.0.1:1\"))]"},
  {id: "event-sourcing-decide-apply", area: "actors", spec: "architecture/event-sourced-actors-v1.md", pattern: String.raw`\bfnc\s+(\w+\s*<-\s*)?decide\b[\s\S]*\bfnc\s+(\w+\s*<-\s*)?apply\w*\b`, example: "fnc decide(S s) -> E {}\nfnc apply(S s, E e) -> S {}"},
  // --- forms ratified on 2026-12-31 (atto-spec decisions of that date) ------------------
  {id: "tuple-element-select", area: "expressions", spec: "decisions/2026-12-31-open-surface-forms.md", pattern: String.raw`(?<![\w.])(?:[a-z_]\w*|\))\.\d+\b(?!\.\d)`, example: "check(pair.0 == 1, \"first\");", negatives: ["val f = 1.5;", "val g = x + 0.25;", "import v from std.v2;"]},
  {id: "dotted-builtin-import", area: "imports", spec: "decisions/2026-12-31-open-surface-forms.md", pattern: String.raw`\bfrom\s+(std|core|alloc)\.[a-z_]\w*\.[a-z_]\w*`, example: "import sqlite from std.db.sqlite;", negatives: ["import stdio from std.io;"]},
  {id: "using-capability-arg", area: "callables", spec: "decisions/2026-12-31-open-surface-forms.md", pattern: String.raw`[(,]\s*using\s+[a-z_][\w.]*\s*[,)]`, skipLine: String.raw`^\s*(pub\s+)?((susp|suspends)\s+)?(fnc|mtd|constructor)\b`, example: "^ id_from_name(using authority, ns, name);", negatives: ["pub fnc f(using TenantAuthority authority) -> int {", "using telemetry.span(\"x\") as mut @span {"]},
  {id: "state-container-state-block", area: "declarations", spec: "decisions/2026-12-31-open-surface-forms.md", pattern: String.raw`\bstate\s+container\s+\w+[^\n]*\bas\s*\n(?:(?!\bend\b)[\s\S]){0,400}?\bstate\s*\{`, example: "define state container Q as\n  state {\n    let int n: 0;\n  }\nend", negatives: ["define state container Q as\n  let int n = 0;\nend\ndefine actor A as\n  state { let int m: 0; }\nend"]},
  {id: "supervisor-spawn-options", area: "actors", spec: "decisions/2026-12-31-open-surface-forms.md", pattern: String.raw`\bself\.spawn_actor\([^;]*?\)\s*with\s*\{`, example: "val p = await self.spawn_actor(L(), restart: #permanent) with {\n  init { a = 1; }\n};", negatives: ["val p = await self.spawn_actor(L(), restart: #permanent);"]},
  {id: "unary-actor", area: "actors", spec: "decisions/2026-12-31-open-surface-forms.md", pattern: String.raw`\bunary\s+actor\b`, example: "define unary actor AddService receives AddRequest as", negatives: ["define serial actor A receives R as"]},
  {id: "written-receiver", area: "callables", spec: "decisions/2026-12-31-method-receivers-and-field-writes.md", pattern: String.raw`\b[a-z_]\w*\s*\(\s*mut\s+(self|this)\s*\)\s*\(`, example: "pub push(mut self)(LogEntry entry) -> bool {", negatives: ["pub fnc push(mut self, LogEntry entry) -> bool {", "f(mut x)"]},
  {id: "pattern-value", area: "patterns", spec: "language/first-class-pattern-values-v1.md", pattern: String.raw`(?:[=\[,]|\bregex!)\s*(?:on\s+[^\s,\]);-][^,\]);\n]*?|is\s+[A-Za-z][\w.<>]*)\s*[,\];]`, skipLine: String.raw`->`, example: "const Pattern[] ps = [on 5, is int, regex! digits];", negatives: ["match<int> x over on 5 -> 1, is Str -> 2 end;", "val ok = x is Some;", "  ,\n  on Some((\"\", _)) : R -> Err(E)"]},
  {id: "assert-module", area: "testing", spec: "language/standard-assert-module-v1.md", pattern: String.raw`\bassert\.(true|false|equal|not_equal)\s*(\(|::)`, example: "assert.true(1 eq 1);", negatives: ["assertion.true(1)"]},
  {id: "bundle-alias", area: "types", spec: "language/parametric-bundles-inference-v1.md", pattern: String.raw`\btype\s+\w+(<[^>]*>)?\s*=\s*<\s*[A-Za-z_]\w*\s*=`, example: "type T = <type=int, size=5>;", negatives: ["type T = Array<int>;"]},
  {id: "bundle-derive", area: "types", spec: "language/parametric-bundles-inference-v1.md", pattern: String.raw`\btype\s+\w+\s*=\s*[A-Z]\w*\s+with\s*<\s*[A-Za-z_]\w*\s*=`, example: "type X = T with <size=6>;", negatives: ["type X = T with {size=6};", "val s = state with {phase: Done};"]},
  {id: "infer-binder", area: "types", spec: "language/parametric-bundles-inference-v1.md", pattern: String.raw`<[^<>;]*\binfer\s+[A-Za-z_]\w*`, example: "val Tuple<infer T> c = .(1, true);", negatives: ["val inferred = 1;"]},
  {id: "bundle-specialized-literal", area: "expressions", spec: "language/parametric-bundles-inference-v1.md", pattern: String.raw`\]\s*(?:with\s*<\s*[A-Za-z_]\w*\s*=|with\s+[A-Z]\w*\b|as\s+(?:<|[A-Z]\w*\b))`, example: "const Array<T> a = [1, 2, 3] with <size=infer>;", negatives: ["val a = [1, 2, 3] with {size=infer};", "set window <- window with {items: [...window.items, next]};", "val x = [1] with {n: 1};"]},
  {id: "contextual-construct", area: "expressions", spec: "language/parametric-bundles-inference-v1.md", pattern: String.raw`\b(make|new)\s*(?:[A-Z]\w*\s*)?\{\s*[a-z_]\w*\s*:`, example: "make {x: 10, y: 20}", negatives: ["new Point(1, 2)", "define struct Make {"]},
  {id: "integer-div-trunc", area: "expressions", spec: "decisions/2026-12-31-int-division.md", pattern: String.raw`\bInteger\.div_trunc\(`, example: "Integer.div_trunc(bytes + 1023, 1024)"},
  {id: "dotted-module-name", area: "imports", spec: "decisions/2026-12-31-dotted-module-names.md", pattern: String.raw`\bdefine\s+(pub\s+)?module\s+[a-z_]\w*(\.[a-z_]\w*)+\s*(as\b|\{)`, example: "define pub module kafka.admin as", negatives: ["define pub module admin as"]},
  {id: "byval-param", area: "ownership", spec: "decisions/2026-12-31-ownership-operators-call-site-only.md", pattern: String.raw`[(,]\s*(rebind\s+)?byval\s+[A-Za-z_]`, example: "fnc hash(byval Bytes key) -> u64 {", negatives: ["val byvalue = 1;"]},
];

