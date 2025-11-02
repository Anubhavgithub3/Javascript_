//   singleton
//  object literals


// Object.create
const mysym = Symbol("key1")
const jsUser = {
    name: "Anubhav",
    "full_name": "Anubhav Kumar",
    [mysym]: "mykey1",
    age: 20,
    location: "Andhra",
    email: "anubhav@google.com",
    isLoggedIn: false,
    
}

console.log(jsUser.email)      //  anubhav@google.com
console.log(jsUser["email"])   //  anubhav@google.com
console.log(jsUser.full_name)   // Anubhav Kumar
console.log(jsUser.mysym)    //  mykey1

jsUser.email = "anubhav124@google.com"
// Object.freeze(jsUser)
jsUser.email = "anubhav@microsoft.com"
console.log(jsUser)

jsUser.greeting = function(){
    console.log("hello js user");
}
console.log(jsUser.greeting); // [Function (anonymous)]

jsUser.greeting2 = function(){
    console.log(`hello js user,${this.name}`);
}
console.log(jsUser.greeting());   //  hello js user
console.log(jsUser.greeting2());   //   hello js user,Anubhav