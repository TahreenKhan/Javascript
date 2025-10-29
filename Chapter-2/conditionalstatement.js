// if statement.

let age = 25;
if(age>=18 && age<=60){
    console.log("You can have a Driving License.");
}
else{
    console.log("You cannot have a Driving License.")
}

// if Statement.
let mode="dark";
let color;
if(mode==="dark"){
    color="Black";
}
if(mode==="light"){
    color="white";
}
console.log(color);

// if-else Statement.
if(mode==="dark"){
    color="Black";
}else{
    color="white";
}
console.log(color);

//else-if Statement
let Age= 30;
if(Age<18){
    console.log('Junior');
}else if(Age>60){
    console.log("Senior");
}else{
    console.log("Middle");
}

// ternary operators
// condition ? expressionIfTrue : expressionIfFalse;
let aGe=15;
let message=aGe>18?"Adult":"not Adult";
console.log(message)

let num=0;
let result= num>0?"Positive":num<0?"negative":"zero";
console.log(result);

function checkevenodd(num){
    return num%2===0?"Even":"Odd";
}
console.log(checkevenodd(7))