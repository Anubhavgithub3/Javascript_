// const user = {
//     userName: "Anubhav",
//     price: 999,

//     welcomeMessage: function(){
//         console.log(`${this.userName},welcome to website`);
//         console.log(this);
//     }

// }
// user.welcomeMessage()  //  Anubhav,welcome to website
// user.userName = "sam"
// user.welcomeMessage()  //  sam,welcome to website
// console.log(this)  //  {}  => empty object



// function chai(){
//     let userName1="anubhav"
//     console.log(this.userName1);  // undefined

// }
// chai()


const chai =  function(){
    let userName = "anubhav"
    console.log(this.userName);
}
chai()    //  undefined
// --------- Arrow function------\\
const chai2 = () => {
    let userName = "anubhav"
    console.log(this);
}
chai2()    // {}



// const addtwo = (num1,num2) => { 
//     return num1 + num2     // explicit return 
// }
// console.log(addtwo(3,4)) 



//const addtwo = (num1,num2) => num1 + num2

//const addtwo = (num1,num2) => (num1 + num2)   // implicit return 

const addtwo = (num1,num2) => ({userName: "Anubhav"})
console.log(addtwo(3,4)) 