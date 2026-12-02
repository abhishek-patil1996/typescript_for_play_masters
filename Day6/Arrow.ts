//Arrow/lambda function

//Lambda function refer to Anonymous function in programming.
//Lambda function is concise mechanism to represent Anonymous function
//These function is also called as arrow function

//there are 3 part in lambda function
//function optionally have parameter
//Fat arrow notation =>/ Lambda Notation.its also called as Goes to operator
//Statement = represent the function instructon set


//syntax
/*
let variable =():returnType=>{

 // Block of code

}
variable()
*/


//Arrow function without parameter
let var1=():void=>{
 
  console.log("hello")
}
var1()

//Arrow function with parameter

let var2=(x:number,y:number):number=>
{
  return x*y
}
console.log(var2(2,5))

//Arrow function with implicite return
let sum1=(x:number,y:number):number=> x+y
let mul1=(d:number,b:number):number=> d*b
console.log(sum1(3,6))
console.log(mul1(2,4))


//Arrow function with optional parameter
let b=(id:number,name:String,emailid?:String):void=>
{
console.log("id:",id)
console.log("name:",name)

if(emailid!==undefined)
{

  console.log("Mail id:",emailid)


}

}

b(2,"mayuri")
b(4,"abhi",'mayurip@gmail.com')


//Arrow function with Default parameter
let func=(price:number,rate:number=0.5)=>
{
  
  let discount:number=price*rate
  console.log(discount)

}

func(2,4)
func(3)


