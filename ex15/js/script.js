document.addEventListener("DOMContentLoaded", () => {
  const exprEl = document.getElementById("phep-tinh");
  const resultEl = document.getElementById("ket-qua");
  const buttons = document.querySelectorAll(".ban-phim .nut");

  let expression = "";
  let justEvaluated = false;

  const operators = ["+", "−", "×", "÷", "%"];

  function updateDisplay(resultText = null) {
    exprEl.textContent = expression || "0";
    if (resultText !== null) {
      resultEl.textContent = resultText;
    }
  }

  function evaluateExpression(rawExpr) {
    if (!rawExpr) return "0";
    const normalized = rawExpr
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-");

    // Allow only numbers, operators, parentheses, spaces, and decimal points
    if (!/^[0-9+\-*/%.()\s]+$/.test(normalized)) {
      return "Lỗi";
    }

    try {
      const value = Function(`"use strict"; return (${normalized})`)();
      if (typeof value !== "number" || !Number.isFinite(value)) {
        return "Lỗi";
      }
      return String(Number(value.toFixed(10)));
    } catch {
      return "Lỗi";
    }
  }

  function handleParenthesis() {
    if (justEvaluated) {
      expression = "";
      justEvaluated = false;
    }
    const openCount = (expression.match(/\(/g) || []).length;
    const closeCount = (expression.match(/\)/g) || []).length;
    const lastChar = expression.slice(-1);

    if (
      openCount > closeCount &&
      lastChar !== "" &&
      lastChar !== "(" &&
      !operators.includes(lastChar)
    ) {
      expression += ")";
    } else {
      if (lastChar !== "" && (/[0-9)]/.test(lastChar))) {
        expression += "×(";
      } else {
        expression += "(";
      }
    }
    updateDisplay();
  }

  function appendValue(val) {
    if (justEvaluated) {
      if (operators.includes(val)) {
        expression = resultEl.textContent === "Lỗi" ? "" : resultEl.textContent;
      } else {
        expression = "";
      }
      justEvaluated = false;
    }

    const lastChar = expression.slice(-1);
    if (operators.includes(val)) {
      if (!expression && val !== "−") return;
      if (operators.includes(lastChar)) {
        expression = expression.slice(0, -1) + val;
        updateDisplay();
        return;
      }
    }

    if (val === ".") {
      const lastNumber = expression.split(/[+\-−×÷%()]/).pop();
      if (lastNumber && lastNumber.includes(".")) return;
      if (!lastNumber) expression += "0";
    }

    expression += val;
    updateDisplay();
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.action;
      const value = btn.dataset.value;

      if (action === "clear") {
        expression = "";
        justEvaluated = false;
        updateDisplay("0");
      } else if (action === "paren") {
        handleParenthesis();
      } else if (action === "equals") {
        const result = evaluateExpression(expression);
        updateDisplay(result);
        justEvaluated = true;
      } else if (value) {
        appendValue(value);
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    const keyMap = { "*": "×", "/": "÷", "-": "−" };
    if (/^[0-9.+%]$/.test(e.key)) {
      appendValue(e.key);
    } else if (keyMap[e.key]) {
      appendValue(keyMap[e.key]);
    } else if (e.key === "(" || e.key === ")") {
      handleParenthesis();
    } else if (e.key === "Enter" || e.key === "=") {
      e.preventDefault();
      const result = evaluateExpression(expression);
      updateDisplay(result);
      justEvaluated = true;
    } else if (e.key === "Escape" || e.key === "c" || e.key === "C") {
      expression = "";
      justEvaluated = false;
      updateDisplay("0");
    } else if (e.key === "Backspace") {
      expression = expression.slice(0, -1);
      updateDisplay();
    }
  });
});
