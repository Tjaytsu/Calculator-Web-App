// Simplest Implementation using built-in function eval()

// const display = document.getElementById("result");

// function appendCharacter(char){
//     if(display.value === "0") {
//         display.value = char;
//     }
//     else{
//         display.value +=char;
//     }
// }

// function clearDisplay(){
//     display.value = "";
// }

// function deleteLast(){
//     display.value = display.value.slice(0, -1);
// }

// function calculator(){
//     try{
//         display.value = eval(display.value)
//     }
//     catch(error){
//         display.value = "Error";
//     }
// }


// MANUAL IMPLEMENTATION:

const display = document.getElementById("result");

let firstNum = "";
let operator = "";
let secondNum = "";

function appendCharacter(char) {
    if (display.value === "Error") clearDisplay();

    // 1. If it's an operator
    if (["+", "-", "*", "/", "%"].includes(char)) {
        // If we already have a first number, set the operator
        if (firstNum !== "") {
            operator = char;
            display.value = firstNum + operator;
        }
    }
    // 2. If we are building the first number
    else if (operator === "") {
        firstNum += char;
        display.value = firstNum;
    }
    // 3. If we are building the second number
    else {
        secondNum += char;
        display.value = firstNum + operator + secondNum;
    }
}

function deleteLast() {
    // We must delete from the variables, not just the screen
    if (secondNum !== "") {
        secondNum = secondNum.slice(0, -1);
    } else if (operator !== "") {
        operator = "";
    } else {
        firstNum = firstNum.slice(0, -1);
    }

    // Update the screen to match our variables
    display.value = firstNum + operator + secondNum;
}

function clearDisplay() {
    display.value = "";
    firstNum = "";
    operator = "";
    secondNum = "";
}

function calculator() {
    const a = parseFloat(firstNum);
    const b = parseFloat(secondNum);
    let result = 0;

    if (operator === "+") result = a + b;
    else if (operator === "-") result = a - b;
    else if (operator === "*") result = a * b;
    else if (operator === "/") result = b !== 0 ? a / b : "Error";

    // FIX FOR %: Usually users want "Percent of" (a * b / 100) 
    // or simply the remainder. For a simple calculator, let's do remainder:
    else if (operator === "%") result = a % b;

    // Show result and reset for next move
    display.value = result;
    firstNum = result.toString();
    operator = "";
    secondNum = "";
}