let promise = new Promise(function (resolve, reject) {
  alert("Hello");
  resolve(56);
});

console.log("Hello one");
setTimeout(function () {
  console.log("Hello two in 3 seconds");
}, 3000);
console.log("Hey my name is" + " same");
console.log(promise);

  // Fetch google.com homepage ===> console.log("google.com homepage done")
  // Fech data from the data api
  // Fetch pictures from the server
  // Print donwloading
  // Rest of the script
