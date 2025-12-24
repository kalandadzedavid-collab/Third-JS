if (10 !== 10) {
  console.log("!!!!!!");
} else if ("giorgi" == "ani") {
  console.log("****");
} else if ("5" === 5) {
  console.log("$$$$$$");
} else {
  console.log("%%%%%");
}

// ფუნქციები

function myFunc1() {
  console.log("Hello world");
}

myFunc1();
myFunc1();
myFunc1();
myFunc1();
myFunc1();

function myFunc2(fName, lName, faName) {
  console.log("Hello " + fName + " " + lName + " " + faName + "-ს ძე");
}

let studentName = "tornike";
let studentSurnmane = "kapanadze";
let fatherName = "zaza"

myFunc2(studentName, studentSurnmane, fatherName);

function miniCalc(num1, num2) {
    console.log(num1 + num2)
}

let number1 = 1;
let number2 = 3;

miniCalc(number1, number2)

function calc(numba1, symbol, numba2) {
    if (symbol == "+") {
        console.log(numba1 + numba2)
    }else if(symbol == "-") {
        console.log(numba1 - numba2)
    }else if(symbol == "*") {
        console.log(numba1 * numba2)
    }
}

let calcNumb = 5;
let calcNumb2 = 10;

calc (calcNumb, "*", calcNumb2)



function greaterNumber(n1, n2) {
    if(n1 > n2) {
        console.log(n1)
    }else if(n1 < n2){
        console.log(n2)
    }
}

let greatNum = 2;
let greatNum2 = 5;

greaterNumber (greatNum, greatNum2)

function calcBirth(birthName, birthYear) {
    console.log("გამარჯობა " + birthName + " შენ ხარ " + (2025 - birthYear) + " წლის")
}

let bornName = "tornike";
let bornYear = 1995;

calcBirth(bornName, bornYear);

function child(name, year) {
    console.log("გამარჯობა " + name + " შენ ხარ " + (2025 - year) + " წლის")
}

child ("gercela", 2001)

function payday(pay) {
    console.log("გამარჯობა, თქვენ დღეს ჩაგერიცხათ " + pay + " ლარი, აქედან ჩამოგეჭრებათ " + (pay / 100 * 21) + " ლარი და დაგრჩებათ " + (pay - (pay / 100 * 21) + " ლარი"))
}

payday(500)

function func1() {
    
}

function func2(a, b) {
    console.log(a + b)
}


let n = 10;
let f = 20;

func2 (n, f)