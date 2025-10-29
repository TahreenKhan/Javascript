// Question 1
    // let num=Number(prompt("Enter a number\n:"));
    // if(num%5==0){
    //     console.log("Divisible by 5");
    // }else{
    //     console.log("Not Divisible by 5");
    // }
    

// Question 2 

function get_grade(marks){
    if(marks<=100 &&marks>=80 ){
        console.log("A-Grade");
    }else if(marks<=79 && marks>=70){
        console.log("B-Grade");
    }else if(marks<=69 && marks>=60){
        console.log("C-Grade");
    }else if(marks<=59 && marks>=50){
        console.log("D-Grade");
    }else if(marks<=49 && marks>=0){
        console.log("F-Grade");
    }else{
        console.log("Out of reach");
    }
    }


