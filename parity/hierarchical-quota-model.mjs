import assert from 'node:assert/strict';
// Serialized two-shard quota; no runtime or concurrency claim.
function step(s,k,t,c) {
 const [g,a,b,last]=s;
 if(k<0||k>1||t<last||c<=0||c>3)return [false,s];
 const d=t-last,n=[Math.min(4,g+d),Math.min(3,a+d),Math.min(3,b+d),t];
 if(n[0]<c||n[k+1]<c)return [false,n];
 n[0]-=c;n[k+1]-=c;return [true,n];
}
function oracle(s,k,t,c){
 const n=s.slice();
 if(![0,1].includes(k)||t<s[3]||![1,2,3].includes(c))return [false,n];
 for(let i=s[3];i<t;i++){if(n[0]<4)n[0]++;if(n[1]<3)n[1]++;if(n[2]<3)n[2]++;}
 n[3]=t;
 if(n[0]<c||n[k+1]<c)return [false,n];
 for(let i=0;i<c;i++){n[0]--;n[k+1]--;}return [true,n];
}
let states=0,transitions=0,accepted=0,rejected=0,partialDebitWitnesses=0;
for(let g=0;g<=4;g++)for(let a=0;a<=3;a++)for(let b=0;b<=3;b++)for(let last=0;last<=3;last++){
 states++;
 for(let k=-1;k<=2;k++)for(let t=-1;t<=6;t++)for(let c=-1;c<=4;c++){
  const s=[g,a,b,last],actual=step(s,k,t,c);
  assert.deepEqual(actual,oracle(s,k,t,c));assert.deepEqual(s,[g,a,b,last]);
  const [ok,n]=actual;transitions++;if(ok)accepted++;else rejected++;
  assert(n[0]>=0&&n[0]<=4&&n[1]>=0&&n[1]<=3&&n[2]>=0&&n[2]<=3);
  if(k>=0&&k<2&&t>=last&&c>=1&&c<=3&&!ok&&Math.min(4,g+t-last)>=c){partialDebitWitnesses++;assert.equal(n[0],Math.min(4,g+t-last));}
 }
}
let histories=0,steps=0;
const events=[];for(const k of [0,1])for(const t of [0,1,2])for(const c of [1,2,3])events.push([k,t,c]);
function walk(s,spent,depth){
 if(!depth){histories++;return;}
 for(const e of events){const [ok,n]=step(s,...e);assert.deepEqual([ok,n],oracle(s,...e));const total=spent+(ok?e[2]:0);assert(total<=4+n[3]);steps++;walk(n,total,depth-1);}
}
walk([4,3,3,0],0,4);assert(partialDebitWitnesses>0);assert.equal(histories,18**4);
console.log(JSON.stringify({states,transitions,accepted,rejected,partialDebitWitnesses,histories,steps}));
