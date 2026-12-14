import {readFileSync} from "node:fs";
import {verifyBoundaryCorpus} from "./bounded-counter-ledger-oracle.mjs";
const rows=JSON.parse(readFileSync(new URL("./bounded-counter-ledger-arithmetic.json",import.meta.url),"utf8"));
const fixtures=[
  ["net-counter-boundary",rows.find(r=>r.kind==="counter-sum"&&r.n===64&&r.lane===33554431)],
  ["net-ledger-boundary",rows.find(r=>r.kind==="ledger"&&r.debit===1)]
];
export function verifyNetProjection(rows, fixtures, read){
  if(verifyBoundaryCorpus(rows).length!==12)throw Error("corpus size");
  for(const [name,r] of fixtures){
    if(!r||read(name)!=="pub fnc main(): int { return "+r.expression+"; }\n")throw Error("guest bytes mismatch "+name);
  }
  let rejected=0;
  for(const bad of [rows.slice(1),rows.map((r,i)=>i===0?{...r,expected:"0"}:r),rows.map((r,i)=>i===0?{...r,lane:33554432}:r),rows.map((r,i)=>i===0?rows[1]:r)]){
    try{verifyBoundaryCorpus(bad)}catch{rejected++}
  }
  if(rejected!==4)throw Error("negative controls");
  return {cases:12,fixtures:2,negativeControls:rejected};
}
console.log("PASS boundary parity oracle",JSON.stringify(verifyNetProjection(rows,fixtures,name=>readFileSync(new URL("./"+name+".atto",import.meta.url),"utf8"))));
