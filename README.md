# Four-operation calculator

Milestone practice app: two number inputs and buttons for add, subtract, multiply, and divide.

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

Offline logic check:

```bash
node check-logic.mjs
```
