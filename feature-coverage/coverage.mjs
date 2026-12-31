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

// Remove // and nested /* */ comments and blank string contents ("code"),
// or keep strings ("raw"). Column- and length-preserving, so a match offset in
// a view is the same offset in the source. A `${...}` interpolation inside a
// string is code: it is kept in both views, and may hold nested strings.
export function views(source) {
  let code = "";
  let raw = "";
  let depth = 0;                 // block-comment nesting
  const stack = [];              // "str" or {braces} for an open interpolation
  const inString = () => stack.at(-1) === "str";
  const emit = (c, keepRaw = c, keepCode = c) => { code += keepCode; raw += keepRaw; };
  for (let i = 0; i < source.length;) {
    const ch = source[i];
    const two = source.slice(i, i + 2);
    if (inString()) {
      if (ch === "\\" && i + 1 < source.length) { emit(two, two, "  "); i += 2; continue; }
      if (two === "${") { stack.push({braces: 0}); emit(two); i += 2; continue; }
      if (ch === '"') { stack.pop(); emit(ch); i++; continue; }
      if (ch === "\n") { stack.pop(); emit(ch); i++; continue; }   // unterminated: stop at line end
      emit(ch, ch, " "); i++; continue;
    }
    if (depth === 0 && two === "//") {
      while (i < source.length && source[i] !== "\n") { emit(" "); i++; }
      continue;
    }
    if (two === "/*") { depth++; emit("  "); i += 2; continue; }
    if (depth > 0 && two === "*/") { depth--; emit("  "); i += 2; continue; }
    if (depth > 0) { emit(ch === "\n" ? "\n" : " "); i++; continue; }
    const top = stack.at(-1);
    if (top && typeof top === "object") {
      if (ch === "{") top.braces++;
      if (ch === "}") {
        if (top.braces === 0) { stack.pop(); emit(ch); i++; continue; }   // back into the string
        top.braces--;
      }
    }
    if (ch === '"') { stack.push("str"); emit(ch); i++; continue; }
    emit(ch); i++;
  }
  return {code, raw};
}

// Raw view keeps comments out but strings in.
export function rawView(source) {
  return views(source).raw;
}

export function compile(feature) {
  return new RegExp(feature.pattern, "m");
}

