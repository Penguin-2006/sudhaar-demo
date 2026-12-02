import test from "node:test";
import assert from "node:assert/strict";
import { findItem, orderTotal } from "../src/menu.js";

test("finds an item by exact name", () => {
  assert.equal(findItem("Samosa").price, 15);
});

test("order total", () => {
  assert.equal(orderTotal([{ name: "Masala Chai", quantity: 2 }, { name: "Samosa", quantity: 1 }]), 55);
});

// New tests for case-insensitive and whitespace tolerant lookup
test("findItem ignores case and surrounding spaces", () => {
  const item = findItem("  masala chai  ");
  assert.ok(item, "Item should be found");
  assert.equal(item.price, 20);
});

test("orderTotal works with case-insensitive and spaced names", () => {
  const total = orderTotal([
    { name: "  MASALA CHAI", quantity: 2 },
    { name: "samosa  ", quantity: 1 },
  ]);
  assert.equal(total, 55);
});
