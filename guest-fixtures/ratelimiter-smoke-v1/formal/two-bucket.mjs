// Bounded host model, not compiler refinement.
const stats=(function verify(){
 const initial=[3,0,0,3,0,0], events=[];
 for(let k=-1;k<=2;k++)for(let t=-1;t<=4;t++)for(let c=0;c<=4;c++)events.push([k,t,c]);
 const key=s=>s.join(",");
 function step(s,e,mut=0){let [k,t,c]=e;if(k!==0&&k!==1)return [s,false];let j=k*3,[balance,last,spent]=s.slice(j,j+3);
 if(t<last||c<1||c>3)return [s,false];let room=3-balance,delta=t-last;let refilled=delta>=room?3:balance+delta;let allow=c<=refilled;let n=s.slice();n[j]=refilled-(allow?c:0);n[j+1]=t;n[j+2]=spent+(allow?c:0);if(mut===1)n[3-j]=n[j];return [n,allow]}
 function oracle(s,e){let [k,t,c]=e;if(k<0||k>1)return [s,false];let j=k*3;if(t<s[j+1]||c<=0||c>3)return [s,false];let b=Math.min(3,s[j]+t-s[j+1]),a=b>=c;return [[...s.slice(0,j),b-(a?c:0),t,s[j+2]+(a?c:0),...s.slice(j+3)],a]}
 let seen=new Set([key(initial)]),q=[initial],edges=0,accepted=0,invalid=0,mutations=0;
 function ck(x,m){if(!x)throw Error(m)}
 for(let i=0;i<q.length;i++)for(let e of events){let s=q[i], [n,a]=step(s,e),[o,b]=oracle(s,e);edges++;ck(a===b&&key(n)===key(o),"oracle mismatch");if(a)accepted++;let [k,t,c]=e;if(k<0||k>1||t<s[k*3+1]||c<1||c>3){invalid++;ck(n===s&&!a,"invalid mutation")}else{let j=(1-k)*3;ck(key(n.slice(j,j+3))===key(s.slice(j,j+3)),"cross-key mutation")}
 for(let j of [0,3])ck(n[j]>=0&&n[j]<=3&&n[j+2]<=3+n[j+1],"budget bound");
 if(key(step(s,e,1)[0])!==key(n))mutations++;
 if(!seen.has(key(n))){seen.add(key(n));q.push(n)}}
 ck(mutations>0,"mutation coverage");return {states:q.length,edges,accepted,invalid,mutations}
})();
console.log(JSON.stringify(stats));
