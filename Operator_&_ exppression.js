// Arithmetic Operators
// 1)Write a program to calculate the sum of two numbers.
const num1 = 29;
const num2 = 35;
let sum = num1+num2;
console.log("sum of two nummber is added : "+sum);

// 2)Write a program to find the area of a rectangle (length × width).
const length=35;
const width=2;
let area = length * width;
console.log("area of rectiangle is :" + area);

// 3)Write a program to calculate the remainder when a number is divided by 3.
const number=80;
let remainder= number%3;
console.log("Remainder value is " + remainder);


// 4)Write a program to calculate the square of a number.
let num=7;
let square = num ** num ;
console.log("the square num is :" + square);

// 5)Write a program to calculate the average of 3 numbers
const a=20; 
const b=30;
const c=56;
let average=(a+b+c)/3;
console.log("the average value is :" +average);

// 6)let result = 12 + 8 * 2;
let result1 = 12 + 8 * 2;
console.log("(let result = 12 + 8 * 2;)=" +result1 );


// 7)let result = (12 + 8) * 2;
let result2 = (12 + 8) * 2;
console.log("let result = (12 + 8) * 2 = "+ result2);

// 8)let result = 25 % 4;
let result3 = 25 % 4;
console.log("let result = 25 % 4 =" + result3);

// 9)let result = 3 ** 3 + 2;
let result4 = 3 ** 3 + 2;
console.log("let result = 3 ** 3 + 2=" +result4);

//10) let result = 100 / 5 + 10 * 2;
let result5 = 100 / 5 + 10 * 2;
console.log("let result = 100 / 5 + 10 * 2=" + result5);

// Assignment Operators
// 1)Write a program to increase salary by 10% using assignment operators.
let salary = 35000;
salary += (salary * (10%));
console.log("Updated Salary: " + salary);
// My Salary is :  385000



// 2)Write a program to decrease stock by 5 units.
let stock = 50;
stock -= 5;
console.log("Remaining Stock: " + stock);
// Remaining Stock: 45

//3) Write a program to double a number using the assignment operator.
let number=40;
number *=2;
console.log("Double the number is :" + number);
// Answer is : Double the number is : 80

// 4)Write a program to divide a number by 2 and update it.
let value = 40;
value /= 2;
console.log("Updated Value: " + value);
// Answer is : Divisible the valu is : 20

// 5)Write a program to update score after bonus points.
let score = 80;
score += 10;
console.log("Updated Score: " + score);
//  Answer is : after bonus to the point : 90

//6) let x = 10;
// x += 5;
let x = 10;
x += 5;
console.log("the value is :"+ x);
// output is : 15

// 7)let x = 20;
// x -= 4;
let x = 20;
x -= 4;
console.log("the value is : "+ x);
// output answer is : 16

// 8)let x = 6;
// x *= 3;
let x = 6;
x *= 3;
console.log("this value is :" + x);
// output answers is : 18

// 9)let x = 50;
// x /= 5;
let x = 50;
x /= 5;
console.log("the value is :" + x);
// answer is : 10

// 10)let x = 10;
// x += 5;
// x *= 2;
let x = 10;
x += 5;
x *= 2;
console.log("the value is :" + x);
// answer is : 30

// Comparison Operators
// 1)Write a program to check if two numbers are equal.
const num1=20;
const num2=20;
console.log(num1==num2);

// 2)Write a program to check if a number is greater than 100.
let number=120;
console.log(number>100);

// 3)Write a program to check if two values are strictly equal.
const num1="20";
const num2="20";
console.log(num1===num2);

// 4)// Write a program to compare marks of two students.
let selva=35;
let vignesh=67;
console.log(selva==vignesh);  // equal operator
console.log(selva>vignesh);  // greaterthan operator
console.log(selva<vignesh);  // lessthan operator


// 5)Write a program to check if a number is less than or equal to 50.
let a=35;
let b=67;
console.log(a<=50);  // lessthan equaltoo
console.log(b<=50);  // lessthan equaltoo

// 6)
5 == "5"
console.log(5 == "5")// not consider the string valu only number value

// 7)
5 === "5"
console.log(5 === "5")// this stricky equal is consider the string value

// 8)
10 > 7
console.log(10 > 7) // 10 is greater than 7 its true

// 9)
8 <= 5
console.log(8 <= 5) // 8 is not equal and less than 5 is false     

