// An event is a signal that something has happened. All the DOM nodes generate such signals 
//  let a = document.getElementsByClassName("container")[0]
//  a.onclick = () =>{
//     let b = document.getElementsByClassName("container")[0]
//     b.innerHTML = "Hello World!"
//  }

// .......Add Event Listener & Remove Event Listener.......


   let x = function(e){
      alert("Hello World1!")
   }
   
   let y = function(e){
      alert("Hello World2!")
   }

    btn.addEventListener('click', x)

     btn.addEventListener('click', y)

   let a = prompt("What is your favorite number?")

      if(a == "2"){
         btn.removeEventListener('click', x)
      }