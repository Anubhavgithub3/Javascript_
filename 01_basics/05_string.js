const name = "Anubhav"
const repoCount = 3
console.log(name + repoCount +"value")

console.log(`hello my name is ${name} and my repo count is ${repoCount}`)

const gameName = new String('AnubhavKumar')
    const name1= "Alice";
    const greeting = `Hello, ${name1}! How are you today?`;
    console.log(greeting); // Output: Hello, Alice! How are you today)


console.log(gameName.__proto__);

console.log(gameName.length);
console.log(gameName.charAt(3));
console.log(gameName.indexOf('u'));

const newString=gameName.substring(0,4);
console.log(newString);


const anotherString = gameName.slice(-3,4);
console.log(anotherString);

const newStringone="   Anubhav      "
console.log(newStringone);
console.log(newStringone.trim());

const url="https://anubhav.com/anubhav%20kumar"
console.log(url.replace('%20','-'));


const newstr="anubhav-kumar-yadav"
console.log(newstr.split('-'));  //. [ 'anubhav', 'kumar', 'yadav' ]