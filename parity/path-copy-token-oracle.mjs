// Host oracle verifies exact fixture assertion inventories; not compiler execution.
import { readFileSync } from "node:fs";
const verify=function verify(files){
 const check=(x,m)=>{if(!x)throw Error(m)};
 const line=(name,a,v,code)=>`if ${name}(${a.join(",")}) != ${v} then return ${code}; fi`;
 const encode=v=>v.reduce((n,x)=>n*10+x,0);
 const expected={};let histories=0,tokenCases=0,changed=0;
 for(let part=0;part<2;part++){
  let path=`path-copy-${part+1}.atto`,lines=[];
  for(let i=part*2;i<part*2+2;i++)for(let j=0;j<4;j++)for(let x=0;x<3;x++)for(let y=0;y<3;y++){
   let zero=[0,0,0,0],first=zero.slice();first[i]=x;
   let n=Number(x!==0),root=n,refs=[0,0];if(n)refs[Math.floor(i/2)]=1;
   let second=first.slice();second[j]=y;let diff=first[j]!==y;
   lines.push(line("value_after",[...zero,i,x],encode(first),1),line("value_after",[...first,j,y],encode(second),2),line("root_after",[root,n,j,first[j],y],diff?n+1:root,3));
   if(diff){let after=refs.slice();after[Math.floor(j/2)]=n+1;lines.push(line("refs_after",[...refs,j,n+1],encode(after),4));changed++}
   histories++;
  }
  lines.push(line("root_after",[8,8,0,2,2],8,5),line("root_after",[8,8,0,2,1],-1,6),line("root_after",[9,8,0,2,2],-1,7),line("root_after",[0,0,4,2,2],-1,8));expected[path]=lines;
  let tokens=[];for(let b=part*2;b<part*2+2;b++)for(let d=-1;d<=4;d++)for(let c=0;c<=4;c++){
   let valid=d>=0&&c>=1&&c<=3,refill=valid?Math.min(3,b+d):b,admit=valid&&refill>=c;
   tokens.push(line("admit",[b,d,c],Number(admit),1),line("next_balance",[b,d,c],refill-(admit?c:0),2));tokenCases++;
  }expected[`token-bucket-${part+1}.atto`]=tokens;
 }
 let assertions=0;
 for(const [path,want] of Object.entries(expected)){
  let src=files[path];check(typeof src==="string",`missing ${path}`);
  let parts=src.split("pub fnc main(): int {");check(parts.length===2,`main ${path}`);
  let actual=parts[1].trim().split("\n").map(x=>x.trim());check(actual.pop()==="}"&&actual.pop()==="return 42;",`exit ${path}`);
  check(actual.length===want.length,`inventory ${path}: ${actual.length}/${want.length}`);
  const a=actual.slice().sort(),b=want.slice().sort();
  for(let i=0;i<b.length;i++)check(a[i]===b[i],`oracle ${path}: ${a[i]} != ${b[i]}`);
  assertions+=a.length;
 }
 check(histories===144&&tokenCases===120&&assertions===776,"inventory");
 return {histories,tokenCases,changed,assertions};
};
const paths=["path-copy-1.atto","path-copy-2.atto","token-bucket-1.atto","token-bucket-2.atto"];
const files=Object.fromEntries(paths.map(p=>[p,readFileSync(new URL(p,import.meta.url),"utf8")]));
const result=verify(files);
let rejected=0;
for(const p of paths){const changed={...files,[p]:files[p].replace(/( != )(-?\d+)( then return )/,(_,a,b,c)=>a+(Number(b)+1)+c)};try{verify(changed)}catch(e){rejected++}}
if(rejected!==paths.length)throw Error("fixture mutation control failed");
console.log(JSON.stringify({...result,fixtureMutationControls:rejected}));
