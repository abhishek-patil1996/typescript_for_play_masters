
let numbers : number[]=[1,2,3,4,5,6]

let fruits: string[]=["apple","grapes","banana","kiwi","litche","Avacoda"]

//length is attribute not method
console.log("size of array is :", numbers)
console.log("size of fruits arrays :",fruits)

//PUSH METHOD --- add single/multiple element at the end of array

numbers.push(9,6)
console.log(numbers)

//pop -- remove last element from array

let lastele = fruits.pop()
console.log(lastele)


//shift-- remove frist element from array

let fristnum = numbers.shift()
console.log(numbers)

//unshift --
//add single/multiple element to the begining of array


numbers.unshift(7,6)
console.log(numbers)

//concat -- this method concat one or more array of same data type
// array.concat(array1,...arrayn)

let combinearray = numbers.concat([0,8],[7,9])
console.log(combinearray)



//slice -- it extract the section of array
//starting index will be from 0
//ending index will be exclusiv, for ex.3 is ending index it will be consider 2 (3-2)
//syntax -- Arrays,slice(start index, ending index)

let extractedArray = fruits.slice(1,3)
console.log(extractedArray)

//slipe -- add/remove element from the array from everywhere
//Arrays.slipe(start,Deletcount,item1...itemN)

console.log("current element in fruit array :",fruits)  //[ 'apple', 'grapes', 'banana', 'kiwi', 'litche' ]

let removedele = fruits.splice(1,2) // here 1 is start index and 2 represent how many element to be removed
console.log(removedele)  //[grapes', 'banana']
console.log(fruits)  //['apple', 'kiwi', 'litche' ]


//not removed but added 
fruits.splice(1,0,"pineapple","pomogranet")  
console.log(fruits)  //[ 'apple', 'pineapple', 'pomogranet', 'kiwi', 'litche' ]

fruits.splice(1,2,"cherry","mango")
console.log(fruits)  // ['apple', 'cherry', 'mango', 'kiwi', 'litche' ]


//indexof -- find the index of ele ,if not fount return -1

let cherryindex = fruits.indexOf("cherry")
console.log(cherryindex)

let indexofGuava = fruits.indexOf("guavha")
console.log(indexofGuava)

let indexoflitche = fruits.indexOf("litche",3)
console.log(indexoflitche)

//includes method checks whether element present or not in array and return true ,false accordingly

let isBananaExist = fruits.includes("banana")
console.log(isBananaExist)

let isappleExist = fruits.includes("apple")
console.log(isappleExist)


//tostribng == this method convert array into string 

let numbersString = numbers.toString()
console.log(numbersString)

let myarray: String[]=['a','v','i','o']
let String1 = myarray.toString()
console.log(myarray)
console.log(String1)