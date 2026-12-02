
//Tuple is fixed length array where each element has specific type
//its help in storing multiple field of different data types together


//tuple with two value of string and number

let tuple1 :[String,number]=["mayu",11]

console.log(tuple1[0])
console.log(tuple1[1])


console.log(tuple1)


//tuple with multiple value

let user:[number,String,boolean,number]=[11,"mayu",true,11]

console.log(user)

//iterating tuple using traditional for loop

for(let i=0;i<user.length;i++)
{

   console.log(user[i])

}
 
