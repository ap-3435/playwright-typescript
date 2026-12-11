//var
//let
//const



//1.Scope
//2. Declaraton/Value Assignment
//3. Re-Declaration
//4. Re-Initialization/ Re-Assignment
//5. Hoistig

//1 .  Function scope /Block scope
// var - Function scope
function varScope(){
    var a=10;
    let b=20;
    const c=30;

    if(true){
        let val=50;
        var val1=60;
    }

    console.log(val1);
}

varScope();

//let const - block scope


function letandconstScope(){

    if(true){
        var vr=50;
        let val=20;
        const con=30;
    }

    console.log(vr);
}
letandconstScope();

//2. Declartion / Value Assignment

//var - can e declared without initialization

var x;

console.log(x);

x=10;

console.log(x);

let add=200;

//add=200;

console.log(add);

const c=90; // const must be initialized at the time of declaration

console.log(c);

//3. Re - Declaration

//var - allows re-dec
// let an dconst not allows

var m=100;
var m=200;

console.log(x);

let f1=300;
//let f1=200;


// Re-Initialization / Re-assignment

//var and let llows but const wont


//Hoisting

//console.log(abc);













