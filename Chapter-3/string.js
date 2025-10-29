let str = "Apna college";
console.log(str.length);
console.log(str[0],str[1],str[2]);
// unlike python where we use str() to convert to string, here we use string(value) to convert to string. 

// there are two ways of printing string out of which template literal is more feasible
let obj = {
    item: "Pen",
    price:10
}
// normal print
console.log("The cost of",obj.item,"is",obj.price,"rupees.");
// template literal similar works like f string in python. they don't use single quote but they use back tick
let SpecialString = `this is template literal`; //this is backtick not single quote. 
let compare_string_method = `The cost of ${obj.item} is ${obj.price} rupees`;
console.log(compare_string_method);


// built-in functions : these don't modify the original string.
let str1="  hello!!!   .";
let str2="I love javascript, javascript is awesome , javascript seems easy as i have learnt other programming languages too."
console.log(str.toUpperCase())
console.log(str);
console.log(str.toLowerCase());
console.log(str1.trim()); //removes whitespaces from both end of the string but does not affect spaces in the middle.
// str.trimStart(), str.trimEnd() , .replace(/\s+/g,"")- this removes spaces in between \s+ in regex
console.log(str.slice(0,4)); // returns part of string.
console.log(str.concat(str1));
console.log(str2.replace("javascript","Python")); //replace function only replaces the first occurance , below is advanced version of replace which changes all occurances
console.log(str2.replace(/javascript/g,"Python")); // this is /regex/g method, it replaces all the occurances.
console.log(str.charAt(0)); //The .charAt(idx) method returns the character at a specific index in a string. If index is out of range, it returns an empty string ("").
console.log(str.charAt(str.length-1)); //this gives last character of a given string.

for(let i=0; i<str.length;i++){
    console.log(str.charAt(i));
}

for(let i=str.length-1;i>=0; i--){
    console.log(str.charAt(i));
}
