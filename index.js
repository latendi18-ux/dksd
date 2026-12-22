const n = 53;
const tens = Math.floor(n / 10);
const ones = n % 10;
console.log("Десятков:", tens);
console.log("Единиц:", ones);
console.log("Сумма цифр:", tens + ones);
console.log("Произведение цифр:", tens * ones);

const A = 120, B = 150, C = 9;

console.log("а)", A > 100 && B > 100);
console.log("б)", (A % 2 === 0) !== (B % 2 === 0));
console.log("в)", A > 0 || B > 0);
console.log("г)", A % 3 === 0 && B % 3 === 0 && C % 3 === 0);
console.log("д)",
    (A < 50 && B >= 50 && C >= 50) ||
    (A >= 50 && B < 50 && C >= 50) ||
    (A >= 50 && B >= 50 && C < 50));
console.log("е)", A < 0 || B < 0 || C < 0);