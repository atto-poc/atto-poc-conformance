// Sharded scalar admission is distinct from full-file source admission.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
const compiler=resolve(process.argv[2]);
const work=mkdtempSync(resolve(tmpdir(),'atto-cl-shards-'));
const file=resolve(work,'probe.atto');
const manifest=JSON.parse(readFileSync('parity/distributed-corpus/manifest.json','utf8'));
assert.equal(manifest.length,7);
const obj=resolve(work,'probe.o'), exe=resolve(work,'probe'), host=resolve(work,'host.c');
writeFileSync(host,'#include <stdint.h>\n#include <inttypes.h>\n#include <stdio.h>\nextern int32_t oreslang_scalar_entry(int64_t,int64_t,int64_t,int64_t,int64_t*);\nint main(void){int64_t out=0;int32_t rc=oreslang_scalar_entry(0,0,0,0,&out);if(rc!=0)return 1;printf("%" PRId64 "\\n",out);return 0;}\n');
const invoke=(cmd,args)=>{const r=spawnSync(cmd,args,{timeout:30000,maxBuffer:4<<20});assert.equal(r.error,undefined);assert.equal(r.status,0,String(r.stderr));return r.stdout;};
const run=async source=>{
  writeFileSync(file,source);
  const bytes=invoke(compiler,['emit-object',file]);
  assert.ok(bytes.length>64);
  assert.deepEqual([...bytes.subarray(0,4)],[127,69,76,70]);
  writeFileSync(obj,bytes);
  assert.match(String(invoke('readelf',['-h',obj])),/REL \(Relocatable file\)/);
  invoke('cc',['-std=c11','-Wall','-Wextra','-Werror',host,obj,'-o',exe]);
  return String(invoke(exe,[])).trim();
};
let assertions=0, shards=0;
for(const fixture of manifest){
  const bytes=readFileSync(fixture.path);
  assert.equal(createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),fixture.sha);
  const source=bytes.toString('utf8');
  const start='pub fnc main(): int {\n';
  const parts=source.split(start);
  assert.equal(parts.length,2);
  assert.ok(parts[1].endsWith('  return 42;\n}\n'));
  const body=parts[1].slice(0,-'  return 42;\n}\n'.length);
  const checks=body.trimEnd().split('\n');
  assert.equal(checks.length,fixture.assertions);
  for(const line of checks)assert.match(line,/^  if [A-Za-z_][A-Za-z_0-9]*\([-0-9,]+\) != -?[0-9]+ then return [12]; fi$/);
  const compose=lines=>parts[0]+start+lines.join('\n')+'\n  return 42;\n}\n';
  for(let i=0;i<checks.length;i+=8){
    const chunk=checks.slice(i,i+8);
    assert.equal(await run(compose(chunk)),'42',fixture.n+' '+i);
    shards++;assertions+=chunk.length;
  }
  const first=checks[0];
  const altered=first.replace(/ != (-?[0-9]+) then/,(_,v)=>' != '+String(Number(v)+1)+' then');
  assert.notEqual(altered,first);
  assert.equal(await run(compose([altered])),first.match(/return ([12]); fi$/)[1]);
  console.log('PASS native object sharded '+fixture.n+' '+checks.length+' assertions, mismatch control passed');
}
assert.equal(assertions,2353);
writeFileSync(file,'pub fnc main(): int { return missing_symbol; }');
const invalid=spawnSync(compiler,['emit-object',file],{timeout:30000,maxBuffer:1048576});
assert.equal(invalid.error,undefined);
assert.equal(invalid.status,1);
assert.equal(invalid.stdout.length,0);
assert.ok(invalid.stderr.length>0);
rmSync(work,{recursive:true,force:true});
console.log(JSON.stringify({assertions,shards,fixtures:manifest.length,mutationControls:manifest.length}));
