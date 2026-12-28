import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
const compiler=resolve(process.argv[2]), work=mkdtempSync(resolve(tmpdir(),'forge-full-'));
const file=resolve(work,'probe.atto'),cpp=resolve(work,'probe.cpp'),exe=resolve(work,'probe');
const manifest=JSON.parse(readFileSync('parity/distributed-corpus/manifest.json','utf8'));
assert.equal(manifest.length,7);
const run=(cmd,args)=>{const r=spawnSync(cmd,args,{encoding:'utf8',timeout:30000,maxBuffer:4<<20});assert.equal(r.error,undefined);return r;};
const ok=(cmd,args)=>{const r=run(cmd,args);assert.equal(r.status,0,r.stderr);return r.stdout.trim();};
let assertions=0,shards=0,mutations=0,splits=0;
try{
 for(const f of manifest){
  const bytes=readFileSync(f.path);
  assert.equal(createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),f.sha);
  const [header,body,...rest]=bytes.toString('utf8').split('pub fnc main(): int {\n');
  assert.equal(rest.length,0);
  const end='  return 42;\n}\n';
  assert.ok(body.endsWith(end));
  const rows=body.slice(0,-end.length).trimEnd().split('\n');
  assert.equal(rows.length,f.assertions);
  for(const row of rows)assert.match(row,/^  if [A-Za-z_][A-Za-z_0-9]*\([-0-9,]+\) != -?[0-9]+ then return [12]; fi$/);
  function evaluate(chunk,expected,splitAllowed){
   writeFileSync(file,header+'pub fnc main(): int {\n'+chunk.join('\n')+'\n'+end);
   rmSync(cpp,{force:true});rmSync(exe,{force:true});
   const r=run(resolve(compiler,'build/forge_scalar'),[file,'-o',cpp]);
   if(r.status!==0&&splitAllowed&&chunk.length>1&&/E_PARSE_(NODES|DEPTH|TOKENS)\b|E_SOURCE_LIMIT\b/.test(r.stderr)){
    const mid=Math.floor(chunk.length/2);splits++;
    evaluate(chunk.slice(0,mid),expected,true);evaluate(chunk.slice(mid),expected,true);return;
   }
   assert.equal(r.status,0,f.n+': '+r.stderr);
   ok('c++',['-std=c++20','-O2','-I',resolve(compiler,'include'),cpp,'-o',exe]);
   assert.equal(ok(exe,[]),expected,f.n);
   if(splitAllowed){shards++;assertions+=chunk.length;}else mutations++;
  }
  for(let i=0;i<rows.length;i+=8)evaluate(rows.slice(i,i+8),'42',true);
  const first=rows[0],altered=first.replace(/ != (-?[0-9]+) then/,(_,v)=>' != '+String(Number(v)+1)+' then');
  assert.notEqual(altered,first);
  evaluate([altered],first.match(/return ([12]); fi$/)[1],false);
  console.log('PASS native Forge '+f.n+' assertions='+rows.length);
 }
 assert.equal(assertions,2353);assert.equal(mutations,7);
 writeFileSync(file,'pub fnc main(): int { return missing_symbol; }');
 rmSync(cpp,{force:true});const bad=run(resolve(compiler,'build/forge_scalar'),[file,'-o',cpp]);assert.ok(bad.status>0&&bad.status<126&&bad.stderr.length);
 assert.throws(()=>readFileSync(cpp),{code:'ENOENT'});
 console.log(JSON.stringify({assertions,shards,mutations,splits,fixtures:manifest.length}));
}finally{rmSync(work,{recursive:true,force:true});}
