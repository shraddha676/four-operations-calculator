# Five test examples

Dummy data only. Ordinary case + boundary/failure cases.

| # | First | Second | Operation | Expected |
|---|-------|--------|-----------|----------|
| 1 | 12 | 4 | Add | Result: 16 |
| 2 | 12 | 4 | Subtract | Result: 8 |
| 3 | 12 | 4 | Multiply | Result: 48 |
| 4 | 12 | 4 | Divide | Result: 3 |
| 5 | 12 | 0 | Divide | Cannot divide by zero. |

## Extra invalid checks (same app)

- Blank second number → `Please enter both numbers.`
- Non-numeric pasted text (if the browser allows it) → `Both inputs must be valid numbers.`

## What changed

- Replaced the starter TODO with explicit `add`, `subtract`, `multiply`, and `divide` functions.
- Added `readInputs()` validation for blank and non-finite values, plus a division-by-zero message.
- Wired button clicks through a `switch` on `data-op` (no `eval`).

## One thing learned

Validating with `Number(...)` plus `Number.isFinite(...)` catches empty strings and non-numeric values more reliably than checking only `isNaN`, and treating zero as a separate divide case keeps the four operation functions simple.
