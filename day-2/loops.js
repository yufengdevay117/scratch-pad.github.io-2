// #!/usr/bin/env node

'use strict';

/**
 * IN CLASS EXERCISE: LOOPS
 */

/**
 * Given an input Array, loop forward over the Array and print its values
 * using console.log().
 */

/*
IOCE HERE
I: array
O: logs each value in the array forward to the console
C: n/a
E: n/a
*/

function printArrayValues(array) {
  // YOUR CODE HERE //

  // loop forward over the input array starting at index 0
  for (var i = 0; i < array.length; i++) {
    // print the current value to the console
    console.log(array[i]);
  }
}

/**
 * Given an input Array, loop backwards over the Array and print its values
 * using console.log().
 */

/*
IOCE HERE
I: array
O: logs each value in the array reverse to the console
C: n/a
E: n/a
*/

function printArrayValuesInReverse(array) {
  // YOUR CODE HERE //

     // loop backward over the input array starting at the last index
  for (var i = array.length - 1; i >= 0; i--) {
    // print the current value to the console
    console.log(array[i]);
  }
}

/**
 * Given an input Object, return an Array containing the Object keys.
 */

/*
IOCE HERE
I: object
O: array containing object keys
C: n/a
E: n/a
*/

function getObjectKeys(object) {
  // YOUR CODE HERE //
  
  // return object keys 
  return Object.keys(object);
}

/**
 * Given an input Object, loop over the Object and print its keys
 * using console.log().
 */

/*
IOCE HERE
I: object
O: loops object 
C: n/a
E: n/a
*/

function printObjectKeys(object) {
  // YOUR CODE HERE //

  for (let key in object) {
    // print keys to the console
    console.log(key);
  }
}

/**
 * Given an input Object, return an Array containing the Object's values.
 */

/*
IOCE HERE
I: object
O: array containing the object's value
C: n/a
E: n/a
*/


function getObjectValues(object) {
  // YOUR CODE HERE //

  // return an array of the object's values
  return Object.values(object);
}

/**
 * Given an input Object, loop over the Object and print its values
 * using console.log().
 */

/*
IOCE HERE
I: object
O: loop over the values
C: n/a
E: n/a
*/

function printObjectValues(object) {
  // YOUR CODE HERE //
  // loop over the object
  for(let key in object){
  // print its values to the console
 console.log(object[key]);
}
}

/**
 * Given an input Object, return the number of key/value pairs stored within that Object.
 */

/*
IOCE HERE
I: object
O: number of key/value pairs within the object
C: n/a
E: n/a
*/

function getObjectLength(object) {
  // YOUR CODE HERE //

  // return the length of an array containing the object's keys
  return Object.keys(object).length;

}

/**
 * Given an input Object, how might we loop over the Object IN REVERSE and
 * print its values using console.log()?
 */

/*
IOCE HERE
I: object
O: values of the object printed to the console in reverse order
C: n/a
E: n/a
*/

function printObjectValuesInReverse(object) {
  // YOUR CODE HERE //

  // 1. Create an empty array to store the values
  const values = [];

  // 2. Loop over the object and push each value into the array
  for (let key in object) {
    values.push(object[key]);
  }

  // 3. Loop backward through the array and print each value
  for (let i = values.length - 1; i >= 0; i--) {
    console.log(values[i]);
  }
}

// DON'T REMOVE THIS CODE //////////////////////////////////////////////////////
if (
  typeof process !== 'undefined' &&
  typeof process.versions.node !== 'undefined'
) {
  // here, export any references you need for tests //
  module.exports.printArrayValues = printArrayValues;
  module.exports.printArrayValuesInReverse = printArrayValuesInReverse;
  module.exports.printObjectValues = printObjectValues;
  module.exports.getObjectValues = getObjectValues;
  module.exports.getObjectKeys = getObjectKeys;
  module.exports.printObjectKeys = printObjectKeys;
  module.exports.getObjectLength = getObjectLength;
  module.exports.printObjectValuesInReverse = printObjectValuesInReverse;
}
