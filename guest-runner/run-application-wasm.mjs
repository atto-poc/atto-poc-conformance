import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const [file, registry, id] = process.argv.slice(2);
const rows = JSON.parse(readFileSync(registry, 'utf8')).workloads.filter(w => w.id === id);
assert.equal(rows.length, 1);
const expected = Buffer.from(rows[0].stdout, 'utf8');
const bytes = readFileSync(file);
assert.ok(WebAssembly.validate(bytes));
const module = new WebAssembly.Module(bytes);
const imports = WebAssembly.Module.imports(module);
const chunks = [];
let size = 0;
let instance;
function append(bytes) {
  size += bytes.length;
  assert.ok(size <= 65536, 'stdout cap');
  chunks.push(Buffer.from(bytes));
}
const atto = {
  print_str(offset, len) {
    const memory = instance?.exports.memory;
    assert.ok(memory instanceof WebAssembly.Memory);
    const start = offset >>> 0, count = len >>> 0;
    assert.ok(start + count <= memory.buffer.byteLength);
    append(new Uint8Array(memory.buffer, start, count));
  },
  print_newline() { append(Buffer.from('\n')); },
  print_i64(value) { assert.equal(typeof value, 'bigint'); append(Buffer.from(value.toString())); },
  print_bool(value) { assert.ok(value === 0 || value === 1); append(Buffer.from(value ? 'true' : 'false')); }
};
for (const entry of imports) {
  assert.ok(entry.module === 'atto' && entry.kind === 'function' && Object.hasOwn(atto, entry.name), 'unsupported guest host import: '+entry.module+'.'+entry.name);
}
instance = new WebAssembly.Instance(module, {atto});
assert.equal(typeof instance.exports.main, 'function');
assert.ok(instance.exports.panic_code instanceof WebAssembly.Global);
assert.equal(instance.exports.main(), 0n);
assert.equal(instance.exports.panic_code.value, 0);
const actual = Buffer.concat(chunks);
assert.deepEqual(actual, expected);
console.log('stdout_sha256='+createHash('sha256').update(actual).digest('hex'));
