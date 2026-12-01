import assert from "node:assert/strict";
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from "node:fs";
import {join,resolve} from "node:path";
import {tmpdir} from "node:os";
import {spawnSync} from "node:child_process";
import {pathToFileURL} from "node:url";
const [target,compiler]=process.argv.slice(2);
const corpus=[["2+3*4","14"],["(2+3)*4","20"],["(8-3)*5+2","27"],["100-(3+2)-19","76"],["3*4-2*5-7","-5"],["0-0","0"],["(-7)*6","-42"],["9223372036854775807-1","9223372036854775806"],["-9223372036854775808","-9223372036854775808"],["(100-20)+20","100"],["(20+1)-1","20"],["(7-3)*(9-2)","28"]];
const dir=mkdtempSync(join(tmpdir(),"atto-arithmetic-"));
const invoke=(cmd,args)=>{const r=spawnSync(cmd,args,{encoding:"utf8",timeout:30000,maxBuffer:1048576});assert.equal(r.error,undefined);return r;};
function success(cmd,args){const r=invoke(cmd,args);assert.equal(r.status,0,r.stderr);return r.stdout;}
const src=expr=>"pub fnc main(): int { return "+expr+"; }\n";
let compile;
if(target==="js")({compileAttoScalarV1:compile}=await import(pathToFileURL(join(compiler,"src/atto-scalar-v1.mjs")).href));
try{
 for(const [i,[expr,want]] of corpus.entries()){
   const source=src(expr),file=join(dir,i+".atto");
   writeFileSync(file,source);
   let got;
   if(target==="js"){
      const code=compile(source);
      got=String((await import("data:text/javascript;charset=utf-8,"+encodeURIComponent(code))).main());
   }else if(target==="cranelift"){
      got=success(join(compiler,"target/release/orescranelift"),["run",file]).trim();
   }else if(target==="forge"){
      const cpp=join(dir,i+".cpp"),exe=join(dir,i+".exe");
      success(join(compiler,"build/forge_scalar"),[file,"-o",cpp]);
      success("c++",["-std=c++20","-O2","-I",join(compiler,"include"),cpp,"-o",exe]);
      got=success(exe,[]).trim();
   }else throw Error("unknown target");
   assert.equal(got,want,expr);
   console.log("PASS "+target+" "+i+" result="+got);
 }
 const invalid=src("missing_symbol"),file=join(dir,"invalid.atto");
 writeFileSync(file,invalid);
 if(target==="js")assert.throws(()=>compile(invalid));
 else{
   const cmd=target==="forge"?join(compiler,"build/forge_scalar"):join(compiler,"target/release/orescranelift");
   const args=target==="forge"?["--check",file]:["run",file];
   const r=invoke(cmd,args);assert.ok(Number.isInteger(r.status)&&r.status!==0);assert.ok(r.stderr.trim());
 }
 console.log("PASS "+target+" negative admission; "+corpus.length+" arithmetic guests");
}finally{rmSync(dir,{recursive:true,force:true});}
