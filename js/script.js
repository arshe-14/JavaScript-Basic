// Basic JS Part Start
alert("JavaScript connected");

console.log("JS");

let x = "I am Arshe";
console.log(x);

const m = "I am Arshe";
console.log(m);

let y = 5;
let z = 10;
console.log(y + z);

var a = 20;
console.log(a);

{
  let c = "JavaScript Basic using let";
  console.log(c);
}

{
  var b = "JavaScript Basic using var";
}
console.log(b);

let myName = "Arshe";
let place = "Dhaka";
console.log("My name is" + " " + myName + ". I live in" + " " + place);

let timesTableFive = "Times Table of 5";
console.log(timesTableFive);

let five = 5;
console.log(five + " " + "x" + " " + 1 + " " + "=" + " " + five);
console.log(five + " " + "x" + " " + 2 + " " + "=" + " " + five * 2);
console.log(five + " " + "x" + " " + 3 + " " + "=" + " " + five * 3);
console.log(five + " " + "x" + " " + 4 + " " + "=" + " " + five * 4);
console.log(five + " " + "x" + " " + 5 + " " + "=" + " " + five * 5);
console.log(five + " " + "x" + " " + 6 + " " + "=" + " " + five * 6);
console.log(five + " " + "x" + " " + 7 + " " + "=" + " " + five * 7);
console.log(five + " " + "x" + " " + 8 + " " + "=" + " " + five * 8);
console.log(five + " " + "x" + " " + 9 + " " + "=" + " " + five * 9);
console.log(five + " " + "x" + " " + 10 + " " + "=" + " " + five * 10);
// Basic JS Part End

// Age Group Names Part Start
let age = 29;

// 1st if Start
if (age < 1 || age > 150) {
  alert("Invalid input");
}
// 1st if End

// 1st else if Start
else if (age >= 1 && age < 5) {
  console.log("You are a Toddler");
}
// 1st else if End

// 2nd else if Start
else if (age >= 5 && age < 13) {
  console.log("You are a Child");
}
// 2nd else if End

// 3rd else if Start
else if (age >= 13 && age <= 19) {
  console.log("You are a Teenager");
}
// 3rd else if End

// 4th else if Start
else if (age >= 20 && age <= 29) {
  console.log("You are an Young Adult");
}
// 4th else of End

// 5th else if Start
else if (age >= 30 && age <= 45) {
  console.log("You are a Middle-aged Adult");
}
// 5th else if End

// 6th else if Start
else if (age >= 46 && age < 100) {
  console.log("You are Old-aged Adult");
}
// 6th else if End

// 7th else if Start
else if (age >= 100 && age <= 150) {
  console.log("WOW");
}
// 7th else if End

// Age Group Names Part End

// If else Part Start
let marks = 90;

if (marks > 89) {
  console.log("You got A*.");
} else {
  console.log("Unfortunately, you did not get A*");
}
// If else Part End

// Nested if Part Start
let area = "Dhaka";
let applicantAge = 30;
let salary = 51000;

// 1st if Start
if (area == "Dhaka") {
  // 2nd if Start
  if (applicantAge > 28) {
    // 3rd if Start
    if (salary > 50000) {
      console.log("Congratulations, we were looking for you.");
    }
    // 3rd else Start
    else {
      console.log("Not enough salary");
    }
  }
  // 2nd else Start
  else {
    console.log("You are underaged");
  }
}
// 1st else Start
else {
  console.log("You do not live in Dhaka");
}

// Nested if Part End

// Loop Part Start
for (i = 1; i < 6; i++) {
  console.log(i);
}
// Loop Part End

// For Loop Part Start
let timesTableSeventeen = 17;

for (i = 1; i <= 10; i++) {
  console.log(`${timesTableSeventeen} X i = ${timesTableSeventeen * i}`);
}
// For Loop Part End

// Function Part Start

// Named Function Start
function additionOfXandY() {
  x = 20;
  y = 78;
  z = x + y;
  console.log(z);
}
additionOfXandY(z);
// Named Function End

// Arrow Function Start
let favMovie = () => {
  console.log("My Name Is Khan");
};
favMovie();
// Arrow Function End

// Function Part End

// Array Access Part Start
let countries = ["Bangladesh", "Argentina", "Indonesia", "UAE", "USA", "UK"];
console.log(countries);
// Array Access Part End

// Object Part Start
let member = {
  name: "Arshe",
  area: "Dhaka",
  id: 1,
};
console.log(member);

let memberList = [
  {
    name: "Arshe",
    area: "Dhaka",
    salary: 0,
  },
  {
    name: "Alice",
    area: "UK",
    salary: 80000,
  },
  {
    name: "Bob",
    area: "UK",
    salary: 100000,
  },
];
console.log(memberList);
// Object Part End
