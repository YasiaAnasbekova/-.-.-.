const n = 135;

const isPositiveOddThreeDigit = n > 0 && n >= 100 && n <= 999 && n % 2 !== 0;

console.log(`Число ${n} — положительное нечётное трёхзначное: ${isPositiveOddThreeDigit}`);
