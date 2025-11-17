// what is dotnv?
//dotnv is  a node.js package that loads environment from a .env file into process.env 

//this is useful because : 
//. you dont want secret(API keys , DB passwords ) inside your code.
/*. you want diff config fopr dev, stagging, production.
  . you want clean, maintable configuration.

  command for installation of dotnv
  -->  npm i dotnv */


import dotenv from "dotenv"
dotenv.config(); // loading content from .env

let name = process.env.FULLNAME;
let collage = process.env.COLLAGE;
let email = process.env.EMAIL;
let password = process.env.PASSWORD;
let phone = process.env.PHONE;

console.log(name);
console.log(collage);
console.log(email);
console.log(password);
console.log(phone);