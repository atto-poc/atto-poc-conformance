import assert from "node:assert/strict";
import {mkdtempSync,writeFileSync,rmSync,existsSync} from "node:fs";
import {join} from "node:path";
import {tmpdir} from "node:os";
import {spawnSync} from "node:child_process";
import {pathToFileURL} from "node:url";

// Small independent guest probes. NOT a replacement for full ticket-admission source.
const low=-(1n<<63n),high=(1n<<63n)-1n;
const values=[[0n,low],[0n,high],[high,high],[high,high-1n],[low,low],[low,0n]];
const cases=values.map(([prior,tick],i)=>({
  id:"signed-order-"+i,
  source:"pub fnc gate(int prior,int tick): int { if tick < prior then return 1; fi return 42; }\npub fnc main(): int { return gate("+prior+","+tick+"); }\n",
  expected:tick<prior?"1":"42"
}));
assert.deepEqual(cases.map(c=>c.expected),["1","42","42","1","42","42"]);
assert.equal(new Set(cases.map(c=>c.source)).size,6);
const [backend,compiler]=process.argv.slice(2);
if(backend==="oracle") {
  console.log("PASS six signed-i64 boundary oracle cases; compiler NOT_EXECUTED");
} else {
  assert.ok(["js","forge","cranelift"].includes(backend),"unknown backend");
  assert.ok(compiler);
  const dir=mkdtempSync(join(tmpdir(),"atto-i64-guard-"));
  const invoke=(cmd,args)=>{const p=spawnSync(cmd,args,{encoding:"utf8",timeout:30000,maxBuffer:1048576});assert.ifError(p.error);assert.ok(Number.isInteger(p.status));return p;};
  const success=(cmd,args)=>{const p=invoke(cmd,args);assert.equal(p.status,0,p.stderr);return p.stdout.trim();};
  const compile=backend==="js"?(await import(pathToFileURL(join(compiler,"src/atto-scalar-v1.mjs")).href)).compileAttoScalarV1:null;
  try {
    let failures=0;
    for(const c of cases){
      try {
        const file=join(dir,c.id+".atto");writeFileSync(file,c.source);
        let got;
        if(backend==="js"){
          const code=compile(c.source);
          got=String((await import("data:text/javascript;charset=utf-8,"+encodeURIComponent(code))).main());
        }else if(backend==="cranelift"){
          got=success(join(compiler,"target/release/orescranelift"),["run",file]);
        }else{
          const cpp=join(dir,c.id+".cpp"),exe=join(dir,c.id+".exe");
          success(join(compiler,"build/forge_scalar"),[file,"-o",cpp]);
          success("c++",["-std=c++20","-O2","-I",join(compiler,"include"),cpp,"-o",exe]);
          got=success(exe,[]);
        }
        assert.equal(got,c.expected,c.id);
        console.log("PASS "+backend+" "+c.id+" result="+got);
      }catch(e){failures++;console.error("FAIL "+backend+" "+c.id+": "+String(e.message||e));}
    }
    const bad="pub fnc main(): int { return missing_symbol; }\n";
    const file=join(dir,"invalid.atto");writeFileSync(file,bad);
    if(backend==="js")assert.throws(()=>compile(bad));
    else{
      const cpp=join(dir,"invalid.cpp");
      const p=backend==="forge"?invoke(join(compiler,"build/forge_scalar"),[file,"-o",cpp]):invoke(join(compiler,"target/release/orescranelift"),["run",file]);
      assert.notEqual(p.status,0);assert.ok(p.stderr.trim());assert.equal(existsSync(cpp),false);
    }
    console.log("PASS "+backend+" negative source admission");
    assert.equal(failures,0,"signed-i64 probe failures");
  }finally{rmSync(dir,{recursive:true,force:true});}
}
