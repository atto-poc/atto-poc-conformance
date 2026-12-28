; Abstract sequential ticket admission. Integers are mathematical, not machine words.
; Positive finite limit; no generation reuse or wrap. No runtime refinement claim.
(set-logic QF_LIA)
(declare-const limit Int)
(declare-const gen Int)
(declare-const active Bool)
(declare-const ticket Int)
(declare-const op Int)
; op 0 = allocate, 1 = finish, 2 = cancel, all others reject.
(assert (and (> limit 0) (<= 0 gen) (<= gen limit) (=> active (> gen 0))))
(define-fun allocate () Bool (and (= op 0) (not active) (< gen limit)))
(define-fun release () Bool (and (or (= op 1) (= op 2)) active (= ticket gen)))
(define-fun next-gen () Int (ite allocate (+ gen 1) gen))
(define-fun next-active () Bool (ite allocate true (ite release false active)))
; Inductive invariant and monotonic generation.
(push)
(assert (not (and (<= gen next-gen) (<= next-gen limit) (=> next-active (> next-gen 0)))))
(check-sat)
(pop)
; Stale or inactive release must leave state unchanged.
(push)
(assert (and (or (= op 1) (= op 2)) (or (not active) (not (= ticket gen)))))
(assert (or (not (= next-gen gen)) (not (= next-active active))))
(check-sat)
(pop)
; Exhausted generation cannot allocate, even when free.
(push)
(assert (and (= op 0) (not active) (= gen limit) next-active))
(check-sat)
(pop)
; Mutation witness: removing ticket equality permits stale release.
(push)
(assert (and (= op 1) active (not (= ticket gen))))
(define-fun mutant-active () Bool (ite (and (= op 1) active) false active))
(assert (not (= mutant-active next-active)))
(check-sat)
(pop)
