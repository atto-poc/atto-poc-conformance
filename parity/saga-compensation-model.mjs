// Independent finite table reference, bounded host verification only.
const stats = (function verifySaga(){
  const map=[[1,0,0,6,0,0],[1,2,1,5,1,1],[2,2,3,4,2,2],[3,3,3,3,3,3],[4,4,4,4,5,4],[5,5,5,5,5,6],[6,6,6,6,6,6]];
  function impl(p,o){if(p===0){if(o===0)return 1;if(o===3)return 6}if(p===1){if(o===1)return 2;if(o===3)return 5}if(p===2){if(o===2)return 3;if(o===3)return 4}if(p===4&&o===4)return 5;if(p===5&&o===5)return 6;return p}
  const oracle=(p,o)=>o>=0&&o<6?map[p][o]:p;
  const paid=p=>[2,3,4].includes(p), stock=p=>[1,2,3,4,5].includes(p);
  let transitions=0,histories=0,negative=0,individual=0;
  for(let p=0;p<7;p++)for(let o=-1;o<=6;o++){if(impl(p,o)!==oracle(p,o))throw Error("oracle mismatch");individual++}
  function explore(p,q,depth){
    if(depth===6){histories++;return}
    for(let o=-1;o<=6;o++){let n=impl(p,o),r=oracle(q,o);
      if(n!==r||n<0||n>6||(paid(n)&&!stock(n))||impl(n,o)!==n||([3,6].includes(p)&&n!==p)|| (p===4&&o===5&&n!==p))throw Error("invariant");
      if(p===4&&o===5)negative++;
      transitions++;explore(n,r,depth+1);
    }
  }
  explore(0,0,0);
  if(histories!==262144||negative===0||individual!==56)throw Error("coverage");
  return {individual,histories,transitions,releaseBeforeRefundWitnesses:negative}
})();
console.log(JSON.stringify(stats));
