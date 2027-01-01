import assert from "node:assert/strict";
import test from "node:test";
import {execFileSync} from "node:child_process";
import {mkdtempSync, mkdirSync, readFileSync, writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {globToRegExp, scan} from "./corpus.mjs";

test("globs: ** crosses folders, * does not", () => {
  assert.ok(globToRegExp("guest/**").test("guest/v0/main.atto"));
  assert.ok(globToRegExp("src/**").test("src/a.atto"));
  assert.ok(globToRegExp("src/*.atto").test("src/a.atto"));
  assert.ok(!globToRegExp("src/*.atto").test("src/x/a.atto"));
  assert.ok(!globToRegExp("src/main.atto").test("src/main.atto.bak"));
  assert.ok(!globToRegExp("src/main.atto").test("xsrc/main.atto"));
});

test("lanes.json is well-formed", () => {
  const lanes = JSON.parse(readFileSync(new URL("./lanes.json", import.meta.url), "utf8"));
  for (const [repo, lane] of Object.entries(lanes.compiled)) {
    assert.ok(Array.isArray(lane.paths) && lane.why, `${repo} needs paths and why`);
  }
  for (const [file, pr] of Object.entries(lanes.pending)) {
    assert.match(file, /^[\w.-]+\.atto\/.+\.(atto|ores)$/, `pending key ${file}`);
    assert.match(pr, /#\d+/, `pending ${file} names its pull request`);
  }
});

// Set ATTO_SPEC_DIR to an atto-spec checkout to run the recognizer end to end.
test("gates free files, reports compiled ones, and fails stale pending entries",
  {skip: !process.env.ATTO_SPEC_DIR && "ATTO_SPEC_DIR is not set"}, async () => {
    const root = mkdtempSync(join(tmpdir(), "corpus-"));
    const repo = join(root, "demo.atto");
    mkdirSync(join(repo, "guest"), {recursive: true});
    mkdirSync(join(repo, "src"), {recursive: true});
    writeFileSync(join(repo, "src/good.atto"), "define pub const MAX: int = 1000;\n");
    writeFileSync(join(repo, "src/bad.atto"), "define pub const MAX: int = 1000\nval = ;\n");
    writeFileSync(join(repo, "guest/old.atto"), "val = ;\n");
    writeFileSync(join(repo, "src/waiting.atto"), "val = ;\n");
    writeFileSync(join(repo, "src/fixed.atto"), "val x = 1;\n");
    execFileSync("git", ["init", "-q", repo]);
    const lanes = {
      compiled: {"demo.atto": {paths: ["guest/**"], why: "test"}},
      pending: {"demo.atto/src/waiting.atto": "demo#1", "demo.atto/src/fixed.atto": "demo#2"},
    };
    const {rows, failures} = await scan(process.env.ATTO_SPEC_DIR, [repo], lanes);
    const by = Object.fromEntries(rows.map((r) => [r.file, r]));
    assert.equal(by["src/good.atto"].accepted, true);
    assert.equal(by["guest/old.atto"].kind, "compiled");
    assert.equal(by["src/waiting.atto"].kind, "pending");
    assert.deepEqual(failures.map((f) => f.file).sort(), ["src/bad.atto", "src/fixed.atto"]);
    assert.equal(by["src/bad.atto"].line, 1);
  });
