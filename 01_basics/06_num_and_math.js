const score = 400
// console.log(score);  // 400

const balance = new Number(200)
// console.log(balance);   //  [Number: 200]

// console.log(balance.toString());
// console.log(balance.toString().length);
// console.log(balance.toFixed(2));   //   200.00

const othernum = 23.342554
// console.log(othernum.toPrecision(1));  //2e+1
// console.log(othernum.toPrecision(2));  //23
// console.log(othernum.toPrecision(3));  //23.3


const hundreds = 10000000
// console.log(hundreds.toLocaleString());   // 1,000,000
// console.log(hundreds.toLocaleString('en-IN'));   // 1,00,00,000


//++++++++++++ Maths+++++++++++++//
console.log(Math);
console.log(Math.abs(4));  //4
console.log(Math.abs(-4));  //4
console.log(Math.round(4.6));  //5
console.log(Math.ceil(4.3));  //5
console.log(Math.floor(4.2)); //4
console.log(Math.max(4,5,6,3));

console.log(Math.random());  // Always lies between 0 and 1
console.log(Math.random()*10);
console.log(Math.floor((Math.random()*10) + 1));

const min = 10
const max = 20
console.log(Math.floor(Math.random() * (max - min + 1)) + min);