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

let arrowfunction=() =>{
console.log("arrow")
}



let arrowfunction1=(id:number,name:string="Lakshmi"):string =>{
console.log("arrow")
return `${id},${name}`
}


console.log(arrowfunction1(123))
