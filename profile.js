// profile.js - my profile card
const firstName = "Niko";
const lastName = "Bukhovtsevi";
let age = 20;
let sessionDone = 2;
const isStudent = true;
let isEmployed = true;
let hobbies = ["violin", "games", "cooking"];

console.log("===== Profile Card =====");
console.log(`Hi, I am ${firstName} ${lastName}.`);
console.log(`I am ${age} years old.`);
console.log(`I have completed ${sessionDone} session(s).`);
console.log(`I am a student: ${isStudent}.`);
console.log(`I am employed: ${isEmployed}.`);
console.log(`My hobbies are: ${hobbies.join(", ")}.`);
console.log("=========================");
