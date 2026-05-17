//number16

const prompt = require ("prompt-sync")();
let firstNumber = Number(prompt("Enter first number: "));
let secondNumber = Number(prompt("Enter second number: "));

function getTwoNumbers(firstNumber,secondNumber){

    let sum = firstNumber + secondNumber;
    return sum
}

console.log(getTwoNumbers(firstNumber,secondNumber));
