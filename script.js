// Print numbers from 1 t0 10

// for (let i = 1; i < 11; i++) {
//   console.log(i);
// }

// Print only even number from 1 t 20

// for (let i = 1; i < 21; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }
// Alternate method
// for (let i = 2; i < 21; i += 2) {
//   console.log(i);
// }

// Print number 10 to 1

// for (let i = 10; i > 0; i--) {
//   console.log(i);
// }

// Print the yes word 5 times

// for (let i = 501; i < 506; i++) {
//   console.log("Yes");
// }

// Print the number wheather it is even or odd form 1 to 10

// for (let i = 1; i < 11; i++) {
//   if (i % 2 === 0) console.log(`${i} : is even number `);
//   else console.log(`${i} : is odd number `);
// }

// ask a user for a number and say it is positive or negative

// let num = +prompt(
//   "Enter the number you want to check weather it is negative or positive"
// );

// if (num >= 0) {
//   console.log(`${num} it is positive number`);
// } else {
//   console.log(`${num} it is negative number`);
// }

// Ask user to put the age and tell they can eligibal for vote or not

// let user = +prompt("Enter your age ");
// if (user > 18) {
//   console.log("Eligable for vote");
// } else {
//   console.log("Not eligable for vote");
// }

// All craitaria of prompt

// let age = prompt("Enter your age ");

// if (age === null) {
//   console.error("Tune cancle dabaya");
// } else {
//   if (age.trim() === "") {
//     console.error("Bhai tu space daba raha hai yarr kuch likhle");
//   } else {
//     age = parseInt(age.trim());
//     if (isNaN(age)) {
//       console.log(
//         "Bhai yaar charater mat likh number likh age charater me nai hoti"
//       );
//     } else {
//       console.log(`${age} valid age `);
//     }
//   }
// }

//  Print multiplication table of 5
// Use loop to print 5 × 1 to 5 × 10.

// for (let i = 1; i < 11; i++) {
//   console.log(`5 X ${i} = ${5 * i}`);
// }

// Count how many numbers between 1 and 15 are greater than 8
// Loop and count conditionally.

// let count = 0;

// for (let i = 1; i < 16; i++) {
//   if (i > 8) {
//     count++;
//   }
// }
// console.log(count);

// Ask user for password and print access status
// Hardcoded correct password. Compare with user input.

// let correctpass = "12345";

// let userpass = prompt("Enter Your password");

// if (userpass === correctpass) {
//   console.log("Its a correct password your access is granted");
// } else {
//   console.log("Login Failed");
// }

// Print numbers divisible by 7 from 1 to 50
// Use modulo % and loop.

// for (let i = 1; i < 51; i++) {
//   if (i % 7 === 0) {
//     console.log(i);
//   }
// }

//  Allow only 3 attempts to enter correct password
// If user gets it right early, stop. If not → “Account locked”

// let correct = "1234";
// let attempts = 4;

// for (let i = 1; i < attempts; i++) {
//   let userpass = prompt("Enter Password you have only 3 trys");
//   if (userpass === correct) {
//     console.log("Correct Password");
//     break;
//   } else {
//     console.log(`Incorrect password ${attempts - 1}`);
//   }

//   if (i === attempts) {
//     console.log("Account Block");
//   }
// }

// Another method

// Ask user for words until they type “stop”. Count how many times they typed “yes”
// Loop until "stop" is typed. Count "yes".

// let countYes = 0;

// while (true) {
//   let word = prompt("Enter a word and typr stop to finish :  ");

//   if (word === "stop") {
//     console.log("You type stop");
//     break;
//   }

//   if (word === null) {
//     console.log("Chutiye cancle kyu daba raha hai");
//   }

//   if (word === "yes") {
//     countYes++;
//   }
// }

// console.log(`You typed yes ${countYes} times`);

// Sum of all odd numbers from 1 to 30
// Add only odd numbers. Print final sum.

// let count = 0;
// for (let i = 1; i < 31; i++) {
//   if (i % 2 === 1) {
//     count += i;
//   }
// }

// console.log("Sum of odd numbers from 1 to 30 is: " + count);

// Class me karvaya hai wo

//Ask user’s age and check if eligible to vote
// If age >= 18 → “Eligible”, else → “Not eligible”

// let age = prompt("Enter Your Age");

// if (age === null) {
//   console.error("Bro tu cancle daba raha hai");
// } else {
//   if (age.trim() === "") {
//     console.error("Bro Khali Maat chod kuch Likh");
//   } else {
//     age = Number(age.trim());
//     if (isNaN(age)) {
//       console.log("Bro Age number me hoti hai number dal yaar bhai");
//     } else {
//       if (age < 0) {
//         console.log("Ammanya Age");
//       } else if (age > 120) {
//         console.log("You are not eligible for vote");
//       } else if (age > 18) {
//         console.log("You are  eligible for vote");
//       } else {
//         console.log("You are not eligible for vote");
//       }
//     }
//   }
// }

// same program else if codition is applied

// let age = prompt("Enter Your Age");

// if (age === null) {
//   console.error("Bro tu cancel daba raha hai");
// } else if (age.trim() === "") {
//   console.error("Bro khali mat chod kuch likh");
// } else if (isNaN(age.trim())) {
//   console.error("Bro age number me hoti hai, number dal yaar");
// } else if (age.trim() > 18) {
//   console.log("You are eligible for vote");
// } else {
//   console.log("You are not eligible for vote");
// }

