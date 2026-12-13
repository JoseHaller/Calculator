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

buttonDigits.forEach(digit => {
     digit.addEventListener("click", () =>{
        if(operates === ""){
            operand1 += digit.textContent;
            display.textContent = operand1;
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
            operand2 = "";
            operates = operator.textContent
        }else if(operand1 !== ""){
            operates = operator.textContent
        }
    })
})



function operate(operator, num1, num2) {
    if (operator === "+") {
        return add(num1, num2);
    }else if(operator === "-"){
        return subtract(num1, num2)
    }else if(operator === "x"){
        return multiply(num1, num2)
    }else if(operator === "÷"){
        return divide(num1, num2)
    }
}

