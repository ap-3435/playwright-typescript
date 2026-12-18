//function examples


function abc(){
    console.log("demo")
}

abc()

//Parameterized
function parameterizedfunction(id:number,name:string){
    console.log("parameterized")
}
parameterizedfunction(12,"Senthil")

//optional

function optionalfunction(id:number,name?:string){
    console.log("optional")
}

optionalfunction(12,"Lakshmi")


//default
function defaultfunction(id:number=12345,name:string){


    console.log("Default")

    return `${id},${name}`
}

console.log(defaultfunction(undefined,"Lakshmi"))



//Arrow function

// Lambda refers to anonymous functions in programming
// Lambda functios are a consice mechanism to represent  anonymous functions 
// These functions are also called as arrow functions

let arrowfunction=() =>{
console.log("arrow")
}



let arrowfunction1=(id:number,name:string="Lakshmi"):string =>{
console.log("arrow")
return `${id},${name}`
}


console.log(arrowfunction1(123))


// Named function with rest parametrs

function addvalues(...nums:(number|string)[]){
    let sum=0;
  for(let i=0;i<nums.length;i++){
 console.log(nums[i])
  }
}


addvalues(2,4,6,"Lakshmi")




//Anonymous functions

// An anonymous function is a function that does not hav ea name.
//  Instead , It is assigned to a variiable which acts as its name


let val=function() {
    console.log("Anonymous")
}

val()




//Arrow function with no signature

let test=(a:number,b:number)=> a*b

console.log(test(1,11))