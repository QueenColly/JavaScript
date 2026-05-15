const prompt = require("prompt-sync")();

let names = prompt("Enter your username: ");
let passwords = prompt("Enter your password; ");

//const minLength = 7;
//const maxlength = 28;
//
function getInput(name,password){
    if (name.length >=3 && password.length >= 7 && password.length <=25){

    return "valid";
        
}

    else{
        return "Invalid";
}
}


console.log(getInput(names,passwords));
