// if

if (true){

}

if (false){

}

const isUserLoggedIn = true
if(isUserLoggedIn){

}

//    < , > , <= , >= , == , != , ===

if (2 == "2"){
    console.log("executed");
}

if (2 === "2") {
    console.log("executed");
}else{
    console.log("not executed");
}

const score = 200
if(score > 100){
    const power = "fly"
    console.log(`user power: ${power}`);
}else{
    const power =" walk"
    console.log(`power ${power}  not given to them`)
}

const balance = 1000
// if(balance > 500) console.log("test"),console.log("test 2");  //  implicit scope
if (balance < 500){
    console.log("less than 500");
}else if( balance < 750){
    console.log("less than 750");
}else{
    console.log("greater than 700")
}



const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if (userLoggedIn && debitCard && 2==3) {
    console.log("Allow to buy course");
}

if (loggedInFromGoogle || loggedInFromEmail) {
    console.log("User logged in");
}