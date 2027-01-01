#!/usr/bin/env node
// Grammar corpus check: atto-spec's grammar must accept the demo repositories.
//
// Every tracked *.atto / *.ores file outside a CI-compiled lane must be
// derivable from grammar/grammar.ebnf, using atto-spec's own recognizer
// (tools/grammar-recognizer.mjs). A file that fails means either the code is
// wrong or the grammar lags the spec; both need fixing (grammar tip sync,
// atto-spec decisions/2026-12-26-grammar-tip-sync.md). Compiled lanes are
// reported, not gated. Pending files (see lanes.json) may fail until their
// pull request lands, and fail the check once they pass.
//
// Usage:
//   node grammar-corpus/corpus.mjs --spec <atto-spec dir> [--json out] [--md out] <repo-dir>...
import {execFileSync} from "node:child_process";
import {readFileSync, writeFileSync} from "node:fs";
import {basename, join, resolve} from "node:path";
import {pathToFileURL} from "node:url";

// `**` matches across folders, `*` within one.
export function globToRegExp(glob) {
  let rx = "";
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === "*" && glob[i + 1] === "*") { rx += ".*"; i++; if (glob[i + 1] === "/") i++; }
    else if (c === "*") rx += "[^/]*";
    else rx += c.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp(`^${rx}$`);
}

function trackedAtto(dir) {
  const out = execFileSync("git", ["-C", dir, "ls-files", "--cached", "--others", "--exclude-standard", "*.atto", "*.ores"], {encoding: "utf8"});
  return out.split("\n").filter(Boolean);
}

// The line of the top-level declaration that fails, found by recognizing each
// declaration on its own (the whole-file recognizer reports a token index).
function failingLine(grammar, text) {
  const lines = text.split("\n");
  const starts = [];
  lines.forEach((l, i) => { if (/^(define|pub|fnc|mtd|import|export|type|declare|use|#!?\[|@|[a-z_][\w.]*\s)/.test(l) && !/^(end|done|fi)\b/.test(l)) starts.push(i); });
  for (let k = 0; k < starts.length; k++) {
    const s = starts[k], e = k + 1 < starts.length ? starts[k + 1] : lines.length;
    if (/^(#\[|@)/.test(lines[s])) continue;
    if (!grammar.accepts("source_file", lines.slice(s, e).join("\n"))) return s + 1;
  }
  return null;
}

export async function scan(specDir, dirs, lanes) {
  const {Grammar} = await import(pathToFileURL(join(resolve(specDir), "tools/grammar-recognizer.mjs")).href);
  const grammar = Grammar.load(pathToFileURL(join(resolve(specDir), "grammar/grammar.ebnf")));
  const rows = [];
  for (const dir of dirs) {
    const repo = basename(dir.replace(/\/+$/, ""));
    const compiled = (lanes.compiled?.[repo]?.paths ?? []).map(globToRegExp);
    for (const rel of trackedAtto(dir)) {
      const key = `${repo}/${rel}`;
      const text = readFileSync(join(dir, rel), "utf8");
      const r = grammar.recognize("source_file", text);
      const kind = compiled.some((re) => re.test(rel)) ? "compiled" : lanes.pending?.[key] ? "pending" : "gated";
      const row = {repo, file: rel, kind, accepted: r.accepted};
      if (!r.accepted) {
        const t = r.tokens.map((x) => x.text);
        row.at = r.error ?? `${t.slice(Math.max(0, r.reached - 5), r.reached).join(" ")} ⟦${t[r.reached] ?? "EOF"}⟧`;
        row.line = failingLine(grammar, text);
      }
      if (kind === "pending") row.pr = lanes.pending[key];
      rows.push(row);
    }
  }
  const failures = rows.filter((r) => (r.kind === "gated" && !r.accepted) || (r.kind === "pending" && r.accepted));
  return {rows, failures};
}

async function main(argv) {
  let spec = process.env.ATTO_SPEC_DIR, jsonOut = null, mdOut = null;
  const dirs = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--spec") spec = argv[++i];
    else if (argv[i] === "--json") jsonOut = argv[++i];
    else if (argv[i] === "--md") mdOut = argv[++i];
    else dirs.push(argv[i]);
  }
  if (!spec || dirs.length === 0) {
    console.error("usage: corpus.mjs --spec <atto-spec dir> [--json f] [--md f] <repo-dir>...");
    process.exit(2);
  }
  const lanes = JSON.parse(readFileSync(new URL("./lanes.json", import.meta.url), "utf8"));
  const {rows, failures} = await scan(spec, dirs, lanes);
  const count = (kind, ok) => rows.filter((r) => r.kind === kind && r.accepted === ok).length;
  const summary = `ATTO_GRAMMAR_CORPUS files=${rows.length} gated=${count("gated", true)}/${count("gated", true) + count("gated", false)} pending_failing=${count("pending", false)} compiled_accepted=${count("compiled", true)}/${count("compiled", true) + count("compiled", false)} failures=${failures.length}`;
  console.log(summary);
  for (const f of failures) {
    console.log(f.kind === "pending"
      ? `  STALE_PENDING ${f.repo}/${f.file} now parses; remove it from lanes.json (${f.pr})`
      : `  REJECT ${f.repo}/${f.file}${f.line ? `:${f.line}` : ""} at ${f.at}`);
  }
  if (jsonOut) writeFileSync(jsonOut, JSON.stringify({summary, rows}, null, 2) + "\n");
  if (mdOut) {
    let md = `# Grammar corpus\n\n\`${summary}\`\n\n| File | Kind | Parses | Where it stops |\n| --- | --- | --- | --- |\n`;
    for (const r of rows) md += `| \`${r.repo}/${r.file}\` | ${r.kind}${r.pr ? ` (${r.pr})` : ""} | ${r.accepted ? "yes" : "no"} | ${r.accepted ? "" : `${r.line ? `line ${r.line}: ` : ""}\`${(r.at ?? "").replace(/\|/g, "\\|").replace(/`/g, "'")}\``} |\n`;
    writeFileSync(mdOut, md);
  }
  process.exit(failures.length ? 1 : 0);
}

if (process.argv[1] && process.argv[1].endsWith("corpus.mjs")) main(process.argv.slice(2));
