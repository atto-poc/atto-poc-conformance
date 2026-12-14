import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
const m=JSON.parse(readFileSync('parity/distributed-corpus/manifest.json','utf8'));
assert.equal(m.length,7);
mkdirSync('probes',{recursive:true});
for(const e of m){
  const bytes=readFileSync(e.path);
  assert.equal(createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex'),e.sha);
  const [header,body,...rest]=bytes.toString('utf8').split('pub fnc main(): int {\n');
  assert.equal(rest.length,0);
  assert.ok(body.endsWith('  return 42;\n}\n'));
  const lines=body.slice(0,-'  return 42;\n}\n'.length).trimEnd().split('\n');
  assert.equal(lines.length,e.assertions);
  const unique=new Map();
  for(const line of lines){
    const match=/^  if (\w+)\(([-0-9,]+)\) != (-?[0-9]+) then return ([12]); fi$/.exec(line);
    assert.ok(match);
    const args=match[2].split(',');
    const key=[match[1],args[match[1]==='gate'?0:2],match[3]].join(':');
    if(!unique.has(key))unique.set(key,line);
  }
  // A single original assertion: preserve helper body and selected input.
  const cases=[...unique.values()];
  const first=cases[0];
  const positive=cases.find(x=>/ != [1-9][0-9]* then/.test(x));
  assert.ok(positive,'missing nonzero expected');
  const render=checks=>header+'pub fnc main(): int {\n'+checks.join('\n')+'\n  return 42;\n}\n';
  writeFileSync('probes/'+e.n+'.atto',render([first,positive]));
  const altered=positive.replace(/ != (-?[0-9]+) then/,(_,x)=>' != '+String(Number(x)+1)+' then');
  writeFileSync('probes/'+e.n+'.mut',render([first,altered]));
  console.log(e.n+' '+JSON.stringify([first,positive]));
}
