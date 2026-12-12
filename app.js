// Problem no :- 01
let num1 = ['4' , '7']
console.log(Math.round(num1));

// Problem no :- 02
let num2 = ['5.3'];
console.log(Math.ceil(num2));

// Problem no :- 03
let num3 = ['8.9'];
console.log(Math.floor(num3));

// Problem no :- 04
let num4 = Math.random();
console.log(num4);

// Problem no :- 05
let num5 = Math.floor(Math.random() * 10);
console.log(num5);

// Problem no :- 06
let num6 = Math.floor(Math.random() * 100);
console.log(num6);

// Problem no :- 07
let num7 = ["42"];
console.log(parseInt(num7));

// Problem no :- 08
let num8 = ['3.14159'];
console.log(parseFloat(num8));

// Problem no :- 09
let btn = document.getElementById("btn");

btn.addEventListener("click", function () {
let num = document.getElementById("inp").value;
num = Number(num);
let roundedNum = Math.round(num);
document.getElementById("result").innerHTML = roundedNum;
});

// Problem no :- 10
let num10 = Math.floor(Math.random() * 6) +1;
console.log(num10);

// Problem no :- 11
let num11 = '36.6';
console.log(Math.round(num11));

// Problem no :- 12
let num12 = ['9.25'] ;
console.log(Math.ceil(num12));

// Problem no :- 13
let n1um = "10";
let n2um = "5.5";
let num = parseInt(n1um);
let Num = parseFloat(n2um);
console.log(num + Num);

// Problem no :- 14
let nUm = Math.floor(Math.random() * 10) *2 +2;
console.log(nUm);

// Problem no :- 15
let input = prompt("Enter a number");
function checkNumber(input) {
let result = parseInt(input);
if (isNaN(result)) {
console.log("Not a valid number");
} else {
console.log("Valid number");
}
}
checkNumber(input);


// Problem no :- 16
let prices = [9.25, 15.75, 20.40, 30.60];
let roundedPrices = prices.map(price => Math.round(price));
console.log(roundedPrices);


// Problem no :- 17

let coin = Math.random();

if (coin < 0.5) {
console.log("Heads");
} else {
console.log("Tails");
}

// Problem no :- 18

function randomNumber(min, max) {
return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(randomNumber(1, 10));


// Problem no :- 19

let text = "Total: 45.90 USD";

let number = parseFloat(text.replace("Total: ", ""));

console.log(number);


// Problem no :- 20

let n = 4.3;

let result = Math.round(n * 2) / 2;

console.log(result);
