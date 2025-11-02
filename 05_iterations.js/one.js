// for

for (let i = 0; i <= 10; i++) {
    const element = i;
    if (element == 3){
        console.log("3 is the best number");
    }
    console.log(element);
    
}
// console.log(element);

for (let i = 1; i<= 10;i++){
    console.log(`outer loop value : ${i}`);
    for( let j= 1; j<= 10;j++){
        //console.log(`Inner loop value ${j} and innner loop ${i}`);
        //console.log(i + ' * ' + j + ' = ' + i*j);
        
    }
}


let MyArray = ["flash","batman","superman"]
console.log(MyArray.length);
for (let i = 0; i < MyArray.length; i++) {
    const element = MyArray[i];
    console.log(element);
    
}


//  break and continue   \\

for (let i = 1; i < 20; i++) {
    if (i == 5){
        console.log("Detected 5");
        break;
    }
    console.log(`value of i is ${i}`);
}

for (let i = 1; i < 20; i++) {
    if (i == 5){
        console.log("Detected 5");
        continue;
    }
    console.log(`value of i is ${i}`);
}
