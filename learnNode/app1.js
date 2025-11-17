// const readline = require("readline-sync");
import readline from "readline-sync"

let fullName = readline.question("what is your name? :");
console.log(`my name is ${fullName}`);

let age = readline.questionInt("what is your age ? :");
console.log(`my age is ${age}`);
if(age>100){

    console.log("invalid age!");
}
let email = readline.questionEMail("what is your email ? :");
console.log(`my email is ${email}`);

let collage = readline.question("what is your collage ? :");
console.log(`my email is ${collage}`);
