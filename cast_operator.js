// ===== JS-Core: Cast-operator (Dynamic type-cast) =====

// JavaScript không có toán tử ép kiểu tường minh
// Các kiểu dữ liệu được chuyển đổi NGẦM ĐỊNH

// So sánh có ép kiểu
console.log(123 == "123");   // true

// So sánh không ép kiểu
console.log(123 === "123");  // false

// Ép kiểu ngầm định khi tính toán
console.log("42" * 1);       // 42
console.log("10" - 5);       // 5
console.log("10" + 5);       // "105" (nối chuỗi)

// Ví dụ trong đề bài
console.log(-123 == "123");  // false

