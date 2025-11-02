// for of 


const arr = [ 1,2,3,4,5]
for (const num of arr) {
    console.log(num);
    
}

const greeting = ["hello" ,"world"]
for (const greet of greeting) {
    console.log(`each char is ${greet}`);
}


//           Maps            \\
//unique values not duplicat

const map = new Map()
map.set('In',"India")
map.set('USA',"United State of America")
map.set('Russ',"Russia")
map.set('In',"India")

console.log(map);
for (const key of map) {
    console.log(key);
}

for (const [key,value] of map) {
    console.log( key ,' - ' , value );
}

// const myObject = {    // not iteratable using Object
//     'game1': 'NFS',
//     'game2': 'spiderman'
// }
// for (const [key , value ] of myObject) {
//     console.log(key , ' - ', value);
    
// }

