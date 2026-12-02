export function splitEqually(total, people) {
  if (!Number.isInteger(people) || people < 1) throw new RangeError("people must be a positive integer");
  const share = total / people;
  return Array.from({ length: people }, () => share);
}
