function canonical(value, depth=0) {
  if(depth>24) throw Error("depth");
  if(value===null||typeof value==="boolean") return JSON.stringify(value);
  if(typeof value==="number"){if(!Number.isSafeInteger(value)||Object.is(value,-0))throw Error("integer");return String(value);}
  if(typeof value==="string"){if(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/u.test(value))throw Error("unicode");return JSON.stringify(value);}
  if(Array.isArray(value))return "["+value.map(x=>canonical(x,depth+1)).join(",")+"]";
  if(value&&typeof value==="object")return "{"+Object.keys(value).sort().map(k=>canonical(k,depth+1)+":"+canonical(value[k],depth+1)).join(",")+"}";
  throw Error("type");
}

function parseCanonical(raw) {
  if(typeof raw!=="string"||raw.length>262144)throw Error("size");
  const v=JSON.parse(raw);
  if(canonical(v)!==raw)throw Error("noncanonical");
  return v;
}

function exactKeys(o,keys) {
  return o!==null&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).sort().join(",")===keys.slice().sort().join(",")&&Object.keys(o).length===keys.length;
}

function assess(manifestRaw,receiptRaw) {
  const invalid=reason=>({status:"INVALID",reason});
  try {
    const m=parseCanonical(manifestRaw),r=parseCanonical(receiptRaw);
    const hash=(x,n)=>typeof x==="string"&&x.length===n&&/^[0-9a-f]+$/.test(x)&&!/^0+$/.test(x);
    const id=x=>typeof x==="string"&&/^[a-zA-Z0-9][a-zA-Z0-9._/-]{0,127}$/.test(x);
    if(!exactKeys(m,["version","pocTree","compilerTree","target","workload","oracle"])||m.version!==1||!hash(m.pocTree,40)||!hash(m.compilerTree,40)||!hash(m.workload,64)||!hash(m.oracle,64)||!["java","rust","llvm","forge","cranelift","net","wasm","js"].includes(m.target))return invalid("manifest");
    if(!exactKeys(r,["version","pocTree","compilerTree","target","workload","runner","kind","steps","exitCode","output"])||r.version!==1)return invalid("receipt");
    for(const k of ["pocTree","compilerTree","target","workload"])if(m[k]!==r[k])return invalid("identity:"+k);
    if(!["guest","host","unsupported","unrun"].includes(r.kind)||!Number.isSafeInteger(r.steps)||r.steps<0||r.steps>10000)return invalid("execution");
    if(r.kind==="unsupported"||r.kind==="unrun"){
      if(r.steps!==0||r.exitCode!==null||r.output!==null||r.runner!==null)return invalid("contradiction");
      return {status:r.kind==="unsupported"?"UNSUPPORTED":"NOT_EXECUTED"};
    }
    if(r.steps===0){if(r.exitCode!==null||r.output!==null)return invalid("zero-step contradiction");return {status:"NOT_EXECUTED"};}
    if(!id(r.runner)||!Number.isSafeInteger(r.exitCode)||r.exitCode<0||r.exitCode>255||!hash(r.output,64))return invalid("result");
    if(r.kind==="host")return {status:"HOST_ONLY"};
    if(r.exitCode!==0||r.output!==m.oracle)return {status:"CANDIDATE_FAIL"};
    return {status:"CANDIDATE_PASS"};
  }catch(e){return invalid("parse");}
}

export {canonical, parseCanonical, assess};
