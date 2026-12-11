//step1: write a signatures of the functions
//step2: implement a function
//step3: Calling the function


//Example1:

function getInfo(id:number):string;
function getInfo(name:string):string;

function getInfo(overload:(number|string)):string{

if(typeof overload==="number"){
return(`User Id is ${overload}`)
}
else{
return(`User Name is ${overload}`)
}

}

console.log(getInfo(12))
console.log(getInfo("Senthil"))


