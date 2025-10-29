let heroes = ["Ironman","Hulk","Thor","Batman"];
let marks=[45,64,66,23,88];
let infor = ["rahul",86,"Delhi"];
console.log(heroes[0], marks[2]);
console.log(heroes)
console.log(heroes.length);
// Array is a special type of object. just like objects arrays too have a key value pair but, at the place of key we use index here so it's like index-value pair.
// strings are immutable in javascript but arrays are mutable in javascript

// for loop for array: here i holds index of an array
for(let i=0;i<marks.length;i++){
    console.log(marks[i]);
}

//for of loop for array: here i hold directly elements of array not the indes
for(let i of heroes){
    console.log(i);
}

//for in loop for array: mostly used for objects but can also be used for arrays.
// here i holds index just like regular for-loop
// as this works best with object, it's not recommended for arrays, but we can use it.

for(let i in infor){
    console.log(infor[i]);
}

