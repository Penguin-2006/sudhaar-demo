import test from "node:test";
import assert from "node:assert/strict";
import { addGST } from "../src/gst.js";

test("zero amount", () => {
  assert.equal(addGST(0, 18), 0);
});

test("negative amount throws", () => {
  assert.throws(() => addGST(-1, 18), RangeError);
});

test("addGST calculates correct total for whole number", () => {
  assert.equal(addGST(100, 18), 118);
});

test("addGST rounds to two decimal places", () => {
  assert.equal(addGST(99.99, 18), 117.99);
});
