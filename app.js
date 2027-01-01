/**
 * Four-operation calculator
 * Explicit arithmetic functions — no eval.
 */

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

/**
 * Read and validate the two number inputs.
 * Returns { ok: true, a, b } or { ok: false, message }.
 */
function readInputs() {
  const rawA = document.getElementById("a").value;
  const rawB = document.getElementById("b").value;

  if (rawA.trim() === "" || rawB.trim() === "") {
    return { ok: false, message: "Please enter both numbers." };
  }

  const a = Number(rawA);
  const b = Number(rawB);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return { ok: false, message: "Both inputs must be valid numbers." };
  }

  return { ok: true, a, b };
}

function showResult(text) {
  document.getElementById("result").textContent = text;
}

function calculate(op) {
  const inputs = readInputs();
  if (!inputs.ok) {
    showResult(inputs.message);
    return;
  }

  const { a, b } = inputs;
  let value;

  switch (op) {
    case "+":
      value = add(a, b);
      break;
    case "-":
      value = subtract(a, b);
      break;
    case "*":
      value = multiply(a, b);
      break;
    case "/":
      if (b === 0) {
        showResult("Cannot divide by zero.");
        return;
      }
      value = divide(a, b);
      break;
    default:
      showResult("Unknown operation.");
      return;
  }

  showResult(`Result: ${value}`);
}

document.getElementById("operations").onclick = (e) => {
  const op = e.target.dataset.op;
  if (!op) return;
  calculate(op);
};
