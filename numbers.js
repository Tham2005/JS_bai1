// ===== JS-Core: Numbers =====

// Number trong JS là số thực 64-bit (double)
let a = 1.0;
let b = 1;

console.log(a === b); // true (1.0 ≡ 1)

// Số hệ thập lục phân (hexadecimal)
console.log(0xFF); // 255

// NaN (Not a Number)
console.log(NaN); // NaN

// Kiểm tra NaN
console.log(isNaN("Hello")); // true
console.log(isNaN(123));     // false

// Infinity
console.log(1 / 0);   // Infinity
console.log(-1 / 0);  // -Infinity

// Lỗi độ chính xác số thực (floating-point precision)
console.log(0.1 + 0.2);      // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3); // false

// Cách xử lý độ chính xác
console.log((10 + 20) / 100); // 0.3
