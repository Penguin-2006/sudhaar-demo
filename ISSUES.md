# Issues to create

Copy each block into a new GitHub issue (title on the first line, the rest as the body). Then add the `sudhaar` label, or comment `/sudhaar` (single agent) or `/sudhaar reviewer` (coder plus reviewer).

---

## addGST(100, 18) returns 1900

The rate is a percentage, so `addGST(100, 18)` should return `118`, not `1900`.
The result should be rounded to paise (2 decimal places): `addGST(99.99, 18)` should be `117.99`.

---

## splitEqually gives shares that do not add up

`splitEqually(100, 3)` returns `[33.333333333333336, 33.333333333333336, 33.333333333333336]`.
Shares should be in whole paise and must add up exactly to the total. Give the extra paise to the first people, so `splitEqually(100, 3)` should be `[33.34, 33.33, 33.33]`.

---

## Menu lookup should ignore case and extra spaces

Customers type names like `masala chai` or ` Bun Maska `. `findItem` should match names case-insensitively and ignore leading and trailing spaces. `orderTotal` should then work with those names too. Please add tests.
