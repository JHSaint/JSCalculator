// CALCULATOR PROGRAM (safe version)

const display = document.getElementById("display");

function appendToDisplay(input) {
  display.value += input;
}

function clearDisplay() {
  display.value = "";
}

function calculate() {
  const expression = display.value;

  // Allow only digits, operators, parentheses, and decimal points
  if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
    display.value = "Invalid";
    return;
  }

  try {
    //This will evaluate the expression upon returning it form the function inline
    const result = new Function(`return (${expression})`)();
    display.value = Number.isFinite(result) ? result : "Error";
  } catch {
    display.value = "Error";
  }
}
