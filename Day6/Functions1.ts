
//Functions 


//syntax of function

/*

function functionName(parameter):returnType
{


//block of code

}

functionName() //calling/invoking function

*/










//Named Functions = F Declared with Name is called named function 
//named function with no parameter and return type

function  f_name():void
{
  console.log("function with name F")
}

f_name()



//namned Function with paramenter

function add(x:number ,y:number):number{

  return x+y;
}

let res=add(2,4)
console.log(res)



// Named function with Rest parameter -- we can pass N number of parameter

function SUMM(...nums1:number[]){

  let i
  let sum1:number=0

  for(i=0;i<nums1.length;i++)
  {
      sum1= sum1+ nums1[i];

      
  }
  console.log("SUM OF NUMBER" , sum1)
}

SUMM(1,2,3)



//Named function with  Rest parameter and  multiple types


function fun1(...element:(number|String)[]):number
{

 return element.length

}
console.log(fun1("mayuri", "abhi",1,2,3))


//Named function with optional paramter

function display(id:number,name:String,emailid?:String):void
{
console.log("id:",id)
console.log("name:",name)

if(emailid!==undefined)
{

  console.log("Mail id:",emailid)


}

}

display(2,"mayuri")
display(4,"abhi",'mayurip@gmail.com')


///Named function with Default parameter

function fun3(price:number,rate:number=0.5)
{
  
  let discount:number=price*rate
  console.log(discount)

}

fun3(2,4)
fun3(3)