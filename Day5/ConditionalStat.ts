
//print even nd odd number

let n:number=20

if(n%2==0)
{
  console.log(`${n} is even number`)
}
else{

  console.log(`${n} is odd number`)
}



//Nested if else -- use to check multiple conditions

//check grade of students as per marks
/*
marks>90 == A 
marks>75 == B
marks>60 ==c
marks>35 ==d

*/

let marks:number=40

if(marks>= 90 && marks<=100)
{
    
  console.log(" A grade")

}else if(marks>=75 && marks<90){

  console.log("B Grade")

}else if(marks>= 60 && marks<75){

   console.log("c grade")
}
else {
  console.log("D grade")
}