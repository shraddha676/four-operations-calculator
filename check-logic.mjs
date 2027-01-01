/** Offline check of calculator logic (mirrors app.js). */

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return a / b; }

function readInputs(rawA, rawB) {
  if (String(rawA).trim() === "" || String(rawB).trim() === "") {
    return { ok: false, message: "Please enter both numbers." };
  }
  const a = Number(rawA);
  const b = Number(rawB);
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return { ok: false, message: "Both inputs must be valid numbers." };
  }
  return { ok: true, a, b };
}

function calculate(rawA, rawB, op) {
  const inputs = readInputs(rawA, rawB);
  if (!inputs.ok) return inputs.message;
  const { a, b } = inputs;
  switch (op) {
    case "+": return `Result: ${add(a, b)}`;
    case "-": return `Result: ${subtract(a, b)}`;
    case "*": return `Result: ${multiply(a, b)}`;
    case "/":
      if (b === 0) return "Cannot divide by zero.";
      return `Result: ${divide(a, b)}`;
    default: return "Unknown operation.";
  }
}

const cases = [
  ["12", "4", "+", "Result: 16"],
  ["12", "4", "-", "Result: 8"],
  ["12", "4", "*", "Result: 48"],
  ["12", "4", "/", "Result: 3"],
  ["12", "0", "/", "Cannot divide by zero."],
  ["", "4", "+", "Please enter both numbers."],
  ["abc", "2", "*", "Both inputs must be valid numbers."],
];

let failed = 0;
for (const [a, b, op, expected] of cases) {
  const actual = calculate(a, b, op);
  const pass = actual === expected;
  console.log(`${pass ? "PASS" : "FAIL"} | ${a || "(blank)"} ${op} ${b || "(blank)"} => ${actual}`);
  if (!pass) {
    console.log(`  expected: ${expected}`);
    failed += 1;
  }
}

if (failed) {
  console.error(`\n${failed} check(s) failed`);
  process.exit(1);
}
console.log("\nAll checks passed");
