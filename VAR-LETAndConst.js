// var is globally scoped while let & const are block scoped
// var can updated & re-declared within its scope
// Let can be updated but not re-declared
// const can either be updated nor be re-declared
//var a = 45;
let b = "hello";
let c = null;
let d = undefined;
{
    let b = "hyy"  // Let block scope variable hota hai
    console.log(b);
    
}
  console.log(b);
  
