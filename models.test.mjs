import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
function merge(a,b){return a.map((x,i)=>Math.max(x,b[i]));}
function eq(a,b){return a.every((x,i)=>x===b[i]);}
function ledgerHistory(a,b){const balances=[100,20,0],records=new Map();function submit(id,from,to,amount){if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||from>=3||to<0||to>=3||from===to||amount<=0)return -1;if(records.has(id))return records.get(id).every((x,i)=>x===[from,to,amount][i])?0:-1;if(balances[from]<amount)return -1;balances[from]-=amount;balances[to]+=amount;records.set(id,[from,to,amount]);return 1;}
const s=submit(1,...a),t=submit(2,...b);if(s===1&&(submit(1,...a)!==0||submit(1,a[0],a[1],a[2]+1)!==-1))throw Error("retry");if(t===1&&submit(2,...b)!==0)throw Error("retry2");if(submit(3,-1,0,1)!==-1||submit(3,0,3,1)!==-1)throw Error("bounds");const oracle=[100,20,0];for(const [i,op] of [[s,a],[t,b]])if(i===1){oracle[op[0]]-=op[2];oracle[op[1]]+=op[2];}if(!balances.every((x,i)=>x>=0&&x===oracle[i])||balances.reduce((x,y)=>x+y,0)!==120||records.size!==(s===1?1:0)+(t===1?1:0))throw Error("ledger");}
test("three-component join laws (bounded host model)",()=>{const vectors=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++)vectors.push([a,b,c]);let n=0;for(const a of vectors){assert.ok(eq(merge(a,a),a));for(const b of vectors){assert.ok(eq(merge(a,b),merge(b,a)));for(const c of vectors){assert.ok(eq(merge(merge(a,b),c),merge(a,merge(b,c))));n++;}}}assert.equal(n,262144);});
test("bounded ledger histories (host model)",()=>{const ops=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(const n of [0,1,20,101])ops.push([a,b,n]);let count=0;for(const a of ops)for(const b of ops){ledgerHistory(a,b);count++;}assert.equal(count,1296);});
test("registry pins source commit and fixture blobs, not execution claims",()=>{const r=JSON.parse(readFileSync(new URL("./registry/workloads.json",import.meta.url),"utf8"));assert.equal(r.version,1);assert.ok(r.workloads.length>=19);assert.equal(new Set(r.workloads.map(w=>w.id)).size,r.workloads.length);for(const id of ["crdt-smoke-v1","banking-ledger-smoke-v1","exchange-smoke-v1","spreadsheet-smoke-v1","reservation-system-smoke-v1","discrete-event-simulation-smoke-v1","digital-twin-smoke-v1","job-scheduler-smoke-v1","service-discovery-smoke-v1","lock-manager-smoke-v1","timeseries-db-smoke-v1","object-storage-smoke-v1","ratelimiter-smoke-v1","feature-flags-smoke-v1","inventory-system-smoke-v1","raft-smoke-v1","temporal-clone-smoke-v1","akka-demo-smoke-v1","incremental-compute-smoke-v1"])assert.ok(r.workloads.some(w=>w.id===id),id);for(const w of r.workloads){for(const h of [w.commit,w.packageBlob,w.entryBlob,w.referenceCompiler.commit])assert.match(h,/^[0-9a-f]{40}$/);assert.equal(w.status,"NOT_EXECUTED");assert.equal(w.exitCode,0);assert.equal(w.entry,"src/main.atto");assert.match(w.stdout,/^PASS [a-z-]+\n$/);}});

test("inventory distinguishes observed source, README-only trees and uninspected repositories",()=>{
  const inventory=JSON.parse(readFileSync(new URL("./registry/inventory-2026-12-03.json",import.meta.url),"utf8"));
  const registry=JSON.parse(readFileSync(new URL("./registry/workloads.json",import.meta.url),"utf8"));
  assert.equal(inventory.version,1);
  const rows=new Map(inventory.repositories.map(r=>[r.repository,r]));
  assert.equal(rows.size,inventory.repositories.length);
  assert.ok(rows.size>=125);
  for(const row of rows.values()){
    assert.equal(row.guestExecution,"NOT_EXECUTED");
    if(row.sourceInspection==="UNINSPECTED"){assert.equal(row.observedCommit,null);assert.equal(row.observedTree,null);assert.equal(row.entry,null);}
    else{
      assert.match(row.observedCommit,/^[0-9a-f]{40}$/);assert.match(row.observedTree,/^[0-9a-f]{40}$/);
      if(row.sourceInspection==="ENTRY_PATH_OBSERVED")assert.equal(row.entry,"src/main.atto");
      else{assert.equal(row.sourceInspection,"README_ONLY_TREE");assert.equal(row.entry,null);}
    }
  }
  for(const w of registry.workloads){
    const row=rows.get(w.repository);
    assert.ok(row,w.repository);assert.equal(row.sourceInspection,"ENTRY_PATH_OBSERVED");assert.equal(row.entry,w.entry);
    if(!["crdt-smoke-v1","banking-ledger-smoke-v1"].includes(w.id))assert.equal(row.observedCommit,w.commit);
  }
});
