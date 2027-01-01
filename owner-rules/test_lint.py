"""Self-test for the owner-rules lint: each rule fires where it should and
stays quiet on the forms the owner's rules allow."""
import os
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import check  # noqa: E402
import lint  # noqa: E402


def findings(source):
    with tempfile.NamedTemporaryFile('w', suffix='.atto', delete=False) as f:
        f.write(source)
    try:
        return [(rule, line) for line, rule, _ in lint.lint(f.name)]
    finally:
        os.unlink(f.name)


class OwnerRules(unittest.TestCase):
    def test_r1_value_block_needs_explicit_result(self):
        self.assertIn('R1', [r for r, _ in findings('val x = match<int> y over\n  on A -> {\n    compute();\n    42\n  },\nend;\n')])
        self.assertEqual(findings('val x = match<int> y over\n  on A -> {\n    compute();\n    ^ 42;\n  },\nend;\n'), [])

    def test_r2_using_alias_is_const(self):
        self.assertIn('R2', [r for r, _ in findings('using conn as stream {\n}\n')])
        self.assertEqual(findings('using conn as @stream {\n}\nusing conn as mut @stream {\n}\n'), [])

    def test_r3_operators_only_at_call_sites(self):
        self.assertIn('R3', [r for r, _ in findings('fnc f(take! Conn conn) -> void { }\n')])
        self.assertIn('R3', [r for r, _ in findings('fnc f(borrow! mut Array<int> xs) -> void { }\n')])
        self.assertEqual(findings('val y = f(take! conn, borrow! ledger, borrow! mut xs);\n'), [])

    def test_r3_call_site_mut_is_rejected(self):
        self.assertIn('R3', [r for r, _ in findings('handler.dispatch(mut request);\n')])
        self.assertEqual(findings('fnc f(mut Lease lease) -> void { }\npub push(mut self)(int n) -> void { }\n'), [])

    def test_comments_and_strings_do_not_count(self):
        self.assertEqual(findings('// fnc f(take! Conn conn)\nval s = "f(mut x)";\n'), [])

    def test_compiled_lanes_are_reported_not_gated(self):
        root = tempfile.mkdtemp()
        repo = os.path.join(root, 'demo.atto')
        os.makedirs(os.path.join(repo, 'guest'))
        os.makedirs(os.path.join(repo, 'src'))
        with open(os.path.join(repo, 'guest', 'old.atto'), 'w') as f:
            f.write('fnc f(take! Conn conn) -> void { }\n')
        with open(os.path.join(repo, 'src', 'new.atto'), 'w') as f:
            f.write('handler.dispatch(mut request);\n')
        os.system(f'git init -q "{repo}"')
        gated, compiled = check.check([repo], {'compiled': {'demo.atto': {'paths': ['guest/**']}}})
        self.assertEqual([g[0] for g in gated], ['demo.atto/src/new.atto'])
        self.assertEqual([c[0] for c in compiled], ['demo.atto/guest/old.atto'])


if __name__ == '__main__':
    unittest.main()
