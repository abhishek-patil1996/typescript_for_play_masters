

// String -- combinations of character or tExt value

/*
single quote -- String literal('single quote')
Double Quote -- String literal('Double Quote')
backtick(` `) -- String Template - when we try to use String variable inside another srting value ${ }


" "or' 'or` `(back tick)

*/

//Declare String

let  str1:string = 'This is String with single quote';
let  str2:string = " This is String with double quote";
let  str3:string = `This is String with backtick quote`;

console.log(str1);
console.log(str2);
console.log(str3);

//when to use backtick operator

let num:number=10;

console.log("number is:",num); //valid
console.log("number is:${num}"); //not valid
console.log('number is: ${num}'); //not valid

console.log(`number is : ${num}`);//valid


//length 

let str :String="hello, Typescript!";

//length-- to find out length of string(how many character in string)

console.log("length of string is:", str.length);
