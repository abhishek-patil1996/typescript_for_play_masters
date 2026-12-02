//Callback functions : functions that passed as an argument to another function & executed later.



//function that take callback function as parameter
function greeet(name:String, CALLBACK:(Message:String)=>void)
{

  console.log(name)
  ShowMessage("mayuri here")  //executing the callback function
  

}


//callback function
function ShowMessage(Message:String)
{

  console.log("hi")

}

greeet("mayuri",ShowMessage)  //calling greet function by passing the callback function


//Example2 
function sumup(n:number,v:number,callback:(result:number)=>void)
{
  let res1 = v+n;
  displayResult(res1)


}


//callback function 
function displayResult(result:number):void
{
  console.log(result)
}

sumup(1,2,displayResult)