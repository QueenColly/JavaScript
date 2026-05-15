const prompt = require("prompt-sync")();

let age = prompt("What is your age? ")


//const user ={
//    firstname: "John",
//    age: 17,
//};
//
     

if (age >= 18){
    console.log("You're an Adult");
}
    else{
        console.log("You're a Minor");
}

