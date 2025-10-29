//This is a code//
// Arithmatic operators.
let a = 5;
let b = 2;
console.log("a+b =",a+b)
console.log("a-b =",a-b);
console.log("a=",a,"b=",b,"a*b=",a*b);
console.log("a/b=",a/b);
console.log("modulus Operator: a%b=",a%b); //this finds remainder.
console.log("Exponentiation a**b=",a**b); //this is to decide power.

// Unary Operators
a++; //post increment: increments from new line, first operates on existing value then increments.
console.log(a); //6   
a--;//post decrement.
console.log(a);
++a;  //pre increment: increments at this line only, first increases value then operates on it.
console.log(a);

// Assignment Operators
// a+=4 means a = a+4; it moves from right to left.
c = 5;
d = 2;
console.log(c);
c+=4; //now c is 9;
console.log(c);
c-=4; //now again c =5;
console.log(c);
c*=4 // now c is 20;
console.log(c);
c%=4; // it's remainder would be zero as 20/4 has 0 remainder.
console.log(c);
d**=2 // this would be 4
console.log(d);

//comparison operatos
e=5;
f=2;
console.log("e==f",e==f); //false
console.log("e!=f",e!=f); //true
console.log("e>=f",e>=f); //true
console.log("e<=f",e<=f); //false
console.log("e>f",e>f); //True
console.log("e<f",e<f); //false
console.log("e===f",e===f); //false
console.log("e!==f",e!==f); //true.


// if a=5 and b ="5" for console.log(a==b), output: true, reason javascript would first decode the string to number and then it would compare both the numbers. this works only if you are using double equal to(a==b) this would only compare values.
// but if you want value and datatype both to be compared, then you must use triple equal to(a===b), console.log(a===b): false. however their values in number is same but their datatype mismatch one is number and ohter is string.

// logical operators.
// And:&&  , OR: || , NOt:!.
let g= 6;
let h=5;
let cond1= g>h; //true
let cond2=g===h; //false
console.log("cond1 && cond2=", cond1&&cond2); //false
console.log("cond1 || cond2=", cond1||cond2); //true
console.log("cond1 ! cond2=",!cond1);

