let array = ["meena","teena","leena","cheena","heena"];
let array2 = ["hello","mello","tello","kello","lello"];
let array3=[1,2,3,5,6];
let array4 = ["ironman","batman"];
array.push("deena");
console.log(array);
array.pop();
console.log(array);
console.log(array.toString());
console.log(array.concat(array2,array3,array4))
array4.unshift("NeonMan");
console.log(array4);
array4.shift();
console.log(array4);
console.log(array.slice(1,3)); // this returns a part of array without changing.

// splice
  //splice(startindex,delcount,newE1): startIdx → The index where the operation begins.
// delCount → The number of elements to remove (if 0, no elements are removed).
// newEl1, newEl2, ... → Elements to add at startIdx (optional).

// splice remove
let colors = ["Red", "Green", "Blue", "Yellow"];
// Remove 2 elements starting from index 1
let removed = colors.splice(1, 2);
console.log(colors);  // Output: ["Red", "Yellow"] (modified array)
console.log(removed); // Output: ["Green", "Blue"] (removed elements)
// 👉 Explanation: "Green" and "Blue" are removed from index 1.

// splice adding
let num2= [1, 2, 3, 5];
// Add "4" at index 3
num2.splice(3, 0, 4);
console.log(num2); // Output: [1, 2, 3, 4, 5]
// 👉 Explanation: No elements are deleted (delCount = 0), and "4" is inserted at index 3


// splice replacing
let months = ["Jan", "Feb", "March", "May"];
// Replace "March" with "Mar" and "April"
months.splice(2, 1, "Mar", "April");
console.log(months); // Output: ["Jan", "Feb", "Mar", "April", "May"]
// 👉 Explanation: "March" is replaced by "Mar" and "April"

// splice: Removing all Elements after certain index.
let arr = [10, 20, 30, 40, 50];
// Remove all elements starting from index 2
arr.splice(2);
console.log(arr); // Output: [10, 20]
// Explanation: Everything from index 2 onward is deleted.


// splice: using splice to clone an array.
let original = [100, 200, 300];
let clone = original.splice(0);
console.log(clone);    // Output: [100, 200, 300] (new array)
console.log(original); // Output: [] (original array is emptied)
// 👉 Explanation: The entire array is removed and stored in clone.


// array.splice(startIndex, 0, newItem1, newItem2);


let guests = ["Alice", "Bob", "Charlie", "David", "Eve"];
console.log("Original guest list:", guests);
guests.splice(2,1);
guests.splice(4,0,"Frank");
guests.splice(3,1,"Grace");
console.log("Updated guest list:", guests);

