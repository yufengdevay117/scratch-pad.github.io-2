// #!/usr/bin/env node

'use strict';

/**
 * 2: Fizz Buzz
 *
 *  a. Write a Function called fizzBuzz that prints the numbers from 1 to 100.
 *  b. BUT, for multiples of three print “Fizz” instead of the number.
 *  c. AND for the multiples of five print “Buzz”.
 *  d. FINALLY, for numbers which are multiples of both three and five print “FizzBuzz”.
 */

/*
IOCE HERE
I: n/a
O: numbers 1 to 100 printed to the console, replacing multiples of 3 with "Fizz", multiples of 5 with "Buzz", and multiples of both with "FizzBuzz"
C: n/a
E: n/a
*/

function fizzBuzz() {
  // YOUR CODE HERE //
   // Loop through numbers starting at 1 up to and including 100
   for (let i = 1; i <= 100; i++) {
    // Check if the current number is divisible by both 3 and 5 first
    if (i % 3 === 0 && i % 5 === 0) {
      // If so, print "FizzBuzz"
      console.log("FizzBuzz");
    } 
    // Otherwise, check if the current number is divisible by 3
    else if (i % 3 === 0) {
      // If so, print "Fizz"
      console.log("Fizz");
    } 
    // Otherwise, check if the current number is divisible by 5
    else if (i % 5 === 0) {
      // If so, print "Buzz"
      console.log("Buzz");
    } 
    // For all other numbers, print the number itself
    else {
      console.log(i);
    }
  }
}

// DON'T REMOVE THIS CODE //////////////////////////////////////////////////////
if (
  typeof process !== 'undefined' &&
  typeof process.versions.node !== 'undefined'
) {
  // here, export any references you need for tests //
  module.exports.fizzBuzz = fizzBuzz;
}
