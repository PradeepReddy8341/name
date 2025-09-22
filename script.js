
let count_value = document.getElementById("count");
let message = document.getElementById("message");
let btn = document.getElementById("button")

let count = 0
let intervalid 

function startcounting(){
    
    let input_value = document.getElementById("input").value;
    if(input_value<=0){
       message.textContent="plase enter valid value!";
        return

    }

    message.textContent ="";
    count = 0;
    
    clearInterval(intervalid);
    intervalid = setInterval(()=>{
        if (count<input_value){
            count++
            count_value.textContent=count;
        }else{
            clearInterval(intervalid);
        }
    

    
    },1000)
    
}
btn.addEventListener("click",startcounting);




//let counter = 0;
//let intervalId = setInterval(() => {
  //console.log("Count: " + counter);
  //counter++;
  //if (counter > 5) {
    //clearInterval(intervalId); // stops the repeated execution
  //}
//}, 1000);
