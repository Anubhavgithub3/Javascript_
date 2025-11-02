const heroes = ["ram","lakshman","ravan"]
const new_heroes = [" superman","batman","spiderman"]
// heroes.push(new_heroes);
// console.log(heroes)  //  [ 'ram', 'lakshman', 'ravan', [ ' superman', 'batman', 'spiderman' ] ]
// console.log(heroes[3][1]);    //  batman

// heroes.concat(new_heroes)
// console.log(heroes)      //  [ 'ram', 'lakshman', 'ravan', [ ' superman', 'batman', 'spiderman' ] ]


const newhr = heroes.concat(new_heroes)
console.log(newhr)   //  [ 'ram', 'lakshman', 'ravan', ' superman', 'batman', 'spiderman' ]
//-----spread operator for array concar or add
const all_new_heros = [...heroes,...new_heroes]
console.log(all_new_heros)   // [ 'ram', 'lakshman', 'ravan', ' superman', 'batman', 'spiderman' ]


const another_array = [1,2,4,[3,5,6,5],4,5,[6,7,8,5],4,]
const real_another_array = another_array.flat(Infinity);
console.log(real_another_array);   //  [ 1, 2, 4, 3, 5, 6, 5, 4, 5, 6, 7, 8, 5, 4 ]


console.log(Array.isArray("Anubhav"));   // false
console.log(Array.from("Anubhav"));      // [ 'A', 'n', 'u', 'b', 'h', 'a', 'v' ]
console.log(Array.from({name: "Anubhav"}))   //  []  <= interesting question


let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1,score2,score3));   //  [ 100, 200, 300 ]