// Question 1
for(let i=0; i<=100;i++){
    if(i%2===0){
        console.log(i);
    }
}



// console.log("Guess the Number game.");
// // Generates a Random number between 1 to 100.
// let randomNumber= Math.floor(Math.random()*100)+1;
// let guess;

// // Keep user prompting until they guess correctly.
// do{
//     guess = Number(prompt("Guess the number between 1 to 100:"));
//     if (guess!==randomNumber){
//         alert("Wrong guess. Try again!");
//     }
// }while(guess!==randomNumber);
// alert("Congratulations! You guessed the correct number:"+ randomNumber);

console.log("Guess Game no-2!!");
let GuessNum = 23;
Enter_num = Number(prompt("Enter number:"));
while(Enter_num!=GuessNum){
    Enter_num = Number(prompt("You Entered Wrong Number. \nPlease Guess again:"));
}
console.log("Hurray!! You Guessed it.");