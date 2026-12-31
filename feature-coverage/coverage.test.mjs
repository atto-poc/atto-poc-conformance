import assert from "node:assert/strict";
import test from "node:test";
import {FEATURES} from "./features.mjs";
import {existsSync, readFileSync} from "node:fs";
import {join} from "node:path";
import {compile, locate, views} from "./coverage.mjs";

test("feature ids are unique and every entry is complete", () => {
  const ids = new Set();
  for (const f of FEATURES) {
    assert.ok(!ids.has(f.id), `duplicate id ${f.id}`);
    ids.add(f.id);
    for (const key of ["id", "area", "spec", "example"]) assert.ok(f[key], `${f.id} lacks ${key}`);
    assert.ok(Boolean(f.pattern) !== Boolean(f.check), `${f.id} needs exactly one of pattern and check`);
    assert.ok(!f.negatives || Array.isArray(f.negatives), `${f.id} negatives must be a list`);
    assert.ok(!f.view || ["raw", "code", "source"].includes(f.view), `${f.id} has unknown view ${f.view}`);
  }
});

test("every feature finds its own example (through the same stripping)", () => {
  const failures = FEATURES.filter((f) => locate(f, f.example) < 0).map((f) => f.id);
  assert.deepEqual(failures, [], `features that miss their own example: ${failures.join(", ")}`);
});

test("no feature finds one of its negative examples", () => {
  const failures = [];
  for (const f of FEATURES) for (const n of f.negatives ?? []) if (locate(f, n) >= 0) failures.push(`${f.id}: ${n}`);
  assert.deepEqual(failures, [], `false positives:\n${failures.join("\n")}`);
});

test("interpolations are code and nested strings inside them stay strings", () => {
  const source = 'val s = "a ${f("x)")} b";';
  const v = views(source);
  assert.equal(v.code.length, source.length);
  // `f(` and `)` stay code; the strings around and inside are blanked.
  assert.equal(v.code, 'val s = "  ${f("  ")}  ";');
});

// Set ATTO_SPEC_DIR to an atto-spec checkout to check every citation: the
// document must exist, and a `grammar/grammar.ebnf name` citation must name a
// production of that grammar.
test("every spec citation exists", {skip: !process.env.ATTO_SPEC_DIR && "ATTO_SPEC_DIR is not set"}, () => {
  const root = process.env.ATTO_SPEC_DIR;
  const grammar = readFileSync(join(root, "grammar/grammar.ebnf"), "utf8");
  const missing = [];
  for (const f of FEATURES) {
    const [path, production] = f.spec.split(/\s+/);
    if (!existsSync(join(root, path))) missing.push(`${f.id}: ${path}`);
    else if (production && !new RegExp(`^${production}\\s*=`, "m").test(grammar)) missing.push(`${f.id}: ${path} ${production}`);
  }
  assert.deepEqual(missing, [], `missing citations:\n${missing.join("\n")}`);
});

test("patterns ignore comments and string contents", () => {
  const source = '// define pub supervisor Ghost as\nval s = "set self.x <- v";\n/* define protocol P as */\n';
  const v = views(source);
  const supervisor = FEATURES.find((f) => f.id === "supervisor");
  const setField = FEATURES.find((f) => f.id === "set-arrow-field");
  const protocol = FEATURES.find((f) => f.id === "protocol");
  assert.ok(!compile(supervisor).test(v.code));
  assert.ok(!compile(setField).test(v.code));
  assert.ok(!compile(protocol).test(v.code));
});

test("stripping preserves line structure", () => {
  const source = 'a /* b\n c */ d // e\n"f\\"g" h';
  const v = views(source);
  assert.equal(v.code.split("\n").length, source.split("\n").length);
  assert.equal(v.code.length, source.length);
});

test("lifetime coverage requires a generic binder and matching named use", () => {
  const relation = compile(FEATURES.find(f => f.id === "lifetime-relation"));
  for (const keyword of ["lt!", "lifetime!"]) {
    const matches = source => relation.test(views(source).code);
    assert.ok(matches(`fnc get<${keyword} region>(Borrow<T, lt = region> x): Borrow<T, lt=region> { return x; }`));
    for (const gap of ["", " "]) {
      assert.ok(!matches(`${keyword}${gap}(line, result);`));
    }
    assert.ok(!matches(`fnc f<T, ${keyword} a>(Borrow<T, lt=ab> x) {}`));
    assert.ok(!matches(`fnc f<${keyword} a>() {} fnc g(Borrow<T, lt=a> y) {}`));
    assert.ok(!matches(`fnc f<${keyword} a>() /* lt=a */ {}`));
  }
});
