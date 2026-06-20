// // Syncronous Programming
// let a = prompt("What is your name")
// let b = prompt("What is your age")
// let c = prompt("What is your favorite color")
// console.log(a + " is " + b + " year old and has " + c + " favorite color ");

// Asyncronous Programming
// console.log("start");

// setTimeout(function() {
//     console.log("hey I am good");
    
// },3000)
// console.log("End");


// Callbacks 
function loadScript(src, Callback) {
    var script = document.createElement("script")
    script.src = src
    script.onload = function (){
        console.log("Loadedscript with SRC: " + src);
        Callback(src);
    }
    document.body.append(script)
}

 function hello(src){
    alert("Hello world" + src);
 }

 function goodMorning(src){
    alert("goodMorninig" + src);
 }
 loadScript("https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js", hello)