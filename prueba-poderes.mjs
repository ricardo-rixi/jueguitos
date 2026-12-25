import { dobles, robables, roba } from './src/poderes.js';
import assert from 'node:assert/strict';
for (const t of [3, 5, 9, 11]) { let s = 0; for (let v = 0; v < 5000; v++) { const d = dobles(t); assert(d.every((x) => x >= 0 && x < t)); assert.equal(new Set(d).size, d.length); assert(d.length >= Math.floor(t / 3)); s += d.length; } console.log(`${t} juegos: ${(s / 5000).toFixed(2)} dobles`); }
const R = { t: 3, k: 1, x: false, rb: {}, pts: { a: 0, b: 2, c: 0 } };
assert.deepEqual(robables(R, 'a'), ['b']); assert(!roba(R, 'a', 'c')); assert(!roba(R, 'b', 'b')); assert(roba(R, 'a', 'b')); assert.deepEqual(R.pts, { a: 1, b: 1, c: 0 }); assert(!roba(R, 'a', 'b')); assert(roba(R, 'b', 'a')); assert(!roba(R, 'z', 'b')); R.k = 3; assert(!roba(R, 'c', 'b')); console.log('poderes ok');
