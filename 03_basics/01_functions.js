console.log("A")
console.log("n")
console.log("u")
console.log("b")
console.log("h")
console.log("a")
console.log("v")

function sayMyName(){
console.log("A")
console.log("n")
console.log("u")
console.log("b")
console.log("h")
console.log("a")
console.log("v")

}
sayMyName()

function addTwoNumbers(number1,number2){    // number1,number2 are parameters
    console.log(number1 + number2);
}

addTwoNumbers(3,4);  // 7    3,4 are arguments 
addTwoNumbers(3 , "4");  //  34
addTwoNumbers( 3, "a")  // 3a

const result =  addTwoNumbers(3,4);
console.log("Result: ",result);   // Result:  undefined


function addTwoNumbers(number1,number2){    // number1,number2 are parameters
    let result = number1 + number2
    return result
    console.log("anubhav");  // cannot print as it is written after return
    
}


const result1 =  addTwoNumbers(3,4);
console.log("Result: ",result1);   // Result:  7


function loginUserMessage(username){
    if (username === undefined){
        console.log("please enter a userName: ");
        return
    }

    return `${username} just logged in`
}
console.log(loginUserMessage("Anubhav"));  // Anubhav just logged in
console.log(loginUserMessage());  // undefined just logged in


//--------------------\\
function CalculateCartPrice(num1){
    return num1
}
console.log(CalculateCartPrice(2)) // 2
console.log(CalculateCartPrice(200,400,500));  // 200



function CalculateCartPrice2(...num1){
    return num1
}
console.log(CalculateCartPrice2(2)) // [2]
console.log(CalculateCartPrice2(200,400,500));  // [ 200, 400, 500 ]


const user ={
    username: "anubhav",
    price: 999
}
function handleObject(anyobject){
    console.log(`username is ${anyobject.username} and price is ${anyobject.price}`);
}
handleObject(user)  // username is anubhav and price is 999

handleObject({
    username:"sam",
    price: 399
})
// username is sam and price is 399

const myNewArray = [200,400,100,600]
function returnsecondvalus(getArray){
    return getArray[1]
}
console.log(returnsecondvalus(myNewArray));  // 400
console.log(returnsecondvalus([200,400,100,600]));  // 400