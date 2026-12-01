# Integer-domain invariant models

Run `z3 formal/crdt-ledger.smt2`. Expected output: seven `unsat` lines and one `sat` line.

The first four counterexample queries cover idempotence, commutativity, associativity and inflation of scalar maximum. The vector join inherits those laws componentwise for a fixed replica set. The next three queries cover conservation, nonnegativity and rejected-transfer preservation for an atomic two-account update with distinct accounts, positive amount and sufficient debit. The final SAT query is a non-vacuity control.

The SMT model uses mathematical integers (not machine-width arithmetic). It does not prove allocation failure atomicity, journal idempotence, serialization, persistence, distributed behavior, or refinement of the Atto code. The finite 120-unit ledger fixture avoids arithmetic overflow but other implementations must separately establish numeric bounds.

Local solver execution of the model returned seven UNSAT and one SAT. Hosted execution is a separate gate. Application execution evidence must be reported independently.
