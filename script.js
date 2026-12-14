function add(a, b) {
    return a + b;    
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b){
    return a * b;
}

function divide(a, b){
    if(b !== 0) {
        return a / b;
    }else{
        return "snarky error message";
    }
}

let operand1 = "";

let operand2 = "";

let operates = "";

const display = document.querySelector("#display");

display.textContent = "";

const buttonDigits = document.querySelectorAll(".digit");

let shouldResetDisplay = false;

buttonDigits.forEach(digit => {
     digit.addEventListener("click", () =>{
        if(operates === ""){
            if (shouldResetDisplay) {
                operand1 = digit.textContent;
                shouldResetDisplay = false;
                display.textContent = operand1;
            }else{
                operand1 += digit.textContent;
                display.textContent = operand1;
            }
        }else{
            operand2 += digit.textContent;
            display.textContent = operand2;
        }
     })
    
});

const buttonOperator = document.querySelectorAll(".operator");

const buttonEqual = document.querySelector("#equal");

const buttonClear = document.querySelector("#clear");

buttonOperator.forEach(operator => {
    operator.addEventListener("click", () => {
        if(operand1 !== "" && operates !== "" && operand2 !== ""){
            let resulte = operate(operates, Number(operand1), Number(operand2));
            display.textContent = resulte;
            operand1 = String(resulte);
            shouldResetDisplay = false;
            operand2 = "";
            operates = operator.textContent;
        }else if(operand1 !== ""){
            operates = operator.textContent;
            shouldResetDisplay = false;
        }
    })
})

buttonEqual.addEventListener("click", () => {
    if(operand1 !== "" && operates !== "" && operand2 !== ""){
        let result = operate(operates, Number(operand1), Number(operand2));
        display.textContent = result;
        operand1 = String(result);
        shouldResetDisplay = true;
        operand2 = "";
        operates = "";
    }
})
    
buttonClear.addEventListener("click", () => {
    display.textContent = "";
    operand1 = "";
    operand2 = "";
    operates = "";
})

const buttonDelete = document.querySelector("#delete");

buttonDelete.addEventListener("click", () => {
    if (shouldResetDisplay || operand1 === "snarky error message") {
        operand1 = "";
        display.textContent = "";
        shouldResetDisplay = false;
    } else if (operates === "") {
        operand1 = operand1.slice(0, -1);
        display.textContent = operand1;
    } else if (operand2 !== "") {
        operand2 = operand2.slice(0, -1);
        display.textContent = operand2;
    }
});

function operate(operator, num1, num2) {
    let result;
    if (operator === "+") {
        result = add(num1, num2);
        if(typeof result === "number"){
            result = Math.round(result * 1000) / 1000
        }
        return result;
    }else if(operator === "-"){
        result = subtract(num1, num2);
        if(typeof result === "number"){
            result = Math.round(result * 1000) / 1000
        }
        return result;
    }else if(operator === "x"){
        result = multiply(num1, num2);
        if(typeof result === "number"){
            result = Math.round(result * 1000) / 1000
        }
        return result;
    }else if(operator === "÷"){
        result = divide(num1, num2);
        if(typeof result === "number"){
            result = Math.round(result * 1000) / 1000
        }
        return result;
    }
}

