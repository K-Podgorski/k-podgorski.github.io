/* Enigma M3 | Karol Podgorski | www.k-podgorski.com */
const test = require("node:test");
const assert = require("node:assert/strict");
const e = require("../core.js");
test("Enigma M3 standard known vector", () => {
  assert.equal(e.encrypt({message:"AAAAA"}).result,"BDZGO");
});
test("reciprocal decryption", () => {
  const settings={order:"V III II",positions:"QEV",rings:"BDF",plugboard:"AM BT CZ"};
  const encrypted=e.encrypt({...settings,message:"HELLO WORLD 123"}).result;
  assert.equal(e.encrypt({...settings,message:encrypted}).result,"HELLOWORLD");
});
test("signal path agrees with output, stepping and trace", () => {
  const r=e.encrypt({message:"AAAAA"});
  assert.deepEqual(r.rotor_positions,["A","A","F"]);
  assert.equal(r.trace.length,5);
  for(const x of r.trace){assert.equal(x.signal[0],x.input);assert.equal(x.signal[9],x.output);}
  assert.deepEqual(e.encrypt({positions:"AEV",message:"AA"}).rotor_positions,["B","F","X"]);
});
test("invalid inputs rejected", () => {
  for(const c of [{positions:"A12"},{order:"I II I"},{plugboard:"AB AC"},{message:123},{message:"X".repeat(10001)}])
    assert.throws(()=>e.encrypt(c));
});
test("crib rejection rule", () => {
  assert.deepEqual(e.analyze({ciphertext:"BDZGO",crib:"AAAAA"}),{total:1,candidates:[0],rejected:0,reduction:0});
  assert.equal(e.analyze({ciphertext:"AAAAA",crib:"AAAAA"}).rejected,1);
});
test("fixed-order recovery", () => {
  const d=e.prepare({ciphertext:"BDZGO",crib:"AAAAA"},false),r=e.search(d,false,d.orders);
  assert.equal(r.attempts,17576);assert.ok(r.matches.some(m=>m.key==="AAA"));
});
test("parallel full search", () => {
  const d=e.prepare({ciphertext:"BDZGO",crib:"AAAAA",offset:0},true),r=e.search(d,true,d.orders);
  assert.equal(r.attempts,1054560);assert.equal(r.total_matches,1);
  assert.deepEqual(r.matches[0],{key:"AAA",message:"AAAAA",rotors:"I II III"});
});
test("invalid recovery parameters", () => {
  assert.throws(()=>e.prepare({ciphertext:"BDZGO",crib:"AAAAA",offset:1},true));
  assert.throws(()=>e.prepare({ciphertext:"BDZGO",crib:"AAA"},false));
});
