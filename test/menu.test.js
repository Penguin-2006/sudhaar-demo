import test from "node:test";
import assert from "node:assert/strict";
import { findItem, orderTotal } from "../src/menu.js";

test("finds an item by exact name", () => {
  assert.equal(findItem("Samosa").price, 15);
});

test("order total", () => {
  assert.equal(orderTotal([{ name: "Masala Chai", quantity: 2 }, { name: "Samosa", quantity: 1 }]), 55);
});
