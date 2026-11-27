const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");
const keys = document.getElementById("keys");

let currentValue = "0";
let storedValue = null;
let operator = null;
let shouldReset = false;

function updateDisplay() {
  currentDisplay.textContent = currentValue;
  previousDisplay.textContent = storedValue !== null && operator
    ? `${storedValue} ${operator}`
    : "";
}

function inputNumber(number) {
  if (shouldReset) {
    currentValue = number;
    shouldReset = false;
  } else if (currentValue === "0") {
    currentValue = number;
  } else if (currentValue.length < 14) {
    currentValue += number;
  }
  updateDisplay();
}

function inputDecimal() {
  if (shouldReset) {
    currentValue = "0";
    shouldReset = false;
  }
  if (!currentValue.includes(".")) currentValue += ".";
  updateDisplay();
}

function chooseOperator(nextOperator) {
  if (operator && !shouldReset) calculate();
  storedValue = Number(currentValue);
  operator = nextOperator;
  shouldReset = true;
  updateDisplay();
}

function calculate() {
  if (operator === null || storedValue === null) return;

  const secondValue = Number(currentValue);
  let result;

  switch (operator) {
    case "+": result = storedValue + secondValue; break;
    case "−": result = storedValue - secondValue; break;
    case "×": result = storedValue * secondValue; break;
    case "÷":
      if (secondValue === 0) {
        currentValue = "Cannot divide by 0";
        storedValue = null;
        operator = null;
        shouldReset = true;
        updateDisplay();
        return;
      }
      result = storedValue / secondValue;
      break;
    default: return;
  }

  currentValue = String(Number(result.toPrecision(11)));
  storedValue = null;
  operator = null;
  shouldReset = true;
  updateDisplay();
}

function clearAll() {
  currentValue = "0";
  storedValue = null;
  operator = null;
  shouldReset = false;
  updateDisplay();
}

function deleteLast() {
  if (shouldReset || currentValue === "Cannot divide by 0") {
    currentValue = "0";
    shouldReset = false;
  } else {
    currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : "0";
    if (currentValue === "-") currentValue = "0";
  }
  updateDisplay();
}

function percent() {
  currentValue = String(Number(currentValue) / 100);
  updateDisplay();
}

keys.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.number !== undefined) inputNumber(button.dataset.number);
  if (button.dataset.operator) chooseOperator(button.dataset.operator);

  switch (button.dataset.action) {
    case "clear": clearAll(); break;
    case "delete": deleteLast(); break;
    case "decimal": inputDecimal(); break;
    case "percent": percent(); break;
    case "equals": calculate(); break;
  }
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9]$/.test(event.key)) inputNumber(event.key);
  else if (event.key === ".") inputDecimal();
  else if (event.key === "+") chooseOperator("+");
  else if (event.key === "-") chooseOperator("−");
  else if (event.key === "*") chooseOperator("×");
  else if (event.key === "/") {
    event.preventDefault();
    chooseOperator("÷");
  }
  else if (event.key === "Enter" || event.key === "=") calculate();
  else if (event.key === "Backspace") deleteLast();
  else if (event.key === "Escape") clearAll();
});

updateDisplay();