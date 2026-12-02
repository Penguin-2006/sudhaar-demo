import test from "node:test";
import assert from "node:assert/strict";
import { splitEqually } from "../src/split.js";

test("even split", () => {
  assert.deepEqual(splitEqually(100, 4), [25, 25, 25, 25]);
});

test("rejects zero people", () => {
  assert.throws(() => splitEqually(100, 0), RangeError);
});
