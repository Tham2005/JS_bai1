// ===== JS-Core: Comparison Operators =====

// So sánh có ép kiểu
console.log(42 == "42");   // true

// So sánh có kiểm tra kiểu (strict comparison)
console.log(42 === "42");  // false

// Các giá trị được coi là FALSE trong biểu thức logic
console.log(Boolean(false));      // false
console.log(Boolean(null));       // false
console.log(Boolean(undefined));  // false
console.log(Boolean(""));          // false (chuỗi rỗng)
console.log(Boolean(0));           // false
console.log(Boolean(NaN));         // false

// Các giá trị được coi là TRUE
console.log(Boolean("true"));  // true
console.log(Boolean(-1));      // true

