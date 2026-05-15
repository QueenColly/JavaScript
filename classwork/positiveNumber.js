const prompt = require ("prompt-sync")();

let number = prompt("Enter a numer: ");

function getNumber(numbers){
    if(numbers > 0){
        return "POSITIVE";
}

    else if (number < 0){
        return "NEGATIVE";
}
    else
        return "ZERO";
}

    console.log(getNumber(number));
