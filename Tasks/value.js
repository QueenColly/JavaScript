const prompt = require("prompt-sync")();

//number 1
//let a = 5;
//let b = 6;
//let add = a + b
//console.log(a + b)
//
//let sum = 2*(a + b)
//console.log(" Twice the value of a and b is "+ sum)
//
//number2
//let c = 61
//let remainder = c % 10
//console.log(remainder + c)
//
//number 3
// for the values of x and n, find the resulting value when x is multiplied and added to its original value n times

let x = 3
let n = 2
let add = x**n
console.log(add)


//for a certain value a, divide it by the product of x,y, and z. x is the sum of a and 10. y is the difference between a and 10. Lastly, z is the remainder when a is divided by 10

//let x = 2
//let y = 3
//let z = 1
//
let a = 2
x = a + 10
y = a - 10
z = a % 10
let product = a/(x*y*z)
console.log(product)

