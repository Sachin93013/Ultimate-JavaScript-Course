// alert("Hello")

const sum = (a,b,c) =>{
     console.log("Yes I am running" + (a + b + c));
     
    a + b
}

setTimeout(sum, 1000, 1,2,7)  //setTimeout means execute this function after one or two seconds

setInterval(function(){
    alert("setinterval")
}, 5000)                   // setinterval means execute again and again after a particular gap. clearInterval stop the execution

// let a = setTimeout(function() {
//     alert("I am inside of settimeout")
// }, 5000)

// let b = prompt("Do you want to run the settimeout?")
// if("n"== b){
//     clearTimeout(a)
// }
// console.log(a);
