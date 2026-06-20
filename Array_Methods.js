// Arrays Methods 
let num = [1,2,3,34,4];
let b = num.toString() // b is now string
// console.log(b)
let c = num.join(" and ")
// console.log(c, typeof c)

// pop ek method hai jo ki update karta hai original array ko
let r = num.pop(); // pop returns the popped element
// console.log(num,r);

// push ek method hai jo ki modify karta hai original array ko and return a new array length
let s = num.push(56); //push return the new array length
// console.log(num,s);

// shift removes the first element and return it
let p = num.shift(); // This is method that modifies the original array.
// console.log(p, num);

// The way shift removed an array ; unshift will add an array 
let q = num.unshift(78); // return new array length
// console.log(q,num);

// *****delete method*******
let num2 = [1,2,3,4,5,6,7,8,9];
let num3 = [11,12,13,14,15,16,17,18,19];
// delete num2[0];        // element delete but array length is not change
// console.log(num2.length);
// let newArray = num.concat(num2,num3);  // return new array and concat arrays
// console.log(newArray);       
// console.log(num2);
// console.log(num3);

// sort method
// let compare = (a,b)=>{
    // return a - b
// }
let num1 = [12,56,2,225,78,33,55,56,44,66];
// num1.sort();
// num1.sort(compare);
// num1.reverse();
// console.log(num1);


// Splice and Splice
// console.log(typeof num1);

// let deleted_element = num1.splice(2,4,1021,1022,1023,1024,1025,1026);
// console.log(num1);
// console.log(deleted_element);

// slice doesn't modify the original array it creates a new array 
 newNum = num1.slice(3); // It will return all the elements from 3 till end 
 newNum = num1.slice(3,6);  // The last index is not included 

console.log(newNum);


   

