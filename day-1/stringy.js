// #!/usr/bin/env node

'use strict';

/**
 * IN CLASS EXERCISE: stringy.js
 */

/**
 * Given an input String, return its length.
 *
 * TIP: In JavaScript, how can we decipher the length of a String?
 * work?
 */

/*
IOCE HERE
I: takes in string
O: return its length
C: n/a
E: n/a
*/

function length(string) {
  // YOUR CODE HERE //
  
  // return its length
  return string.length;
}

/**
 * Given an input String, return a new String forced to lowercase.
 */

/*
IOCE HERE
I: takes in string
O: returns a new string with all characters converted to lowercase
C: n/a
E: n/a
*/

function toLowerCase(string) {
  // YOUR CODE HERE //

  // return characters to lowercase
  return string.toLowerCase();
}

/**
 * Given an input String, return a new String forced to uppercase.
 */

/*
IOCE HERE
I: takes in string
O: returns a new string with all characters converted to uppercase
C: n/a
E: n/a
*/

function toUpperCase(string) {
  // YOUR CODE HERE //

  // return characters to uppercase
  return string.toUpperCase();
}

/**
 * Given an input String, return a new String forced to dash-case.
 *
 * Examples:
 *
 *      toDashCase('Hello World'); // => 'hello-world'
 *
 * TIP: Solve this problem using a combination of split and join.
 *
 */

/*
IOCE HERE
I: takes in string
O: return dash-case
C: n/a
E: n/a
*/

function toDashCase(string) {
  // YOUR CODE HERE //

  // return string to dash-case
 return string.toLowerCase().split(' ').join('-');
}

/**
 * Given an input String and a single character, return true if the String
 * begins with the character, false otherwise. The Function is case insensitive.
 *
 * Example:
 *
 *      beginsWith('Max', 'm'); // => true;
 *      beginsWith('Max', 'z'); // => false;
 *
 * TIP: How can you use Array access to your advantage here? How can you
 *      ensure uppercase and lowercase can be compared equally?
 *
 */

/*
IOCE HERE
I: takes in string and a single character
O: return true if the string begins with the character, false otherwise
C: n/a
E: n/a
*/

function beginsWith(string, char) {
  // YOUR CODE HERE //

  // return if character is true, false if otherwise
  return string[0].toLowerCase() === char.toLowerCase();
}

/**
 * Given an input String and a single character, return true if the String
 * ends with the character, false otherwise. The Function is case insensitive.
 *
 * Example:
 *
 *      endsWith('Max', 'X'); // => true;
 *      endsWith('Max', 'z'); // => false;
 *
 * TIP: How can you use Array access to your advantage here? How can you
 *      ensure uppercase and lowercase can be compared equally?
 */

/*
IOCE HERE
I: takes in string and a single character
O: return true if the string ends with the character, false otherwise
C: n/a
E: n/a
*/

function endsWith(string, char) {
  // YOUR CODE HERE //

  // return if character is true, false if otherwise
  return string[string.length - 1].toLowerCase() === char.toLowerCase();
}

/**
 * Given two input Strings, return the Strings concatenated into one.
 *
 * TIP: What's the operator to concatenate two Strings?
 */

/*
IOCE HERE
I: takes in two strings
O: return the strings concatenated into one
C: n/a
E: n/a
*/

function concat(stringOne, stringTwo) {
  // YOUR CODE HERE //
  // return concatenated strings into one
  return stringOne + stringTwo;
}

/**
 * Given any number of Strings, return all of them joined together.
 *
 * Example:
 *
 *      join("my", "name", "is", "Ben"); // => "mynameisBen";
 *
 * TIP: This Function pulls out all the arguments passed to it and stores them
 *      in an Array called args.
 */

/*
IOCE HERE
I: given any numbre of strings
O: return all of them joined together
C: n/a
E: n/a
*/

function join(stringOne, stringTwo) {
  // YOUR CODE HERE //
  var args = Array.from(arguments);
  // return all number  joined together
  return args.join("");
}

/**
 * Given two Strings, return the longest of the two.
 *
 * Example:
 *
 *      longest("ben", "maggie");   //-> "maggie"
 *
 * TIP: What property of the String do we need to compare?
 */

/*
IOCE HERE
I: given two strings
O: return the longest of the two
C: n/a
E: n/a
*/

function longest(stringOne, stringTwo) {
  // YOUR CODE HERE //
   // if the length of stringOne is greater than the length of stringTwo
    // return stringOne
  // otherwise
    // return stringTwo
    if (stringOne.length > stringTwo.length) {
      return stringOne;
    } else {
      return stringTwo;
    }
}

/**
 * Given two Strings, return 1 if the first string is higher in alphabetical order (meaning earlier in the alphabet) than
 * the second, return -1 if the second is higher in alphabetical order than the
 * first, and return 0 if they're equal.
 *
 * TIP: How can we compare Strings? Is 'a' greater than or less than 'b'?
 */

/*
IOCE HERE
I: two strings (str1, str2)
O: int (1 if str1 is earlier alphabetically, -1 if str2 is earlier, 0 if equal)
C: n/a
E: n/a
*/

function sortAscending(stringOne, stringTwo) {
  // YOUR CODE HERE //
   // if stringOne is less than stringTwo (comes earlier alphabetically)
   if (stringOne < stringTwo) {
    // return 1
    return 1;
  // else if stringTwo is less than stringOne (comes earlier alphabetically)
  } else if (stringTwo < stringOne) {
    // return -1
    return -1;
  // else (the strings are equal)
  } else {
    // return 0
    return 0;
  }
}

/**
 * Given two Strings, return 1 if the first is lower in alphabetical order (meaning later in the alphabet) than
 * the second, return -1 if the second is lower in alphabetical order than the
 * first, and return 0 if they're equal.
 *
 * TIP: How can we compare Strings? Is 'a' greater than or less than 'b'?
 */

/*
IOCE HERE
I: two strings (str1, str2)
O: int (1 if str1 is earlier alphabetically, -1 if str2 is earlier, 0 if equal)
C: n/a
E: n/a
*/

function sortDescending(stringOne, stringTwo) {
  // YOUR CODE HERE //
    // if stringOne is greater than stringTwo (comes later alphabetically)
    if (stringOne > stringTwo) {
      // return 1
      return 1;
    // else if stringTwo is greater than stringOne (comes later alphabetically)
    } else if (stringTwo > stringOne) {
      // return -1
      return -1;
    // else (the strings are equal)
    } else {
      // return 0
      return 0;
    }
}

// DON'T REMOVE THIS CODE //////////////////////////////////////////////////////
if (
  typeof process !== 'undefined' &&
  typeof process.versions.node !== 'undefined'
) {
  // here, export any references you need for tests //
  module.exports.length = length;
  module.exports.toLowerCase = toLowerCase;
  module.exports.toUpperCase = toUpperCase;
  module.exports.toDashCase = toDashCase;
  module.exports.beginsWith = beginsWith;
  module.exports.endsWith = endsWith;
  module.exports.concat = concat;
  module.exports.join = join;
  module.exports.longest = longest;
  module.exports.sortAscending = sortAscending;
  module.exports.sortDescending = sortDescending;
}
