import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {loadRegistry,runLocal} from './workload-runner.mjs';
const git=(d,...a)=>execFileSync('git',['-C',d,...a],{encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
function init(d) { mkdirSync(d); git(d,'init','-q'); git(d,'config','user.email','test@example.invalid');git(d,'config','user.name','Fixture'); }
function commit(d) {git(d,'add','.');git(d,'commit','-qm','fixture');return git(d,'rev-parse','HEAD');}
function fixture(t) {
  const root=mkdtempSync(join(tmpdir(),'poc-runner-')); t.after(()=>rmSync(root,{recursive:true,force:true}));
  const pocDir=join(root,'poc'),compilerDir=join(root,'compiler'),launcher=join(root,'launcher');
  init(pocDir);init(compilerDir);mkdirSync(join(pocDir,'src'));writeFileSync(join(pocDir,'.atto.pkg.toml'),'fixture\n');writeFileSync(join(pocDir,'src/main.atto'),'fixture\n');writeFileSync(join(compilerDir,'README'),'compiler placeholder\n');
  const w={id:'test-smoke-v1',repository:'atto-poc/atto-test.atto',commit:commit(pocDir),packageBlob:git(pocDir,'rev-parse','HEAD:.atto.pkg.toml'),entryBlob:git(pocDir,'rev-parse','HEAD:src/main.atto'),entry:'src/main.atto',referenceCompiler:{repository:'atto-lang/atto-source.java',commit:commit(compilerDir)},stdout:'PASS test\n',exitCode:0,status:'NOT_EXECUTED'};
  writeFileSync(launcher,"#!/bin/sh\nprintf 'PASS test\\n'\n",{mode:0o755});
  return {w,pocDir,compilerDir,launcher};
}
const run=(f,opts={})=>runLocal(f.w,{...f,...opts});
test('exact match remains a candidate, not authenticated guest evidence',t=>{const f=fixture(t);const r=run(f);assert.equal(r.status,'CANDIDATE_PASS');assert.equal(r.stdoutSha256,r.expectedSha256);assert.equal(r.pocCommit,f.w.commit);});
test('stdout mismatch fails',t=>{const f=fixture(t);f.w.stdout='different\n';assert.equal(run(f).status,'CANDIDATE_FAIL');});
test('nonzero exit fails',t=>{const f=fixture(t);writeFileSync(f.launcher,'#!/bin/sh\nexit 2\n');assert.equal(run(f).status,'CANDIDATE_FAIL');});
test('stale commit rejected',t=>{const f=fixture(t);f.w.commit='a'.repeat(40);assert.equal(run(f).status,'NOT_EXECUTED');});
test('compiler commit mismatch rejected',t=>{const f=fixture(t);f.w.referenceCompiler.commit='b'.repeat(40);assert.equal(run(f).status,'NOT_EXECUTED');});
test('entry blob mismatch rejected',t=>{const f=fixture(t);f.w.entryBlob='a'.repeat(40);assert.equal(run(f).status,'NOT_EXECUTED');});
test('dirty source rejected',t=>{const f=fixture(t);writeFileSync(join(f.pocDir,'src/main.atto'),'changed');assert.equal(run(f).status,'NOT_EXECUTED');});
test('untracked source rejected',t=>{const f=fixture(t);writeFileSync(join(f.pocDir,'extra'),'changed');assert.equal(run(f).status,'NOT_EXECUTED');});
test('relative launcher rejected',t=>{const f=fixture(t);assert.equal(run(f,{launcher:'launcher'}).status,'NOT_EXECUTED');});
test('invalid manifest and duplicate IDs rejected',t=>{const f=fixture(t);assert.throws(()=>loadRegistry(JSON.stringify({version:1,workloads:[f.w,f.w]})));assert.throws(()=>loadRegistry(JSON.stringify({version:1,workloads:[{...f.w,status:'EXECUTED_PASS'}]})));});
test('timeout is incomplete, not pass',t=>{const f=fixture(t);writeFileSync(f.launcher,'#!/bin/sh\nwhile :; do :; done\n');assert.equal(run(f,{timeout:20}).status,'LOCAL_INCOMPLETE');});
test('launcher mutates fixture: incomplete',t=>{const f=fixture(t);writeFileSync(f.launcher,"#!/bin/sh\nprintf 'changed' > src/main.atto\nprintf 'PASS test\\n'\n");assert.equal(run(f).status,'LOCAL_INCOMPLETE');});
