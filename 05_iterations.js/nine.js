const myNums = [1,2,3]

// const mytotal = myNums.reduce(function (acc,currval) {
//     console.log(`acc: ${acc} and currval: ${currval}`);
//     return acc + currval
// },0)
// console.log(mytotal)

const mytotal1 = myNums.reduce( (acc,curr) => acc + curr , 0)
console.log(mytotal1);




const shoppingcart = [
    {
        itemName: "py course",
        price: 5999
    },
    {
        itemName: "java course",
        price: 3434
    },
    {
        itemName: "data science course",
        price: 29999
    }
]
const pricetotal = shoppingcart.reduce(( acc , item ) =>  acc + item.price , 0)
console.log(pricetotal);