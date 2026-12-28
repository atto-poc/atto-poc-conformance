#!/usr/bin/env node
// Feature-coverage gate for atto-poc demo repositories.
//
// Rule (owner direction, 2026-12-26): every language feature in atto-spec and
// atto-platform-conformance is used by at least MIN (default 2) of the most
// recently updated atto-poc repositories.
//
// Usage:
//   node feature-coverage/coverage.mjs [--min 2] [--json out.json] [--md out.md] <repo-dir>...
//
// Each <repo-dir> is a local checkout. Its *.atto and *.ores files (tracked or
// untracked, never ignored) count, and only real code: comments are removed and string contents are blanked
// ("code", the default); "raw" keeps strings; "source" is the untouched file
// (for lexical features such as nested block comments). Exit status 1 when any feature is
// below MIN.
import {execFileSync} from "node:child_process";
import {readFileSync, writeFileSync} from "node:fs";
import {basename, join} from "node:path";
import {FEATURES} from "./features.mjs";

// Remove // and nested /* */ comments; optionally blank string contents.
// Column-preserving so patterns that look at line starts still work.
export function views(source) {
  let out = "";
  let raw = "";
  let i = 0;
  let depth = 0;
  while (i < source.length) {
    const two = source.slice(i, i + 2);
    if (depth === 0 && two === "//") {
      while (i < source.length && source[i] !== "\n") { out += " "; raw += " "; i++; }
      continue;
    }
    if (two === "/*") { depth++; out += "  "; raw += "  "; i += 2; continue; }
    if (depth > 0 && two === "*/") { depth--; out += "  "; raw += "  "; i += 2; continue; }
    if (depth > 0) { const c = source[i] === "\n" ? "\n" : " "; out += c; raw += c; i++; continue; }
    if (source[i] === '"') {
      let j = i + 1;
      while (j < source.length && source[j] !== '"' && source[j] !== "\n") j += source[j] === "\\" ? 2 : 1;
      const literal = source.slice(i, j + 1);
      raw += literal;
      out += '"' + " ".repeat(Math.max(0, literal.length - 2)) + (literal.endsWith('"') && literal.length > 1 ? '"' : "");
      i = j + 1;
      continue;
    }
    out += source[i];
    raw += source[i];
    i++;
  }
  return {code: out, raw};
}

// Raw view keeps comments out but strings in; computed separately so block
// comments containing quotes cannot leak.
export function rawView(source) {
  return views(source).raw;
}

export function compile(feature) {
  return new RegExp(feature.pattern, "m");
}

function trackedAtto(dir) {
  // Tracked files plus untracked, non-ignored ones, so a working tree can be
  // checked before it is committed.
  const out = execFileSync("git", ["-C", dir, "ls-files", "--cached", "--others", "--exclude-standard", "*.atto", "*.ores"], {encoding: "utf8"});
  return out.split("\n").filter(Boolean).map((f) => join(dir, f));
}

export function scan(dirs) {
  const compiled = FEATURES.map((f) => ({...f, re: compile(f), repos: new Map()}));
  for (const dir of dirs) {
    const repo = basename(dir.replace(/\/+$/, ""));
    for (const file of trackedAtto(dir)) {
      const text = readFileSync(file, "utf8");
      const v = views(text);
      for (const f of compiled) {
        if (f.repos.has(repo)) continue;
        const target = f.view === "raw" ? v.raw : f.view === "source" ? text : v.code;
        if (f.re.test(target)) f.repos.set(repo, file.slice(dir.length + 1));
      }
    }
  }
  return compiled;
}

function main(argv) {
  let min = 2;
  let jsonOut = null;
  let mdOut = null;
  const dirs = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--min") min = Number(argv[++i]);
    else if (argv[i] === "--json") jsonOut = argv[++i];
    else if (argv[i] === "--md") mdOut = argv[++i];
    else dirs.push(argv[i]);
  }
  if (dirs.length === 0) {
    console.error("usage: coverage.mjs [--min N] [--json f] [--md f] <repo-dir>...");
    process.exit(2);
  }
  const results = scan(dirs);
  const below = results.filter((f) => f.repos.size < min);
  const rows = results.map((f) => ({id: f.id, area: f.area, spec: f.spec, count: f.repos.size,
    repos: Object.fromEntries(f.repos)}));
  if (jsonOut) writeFileSync(jsonOut, JSON.stringify({min, repos: dirs.map((d) => basename(d)), features: rows}, null, 2) + "\n");
  if (mdOut) {
    const names = dirs.map((d) => basename(d.replace(/\/+$/, "")));
    let md = `# Feature coverage\n\nRule: every feature is used by at least ${min} of these ${names.length} repositories.\n\n`;
    md += `Repositories: ${names.map((n) => "`" + n + "`").join(", ")}\n\n`;
    md += `Result: **${results.length - below.length} / ${results.length} features covered**${below.length ? `; below threshold: ${below.map((f) => "`" + f.id + "`").join(", ")}` : ""}.\n\n`;
    md += "| Feature | Area | Repos | Used in | Spec |\n| --- | --- | --- | --- | --- |\n";
    for (const r of rows) md += `| \`${r.id}\` | ${r.area} | ${r.count} | ${Object.keys(r.repos).map((n) => n.replace(/^atto-/, "").replace(/\.atto$/, "")).join(", ") || "—"} | \`${r.spec}\` |\n`;
    writeFileSync(mdOut, md);
  }
  console.log(`ATTO_FEATURE_COVERAGE features=${results.length} covered=${results.length - below.length} min=${min} repos=${dirs.length}`);
  for (const f of below) console.log(`  BELOW ${f.id} (${f.repos.size}): ${[...f.repos.keys()].join(", ") || "none"}`);
  process.exit(below.length ? 1 : 0);
}

if (process.argv[1] && process.argv[1].endsWith("coverage.mjs")) main(process.argv.slice(2));
