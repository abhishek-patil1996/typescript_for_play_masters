// console.log("learning Typscript") ctrl+/

/*console.log("learning Typscript")   Shift +alt +A
console.log("learning Typscript")
console.log("learning Typscript")
console.log("learning Typscript")
console.log("learning Typscript")
*/ 



//var -- functinal scope

function varscope()
{ 

  if(true)
  {
     var x= 10
     console.log(x)
  }

  console.log(x)
}

varscope()


//block scope - let and const

function blockscope()
{

   if (true)
  {
     let msg = " mayur"
     const msg2 = " abhi"

     console.log(msg)
     console.log(msg2)

  }

    // console.log(msg) //cannot access 
    // console.log(msg2) //cannot access 

}
 blockscope()


 //scopediff

 function scopediff()
 {

     if(true)
     {
         var num1= 10
         let num2= 20
         const num3= 30

         console.log(num1)
         console.log(num2)
         console.log(num3)


     }
   
         console.log(num1) // accessible - functinal scope
        // console.log(num2) //not accessible - Block scope
        // console.log(num3)//not accessible - Block scope


 }


 /// declaration & value assignment

 // var and let can be declared without initialization.we cannot declared const without initialization

 var x;
 console.log(x)
 x=30;
 console.log(x)
 
 let y;
 console.log(y)
 y=30;
 console.log(y)



 const c= "mayu"
 console.log(c)


 //Re-declaration-- var allow redeclaration    ,const and let not allow

 var age= 10
 var age=30
   

 //Re-initialization -  ReDeclaration -- var & let Reinitialization is allowed ,const not allow

 var num = 10;
 num=20;
 console.log(num)

 let num2=40;
  num2=39
  console.log(num2)

const num1 =20
console.log(num1)



//hoisting
 //var is hoisted with undefined and let and const (not initialize error)

 console.log(q)
 var q = 10;
 console.log(q)







