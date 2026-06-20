// Q.1
 //let str = "har\""
// console.log(str.length);

// Q.2
//const sentence = "The quick brown fox jumps over the lazy dog.";

// const word = "fox";
// console.log(sentence.includes(word));

// console.log(`The word "${word}" ${sentence.includes(word) ? "is" : "is not"} in the sentence`,);

// startWith & endsWith
// const str1 = "Cats are the best!";

// console.log(str1.startsWith("best!"));
// Expected output: true

// console.log(str1.endsWith("best", 17));
// Expected output: true

// const str2 = "Is this a question?";

// console.log(str2.endsWith("question"));
// Expected output: false

// Q.3
// Convert a give string to lowercase
//   let str3 = "HELLO WORLD"
//   console.log(str3.toLowerCase());

  // Q.4

    let str4 = "Please give Rs 1000";
    let amount =  Number.parseInt (str4.slice("Please give Rs".length));
    // let amount = str4.slice(15);
    console.log(typeof amount);
    
// Q.5
let friend = "Dipak"
friend[3] = "R"
console.log(friend);   // friend is not changed beacause string is immutable
