// Sharded scalar admission is distinct from full-file source admission.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const compiler=resolve(process.argv[2]);
const {compileAttoScalarV1:compile}=await import(pathToFileURL(resolve(compiler,'src/atto-scalar-v1.mjs')).href);
const manifest=JSON.parse(readFileSync('parity/distributed-corpus/manifest.json','utf8'));
assert.equal(manifest.length,7);
const run=async source=>{
  const generated=compile(source);
  const mod=await import('data:text/javascript;charset=utf-8,'+encodeURIComponent(generated));
  return String(mod.main());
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
  for(let i=0;i<checks.length;i+=24){
    const chunk=checks.slice(i,i+24);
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
assert.throws(()=>compile('pub fnc main(): int { return missing_symbol; }'));
console.log(JSON.stringify({assertions,shards,fixtures:manifest.length,mutationControls:manifest.length}));
