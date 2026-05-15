//7
const account ={
    balance: 50,
    isBlocked: false
}

if(account.balance == "blocked"){
    console.log("Account BLocked");
}
else if(account.balance < 100){
    console.log("Low balance");
}
else{
    console.log("Ok!..");
}