// Where a feature first matches in one file: an offset in `text`, or -1.
// A feature is a regular expression (`pattern`, optionally with `skipLine`, a
// regular expression for lines whose matches do not count) or a `check`
// function given the selected view and the untouched source.
export function locate(feature, text, v = views(text)) {
  const target = feature.view === "raw" ? v.raw : feature.view === "source" ? text : v.code;
  if (feature.check) return feature.check(target, text);
  const re = new RegExp(feature.pattern, "gm");
  const skip = feature.skipLine ? new RegExp(feature.skipLine) : null;
  for (let m; (m = re.exec(target));) {
    // Report the first significant character, not leading separators.
    const lead = m[0].length - m[0].replace(/^[\s(,]+/, "").length;
    const at = m.index + lead;
    if (skip) {
      const lineStart = target.lastIndexOf("\n", at - 1) + 1;
      const lineEnd = target.indexOf("\n", at);
      if (skip.test(target.slice(lineStart, lineEnd === -1 ? undefined : lineEnd))) {
        if (m[0].length === 0) re.lastIndex++;
        continue;
      }
    }
    return at;
  }
  return -1;
}

function trackedAtto(dir) {
  // Tracked files plus untracked, non-ignored ones, so a working tree can be
  // checked before it is committed.
  const out = execFileSync("git", ["-C", dir, "ls-files", "--cached", "--others", "--exclude-standard", "*.atto", "*.ores"], {encoding: "utf8"});
  return out.split("\n").filter(Boolean).map((f) => join(dir, f));
}

// Files under these folders are fixtures, not application code. Their uses
// count for the gate; the report also shows how many repos use a feature
// outside them.
const FIXTURE = /(^|\/)(tests?|verification|scenarios)\//;

export function scan(dirs) {
  const results = FEATURES.map((f) => ({...f, repos: new Map(), appRepos: new Set()}));
  for (const dir of dirs) {
    const repo = basename(dir.replace(/\/+$/, ""));
    for (const file of trackedAtto(dir)) {
      const text = readFileSync(file, "utf8");
      const v = views(text);
      const lines = text.split("\n");
      const rel = file.slice(dir.length + 1);
      const fixture = FIXTURE.test(rel);
      for (const f of results) {
        if (f.repos.has(repo) && (fixture || f.appRepos.has(repo))) continue;
        const at = locate(f, text, v);
        if (at < 0) continue;
        // Record the file and line of the first use, so every count can be
        // audited by hand.
        if (!fixture) f.appRepos.add(repo);
        if (f.repos.has(repo) && !FIXTURE.test(f.repos.get(repo).file)) continue;
        const line = text.slice(0, at).split("\n").length;
        // Prefer an application use as the recorded site.
        f.repos.set(repo, {file: rel, line, text: lines[line - 1].trim()});
      }
    }
  }
  return results;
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
  const short = (n) => n.replace(/^atto-/, "").replace(/\.atto$/, "");
  const rows = results.map((f) => ({id: f.id, area: f.area, spec: f.spec, count: f.repos.size,
    app_count: f.appRepos.size, repos: Object.fromEntries(f.repos)}));
  if (jsonOut) writeFileSync(jsonOut, JSON.stringify({min, repos: dirs.map((d) => basename(d.replace(/\/+$/, ""))), features: rows}, null, 2) + "\n");
  if (mdOut) {
    const names = dirs.map((d) => basename(d.replace(/\/+$/, "")));
    const fixtureOnly = rows.filter((r) => r.count >= min && r.app_count < min);
    let md = `# Feature coverage\n\nRule: every feature is used by at least ${min} of these ${names.length} repositories.\n\n`;
    md += `Repositories: ${names.map((n) => "`" + n + "`").join(", ")}\n\n`;
    md += `Result: **${results.length - below.length} / ${results.length} features covered**${below.length ? `; below threshold: ${below.map((f) => "`" + f.id + "`").join(", ")}` : ""}.\n\n`;
    md += `Comments and string contents do not count. "App repos" counts repos that use the feature outside \`tests/\`, \`verification/\` and \`scenarios/\` fixtures. ${fixtureOnly.length} covered features reach ${min} only through fixtures: ${fixtureOnly.map((r) => "`" + r.id + "`").join(", ") || "none"}.\n\n`;
    md += "| Feature | Area | Repos | App repos | Spec |\n| --- | --- | --- | --- | --- |\n";
    for (const r of rows) md += `| [\`${r.id}\`](#${r.id}) | ${r.area} | ${r.count} | ${r.app_count} | \`${r.spec}\` |\n`;
    md += "\n## Where each feature is used\n\nThe first use in each repository, preferring application code.\n";
    for (const r of rows) {
      md += `\n### ${r.id}\n\n`;
      const sites = Object.entries(r.repos);
      if (!sites.length) md += "No use.\n";
      for (const [repo, site] of sites) md += `- ${short(repo)}: \`${site.file}:${site.line}\` \`${site.text.replace(/`/g, "'").slice(0, 100)}\`\n`;
    }
    writeFileSync(mdOut, md);
  }
  console.log(`ATTO_FEATURE_COVERAGE features=${results.length} covered=${results.length - below.length} min=${min} repos=${dirs.length}`);
  for (const f of below) console.log(`  BELOW ${f.id} (${f.repos.size}): ${[...f.repos.keys()].join(", ") || "none"}`);
  process.exit(below.length ? 1 : 0);
}

if (process.argv[1] && process.argv[1].endsWith("coverage.mjs")) main(process.argv.slice(2));
