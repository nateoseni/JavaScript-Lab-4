function greet(name){
    return "Hello "+ name;
}
console.log(greet ("Nate"))


function addNumbers(num1, num2) {
    //return num1 + num2;
    return console.log(num1 + num2);
}
//let result = addNumbers(10, 11);
//console.log(result);
addNumbers(10, 11);

let x = 10;

function changeValue() {
    let x = 5;
    console.log("Local x variable:", x);
}
changeValue();
console.log("Global x variable:", x);

function outerFunction() {
    let count = 0;
    return function() {
        count++;
        return count;
    }
}
counter = outerFunction();
console.log(counter());
console.log(counter());
console.log(counter());