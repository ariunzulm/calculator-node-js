const args = process.argv;

// console.log(args);

const a = Number(args[2]);
const b = Number(args[4]);
const operator = args[3];

console.log(operator);

let result;
if (a === isNaN || b === isNaN) {
  console.log("it is not a number");
}
if (operator === "+") {
  result = a + b;
}
if (operator === "-") {
  result = a - b;
}
if (operator === "*") {
  result = a * b;
}
if (operator === "%") {
  result = a % b;
}
console.log(`Operated result ${result}`);
