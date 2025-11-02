// var c = 300
// let a = 300
// if (true) {
//     let a =10
//     const b = 20
//     console.log("inner: ",a);

// const { use } = require("react");

// }
//console.log(a)
//console.log(b)
//console.log(c) // 30


function one(){
    const userName = "Anubhav"

    function two(){
        const website = "youtube"
        console.log(userName);
        
    }
    two()
}
one()

if (true){
    const userName ="Anubhav"
    if(userName === "Anubhav"){
        const website = "youtube"
        //console.log(userName + website);
    }
    //console.log(website);
}
//console.log(userName);


//++++++++++++++++++++++ interesting question++++++++++++++++++++\\
console.log(addone(5))
function addone(num){
    return num + 1
}



console.log(addtwo(5))   // gives error later we learn about this in hosting
const addtwo = function(num){ // we are trying to access function before declaration
    return num + 2
}
