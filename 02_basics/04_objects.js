// const tinderuser = new Object()

const tinderuser = {}
tinderuser.id = "123abc"
tinderuser.name = "Anubhav"
tinderuser.isLoggedIn = false
// console.log(tinderuser);  //  { id: '123abc', name: 'Anubhav', isLoggedIn: false }


const regularUser = {
    email: "some@gmail.com",
    fullName: {
        userFullName: {
            firstName: "Anubhav",
            lastName: "Kumar"
        }
    }
}
console.log(regularUser.fullName)     // { userFullName: { firstName: 'Anubhav', lastName: 'Kumar' } }
console.log(regularUser.fullName.userFullName.firstName)   //   Anubhav

const Obj1 = {1: "a", 2: "b"}
const Obj2 = {3: "a", 4: "b"}
const Obj3 = {Obj1, Obj2}
console.log(Obj3)     //   { Obj1: { '1': 'a', '2': 'b' }, Obj2: { '3': 'a', '4': 'b' } }

const obj3 = Object.assign(Obj1,Obj2)
console.log(obj3)      //  { '1': 'a', '2': 'b', '3': 'a', '4': 'b' }

const Obje1 = {1: "a", 2: "b"}
const Obje2 = {3: "a", 4: "b"}
const Obje3 = {5: "a", 4: "b"}
// ----- or you can do like this..
const Obje4 = Object.assign({},Obje1,Obje2,Obje3);
console.log(Obje4);   // { '1': 'a', '2': 'b', '3': 'a', '4': 'b', '5': 'a' }
//----------    or you can do this ......
const Obje5 = {...Obje1,...Obje2,...Obje3}
console.log(Obje5);  //  { '1': 'a', '2': 'b', '3': 'a', '4': 'b', '5': 'a' }


const users = [
    {
        id: 1,
        email: "anubhav@google.com"
    },
    {
    },
    {
    }
]
users[1].email
console.log(Object.keys(tinderuser));  // [ 'id', 'name', 'isLoggedIn' ]
console.log(Object.values(tinderuser));  // [ '123abc', 'Anubhav', false ]
console.log(Object.entries(tinderuser)); //[ [ 'id', '123abc' ], [ 'name', 'Anubhav' ], [ 'isLoggedIn' false ] ]
console.log(tinderuser.hasOwnProperty('isLoggedIn'));  // true
console.log(tinderuser.hasOwnProperty('isLogged'));  // false


//----------object part 3----------\\

const course = {
    courseName:" javascript",
    price: "999",
    courseTeacher: "Hitesh"
}
// course.courseTeacher
// const {courseTeacher} = course
// console.locog(courseTeacher);   // Hitesh
const {courseTeacher:Teacher} = course
console.log(Teacher);  // Hitesh


// used in React
const navbar = ({company}) => { // destructring

}
navbar(company = "hitesh")


// {
//    " name": "Anubhav",
//    "courseName": "js",
//    "price": "free"
// }

// [
//     {},
//     {},
//     {},
// ]