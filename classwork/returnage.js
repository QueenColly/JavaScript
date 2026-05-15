const prompt = require ("prompt-sync")();

let userAge = prompt("Enter age:  ");

function getAge(age){

    if(age >= 1 && age < 13){
  
    return "Child";
}

    else if(age >= 13  && age < 18){
    return "TEEN";
}
    else if(age >= 18){
        return "ADULT";
}

    else{
        return "INVALID";
}
}

console.log(getAge(userAge));
