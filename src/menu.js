export const MENU = [
  { name: "Masala Chai", price: 20 },
  { name: "Ginger Chai", price: 25 },
  { name: "Bun Maska", price: 30 },
  { name: "Samosa", price: 15 },
];

export function findItem(name) {
  return MENU.find((item) => item.name === name) ?? null;
}

export function orderTotal(items) {
  return items.reduce((sum, { name, quantity }) => {
    const item = findItem(name);
    if (!item) throw new Error(`Unknown item: ${name}`);
    return sum + item.price * quantity;
  }, 0);
}
