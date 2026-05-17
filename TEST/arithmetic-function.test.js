const {add, subtract,multiply,divide} = require('./arithmetic-function')
//
//const {add, subtract,multiply,divide} = require('./arithmetic-function')
//
//1
//test("test adition of two posititve numbers", ()=>{
//
//
//    let firstNumber = 82;
//    let secondNumber = 18;
//
//    expect(add(firstNumber, secondNumber)).toBe(100)

//1
test("test adition of two posititve numbers", ()=>{


    let firstNumber = 82;
    let secondNumber = 18;

    expect(add(firstNumber, secondNumber)).toBe(100)

///2
})

test("test that addition of a positive and a negative number works accurately", ()=> {

    let firstNumber = 82;
    let secondNumber = -18;

    expect(add(firstNumber, secondNumber)).toBe(64)

})

//3
test("test that addition of a positive negative number works accurately", ()=> {

    let firstNumber = -82;
    let secondNumber = -18;

    expect(add(firstNumber, secondNumber)).toBe(-100)

})

//4
test("test that addition of two negative number works accurately", ()=> {

    let firstNumber = -10;
    let secondNumber = -5;

    expect(add(firstNumber, secondNumber)).toBe(-15)

})

//5
test("test that subtraction of two number works accurately", ()=> {

    let firstNumber = 80;
    let secondNumber = -5;

    expect(subtract(firstNumber, secondNumber)).toBe(85)

})

//6
test("test that multiplication of two number works accurately", ()=> {

    let firstNumber = 5;
    let secondNumber = 5;

    expect(multiply(firstNumber, secondNumber)).toBe(25)

})

//7
test("test that division of two number works accurately", ()=> {

    let firstNumber = 30;
    let secondNumber = 5;

    expect(divide(firstNumber, secondNumber)).toBe(6)

})



//       (first test we ran before the one above)



//const {add} = require('./arithmetic-function')
//
//
//test("test adition of two posititve numbers", ()=>{
//
//    expect(0).toBe(0)
//
//
//})


