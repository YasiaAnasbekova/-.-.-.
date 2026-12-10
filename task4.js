const num = 73;
const tens = (num / 10) >> 0;
const ones = num % 10;
console.log("Число:", num);
console.log("Десятки:", tens);
console.log("Единицы:", ones);
