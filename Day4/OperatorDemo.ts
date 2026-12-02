let a:number= 10 , b:number=20;


//Airthmetic operator
console.log(a+b);
console.log(a-b);
console.log(a/b);
console.log(a%b);
console.log(a*b);
console.log(a**b);


//Assignment operator  =

a=10
b=5
console.log(a+=b);
console.log(a-=b);
console.log(a/=b);
console.log(a%=b);
console.log(a*=b);
console.log(a**=b);

//Difference between == (checks values nut not types) and ===(Strictly equal too checks data/values and its types)

let num1:any=10;
let num2:any="10"

console.log(num1==num2) // true 
console.log(num1===num2)// false num1 is number type data and num2 is string type data



//Logical operator && ||
let d:boolean= true
let c:boolean =false

console.log( d && c)
console.log( d || c)


