//A callback function : A function  passed as an argument to another function and executed later


//Callback function

//Function that takes callback function as an parmeter
function greet(name:string,callBack:(message:string)=>void){
console.log(name)
callBack("Hello")  //Executing the allback function

}


function showMessgae(message:string){
console.log(message)

}

//Calling the function by passing the callback function

greet("Senthil",showMessgae)



//Example : 2

function sum(a:number,b:number,callback:(result:number)=>void, callback1:(result1:number)=>void){

    let result=a+b
    callback(result)
    callback1(result)
}




//Callback fn

function displayResult(result:number):void{
console.log(result)
}

function displayResult1(result1:number):void{
console.log("callback2")
}

sum(10,20,displayResult,displayResult1)