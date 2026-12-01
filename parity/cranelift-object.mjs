import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {writeFileSync,mkdtempSync,rmSync,existsSync,readFileSync} from "node:fs";
import {join} from "node:path";
import {tmpdir} from "node:os";
import {createHash} from "node:crypto";
const compiler=process.argv[2];
const work=mkdtempSync(join(tmpdir(),"atto-cl-object-"));
const digest=p=>createHash("sha256").update(readFileSync(p)).digest("hex");
const run=(cmd,args,extra={})=>{const r=spawnSync(cmd,args,{timeout:30000,maxBuffer:4<<20,...extra});assert.equal(r.error,undefined);return r;};
const ok=(cmd,args,extra={})=>{const r=run(cmd,args,extra);assert.equal(r.status,0,String(r.stderr));return r.stdout;};
const cases=[["2+3*4","14"],["(2+3)*4","20"],["(8-3)*5+2","27"],["100-(3+2)-19","76"],["3*4-2*5-7","-5"],["0-0","0"],["(-7)*6","-42"],["9223372036854775807-1","9223372036854775806"],["-9223372036854775808","-9223372036854775808"],["(100-20)+20","100"],["(20+1)-1","20"],["(7-3)*(9-2)","28"]];
try {
  const host=join(work,"host.c");
  writeFileSync(host,'#include <stdint.h>\n#include <inttypes.h>\n#include <stdio.h>\nextern int32_t oreslang_scalar_entry(int64_t,int64_t,int64_t,int64_t,int64_t*);\nint main(void){int64_t result=0;int32_t status=oreslang_scalar_entry(0,0,0,0,&result);if(status!=0)return 1;printf("%" PRId64 "\\n",result);return 0;}\n');
  for(const [i,[expr,expected]] of cases.entries()){
    const src=join(work,i+".atto"),obj=join(work,i+".o"),exe=join(work,i+".exe");
    writeFileSync(src,"pub fnc main(): int { return "+expr+"; }\n");
    const bytes=ok(compiler,["emit-object",src]);
    assert.ok(bytes.length>64);
    assert.deepEqual([...bytes.subarray(0,4)],[127,69,76,70]);
    writeFileSync(obj,bytes);
    const hdr=String(ok("readelf",["-h",obj]));
    assert.match(hdr,/REL \(Relocatable file\)/);
    ok("cc",["-std=c11","-Wall","-Wextra","-Werror",host,obj,"-o",exe]);
    assert.equal(String(ok(exe,[])),expected+"\n");
    console.log("PASS native object "+i+" result="+expected+" source="+digest(src)+" object="+digest(obj)+" executable="+digest(exe));
  }
  const bad=join(work,"invalid.atto");
  writeFileSync(bad,"pub fnc main(): int { return missing_symbol; }\n");
  const r=run(compiler,["emit-object",bad]);
  assert.equal(r.status,1);assert.equal(r.stdout.length,0);assert.ok(r.stderr.length>0);
  console.log("PASS 12 Cranelift native object guests and invalid source rejection");
} finally {rmSync(work,{recursive:true,force:true});}
