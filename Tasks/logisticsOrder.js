//const prompt = require("prompt-sync")();
//let order = prompt("Enter current nature of order:- ");
//
const order ={

    status: "Pending",
  
   
};
if(order.status == "Pending"){
    console.log("Processing");
}
    else if(order.status == "Shipped"){
    console.log("Shipped");
}

    else if(order.status == "Delivered"){
    console.log("Delivered");
}
else{
      console.log("Wrong Account");
}
