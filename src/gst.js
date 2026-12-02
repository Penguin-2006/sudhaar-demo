export function addGST(amount, ratePercent) {
  if (amount < 0) throw new RangeError("amount must not be negative");
  return amount + amount * ratePercent;
}
