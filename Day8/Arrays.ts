//Arrays in ts is special type of variables that stores a multiple values.
// value can be of same data type or different type
//array can be declared with ..[] or generic type Array<T>
//Array index start from 0.
// Array are orderd collection of element


let a1:String[]=[]; //Declaration

a1[0]="mayu"  //initialization
a1[1] ="abhi"
a1[2]="lau"

 
console.log(a1)

let a2:String[]=["mayur","abhi","sayali","mau"]
console.log(a2)



//Approach 2===using Generic Array<T> type

let employee:Array<String>=["vishal","vaibhav","sae","linda"]

let b2:Array<number>=[1,3,4]

let mixdata:Array<any>=["mayu",1,2,true,null]

let data:Array< number | String>=["mayu",1,"vim"]

console.log(employee)
console.log(b2)

console.log(data)

//iterating Array using forloop

console.log(employee.length)

for(let i=0;i<employee.length;i++)  //i<=employee.length-1
{
  console.log(employee[i])
}

//iterating using for in loop

for(let i in employee)
{
  console.log(employee[i])
}

//iterating using for of loop

for(let value of mixdata)
{
  console.log(value)
}


// passing array to the function ==== searchinf element in array
 

function ele_search(ele:number,arr:number[])
{

  for(let i=0;i<arr.length;i++)
  {
      if(ele ===arr[i])
      {
         return true
      }

           return false

  }
}


let arr1:number[]=[1,2,3,4,5]

console.log(ele_search(0,arr1))

//function takes array as parameter and also return array

//take one array and convert that arrays var into uppercase and return same array

function f1(arr:String[])
{
  let res:String[]=[]
  for(let i=0;i<arr.length;i++)
  {
    
   res[i]=arr[i].toUpperCase()

  }
   return res;
}

let arr2:String[]=["hi","MAYU"]
console.log(f1(arr2))