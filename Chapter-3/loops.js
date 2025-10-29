// look carefully unlike c(int i ) javascript(let i) is used here let
// while using google chrome , it groups the similar stuff rather than printing it separately, however that's fine , but if you want to print them separately then below is the code
for(let i=0; i<5;i++){
    console.log(i+1+". Apna College.");
}


for(let i=0; i<5; i++){
    console.log("javascript");
}

// calculate sum of 1 to 5
let n=5
let sum = 0;
for(let i=0; i<=n; i++){
    sum+=i;
}
console.log(sum);


// while loop
console.log("Using while loop")
let m=10;
let i = 1;
while(i<=m){
    console.log(i);
    i++;
}

//do while loop
console.log("do while loop printing apna college");
let l=7;
let j = 1;
do{
    console.log(j+". Apna college");
    j++;
}while(j<=l);

//for-of loop +
// applicable on strings and array, prints character; but we don't use this for-of loop for objects
// val is any of the variable and strVar means any of the string , of which character you want .
let str = "Tahreen Khan";
let length=0;
for(let i of str){  //iterator, and i automatically access the string index
    console.log(i);
    length++;
}
console.log(length);

// for-in loops
// for objects: for-in loop

let student = {
    name: "Tahreen khan",
    age:21,
    cgpa:7.5,
    isPass:true
};

for(let i in student){ // here i is key , 
    console.log(i ,student[i]);
}
