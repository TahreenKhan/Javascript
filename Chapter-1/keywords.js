const FullName="tahreen khan";
let age=21;
console.log(age);
console.log(FullName)
// we don't use variable var as that's confusing, so we use let and constant, however people used var before let and const came.
// constant need value but let can be declared and left undefined without any value
// two individual curly braces can carry same variable name they are like block , a can be present in both with different of same value, javascript considers it different

{
    let a=21;
    console.log(a);
}
{
    let a =22;
    console.log(a);  
    // this and above, both block value would print without any error. in the console.
}
