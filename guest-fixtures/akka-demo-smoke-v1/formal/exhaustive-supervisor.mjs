import assert from 'node:assert/strict';
// Bounded serialized transition system, not a runtime scheduler or refinement proof.
const init=()=>({g:1,r:0,alive:true,p:0,last:0,a:0,c:0,d:0});
const refInit=()=>({g:1,alive:true,ledger:[]});
function step(w,e){
 const [op,token,id]=e;
 if(!w.alive||token!==w.g)return [false,w];
 const n={...w};
 if(op===0){if(w.p!==0||id<=w.last||id>3)return [false,w];n.p=id;n.last=id;n.a++;}
 else if(op===1){if(w.p===0||id!==w.p)return [false,w];n.p=0;n.c++;}
 else {if(w.p){n.p=0;n.d++;}if(w.r===2)n.alive=false;else{n.r++;n.g++;}}
 return [true,n];
}
function reference(w,e){
 const [op,token,id]=e;
 if(!w.alive||token!==w.g)return [false,w];
 const n={...w,ledger:w.ledger.map(x=>({...x}))};
 const pending=n.ledger.find(x=>x.status==='pending');
 if(op===0){
  if(pending||id<1||id>3||n.ledger.some(x=>x.id>=id))return [false,w];
  n.ledger.push({id,status:'pending'});
 }else if(op===1){
  if(!pending||pending.id!==id)return [false,w];pending.status='completed';
 }else{
  if(pending)pending.status='dropped';
  if(n.g===3)n.alive=false;else n.g++;
 }
 return [true,n];
}
function project(w){
 return {g:w.g,r:w.g-1,alive:w.alive,p:w.ledger.find(x=>x.status==='pending')?.id??0,last:w.ledger.at(-1)?.id??0,a:w.ledger.length,c:w.ledger.filter(x=>x.status==='completed').length,d:w.ledger.filter(x=>x.status==='dropped').length};
}
const events=[];
for(const token of [0,1,2,3,4]){
 for(const id of [0,1,2,3,4]){events.push([0,token,id],[1,token,id]);}
 events.push([2,token,0]);
}
let checks=0,accept=0,deny=0,stale=0,exhausted=0,states=0,negative=0;
const seen=new Set(),queue=[[init(),refInit()]];
for(let i=0;i<queue.length;i++){
 const [w,ref]=queue[i];const key=JSON.stringify(ref);
 if(seen.has(key))continue;seen.add(key);states++;
 assert.deepEqual(w,project(ref));
 assert.equal(w.a,w.c+w.d+Number(w.p!==0));
 assert(w.r>=0&&w.r<=2&&w.g===w.r+1);
 assert(w.alive||w.p===0);
 for(const e of events){
  const [ok,n]=step(w,e),[expected,m]=reference(ref,e);
  checks++;assert.equal(ok,expected);assert.deepEqual(n,project(m));
  if(ok)accept++;else{deny++;assert.deepEqual(n,w);}
  if(e[1]!==w.g){stale++;assert(!ok);}
  if(!w.alive){exhausted++;assert(!ok);}
  if(w.alive&&w.p&&e[0]===2&&e[1]!==w.g){negative++;assert.equal(n.p,w.p);}
  if(!seen.has(JSON.stringify(m)))queue.push([n,m]);
 }
}
// Cross-product of reachable states: one-for-one dispatch leaves the sibling unchanged.
const domain=[...seen].map(x=>project(JSON.parse(x)));
let siblingChecks=0;
for(const a of domain)for(const b of domain)for(const e of events){
 const pair=[a,b];
 for(let target=0;target<2;target++){
  const before=JSON.stringify(pair[1-target]);
  const next=pair.slice();next[target]=step(pair[target],e)[1];
  assert.equal(JSON.stringify(next[1-target]),before);
  siblingChecks++;
 }
}
assert(negative>0&&exhausted>0&&accept>0);
console.log(JSON.stringify({states,checks,accept,deny,stale,exhausted,negative,siblingChecks}));
