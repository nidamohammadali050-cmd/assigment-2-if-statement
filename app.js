// if statement question no. 1
var num = prompt("Enter tour number ")
if(num >= 65 && num < 90) {
  console.log("uppercase alphabads")
}
else if(num >= 97 && num < 122){
  console.log("lowercase alphabads")
}
else console.log("invalid number")

 // Question number 2 
var number1 = +prompt("Enter Your number") 
var number2 = +prompt("Enter Your number")
if(number1 > number2) {
     console.log("number1 is larger")
}
else if (number2 > number1) {
    console.log("number2 is larger")
}
else console.log("boths are equal")

//Question number3

var userNumber =  +prompt("Enter your number")
if (userNumber%2 == 0 )
    console.log("positive")
else if(userNumber%3 == 0 )
    console.log("negative")
else console.log("zero")

//Question 4

var vowel = prompt("write any alphabad")
if (vowel == "a" || vowel == "e"|| vowel == "i" || vowel == "o" || vowel == "u") {
    console.log("true")
}
else console.log("false")

//Question 5
var password = "Nida 0000"
var code = prompt("Please enter correct password")

if(code == ""){
    console.log("Please enter correct password")
}
else if(code == password) {
    console.log("Correct! The password you entered matches the original password")
}
else console.log("incorrect password")

//Question 6
//var greeting;
//var hour = 13;
//if (hour < 18) {
//greeting = "Good day";
//else
//greeting = "Good evening";
//}    in correct question 
var greeting;
var hour = 13;
if (hour < 18) {
console.log( "Good day");
}
else console.log("Good evening");

//Question 7
var time = prompt("Please enter a time")
if(time >= 0000 && time < 1200)  {
console.log("Good Morning")
}
else if(time >= 1200 && time < 1700) {
    console.log("Good afternoon")
}
else if(time >= 1700 && time < 2100) {
    console.log("Good evening")
}
else if (time >= 2100 && time < 2359) {
    console.log("Good Night")
}
else console.log("Invalid time")
