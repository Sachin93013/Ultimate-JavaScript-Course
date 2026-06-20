    let p = fetch("https://goweather.herokuapp.com/weather/Ny")
    p.then((response)=>{
        console.log(response.status);
        console.log(response.ok);
        console.log(response.headers);
        
        // return value1.text()    // .text run kiya hai to string mile gi  // .text ya .json me se kisi ek ko hi run kar sakte hai at a time
        return response.json()     // .json run ki to return javaScript object mile ga
    }).then((value2)=>{
        console.log(value2);
        
    })