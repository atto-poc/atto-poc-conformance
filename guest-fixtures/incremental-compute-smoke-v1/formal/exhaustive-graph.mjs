// Independent bounded host model; not an Atto guest or an implementation refinement proof.
const stats = (function verify(){
  function check(c,m){if(!c)throw Error(m)}
  const edges=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)edges.push([i,j]);
  function graph(mask){let a=Array.from({length:4},()=>Array(4).fill(false));edges.forEach(([i,j],k)=>a[i][j]=!!(mask&(1<<k)));return a}
  function closure(a){let r=a.map(v=>v.slice());for(let k=0;k<4;k++)for(let i=0;i<4;i++)for(let j=0;j<4;j++)r[i][j]=r[i][j]||(r[i][k]&&r[k][j]);return r}
  function reaches(a,i,j){if(i===j||a[i][j])return true;for(let k=0;k<4;k++){if(a[i][k]&&a[k][j])return true;for(let l=0;l<4;l++)if(a[i][k]&&a[k][l]&&a[l][j])return true;}return false}
  function order(a){let done=new Set(),out=[];for(let step=0;step<4;step++){let n=[0,1,2,3].find(i=>!done.has(i)&&a.every((row,j)=>!row[i]||done.has(j)));if(n===undefined)return null;out.push(n);done.add(n)}return out}
  function full(a,b){let memo=new Map();function go(i){if(memo.has(i))return memo.get(i);let v=b[i];for(let j=0;j<4;j++)if(a[j][i])v+=go(j);memo.set(i,v);return v}return b.map((_,i)=>go(i))}
  const stats={graphs:0,dags:0,edgeAdmission:0,reachability:0,cacheUpdates:0,topologicalOrders:0,negativeWitnesses:0};
  for(let mask=0;mask<4096;mask++){stats.graphs++;let a=graph(mask),r=closure(a);if(r.some((row,i)=>row[i]))continue;stats.dags++;let o=order(a);check(o&&o.length===4,"missing topological order");for(let i=0;i<4;i++)for(let j=0;j<4;j++){if(a[i][j])check(o.indexOf(i)<o.indexOf(j),"topological ordering");check(reaches(a,i,j)===(i===j||r[i][j]),"reachability");stats.reachability++;let b=a.map(row=>row.slice());b[i][j]=true;let expected=!closure(b).some((row,n)=>row[n]);check(!reaches(a,j,i)===expected,"cycle admission");stats.edgeAdmission++;if(i!==j&&!a[j][i]&&!expected)stats.negativeWitnesses++}
    stats.topologicalOrders++;for(let c=0;c<4;c++)for(let value of [-100,0,100]){let base=[1,-2,3,-4],next=base.slice();next[c]=value;let actual=full(a,base);for(let n of o)if(reaches(a,c,n)){actual[n]=next[n];for(let p=0;p<4;p++)if(a[p][n])actual[n]+=actual[p]}check(actual.every((v,i)=>v===full(a,next)[i]),"selective recomputation");stats.cacheUpdates++}
  }
  check(stats.dags===543,"DAG count");check(stats.negativeWitnesses>0,"nontransitive negative control");return stats
})();
console.log(JSON.stringify(stats));
