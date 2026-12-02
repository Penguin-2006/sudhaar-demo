import test from "node:test";
import assert from "node:assert/strict";
import { addGST } from "../src/gst.js";

test("zero amount", () => {
  assert.equal(addGST(0, 18), 0);
});

test("negative amount throws", () => {
  assert.throws(() => addGST(-1, 18), RangeError);
});
