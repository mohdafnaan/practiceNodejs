import readline from "readline-sync"

let name = readline.question("what is your name ?:")
// console.log(`👨🏽Enter your name :${name}`);

let age = readline.questionInt("what is your age? :")
// console.log(`🎂 Enter your age : ${age}`);

let likeCoding = readline.question("do you like coding ? :")
// console.log(`💻 Do you like coding ? ${likeCoding}`);
if(likeCoding == "yes"){
    console.log("y");
} else {
    console.log("n");
}

console.log(`👨🏽Enter your name :${name}`);
console.log(`🎂 Enter your age : ${age}`);
console.log(`💻 Do you like coding ? ${likeCoding}`);
console.log("--- summary ---");
console.log(`name : ${name}`);
console.log(`age : ${age}`);
console.log(`likes coding : ${likeCoding}`);

import readline from "chalk"