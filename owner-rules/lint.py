#!/usr/bin/env python3
"""Lint Atto sources for three owner rules (2026-12-26).

R1  A value-producing `{ ... }` block (match/switch arm block, lambda body,
    `maybe ... else` arm) must end with an explicit `^ value` or `return`.
    Implicit results are allowed only for `if ... then ... else ... fi`
    and `::` callable bodies, which this lint never inspects.
R2  `using <resource> as @name` (const) or `as mut @name` (const mut);
    a bare `as name` is flagged.
R3  Ownership operators (borrow!/take!/share!/copy!/copy!!/move!) appear only
    at call sites: an operator followed by a type and a parameter name is a
    signature use and is flagged. At a call site `mut x` is rejected; lend to a
    `mut` formal with `borrow! x` (atto-spec
    decisions/2026-12-31-ownership-operators-call-site-only.md).

Usage: lint_atto_owner_rules.py <path>...   (files or directories)
Exit status 1 when any finding is reported.
"""
import os
import re
import sys

STRING = re.compile(r'"(?:[^"\\\n]|\\.)*"')
VALUE_OPENER = re.compile(r'->\s*\{\s*$')          # `... -> {` at end of line
END_OK = re.compile(r'^(\^|return\b|throw!?\b|raise!?\b|panic!|break\b|continue\b|terminate!|yield\b)')
USING_AS = re.compile(r'\busing\b[^{]*?\bas\s+(?!@|mut\s+@)([A-Za-z_]\w*)')
SIG_TYPE = r'(?:mut\s+)?(?!mut\b)[A-Za-z_][\w.]*(?:<[^()]*?>)?(?:\?|\[\])?'
SIGIL_IN_SIGNATURE = re.compile(r'(?:^|[(,])\s*(take!|share!|copy!!?|borrow!|move!)\s+' + SIG_TYPE + r'\s+[a-z_]\w*\s*(?:[,)]|$)')
SIGIL_IN_RETURN = re.compile(r'\)\s*(->|:)\s*(take!|share!|copy!!?|borrow!|move!)\s')   # return types only; `name: take! x` is a call-site argument
# `f(mut x)`: a call-site mut loan (E_CALLSITE_MUT_REQUIRES_BORROW). A formal
# `fnc f(mut T x)` has a type before the name, so it does not match.
CALLSITE_MUT = re.compile(r'[(,]\s*mut\s+(?!self\b|this\b)[a-z_]\w*\s*[,)]')
DECL_HEAD = re.compile(r'\b(fnc|mtd|constructor|receive)\b|\|')


def strip(line):
    """Blank comments and string contents, preserving every column.

    Fix mode edits the original line at columns computed on this copy, so the
    result must have exactly the same length as `line`."""
    out = []
    i, n = 0, len(line)
    while i < n:
        ch = line[i]
        if ch == '"':
            j = i + 1
            while j < n and line[j] != '"':
                j += 2 if line[j] == '\\' else 1
            j = min(j, n - 1)
            out.append('"' + ' ' * (j - i - 1) + '"' if j > i else '"')
            i = j + 1
            continue
        if line.startswith('//', i):
            out.append(' ' * (n - i))
            break
        out.append(ch)
        i += 1
    result = ''.join(out)
    assert len(result) == len(line), (line, result)
    return result


def files(paths):
    for p in paths:
        if os.path.isdir(p):
            for root, dirs, names in os.walk(p):
                dirs[:] = [d for d in dirs if d not in ('.git', 'target', 'node_modules')]
                for n in sorted(names):
                    if n.endswith('.atto'):
                        yield os.path.join(root, n)
        elif p.endswith('.atto'):
            yield p


def block_end(lines, start, col):
    """Return (end_line_index, body_lines) for the brace opened at lines[start][col]."""
    depth = 0
    body = []
    for i in range(start, len(lines)):
        code = strip(lines[i])
        seg = code[col:] if i == start else code
        for j, ch in enumerate(seg):
            if ch == '{':
                depth += 1
            elif ch == '}':
                depth -= 1
                if depth == 0:
                    tail = seg[:j] if i != start else seg[1:j]
                    if i != start and tail.strip():
                        body.append((i, tail))
                    return i, body
        if i != start:
            body.append((i, code))
        elif seg[1:].strip():
            body.append((i, seg[1:]))
    return None, body


