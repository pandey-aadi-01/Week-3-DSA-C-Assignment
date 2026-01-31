// 1. Write a function called canVote that returns true or false if the age of a user is > 18
/**
 * function CanVote(age)
 {

 if(age >= 18){
     return true ;
 }
 else{
     return false;
 }

 }
console.log(CanVote(19));


// 2.
// Write an if/else statement that checks if a number is even or odd. If it's even, print "The number is even." Otherwise, print "The number is odd."

function check(num) {
  if (num % 2 === 0) {
    return " Even ";
  } else {
    return " Odd ";
  }
}

console.log(check(12));
console.log(check(11));

// 3.Write a function called sum that finds the sum from 1 to a number n

function sum(n) {
    for (let i = 0; i <= n; i++) {
        console.log(i);

    }
    return n;
}
console.log(sum(7));

//  4 .Write a function that takes a number n and prints all even numbers from 1 to n

// function ENUM (n)
// {
//     for (let i=1; i <= n; i++)

//     {

//         if(n % 2 === 0 ){
//             console.log( " Even " , i);

//         }
//     }
//     return i;
// }

// console.log(ENUM(10));


// 5 Write a function that takes a number n and  returns the sum of numbers

function sum(n) {
    let total = 0;
    for (let i = 1; i <= n; i++) {
        total += i;
    }
    return total;
}

console.log(sum(10));



*/
// 6. Write a function that takes a number n and returns the factorial of n.

function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}
console.log(factorial(5));
