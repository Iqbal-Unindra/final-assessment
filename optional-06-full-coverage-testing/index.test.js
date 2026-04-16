import assert from "node:assert";
import { test } from "node:test";
import { sum } from "./index.js";

test("fungsi sum ", () => {
  // penjumlahan biasa
  assert.strictEqual(sum(1, 1), "1 + 1 = 2");
  assert.strictEqual(sum(2, 1), "2 + 1 = 3");

  // penjumlahan minus
  assert.strictEqual(sum(-1, 1), "-1 + 1 = 0");
  assert.strictEqual(sum(1, -1), "1 + -1 = 0");
  assert.strictEqual(sum(-1, -1), "-1 + -1 = 0");

  // penjumlahan bukan angka
  assert.strictEqual(sum(a, 1), "'a' + 1 = 0");
  assert.strictEqual(sum(1, a), "1 + a = 0");
  assert.strictEqual(sum(a, a), "a + a = 0");

  assert.strictEqual(sum(-1, a), "-1 + a = 0");
  assert.strictEqual(sum(a, -1), "a + -1 = 0");
  assert.strictEqual(sum(a, a), "a + a = 0");

  // penjumlahan nol
  assert.strictEqual(sum(0, 0), "0 + 0 =  0");
  assert.strictEqual(sum(0, 1), "0 + 1 = 1");
  assert.strictEqual(sum(1, 0), "1 + 0 = 1");
});