def last_statement(body):
    """Last top-level statement of a block body (depth-aware).

    Returns (text, terminated, start) where start is (line_index, column of the
    first non-space character) of the final statement."""
    depth = 0
    stmts = []
    current = []
    start = None
    for line_no, code in body:
        offset = 0
        for col, ch in enumerate(code):
            if start is None and not ch.isspace():
                start = (line_no, col)
            if ch in '{([':
                depth += 1
            elif ch in '})]':
                depth -= 1
            if ch == ';' and depth == 0:
                stmts.append(''.join(current).strip())
                current = []
                start = None
            else:
                current.append(ch)
        current.append('\n')
    rest = ''.join(current).strip()
    if rest:
        return rest, False, start
    return (stmts[-1] if stmts else ''), True, None


FIX = False
READ_ONLY_ALIASES = {'scope'}     # `using` aliases the scope only reads: `@name`; all others `mut @name`


def lint(path):
    lines = open(path, encoding='utf-8').read().split('\n')
    out = []
    fixes = []
    for i, raw in enumerate(lines):
        code = strip(raw)
        # R2
        for m in USING_AS.finditer(code):
            out.append((i + 1, 'R2', f'using ... as {m.group(1)} -> use @{m.group(1)} or mut @{m.group(1)}'))
            if FIX: fixes.append(('R2', i, m.start(1), m.group(1)))
        # R2, header wrapped over several lines: `using f(\n ...) as name {`
        wrapped = re.search(r'\)\s*as\s+(?!@|mut\s+@)([A-Za-z_]\w*)\s*\{\s*$', code)
        if wrapped and 'using' not in code and any(re.search(r'\busing\b', strip(lines[k])) for k in range(max(0, i - 6), i)):
            out.append((i + 1, 'R2', f'using ... as {wrapped.group(1)} -> use @{wrapped.group(1)} or mut @{wrapped.group(1)}'))
            if FIX: fixes.append(('R2', i, wrapped.start(1), wrapped.group(1)))
        # R3
        if SIGIL_IN_SIGNATURE.search(code) and not re.search(r'\breturn\b|=\s*[a-z]', code.split('(')[0] if '(' in code else ''):
            out.append((i + 1, 'R3', 'ownership sigil in a signature: ' + raw.strip()[:90]))
        if SIGIL_IN_RETURN.search(code):
            out.append((i + 1, 'R3', 'ownership sigil in a type: ' + raw.strip()[:90]))
        if CALLSITE_MUT.search(code) and not DECL_HEAD.search(code):
            out.append((i + 1, 'R3', 'call-site `mut x` is rejected; write `borrow! x`: ' + raw.strip()[:90]))
        # R1
        if VALUE_OPENER.search(code) and not code.lstrip().startswith(('define', 'fnc', 'pub', 'mtd', 'private', 'susp', 'receive', 'on_start', 'constructor')):
            col = code.rstrip().rfind('{')
            end, body = block_end(lines, i, col)
            if end is None:
                continue
            stmt, terminated, start = last_statement(body)
            if not stmt or terminated:
                continue            # void block: every statement ends with ';'
            first = stmt.strip().split('\n')[0].strip()
            # A trailing `fi`/`done`/`end` closes a statement-form if/loop/match
            # in a void block (its inner statements end with ';').
            if re.fullmatch(r'(fi|done|end|end;)', first):
                continue
            if END_OK.match(first) or first.startswith(('if ', 'do ', 'for ', 'while ', 'loop', 'match', 'switch', 'unless', 'guard', 'using', 'with ')):
                continue
            out.append((start[0] + 1, 'R1',
                        f'block ending at line {end + 1} yields a bare value: `{first[:60]}` -> `^ {first[:40]}`'))
            if FIX and start is not None:
                fixes.append(('R1', start[0], start[1], None))
    if FIX and fixes:
        # apply right-to-left so earlier columns stay valid
        for kind, line, col, name in sorted(fixes, key=lambda f: (f[1], f[2]), reverse=True):
            text = lines[line]
            if kind == 'R1':
                lines[line] = text[:col] + '^ ' + text[col:]
            else:
                alias = ('@' if name in READ_ONLY_ALIASES else 'mut @') + name
                lines[line] = text[:col] + alias + text[col + len(name):]
        open(path, 'w', encoding='utf-8').write('\n'.join(lines))
    return out


def main(argv):
    global FIX
    if '--fix' in argv:
        FIX = True
        argv = [a for a in argv if a != '--fix']
    total = 0
    for f in files(argv[1:]):
        for line, rule, msg in lint(f):
            print(f'{f}:{line}: {rule}: {msg}')
            total += 1
    print(f'# {total} findings', file=sys.stderr)
    return 1 if total else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv))