// 10)
"10" > 5
console.log("10" > 5) // "10"is nat a string it's a number so 10>5 is TRUE

// Logical Operators
// 1)Write a program to allow access only if the user is logged in AND verified.
let isLoggedIn=true;
let isVerified =true;
console.log(isLoggedIn && isVerified)
// true && true = true is output

// 2)Write a program to allow discount if coupon OR membership is valid.
let hascoupon=false;
let ismember=true;
console.log(hascoupon && ismember)
// false && true = false is output

// 3)Write a program to block access if NOT admin.
let isAdmin = false;// opssite to the value is nomined
if (!isAdmin) {
    console.log("Access Blocked");
} else {
    console.log("Welcome Admin");
}

// 4)Write a program to check if a number lies between 10 and 20.
let number = 15;
if (number >= 10 && number <= 20) {
    console.log("Number is between 10 and 20"); //the condition is true 
} else {
    console.log("Number is not between 10 and 20");
}

// 5)Write a program to validate username AND password.
let username = "admin";
let password = "12345";
if (username === "admin" && password === "12345") {
    console.log("Login Successful");
} else {
    console.log("Invalid Username or Password");
}

// 6)
true && false
ans : false

// 7)
true || false
ans :true

// 8)
!true
ans: false oppsite 

// 9)
(5 > 3) && (10 < 20)
console.log((5 > 3) && (10 < 20));
// ans :true && true -- true is the correct answer

// 10)
(5 === "5") || (10 > 2)
console.log((5 === "5") || (10 > 2));
// ans : false || true -- true is the correct answer

// Unary Operators 
// 1)Write a program to increment a number by 1.
let X=10;
X++;
console.log("post increment value :" + X);//answer is 11

// 2)Write a program to decrement a number by 1.
let y=10;
y--;
console.log("post degreement value :" + y);//answer is 19


// 3)Write a program to check the type of a variable.
let x="kalai";
console.log(typeof x);  // typeof means any value inserted to view the logics 

//4) Write a program to toggle a boolean value.
let z=true;
z=!z;
console.log("Toggled value:" +z);// oppesite value answer

// 5)Write a program to demonstrate the difference between x++ and ++x.
let d=5;
console.log("post increment : " + d++);//5
console.log("After Post Increment:", d);//6

let f=5;
console.log("post increment : " + ++f);//6
console.log("After Post Increment:", f);//6


// 6)
let x = 5;
x++;
console.log("post increment : " + x);//6

// 7)
let x = 5;
++x;
console.log("pre increment : " + x)//6

// 8)
let x = 10;
x--;
console.log("post degreement : " + x)//9

// 9)
let x = "Hello";
typeof x;
console.log("value check :" + typeof x); // string value

// 10)
let x = true;
!x;
console.log(" oppsite value :" +!x); // oppsite value is result in false


// Ternary Operator 

//1) Write a program to check if a person is an adult or minor.
let age = 20;
let result = age >= 18 ? "Adult" : "Minor";
console.log(result);// adult is answer

//2) Write a program to check if a number is positive or negative.
let num = -5;
let result = num >= 0 ? "Positive" : "Negative";
console.log(result);// negative



// 3)Write a program to find a maximum of two numbers.
let a = 10;
let b = 20;
let max = a > b ? a : b;
console.log("Maximum number is:", max);// max number is 20


// 4)Write a program to check if a number is even or odd.
let num = 7;
let result = num % 2 === 0 ? "Even" : "Odd";
console.log(result);// odd is the answer


//5) Write a program to return "Pass" or "Fail" based on marks.
let marks = 35;
let result = marks >= 40 ? "Pass" : "Fail";
console.log(result);//fail is the answer

// 6)
let age = 20;
let result=age >= 18 ? "Adult" : "Minor";
console.log(" show the result :" +result)// adult

// 7)
let num = 7;
let remainder =num % 2 === 0 ? "Even" : "Odd";
console.log("the value is remainder : " + remainder);  // odd

// 8)
let a = 10, b = 20;
let c=a > b ? a : b;
console.log("sum of two value is : "c);//20

// 9)
let marks = 35;
let result =marks >= 40 ? "Pass" : "Fail";
console.log("pass or fail : " + result); // fail

// 10)
let x = 0;
let y=x ? "True" : "False";
console.log("its opp reaction" + y);










