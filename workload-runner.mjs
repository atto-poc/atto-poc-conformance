import { spawnSync } from 'node:child_process';
import { readFileSync, realpathSync, statSync } from 'node:fs';
import { resolve, isAbsolute } from 'node:path';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const sha = x => typeof x === 'string' && /^[0-9a-f]{40}$/.test(x) && !/^0+$/.test(x);
const digest = x => createHash('sha256').update(x).digest('hex');
const keys = (o, k) => o && typeof o === 'object' && !Array.isArray(o) && Object.keys(o).length === k.length && k.every(x => Object.hasOwn(o, x));
function requireThat(ok, why) { if (!ok) throw Error(why); }
export function loadRegistry(raw) {
  requireThat(typeof raw === 'string' && raw.length <= 262144, 'registry size');
  const r = JSON.parse(raw);
  requireThat(keys(r, ['version','workloads']) && r.version === 1 && Array.isArray(r.workloads) && r.workloads.length <= 1000, 'registry schema');
  const seen = new Set();
  for (const w of r.workloads) {
    requireThat(keys(w, ['id','repository','commit','packageBlob','entryBlob','entry','referenceCompiler','stdout','exitCode','status']), 'workload schema');
    requireThat(typeof w.id === 'string' && /^[a-z0-9-]{1,80}$/.test(w.id) && !seen.has(w.id), 'workload identity');
    seen.add(w.id);
    requireThat(typeof w.repository === 'string' && /^atto-poc\/atto-[a-z0-9-]+\.atto$/.test(w.repository), 'repository');
    requireThat([w.commit,w.packageBlob,w.entryBlob].every(sha) && w.entry === 'src/main.atto', 'source pins');
    requireThat(keys(w.referenceCompiler,['repository','commit']) && w.referenceCompiler.repository === 'atto-lang/atto-source.java' && sha(w.referenceCompiler.commit), 'compiler pin');
    requireThat(typeof w.stdout === 'string' && w.stdout.length <= 65536 && w.exitCode === 0 && w.status === 'NOT_EXECUTED', 'oracle/status');
  }
  return r.workloads;
}
function git(root, ...args) {
  const p = spawnSync('git', ['-C',root,...args], {encoding:'utf8',timeout:10000,maxBuffer:1048576});
  requireThat(!p.error && p.status === 0, 'git '+args[0]);
  return p.stdout.trim();
}
function checkout(dir, commit, cleanAll) {
  const root = realpathSync(dir);
  requireThat(realpathSync(git(root,'rev-parse','--show-toplevel')) === root, 'checkout root');
  requireThat(git(root,'rev-parse','HEAD') === commit, 'checkout commit mismatch');
  const opts = ['status','--porcelain=v1','--untracked-files=all'];
  if (cleanAll) opts.push('--ignored');
  requireThat(git(root,...opts) === '', 'dirty checkout');
  return {root,tree:git(root,'rev-parse','HEAD^{tree}')};
}
function pin(root, path, hash) {
  const f = resolve(root,path);
  requireThat(realpathSync(f) === f && statSync(f).isFile(), 'fixture path');
  requireThat(git(root,'rev-parse','HEAD:'+path) === hash && git(root,'hash-object','--no-filters',f) === hash, 'fixture blob mismatch');
}
export function runLocal(w, {pocDir,compilerDir,launcher,timeout=30000}) {
  let source, compiler, command;
  try {
    loadRegistry(JSON.stringify({version:1,workloads:[w]}));
    requireThat(Number.isSafeInteger(timeout) && timeout > 0 && timeout <= 120000, 'timeout');
    requireThat(typeof launcher === 'string' && isAbsolute(launcher) && statSync(launcher).isFile(), 'absolute launcher required');
    source = checkout(pocDir,w.commit,true);
    compiler = checkout(compilerDir,w.referenceCompiler.commit,false);
    pin(source.root,'.atto.pkg.toml',w.packageBlob);
    pin(source.root,w.entry,w.entryBlob);
    command = realpathSync(launcher);
  } catch(e) { return {status:'NOT_EXECUTED',reason:e.message}; }
  const result = spawnSync(command,[],{cwd:source.root,timeout,maxBuffer:1048576,encoding:null,shell:false});
  const identity = {workload:w.id,pocCommit:w.commit,pocTree:source.tree,compilerCommit:w.referenceCompiler.commit,compilerTree:compiler.tree,launcher:command};
  if (result.error || result.signal || result.status === null) return {...identity,status:'LOCAL_INCOMPLETE',reason:result.error?.code ?? result.signal ?? 'no exit'};
  try {
    checkout(pocDir,w.commit,true); checkout(compilerDir,w.referenceCompiler.commit,false);
    pin(source.root,'.atto.pkg.toml',w.packageBlob); pin(source.root,w.entry,w.entryBlob);
  } catch(e) { return {...identity,status:'LOCAL_INCOMPLETE',reason:e.message}; }
  const expected = Buffer.from(w.stdout,'utf8');
  return {...identity,status:result.status === w.exitCode && result.stdout.equals(expected) ? 'CANDIDATE_PASS':'CANDIDATE_FAIL',exitCode:result.status,stdoutSha256:digest(result.stdout),stderrSha256:digest(result.stderr),expectedSha256:digest(expected)};
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const [registry,id,pocDir,compilerDir,launcher] = process.argv.slice(2);
    requireThat(process.argv.length === 7,'usage: node workload-runner.mjs registry.json workload-id poc-checkout compiler-checkout /absolute/launcher');
    const w = loadRegistry(readFileSync(registry,'utf8')).find(x=>x.id===id);
    requireThat(w,'unknown workload');
    const result = runLocal(w,{pocDir,compilerDir,launcher});
    console.log(JSON.stringify(result));
    process.exitCode = result.status === 'CANDIDATE_PASS' ? 0 : 1;
  } catch(e) { console.error(e.message); process.exitCode=1; }
}
