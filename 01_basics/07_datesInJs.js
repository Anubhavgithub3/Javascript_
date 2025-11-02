// Dates 

let myDate = new Date()
console.log(myDate);  //.   2025-10-13T20:59:16.351Z
console.log(myDate.toString());   // Tue Oct 14 2025 02:29:16 GMT+0530 (India Standard Time)
console.log(myDate.toDateString());  //  Tue Oct 14 2025
console.log(myDate.toTimeString());  // 02:31:41 GMT+0530 (India Standard Time)
console.log(myDate.toJSON());        // 2025-10-13T21:01:41.920Z
console.log(myDate.toLocaleTimeString());   //  2:31:41 AM
console.log(myDate.toLocaleDateString());   // 10/14/2025

console.log(typeof myDate)   // object

let myCreateDate = new Date(2025,0,23)
console.log(myCreateDate.toDateString());  // Thu Jan 23 2025

let myCreateDate2 = new Date(2025 , 0 , 23 , 5 , 3)
console.log(myCreateDate2.toLocaleString());   //   1/23/2025, 5:03:00 AM

let myCreateDate3 = new Date("2025-10-14")
console.log(myCreateDate3.toLocaleString())   // 10/14/2025, 5:30:00 AM


let myTimeStamp = Date.now()
console.log(myTimeStamp)   // 1760389960417
console.log(myCreateDate.getTime());  // 1737570600000
console.log(Math.floor(Date.now() / 1000));  // 1760390149

let newDate = new Date()
console.log(newDate);
console.log(newDate.getDate());
console.log(newDate.getDay());


newDate.toLocaleString('default',{
    weekday: "long",
})