// ===== JS-Core: Expressions and Operators =====

// Dynamic type-cast trong biểu thức
console.log(typeof ("42" * 1)); // number

// Toán tử số học (*, /, %)
console.log(10 * 2); // 20
console.log(10 / 2); // 5
console.log(10 % 3); // 1

// Prefix / Postfix
let x = 5;
console.log(x++); // 5  (postfix: trả về trước, rồi tăng)
console.log(++x); // 7  (prefix: tăng trước, rồi trả về)

x *= 2;           // x = x * 2
console.log(x);   // 14

// Toán tử logic
console.log(true && false); // AND -> false
console.log(true || false); // OR  -> true
console.log(!true);         // NOT -> false


