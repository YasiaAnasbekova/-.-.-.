const a = 1;
const b = 4;
const c = 9;

const isStrictlyIncreasing = a < b && b < c;

console.log(`a = ${a}, b = ${b}, c = ${c} -> (a < b < c): ${isStrictlyIncreasing}`);
