let marks=[85,97,44,37,76,60];
let sum=0;
let total_term=marks.length;
for(let i=0;i<marks.length;i++){
    sum+=marks[i];
}
let average=sum/total_term;
console.log(average);



let price = [250,642,300,900,50];
let final_price;

for(let i = 0; i<price.length; i++){
    price[i]=price[i]-(price[i]*.10);
}
console.log(price);


let companies = [ "Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];
console.log(companies);
companies.shift();
console.log(companies);
companies.splice(1,1,"Ola");
console.log(companies);
companies.push("Amazon");
console.log(companies)


