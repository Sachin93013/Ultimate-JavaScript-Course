
    setTimeout(() =>{
        console.log("Hacking wifi...Please wait...");
    }, 1000)

        // console.log(rahul);
        
        // Only the synchronus code will be handled in try
    try{
        // setTimeout(()=>{          // you have scheduled this code at very least.Now after scheduling
        //     console.log(rahul);    // it's not try - catch's guarantee that it'll work
        // },100)
            console.log(rahul);
    }
    catch(error){
        console.log("It is not a error" + error);
        
    }
     setTimeout(() =>{
        console.log("Fetching username and password....Please wait.....");
        
        
    }, 2000)

     setTimeout(() =>{
        console.log("Hacking Rahul's facebook id.... Please wait");
    }, 3000)

     setTimeout(() =>{
        console.log("Username and password of Rahul(+919336057754) fetched....Please wait");
    }, 4000)


    
    
     