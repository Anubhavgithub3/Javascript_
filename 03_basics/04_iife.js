// Immediately Invoked Function Expressions (IIFE)

// function chai(){
//     console.log(`DB connected`);
// }
// chai()

(function chai(){
    // Named IIFE
    console.log(`DB connected`);
})();

// ()() first  for function declartion and second for executation
// used to prevernt pollution cause by global variables


(function aurcode() {
    console.log(`DB connected two`);
} ) ();


( () => {
    // unnamed IIFE
    console.log(`DB connected two`);
} ) ();


( (Name) => {
    console.log(`DB connected two ${Name}`);
} ) ('anubhav')