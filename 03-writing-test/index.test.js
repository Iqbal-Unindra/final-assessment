import { sum } from "./index.js";
import { test } from "node:test";
import assert from "node:assert";

test("2 + 2 hasil 4", () => {
  assert.strictEqual(sum(2, 2), 4); // 2 + 2 = 4
});

test("1 + 1 hasil 2", () => {
  assert.strictEqual(sum(1, 1), 2); // 1 + 1 = 2
});

test("1 + 2 hasil 3", () => {
  assert.strictEqual(sum(1, 2), 3); // 2 + 2 = 3
});

test("-2 + 2 hasil 0", () => {
  assert.strictEqual(sum(-2, 2), 0); // -2 + 2 = 0
});
