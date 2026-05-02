const readline = require('readline-sync');

let studentName = readline.question("Enter your name: ");
console.log("Hello " + studentName);

let textDataType = readline.question("1. What data type is used for text? ");
let calculationValue = readline.question("2. What is 5 plus 5? ");
let comparisonSymbol = readline.question("3. What is the operator for strict equality? ");
let typesQuantity = readline.questionInt("4. How many primitive data types exist? ");
let logicType = readline.question("5. Is 'true' a boolean or a string? ");

console.log(textDataType);
console.log(calculationValue);
console.log(comparisonSymbol);
console.log(typesQuantity);
console.log(logicType);