//  Count how many numbers between 1 and 15 are greater than 8
// Loop and count conditionally.

// let count = 0;

// for (let i = 1; i < 16; i++) {
//   if (i > 8) {
//     count++;
//     console.log(i);

//   }
// }

// console.log(`Total count is : ${count}`);

//Ask user for password and print access status
// Hardcoded correct password. Compare with user input.

// let pass = "Parshva";
// let userpass = prompt("Enter Your password");

// if (userpass === null) {
//   console.log(" cancle mat daba ");
// } else {
//   userpass = userpass.trim();

//   if (userpass === "") {
//     console.log("Blank Mat Rakh Password likh");
//   } else if (userpass === pass) {
//     console.log("Correct password");
//   } else {
//     console.log("Incorrect Password");
//   }
// }

// Level 2 – Slightly Tougher but Logical
// 11. Allow only 3 attempts to enter correct password
// If user gets it right early, stop. If not → “Account locked”

// let attempts = 0;
// let pass = "Parshva";
// let sacha = false;
// let userpass = prompt("Enter the password");
// attempts++;

// if (userpass === pass) sacha = true;

// while (userpass !== pass) {
//   if (attempts === 3) {
//     console.error("Account Locked");
//     break;
//   }
//   userpass = prompt("Enter the password");
//   if (userpass === pass) sacha = true;
//   attempts++;
// }

// if (sacha === true) console.log("Account Opened");

// Allow only 3 attempts to enter correct password
// If user gets it right early, stop. If not → “Account locked”

// Second method

// let attemps = 0;
// let sachapass = "Patel";
// let userpass = prompt("Enter A password");
// attemps++;

// while (sachapass !== userpass && attemps < 3) {
//   userpass = prompt("Enter A password");
//   attemps++;
// }

// if (attemps === 3 && sachapass !== userpass) {
//   console.error("Account Locked");
// } else {
//   console.log("Account Opened");
// }

// For loop

// let spass = "Patel";
// let iscorrect = false;

// for (let attemps = 1; attemps < 4; attemps++) {
//     let userpass = prompt("Enter Password");
//     if(spass === userpass){
//         console.log("Account opened");
//         iscorrect = true;
//         break;

//     }
// }

// if(!iscorrect){
//     console.error("Account Locked");

// }

// 12. Ask user for words until they type “stop”. Count how many times they typed “yes”
// Loop until "stop" is typed. Count "yes".
// let count = 0;
// let user = prompt("Enter a words and stop to kill loop");

// while (user !== "Stop") {
//   if (user === "yes") {
//     count++;
//   }
//   user = prompt("Enter a words and stop to kill loop");
// }

// console.log(`You type yes for ${count} times`);

//Print numbers divisible by 7 from 1 to 50
// Use modulo % and loop.

// for (let i = 1; i < 51; i++) {
//   if (i % 7 === 0) {
//     console.log(i);
//   }
// }

// Sum of all odd numbers from 1 to 30
// Add only odd numbers. Print final sum.
// let count = 0;
// for (let i = 1; i < 31; i++) {
//   if (i % 2 === 1) {
//     count += i;
//   }
// }
// console.log(`Total sum of odd numbers from 1 to 30 is ${count}`);

// 15. Keep asking number until user enters an even number
// Use while loop. Stop only if input is even.

// let user = +prompt("Number banato");

// while (user % 2 !== 0) {
//   user = +prompt("Number banato");
// }

// console.log(`Even Number Entered ${user}`);

// 16. Print numbers between two user inputs
// Input start and end using prompt() → print all between.

// let users = +prompt("Enter a start number ");
// let usere = +prompt("Enter a end number ");

// if (users > usere) {
//   console.error("Bro esa kese chale ga yaar ");
// }

// for (let i = users; i <= usere; i++) {
//   console.log(i);
// }

// 17. Print only first 3 odd numbers from 1 to 20
// Use loop. Stop with break after 3 odd prints.

// let count = 0;

// for (let i = 1; i < 21; i++) {
//   if (count === 3) break;
//   if (i % 2 === 1) {
//     console.log(i);
//     count++;
//   }
// }

// 18. Ask user 5 numbers. Count how many are positive
// Use loop + condition + counter.

// let counter = 0;
// for (let i = 1; i < 6; i++) {
//   let user = +prompt("Enter a numbers");
//   if (user >= 0) counter++;

// }

// console.log(`You Typed ${counter} positive number`);

// 19. ATM Simulator – Allow 3 withdrawals
// Start with ₹1000 balance. Ask withdrawal amount 3 times.
// If enough balance → deduct
// Else → print “Insufficient balance”

// let balance = 1000;
// let flag = false;

// let count = 0;

// while (balance > 0 && count !== 3) {
//   let useramt = +prompt("Enter Amount to withdraw");
//   count++;

//   if (useramt <= balance) balance -= useramt;
//   else {
//     flag = true;
//     break;
//   }
// }

// if (flag === true) {
//   console.log("Insufficent Balance");
// }
// console.log(`Balance : ${balance}`);
