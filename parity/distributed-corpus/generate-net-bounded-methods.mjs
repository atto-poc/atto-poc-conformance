import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
const manifest=JSON.parse(readFileSync('parity/distributed-corpus/manifest.json','utf8'));
assert.equal(manifest.length,7);
mkdirSync('probes',{recursive:true});
let total=0,methods=0;
for(const f of manifest){
  const bytes=readFileSync(f.path);
  assert.equal(createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),f.sha);
  const parts=bytes.toString('utf8').split('pub fnc main(): int {\n');
  assert.equal(parts.length,2);
  assert.ok(!parts[0].includes('parity_chunk_'));
  const end='  return 42;\n}\n';
  assert.ok(parts[1].endsWith(end));
  const checks=parts[1].slice(0,-end.length).trimEnd().split('\n');
  assert.equal(checks.length,f.assertions);
  for(const line of checks)assert.match(line,/^  if [A-Za-z_][A-Za-z_0-9]*\([-0-9,]+\) != -?[0-9]+ then return [12]; fi$/);
  const render=rows=>{
    let code=parts[0],main='pub fnc main(): int {\n';
    for(let i=0;i<rows.length;i+=24){
      const name='parity_chunk_'+i;
      code+='pub fnc '+name+'(): int {\n'+rows.slice(i,i+24).join('\n')+'\n'+end;
      main+='  if '+name+'() != 42 then return 1; fi\n';
    }
    return code+main+end;
  };
  writeFileSync('probes/'+f.n+'.atto',render(checks));
  const altered=[...checks];
  altered[altered.length-1]=altered.at(-1).replace(/ != (-?[0-9]+) then/,(_,v)=>' != '+String(Number(v)+1)+' then');
  assert.notEqual(altered.at(-1),checks.at(-1));
  writeFileSync('probes/'+f.n+'.mut',render(altered));
  total+=checks.length;methods+=Math.ceil(checks.length/24);
  console.log('inventory '+f.n+' '+checks.length+' assertions '+Math.ceil(checks.length/24)+' bounded methods');
}
assert.equal(total,2353);
console.log(JSON.stringify({assertions:total,methods,fixtures:manifest.length}));
