const expressionDisplay = document.querySelector("#expression");
const resultDisplay = document.querySelector("#result");
const keyboard = document.querySelector("#keyboard");
const angleToggle = document.querySelector(".mode-toggle");
const modeOptions = document.querySelectorAll(".mode-option");

let expression = "";
let angleUnit = "DEG";
let hasResult = false;
let hasError = false;

function formatResult(value) {
    const rounded = Number(value.toPrecision(12));
    return Object.is(rounded, -0) ? "0" : String(rounded);
}

function evaluateExpression(source) {
    if (source.length > 160) {
        throw new Error("Expression is too long");
    }

    const tokens = [];
    const tokenizer = /\s*(?:(\d+\.?\d*|\.\d+)|([a-zA-Z]+)|([+\-*/^()%]))/y;
    let position = 0;

    while (position < source.length) {
        tokenizer.lastIndex = position;
        const match = tokenizer.exec(source);
        if (!match) {
            throw new Error("Invalid expression");
        }
        tokens.push(match[1] ?? match[2] ?? match[3]);
        position = tokenizer.lastIndex;
        if (tokens.length > 100) {
            throw new Error("Expression has too many parts");
        }
    }

    let index = 0;
    const peek = () => tokens[index];
    const consume = () => tokens[index++];
    const expect = (token) => {
        if (consume() !== token) {
            throw new Error("Check your parentheses");
        }
    };

    function parsePrimary() {
        const token = consume();
        if (token === undefined) {
            throw new Error("Incomplete expression");
        }

        if (token === "(") {
            const value = parseExpression();
            expect(")");
            return value;
        }

        if (/^(?:\d+\.?\d*|\.\d+)$/.test(token)) {
            return Number(token);
        }

        if (/^[a-zA-Z]+$/.test(token)) {
            if (token === "pi") return Math.PI;
            if (token === "e") return Math.E;
            if (["sin", "cos", "tan", "sqrt", "log", "ln"].includes(token)) {
                expect("(");
                const argument = parseExpression();
                expect(")");
                const angle = angleUnit === "DEG" ? argument * Math.PI / 180 : argument;
                const functions = {
                    sin: () => Math.sin(angle),
                    cos: () => Math.cos(angle),
                    tan: () => {
                        if (Math.abs(Math.cos(angle)) < 1e-14) throw new Error("Tangent is undefined here");
                        return Math.tan(angle);
                    },
                    sqrt: () => {
                        if (argument < 0) throw new Error("Square root needs a non-negative number");
                        return Math.sqrt(argument);
                    },
                    log: () => {
                        if (argument <= 0) throw new Error("Logarithm needs a positive number");
                        return Math.log10(argument);
                    },
                    ln: () => {
                        if (argument <= 0) throw new Error("Logarithm needs a positive number");
                        return Math.log(argument);
                    }
                };
                return functions[token]();
            }
        }

        throw new Error("Check the expression");
    }

    function parsePostfix() {
        let value = parsePrimary();
        while (peek() === "%") {
            consume();
            value /= 100;
        }
        return value;
    }

    function parsePower() {
        const base = parsePostfix();
        if (peek() === "^") {
            consume();
            return base ** parseUnary();
        }
        return base;
    }

    function parseUnary() {
        if (peek() === "+") {
            consume();
            return parseUnary();
        }
        if (peek() === "-") {
            consume();
            return -parseUnary();
        }
        return parsePower();
    }

    function parseTerm() {
        let value = parseUnary();
        while (peek() === "*" || peek() === "/") {
            const operator = consume();
            const right = parseUnary();
            if (operator === "/" && right === 0) {
                throw new Error("Cannot divide by zero");
            }
            value = operator === "*" ? value * right : value / right;
        }
        return value;
    }

    function parseExpression() {
        let value = parseTerm();
        while (peek() === "+" || peek() === "-") {
            const operator = consume();
            const right = parseTerm();
            value = operator === "+" ? value + right : value - right;
        }
        return value;
    }

    if (tokens.length === 0) {
        throw new Error("Enter an expression");
    }

    const value = parseExpression();
    if (index !== tokens.length) {
        throw new Error("Check the expression");
    }
    if (!Number.isFinite(value)) {
        throw new Error("Result is outside the calculator range");
    }
    return value;
}

function render() {
    expressionDisplay.textContent = expression || "0";
}

function clear() {
    expression = "";
    hasResult = false;
    hasError = false;
    resultDisplay.textContent = "0";
    resultDisplay.classList.remove("error");
    render();
}

function calculate() {
    try {
        const value = evaluateExpression(expression);
        const result = formatResult(value);
        expression = result;
        resultDisplay.textContent = result;
        resultDisplay.classList.remove("error");
        hasResult = true;
        hasError = false;
        render();
    } catch (error) {
        resultDisplay.textContent = error.message;
        resultDisplay.classList.add("error");
        hasResult = false;
        hasError = true;
    }
}

function append(value) {
    if (hasError) clear();
    if (hasResult && /^[0-9.]$/.test(value)) {
        expression = "";
        resultDisplay.textContent = "0";
        hasResult = false;
    }
    if (expression.length + value.length > 160) return;
    expression += value;
    hasResult = false;
    resultDisplay.classList.remove("error");
    render();
}

function enterFunction(name) {
    if (hasError) clear();
    if (hasResult) {
        expression = `${name}(${expression})`;
        hasResult = false;
        render();
    } else {
        append(`${name}(`);
    }
}

function enterDecimal() {
    if (hasResult || hasError) clear();
    const currentNumber = expression.split(/[+\-*/^()%]/).pop();
    if (!currentNumber.includes(".")) append(currentNumber ? "." : "0.");
}

function updateAngleUnit() {
    modeOptions.forEach((option, index) => {
        option.classList.toggle("active", option.textContent === angleUnit);
        if (index === 0) {
            option.parentElement.setAttribute("aria-label", `Angle unit: ${angleUnit}. Switch angle unit`);
        }
    });
    angleToggle.setAttribute("aria-pressed", String(angleUnit === "RAD"));
}

keyboard.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    const { action, value } = button.dataset;
    if (action === "digit" || action === "append") append(value);
    if (action === "decimal") enterDecimal();
    if (action === "function") enterFunction(value);
    if (action === "constant") {
        if (hasResult || hasError) clear();
        append(value);
    }
    if (action === "equals") calculate();
    if (action === "clear") clear();
    if (action === "delete") {
        if (hasResult || hasError) {
            clear();
        } else {
            expression = expression.slice(0, -1);
            render();
        }
    }
});

angleToggle.addEventListener("click", () => {
    angleUnit = angleUnit === "DEG" ? "RAD" : "DEG";
    updateAngleUnit();
});

document.addEventListener("keydown", (event) => {
    if (/^[0-9]$/.test(event.key)) append(event.key);
    else if (event.key === ".") enterDecimal();
    else if (["+", "-", "*", "/", "^", "%", "(", ")"].includes(event.key)) append(event.key);
    else if (event.key === "Enter" || event.key === "=") calculate();
    else if (event.key === "Backspace") {
        if (hasResult || hasError) clear();
        else {
            expression = expression.slice(0, -1);
            render();
        }
    } else if (event.key === "Escape") clear();
    else return;

    event.preventDefault();
});

updateAngleUnit();
render();
