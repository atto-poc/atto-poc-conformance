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
const run=async source=>{
  writeFileSync(file,source);
  const r=spawnSync(compiler,['run',file],{encoding:'utf8',timeout:30000,maxBuffer:1048576});
  assert.equal(r.status,0,r.stderr);return r.stdout.trim();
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
  console.log('PASS sharded '+fixture.n+' '+checks.length+' assertions, mismatch control passed');
}
assert.equal(assertions,2353);
await assert.rejects(()=>run('pub fnc main(): int { return missing_symbol; }'));
rmSync(work,{recursive:true,force:true});
console.log(JSON.stringify({assertions,shards,fixtures:manifest.length,mutationControls:manifest.length}));
