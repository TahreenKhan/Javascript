let name="Tahreen Khan";
name ="tony stark"; //the let function can update itself like this but constant is constant, it cannot be updated.
let age=21;
let perfect_age=21.5;
let capability;
let downside=null;
let good=true;
let x=BigInt("123")  //bigint are used to store large integers that exceed the range of numbers, and you cannot mix and perform operations on bigint and nubmer directly.You can create a BigInt by appending n to an integer or using the BigInt() function. like x = 456789n; 
let y= Symbol("Hello!");
console.log(name); //typeof name : string
console.log(age); //number.
console.log(perfect_age); //number.
console.log(capability); //undefined.
console.log(downside); //object.
console.log(good);   //boolean
console.log(x);
console.log(y);

let student={    //student is object type.
    FullName:"Tahreen khan",
    age : 21,
    CGPA:8.2,
    isPass: true,
}
console.log(student.isPass);
console.log(student["age"]);
// this is object type which means collection of different varibles.
// to acess them individually write in console; student["FullName"] then press enter.
// and to print it from javascript file in console, write: console.log(student.age;) or console.log(student["age"])

//to assign new value in object
student["age"]=student["age"]+1;
console.log(student["age"])
student["name"]="Khan Tahreen Bano Anwar";
console.log(student["name"]);

// even if the object like student is defined as constant in place of let, you can't change student's value but you can change it's keys values, like above we have key name , age, cgpa, etc.