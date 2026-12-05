export function addGST(amount, ratePercent) {
  // Coerce inputs to numbers
  const amt = Number(amount);
  const rate = Number(ratePercent);
  if (isNaN(amt) || isNaN(rate)) throw new TypeError("amount and ratePercent must be numbers");
  if (amt < 0) throw new RangeError("amount must not be negative");
  if (rate < 0) throw new RangeError("ratePercent must not be negative");
  const total = amt + amt * rate / 100;
  // Round to two decimal places (paise)
  return Number(total.toFixed(2));
}
