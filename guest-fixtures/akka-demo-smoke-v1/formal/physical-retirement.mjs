import assert from 'node:assert/strict';
// Serialized abstract protocol. Physical retirement is a trusted acknowledgment,
// not something this model infers from a cancellation or a timeout.
const init=()=>({g:1,phase:'idle',id:0,last:0,ledger:[]});
const events=[];
for(const g of [0,1,2,3,4])for(const id of [0,1,2,3])for(const op of ['submit','finish','cancel','fail','retire'])events.push({op,g,id});
function step(s,e,mutant=''){
 const {op,g,id}=e;
 if(g!==s.g&&mutant!=='stale')return s;
 const n={...s,ledger:s.ledger.map(x=>({...x}))};
 const settle=(result)=>{n.ledger.at(-1).result=result;};
 if(op==='submit'){
  if((s.phase!=='idle'&&!(mutant==='early-reuse'&&s.phase==='draining'))||id<=s.last||id>3)return s;
  n.id=id;n.last=id;n.phase='active';n.ledger.push({id,g:s.g,result:'pending'});
 }else if(op==='finish'){
  if(s.phase!=='active'||id!==s.id)return s;
  settle('completed');n.phase='idle';n.id=0;
 }else if(op==='cancel'||op==='fail'){
  if(s.phase!=='active'||id!==s.id)return s;
  settle(op==='cancel'?'cancelled':'failed');n.phase='draining';
  if(mutant==='early-reuse'){n.phase='idle';n.id=0;}
 }else if(op==='retire'){
  if(s.phase!=='draining'||id!==s.id)return s;
  n.id=0;
  if(s.g===3){n.phase='exhausted';}else{n.g++;n.phase='idle';}
 }else return s;
 return n;
}
function invariant(s){
 assert(s.g>=1&&s.g<=3);
 assert(s.ledger.length<=3);
 assert(s.ledger.every((x,i)=>i===0||s.ledger[i-1].id<x.id));
 assert(s.ledger.every(x=>x.g<=s.g));
 assert.equal(s.last,s.ledger.at(-1)?.id??0);
 const pending=s.ledger.filter(x=>x.result==='pending');
 assert.equal(pending.length,Number(s.phase==='active'));
 if(s.phase==='active'||s.phase==='draining'){assert.equal(s.id,s.last);assert(s.id>0);}
 else assert.equal(s.id,0);
 if(s.phase==='draining')assert(['cancelled','failed'].includes(s.ledger.at(-1).result));
 if(s.phase==='exhausted')assert.equal(s.g,3);
}
function transition(s,e,n){
 if(e.g!==s.g)assert.deepEqual(n,s);
 if(s.phase==='exhausted')assert.deepEqual(n,s);
 if(n===s)return;
 if(s.phase==='draining'){
  assert.equal(e.op,'retire');assert.equal(e.id,s.id);
  assert(n.g===s.g+1||n.phase==='exhausted');
 }
 if(e.op==='cancel'||e.op==='fail'){assert.equal(n.phase,'draining');assert.equal(n.g,s.g);}
 if(n.g!==s.g){assert.equal(e.op,'retire');assert.equal(s.phase,'draining');}
 for(let i=0;i<s.ledger.length;i++){
  const a=s.ledger[i],b=n.ledger[i];assert.equal(a.id,b.id);assert.equal(a.g,b.g);
  if(a.result!=='pending')assert.equal(a.result,b.result);
 }
}
function explore(){
 const q=[init()],seen=new Set();let transitions=0,accepted=0,denied=0,draining=0,stale=0,retired=0;
 const witnesses={};
 for(let i=0;i<q.length;i++){
  const s=q[i],k=JSON.stringify(s);if(seen.has(k))continue;seen.add(k);invariant(s);
  for(const e of events){
   const n=step(s,e);invariant(n);transition(s,e,n);transitions++;
   if(n===s)denied++;else accepted++;
   if(s.phase==='draining')draining++;
   if(e.g!==s.g)stale++;
   if(n!==s&&e.op==='retire')retired++;
   for(const mut of ['stale','early-reuse']){
    if(witnesses[mut])continue;
    try{const m=step(s,e,mut);invariant(m);transition(s,e,m);}catch{witnesses[mut]={s,e};}
   }
   if(!seen.has(JSON.stringify(n)))q.push(n);
  }
 }
 assert.equal(Object.keys(witnesses).length,2);
 assert(retired>0&&draining>0&&stale>0);
 return {states:seen.size,transitions,accepted,denied,draining,stale,retired,witnesses};
}
console.log(JSON.stringify(explore()));
