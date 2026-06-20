// Map Filter & Reduce Higher Order Array Methods
let arr = [45,76,88];
// Array Map Method
let a = arr.map((value, index, array)=>{    // map returns an array
    // console.log(value, index, array);   // map method original array ko change nhi karta
    return value + index
})
//  console.log(a);

// Array Filter Method
let arr2 = [23,45,76,8,0,3,5];
let a2 = arr2.filter((a)=>{          // filter returns an array
    return a>10;
})
//  console.log(a2,arr2);            // filter method original array ko change nhi karta
 

// Array reduce method
 let arr3 = [23,13,14,34,345,78,98];
  const reduce_func = (h1, h2) => {
    return h1 + h2
  }
 let a3 = arr3.reduce(reduce_func)  // reduce returns a value
 console.log(a3,);      
 