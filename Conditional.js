//  This code run on browser
//  let a = prompt("Hey whats your age?")
//  a = Number.parseInt(a)
//  if (a<0) {
//     alert("This is an invalid age");
// } 
//  else  if (a<9) {
//         alert("You are a kid and cannot even think of driving")
//  }
//  else  if (a<18 && a>=9) {
//     alert("You are a kid and you can think of driving after 18")
//  }
//  else {
//    alert("You can now drive")   
// }

// HomeWork - Explore switch statement and write a basic program 
// Switch Case
//  let day = "sunday";
//  switch ("monday") {
//    case "monday": 
//       console.log("Today is work day");
//       break;
//    case "sunday":
//    console.log("Today is off day");
//    break;
 
//    default:
//       console.log("Invalid Input");
//       break;
//  }

// Ternary operator
let age = 19;
console.log("You can", (age<18? "Not drive" : "drive"));
