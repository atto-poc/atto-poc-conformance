// Bounded independent host oracle; no implementation-refinement claim.
const stats = (function model(){
 const actions=[]; for(let r=-1;r<=2;r++)for(let m=-1;m<=3;m++)actions.push([r,m]);
 const table=[[0,0],[1,1],[0,2]];
 const oracle=(p,r,m)=>p<3&&table[p][0]===r&&table[p][1]===m?p+1:p;
 const impl=(p,r,m)=>p===0&&r===0&&m===0?1:p===1&&r===1&&m===1?2:p===2&&r===0&&m===2?3:p;
 let cases=0,histories=0,transitions=0,mutationWitnesses=0;
 for(let p=0;p<=3;p++)for(const [r,m] of actions){if(oracle(p,r,m)!==impl(p,r,m))throw Error("transition mismatch");cases++}
 for(const a of actions)for(const b of actions)for(const c of actions)for(const d of actions){let p=0,q=0,accepted=0;for(const [r,m] of [a,b,c,d]){const next=impl(p,r,m);q=oracle(q,r,m);if(next!==q||next<p||next>p+1||next>3)throw Error("invalid transition");if(next!==p)accepted++;if(next!==accepted)throw Error("phase accounting");if(p===3&&next!==3)throw Error("terminal changed");const mutant=p===1&&m===1?2:impl(p,r,m);if(mutant!==next)mutationWitnesses++;p=next;transitions++}histories++}
 if(cases!==80||histories!==160000||transitions!==640000||mutationWitnesses===0)throw Error("coverage");return {cases,histories,transitions,mutationWitnesses}
})();
console.log(JSON.stringify(stats));
