// Async/Await - Hum kisi bhi function ko async bna sakte hai or uske bad
// uske andar promise ko await  kar sakte hai
// Async function always returns a promise other vlues are wrapped in a promise automatically
// Async insures that a function returns a promise and wraps non promises in it.

async function harry() {
  let delhiWeather = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("27 Deg");
    }, 3000);
  });

  let bangalorWeather = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("21 Deg");
    }, 5000);
  });


// delhiWeather.then(alert)
// bangalorWeather.then(alert)
  console.log("Fetching delhi weather please wait...");
  let delhiW = await delhiWeather
  console.log("Fetched delhi weather is" + delhiW);

  console.log("Fetching bangalor weather please wait...");
  let bangalorW = await bangalorWeather
  console.log("Fetched bangalor weather is" + bangalorW);
  return(delhiW, bangalorW)

}

//     const cherry = ()=>{
//         console.log("Hey I am cherry and I am not waiting");
        
//     }

//     console.log("welcome to weather room");
//    let a = harry()
//    let b = cherry()
//     a.then((value) =>{
//         console.log(value);
//     })
    
  const cherry = async() =>{
    console.log("Hey I am not waiting");
    
  }
    const main1 = async () =>{
        console.log("Welcomr to weather control room");
        let a = await harry()
        let b = await cherry()
    }
     main1()