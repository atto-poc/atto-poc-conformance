import assert from "node:assert/strict";
import test from "node:test";
import {FEATURES} from "./features.mjs";
import {compile, views} from "./coverage.mjs";

test("feature ids are unique and every entry is complete", () => {
  const ids = new Set();
  for (const f of FEATURES) {
    assert.ok(!ids.has(f.id), `duplicate id ${f.id}`);
    ids.add(f.id);
    for (const key of ["id", "area", "spec", "pattern", "example"]) assert.ok(f[key], `${f.id} lacks ${key}`);
    assert.ok(!f.view || ["raw", "code", "source"].includes(f.view), `${f.id} has unknown view ${f.view}`);
  }
});

test("every pattern matches its own example (through the same stripping)", () => {
  const failures = [];
  for (const f of FEATURES) {
    const v = views(f.example);
    const target = f.view === "raw" ? v.raw : f.view === "source" ? f.example : v.code;
    if (!compile(f).test(target)) failures.push(f.id);
  }
  assert.deepEqual(failures, [], `patterns that do not match their own example: ${failures.join(", ")}`);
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
