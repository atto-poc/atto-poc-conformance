import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,rmSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const [backend,root]=process.argv.slice(2), compiler=resolve(root);
assert.ok(['js','forge','cranelift'].includes(backend));
const work=mkdtempSync(resolve(tmpdir(),'atto-diff-'));
const file=resolve(work,'probe.atto'),cpp=resolve(work,'probe.cpp'),exe=resolve(work,'probe');
const compile=backend==='js'?(await import(pathToFileURL(resolve(compiler,'src/atto-scalar-v1.mjs')).href)).compileAttoScalarV1:null;
const invoke=(cmd,args)=>{const p=spawnSync(cmd,args,{encoding:'utf8',timeout:30000,maxBuffer:4<<20});assert.ifError(p.error);return p;};
const ok=(cmd,args)=>{const p=invoke(cmd,args);assert.equal(p.status,0,p.stderr);return p.stdout.trim();};
async function run(src){
 if(backend==='js')return String((await import('data:text/javascript;charset=utf-8,'+encodeURIComponent(compile(src)))).main());
 writeFileSync(file,src);rmSync(cpp,{force:true});rmSync(exe,{force:true});
 if(backend==='cranelift')return ok(resolve(compiler,'target/release/orescranelift'),['run',file]);
 ok(resolve(compiler,'build/forge_scalar'),[file,'-o',cpp]);
 ok('c++',['-std=c++20','-O2','-I',resolve(compiler,'include'),cpp,'-o',exe]);
 return ok(exe,[]);
}
// Deterministic xorshift32; all signed values and expected arithmetic use BigInt.
let seed=0x62a9e17b;
function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}
const min=-(1n<<63n),max=(1n<<63n)-1n;
const vals=[min,min+1n,-100n,-1n,0n,1n,100n,max-1n,max];
let count=0,positive=0,negative=0;
try{
 for(let i=0;i<96;i++){
  const a=vals[rnd()%vals.length],b=vals[rnd()%vals.length],c=vals[rnd()%vals.length];
  const mode=i%4;
  const [guard,expected]=mode===0?['a < b && b <= c',a<b&&b<=c]:
   mode===1?['a == b || b > c',a===b||b>c]:
   mode===2?['a != b && b >= c',a!==b&&b>=c]:
   ['a <= b || a == c',a<=b||a===c];
  const src='pub fnc gate(int a,int b,int c): int { if '+guard+' then return 17; fi return 29; }\npub fnc main(): int { return gate('+a+','+b+','+c+'); }\n';
  assert.equal(await run(src),expected?'17':'29','vector '+i+' '+[a,b,c,mode]);
  if(expected)positive++;else negative++;
  count++;
 }
 assert.equal(count,96);assert.ok(positive>0&&negative>0);
 const bad='pub fnc main(): int { return missing_symbol; }';
 if(backend==='js')assert.throws(()=>compile(bad));
 else{writeFileSync(file,bad);rmSync(cpp,{force:true});const p=backend==='forge'?invoke(resolve(compiler,'build/forge_scalar'),[file,'-o',cpp]):invoke(resolve(compiler,'target/release/orescranelift'),['run',file]);assert.ok(p.status>0&&p.status<126&&p.stderr.length);assert.ok(!existsSync(cpp));}
 console.log(JSON.stringify({backend,count,positive,negative,seed:'62a9e17b',invalidRejected:true}));
}finally{rmSync(work,{recursive:true,force:true});}
