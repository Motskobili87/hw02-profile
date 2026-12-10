//My Profile - and update of last position changes
const firstName = "Nino";
const lastName = "Motskobili";
let age = 39;
let worksFor = "Tourinvest Group";
let position = "Data Analyst";
const hasChildren = true;

let msg = (`I am ${firstName} ${lastName}, ${age} years old. I work for ${worksFor} as ${position}. Has children: ${hasChildren}`);
console.log(msg);

position = "Head of Digital Transformation";

console.log(`I was lately promoted to ${position}.`);

console.log(typeof firstName)
console.log(typeof age )
console.log(typeof hasChildren)