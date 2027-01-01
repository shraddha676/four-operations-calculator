# Four-operation calculator

Milestone practice app: two number inputs and buttons for add, subtract, multiply, and divide.

**Live demo:** https://shraddha676.github.io/four-operations-calculator/  
**Source:** https://github.com/shraddha676/four-operations-calculator

## Run locally

Open `index.html` in a browser, or from this folder:

```bash
npx serve .
```

## Required behaviour

- Reads two numeric inputs
- Explicit `add`, `subtract`, `multiply`, and `divide` functions (no `eval`)
- Clear messages for blank/non-numeric input and division by zero

## Tests

See [TESTS.md](./TESTS.md) for five examples (four operations + division by zero).

| # | Inputs | Op | Expected |
|---|--------|----|----------|
| 1 | 12, 4 | Add | Result: 16 |
| 2 | 12, 4 | Subtract | Result: 8 |
| 3 | 12, 4 | Multiply | Result: 48 |
| 4 | 12, 4 | Divide | Result: 3 |
| 5 | 12, 0 | Divide | Cannot divide by zero. |

Offline logic check:

```bash
node check-logic.mjs
```
