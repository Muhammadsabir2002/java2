let num1 = parseFloat(prompt("Enter first number:"));
let num2 = parseFloat(prompt("Enter second number:"));

let operator = prompt("Enter operator (+, -, *, /):");

let result;

if (operator === "+") {
    result = num1 + num2;
} 
else if (operator === "-") {
    result = num1 - num2;
} 
else if (operator === "*") {
    result = num1 * num2;
} 
else if (operator === "/") {
    result = num1 / num2;
} 
else {
    alert("Invalid operator!");
}

alert("Result: " + result);