#!/usr/bin/env python3
"""Owner-rules check for the demo repositories.

Runs owner-rules/lint.py (R1 explicit returns, R2 `using ... as @name`, R3
call-site ownership operators) over every tracked *.atto / *.ores file. Files
in a CI-compiled lane (grammar-corpus/lanes.json) keep their pinned compiler's
syntax and migrate with it, so their findings are reported, not gated.

Usage: check.py <repo-dir>...       exit 1 when a gated file has a finding
"""
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import lint  # noqa: E402


def glob_to_regex(glob):
    out, i = '', 0
    while i < len(glob):
        c = glob[i]
        if glob.startswith('**', i):
            out += '.*'
            i += 2
            if i < len(glob) and glob[i] == '/':
                i += 1
            continue
        out += '[^/]*' if c == '*' else re.escape(c)
        i += 1
    return re.compile('^' + out + '$')


def tracked(repo_dir):
    out = subprocess.run(['git', '-C', repo_dir, 'ls-files', '--cached', '--others', '--exclude-standard', '*.atto', '*.ores'],
                         check=True, capture_output=True, text=True).stdout
    return [f for f in out.split('\n') if f]


def check(repo_dirs, lanes):
    gated, compiled = [], []
    for repo_dir in repo_dirs:
        repo = os.path.basename(os.path.normpath(repo_dir))
        lane = [glob_to_regex(g) for g in lanes.get('compiled', {}).get(repo, {}).get('paths', [])]
        for rel in tracked(repo_dir):
            for line, rule, msg in lint.lint(os.path.join(repo_dir, rel)):
                (compiled if any(r.match(rel) for r in lane) else gated).append((f'{repo}/{rel}', line, rule, msg))
    return gated, compiled


def main(argv):
    if len(argv) < 2:
        print(__doc__, file=sys.stderr)
        return 2
    with open(os.path.join(HERE, '..', 'grammar-corpus', 'lanes.json'), encoding='utf-8') as f:
        lanes = json.load(f)
    gated, compiled = check(argv[1:], lanes)
    by_rule = {}
    for *_, rule, _ in compiled:
        by_rule[rule] = by_rule.get(rule, 0) + 1
    print(f'ATTO_OWNER_RULES gated_findings={len(gated)} compiled_findings={len(compiled)} '
          + ' '.join(f'{k}={v}' for k, v in sorted(by_rule.items())))
    for path, line, rule, msg in gated:
        print(f'  {path}:{line}: {rule}: {msg}')
    return 1 if gated else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv))
