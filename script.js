/*Scenario: You are building a calculator for an online math game. The
calculator must include functionality to perform the following:

● Absolute Value Calculation: Given any number, return its absolute
value.
● Power Calculation: Calculate and return the value of a base raised to
a specific power.
● Square Root Finder: Calculate the square root of a number.
● Maximum and Minimum Finder: From a given set of numbers,
determine the largest and smallest values.
● Random Number Generator: Generate a random integer within a
specified range.
● Custom Rounding: Round a number to a specified number of decimal
places.

Step-by-Step Tasks:
1. Write a function for each operation listed above using the Math
module.
2. Test each function with sample inputs to ensure it works as intended.
3. Combine the individual functions into a single "calculator" program
where the user can select an operation and input the required values.
4. Test the calculator by performing the following:
● Find the absolute value of -45.67.
● Raise 5 to the power of 3.
● Calculate the square root of 144.
● Determine the largest and smallest values from [3, 78, -12,
0.5, 27].
● Generate a random number between 1 and 50.
● Round 23.67891 to 2 decimal places.*/
/**
 * Calculator utilities using the Math module
 */

/** Absolute Value */
function absoluteValue(n) {
  return Math.abs(n);
}

/** Power: base^exponent */
function power(base, exponent) {
  return Math.pow(base, exponent);
  // alternatively: return base ** exponent;
}

/** Square root (returns NaN for negative inputs) */
function squareRoot(n) {
  return Math.sqrt(n);
}

/** Max and Min from an array. Returns { max, min } */
function maxAndMin(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return { max: undefined, min: undefined };
  }
  return {
    max: Math.max(...arr),
    min: Math.min(...arr)
  };
}

/** Random integer between min and max (inclusive) */
function randomInt(min, max) {
  // normalize and allow min > max by swapping
  let a = Math.ceil(Math.min(min, max));
  let b = Math.floor(Math.max(min, max));
  return Math.floor(Math.random() * (b - a + 1)) + a;
}

/** Round to specified decimal places, returning a number */
function roundTo(num, decimals) {
  const factor = Math.pow(10, decimals);
  // Adding Number.EPSILON reduces floating-point rounding surprises
  return Math.round((num + Number.EPSILON) * factor) / factor;
}

// Testing calculator
// 1. Absolute value of -45.67
console.log('Absolute value of -45.67 ->', absoluteValue(-45.67));
// Output: Absolute value of -45.67 -> 45.67

// 2. Raise 5 to the power of 3
console.log('5^3 ->', power(5, 3));
// Output: 5^3 -> 125

// 3. Square root of 144
console.log('sqrt(144) ->', squareRoot(144));
// Output: sqrt(144) -> 12

// 4. Max and Min from [3, 78, -12, 0.5, 27]
const nums = [3, 78, -12, 0.5, 27];
const { max, min } = maxAndMin(nums);
console.log('Max ->', max, '| Min ->', min);
// Output: Max -> 78 | Min -> -12

// 5. Random number between 1 and 50 (example run)
console.log('Random integer between 1 and 50 ->', randomInt(1, 50));
// Output: Random integer between 1 and 50 -> (some integer between 1 and 50)

// 6. Round 23.67891 to 2 decimal places
console.log('Round 23.67891 to 2 decimals ->', roundTo(23.67891, 2));
// Output: Round 23.67891 to 2 decimals -> 23.68
