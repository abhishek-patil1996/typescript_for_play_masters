
// for each(),Map(),filter(),reduce(),some(),every()

//for Each() -- execute function once for evry array element
//its take function as parameter

//syntax -- array.forEach( function(Currentvalue,index,array){})

//currentvalue == current element processed in array
// index (optional) == index of current element being processd in array
//array (optional)== the array current elelement belong to

//get index of all fruits along with value

let fruit1 : String[]=[ 'apple', 'pineapple', 'pomogranet', 'kiwi', 'litche' ]

for(let i in fruit1)
{

  console.log(i,fruit1[i])

}



fruit1.forEach(function(element,index){

  console.log(`${index}`,`${element}`)
})

//using arrow function
fruit1.forEach((element,index)=>{

  console.log(`${index}`,`${element}`)

})

//Ex2.
fruit1.forEach((element)=>
{
  console.log(element.toUpperCase())
})

//Map - its create new array with result of calling function on every element  
//its take function asparameter
// returm same number of element that we have in original array

 //get square of each element in array for Ex.[1,2,3] the result should be [1,4,9]

 let numbers :number[] =[1,2,3,4,5]

 let doublednum=numbers.map(function(element){

  return(element *element)

 })

 console.log("Dpubled number",doublednum)

 let Doublenum1=numbers.map((element)=>element*2) //if we have single return statement inside arrow function then {} and retuen statement 0tional
 console.log("Dpubled number",Doublenum1)


 //filter -- creates new array with all elemnts that pass/satisfy function
 //its also take function as parameter
 //it return fewer or same elements as contain in original array


 //get the even number
 let evenum =numbers.filter((num)=> num%2==0)
 console.log("even numbers are:",evenum)

 //reduce() == applies function on every element of array and return single element 
 // arrays.reduce((accumulator,currentvalue , index,array))
 
 // accumulator = accumulated value from previos iteration
 

 //Get the (sum) total of all element in array
 let total=0

 for(let i=0;i<numbers.length;i++)
 {
  total=total+numbers[i]
 }

 console.log("tota is:",total)

 //same thing using  reduce method
  let reducenum = numbers.reduce((total,ele)=>total=total+ele,0)
  console.log(reducenum)

  //some() =checks if any element satisfy the condition
  //return true if any element passes the condition else false
   

  //syntax arrays.some((currentvalue,index,array) {})
  

  //checks elements contains neagative values
  let hasneagative =  numbers.some((ele)=> ele<0)
  console.log(" is neagative number there:",hasneagative)

  //every == check if all elemnts satsify the condition
  // returns true if all elemnts passes the condition, else false

  //syntax arrays.every((currentvalue,index,array) {})

  //Example1
  
  let evenum1=numbers.every((ele)=>ele%2)
 console.log(" are all the number are even:", evenum1)

  //ex2 
   let haspositive=numbers.some((ele)=>ele>0)
  console.log("are all numbers are greater than 0:" , haspositive);
  