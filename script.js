//====chap 09,10===//
//====task 01===//
// city=prompt("Enter your city name");
// if(city==="Karachi" || city==="karachi"){
//     alert("Welcome to city of lights");
// }

//====task 02===//
// gender=prompt("Enter your gender"); 
// if(gender ==="male" || gender==="Male"){
//     alert("Good Morning Sir");
// }
// else if(gender ==="female" || gender    ==="Female"){
//     alert("Good Morning Ma'am");
// }
//====task 03===//
// color=prompt("Enter traffic signal color");
// if(color==="red" || color==="Red"){  
//     alert("Must Stop");
// }
// else if(color==="yellow" || color==="Yellow"){
//     alert("Ready to move");
// }
// else if(color==="green" || color==="Green"){
//     alert("Move now");
// }
//====task 04===//
// fuel=+prompt("Enter remaining fuel in car(in litres)");
// if(fuel < 0.25){
//     alert("Please refill the fuel in your car");
// }
//====task 05===//
// a=4; 
// if(++a === 5){
//     alert("given condition for variable a is true");
// }
// b=82;
// if(b++ === 83){
//     alert("given condition for variable b is true");
// }
// c=12;
// if(c++ === 13){
//     alert("condition 1 is true");
// }
// if(c === 13){
//     alert("condition 2 is true");
// }
// if(++c < 14){
//     alert("condition 3 is true");
// }
// if(c === 14){
//     alert("condition 4 is true");
// }
// materialCost = 20000;
// laborCost = 2000;
// totalCost = materialCost + laborCost;
// if(totalCost === laborCost + materialCost){
//     alert("The cost equals");
// }
// if(true){
//     alert("True");
// }
// if(false){
//     alert("False");
// }
// if("car" < "cat"){
//     alert("car is smaller than cat");
// }
//====task 06===//
// totalMarks=300;
// marksObtained=+prompt("Enter your marks obtained");
// percentage=(marksObtained/totalMarks)*100;
// document.write("<h1>Marks Sheet</h1>");
// document.write("Total Marks: "+totalMarks+"<br>");
// document.write("Marks Obtained: "+marksObtained+"<br>");
// document.write("Percentage: "+percentage+"%"+"<br>");
// if(percentage >= 80){    
//     document.write("Grade: A-one"+"<br>");
//     document.write("Remarks: Excellent"+"<br>");
// }
// else if(percentage >= 70){
//     document.write("Grade: A"+"<br>");
//     document.write("Remarks: Good"+"<br>");
// }
// else if(percentage >= 60){
//     document.write("Grade: B"+"<br>");
//     document.write("Remarks: You need to improve"+"<br>");
// }
// else if(percentage < 60){
//     document.write("Grade: Fail"+"<br>");
//     document.write("Remarks: Sorry"+"<br>");
// }
//====task 07===//
// secretNumber=7;
// guessNumber=+prompt("Guess the secret number between 1 to 10");
// if(guessNumber === secretNumber){
//     alert("Bingo! Correct answer");
// }
// else if(guessNumber === ++secretNumber){
//     alert("Close enough to the correct answer");
// }
//====task 08===//

// number=+prompt("Enter a number to check whether it is divisible by 3 or not");
// if(number % 3 === 0){
//     alert(number+" is divisible by 3");
// }
//====task 09===//
// number=+prompt("Enter a number to check whether it is even or odd");
// if(number % 2 === 0){
//     alert(number+" is an even number");  
// }
// else{
//     alert(number+" is an odd number");
// }
//====task 10===//
// temperature=+prompt("Enter temperature");
// if(temperature > 40){
//     alert("It is too hot outside.");
// }
// else if(temperature > 30){
//     alert("The Weather today is Normal.");
// }
// else if(temperature > 20){
//     alert("Today’s Weather is cool.");
// }
// else if(temperature > 10){
//     alert("OMG! Today’s weather is so Cool.");
// }
//====task 11===//
// num1=+prompt("Enter first number");
// num2=+prompt("Enter second number");
// operation=prompt("Enter operation (+, -, *, /, %)");
// if(operation === "+"){
//     result=num1 + num2;
//     alert("The result of "+num1+" "+operation+" "+num2+" is "+result);
// }
// else if(operation === "-"){
//     result=num1 - num2;
//     alert("The result of "+num1+" "+operation+" "+num2+" is "+result);
// }
// else if(operation === "*"){
//     result=num1 * num2;
//     alert("The result of "+num1+" "+operation+" "+num2+" is "+result);
// }
// else if(operation === "/"){
//     result=num1 / num2;
//     alert("The result of "+num1+" "+operation+" "+num2+" is "+result);
// }
// else if(operation === "%"){
//     result=num1 % num2;
//     alert("The result of "+num1+" "+operation+" "+num2+" is "+result);
// }
//====end====//
//====chap 12,13===//
//====task 01===//
// char=prompt("Enter a character");
// ascii=char.charCodeAt(0);
// if(ascii >=65 && ascii <=90){
//     alert(char+" is an uppercase letter");
// }
// else if(ascii >=97 && ascii <=122){
//     alert(char+" is a lowercase letter");
// }
// else if(ascii >=48 && ascii <=57){
//     alert(char+" is a number");
// }
//====task 02===//
// int1=+prompt("Enter first integer");
// int2=+prompt("Enter second integer");
// if(int1 > int2){

//     alert(int1+" is larger than "+int2);
// }
// else if(int2 > int1){
//     alert(int2+" is larger than "+int1);
// }
// else if(int1 === int2){
//     alert(int1+" is equal to "+int2);
// }
//====task 03===//
// number=+prompt("Enter a number");
// if(number > 0){
//     alert(number+" is a positive number");
// }
// else if(number < 0){
//     alert(number+" is a negative number");
// }
// else if(number === 0){
//     alert("The number is zero");
// }
//====task 04===//
// char=prompt("Enter a character");
// if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u" ||
//    char === "A" || char === "E" || char === "I" || char === "O" || char === "U"){
//     alert(char+" is a vowel");
// }
// else{
//     alert(char+" is not a vowel");
// }
//====task 05===//
// password="Moin@123";
// userPassword=prompt("Enter your password");
// if(userPassword === ""){
//     alert("Please enter your password");
// }
// else if(userPassword === password){
//     alert("Correct! The password you entered matches the original password");
// }
// else{
//     alert("Incorrect password");
// }
//====task 06===//
// greeting="Good day";
// hour=13;
// if(hour < 18){
//     alert(greeting);
// }
//====task 07===//
// time=+prompt("Enter time in 24 hours format (e.g., 1900 for 7pm)");
// if(time >= 0000 && time < 1200){
//     alert("Good morning!");
// }
// else if(time >= 1200 && time < 1700){
//     alert("Good afternoon!");

// }
// else if(time >= 1700 && time < 2100){

//     alert("Good evening!");
// }
// else if(time >= 2100 && time <= 2359){
//     alert("Good night!");
// }
//====end====//

