//Overloading 
//1. create signature of function ( means function without body)
//2. implement function
//3.call function



//function overloading ___ with different parameter type
function getInfo(id:number):String
function getInfo(name:String):String


function getInfo(param: number | String):String
{
  
  if(typeof param === "number")
  {
    return(` id is ${param}`)
  }
  else{

    return(` username is ${param}`)
  }

}
console.log(getInfo("mayuri"))
console.log(getInfo(2))



//function  overloaded --with different number of parameters

function add(a:number,b:number):number
function add(a:number,b:number,c:number):Number

function add(a:number,b:number,c?:number):number
{  
   
  if(c===undefined)
  {
    return a+b
  }

  return a+b+c

}

console.log(add(12,10))
console.log(add(12,10,20))


//different parameter and  diff return type

function processInput(a:String):String
function processInput(a:number):number

function processInput(a: String | number): String | number
{    

   if(typeof a==="number")
   {
     return a*3
   }
   else{
    
    return a.toLowerCase()
   }

   

}

console.log(processInput("mayu"))
console.log(processInput(10))

//ex4
function greet(name:String):String
function greet(age:number):String
function greet(ismarried:boolean):String


function greet(var1: String | number| boolean):String
{
    if(typeof var1==="number")
    {  
      return ` age is  ${var1}`;
       
    }
    else if (typeof var1==="number"){

      return `hello ${var1}`;
    }
    else{

       let result:String= var1?"married":"unmarried"
       return result;
    }

}


console.log(greet("mayuri"))
console.log(greet(4))
console.log(greet(false))


