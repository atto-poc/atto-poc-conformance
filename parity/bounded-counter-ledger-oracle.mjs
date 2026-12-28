// Host oracle for the scalar projection; not guest compiler execution.
export function verifyBoundaryCorpus(rows) {
  if (!Array.isArray(rows) || rows.length !== 12) throw Error("boundary corpus size");
  const seen = new Set();
  const ledgerCases=new Set(["2147483647:0:2147483647","2147483646:1:2147483646","1:2147483646:1","1073741824:1073741823:1073741824"]);
  for (const r of rows) {
    let expression, expected;
    if (r.kind === "counter-sum") {
      if (![1,2,63,64].includes(r.n) || ![33554430,33554431].includes(r.lane)) throw Error("counter bound");
      expression = r.n+"*"+r.lane;
      expected = BigInt(r.n)*BigInt(r.lane);
    } else if (r.kind === "ledger") {
      const {debit,credit,amount}=r;
      if (![debit,credit,amount].every(Number.isSafeInteger) || amount<=0 || debit<amount || credit<0) throw Error("ledger admission");
      if(!ledgerCases.delete(`${debit}:${credit}:${amount}`))throw Error("unexpected ledger vector");
      expression = "("+debit+"-"+amount+")+("+credit+"+"+amount+")";
      expected = BigInt(debit)+BigInt(credit);
    } else throw Error("unknown case");
    if (expected>2147483647n || expected<0n || r.expression!==expression || r.expected!==String(expected) || seen.has(expression)) throw Error("boundary mismatch");
    seen.add(expression);
  }
  if(ledgerCases.size!==0)throw Error("missing ledger vector");
  return rows.map(r=>[r.expression,r.expected]);
}
