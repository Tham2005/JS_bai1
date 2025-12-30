// ===== JS-Core: Strings =====

// Kiểu dữ liệu string
console.log(typeof "Hello World"); // string

// JS character là Unicode 16-bit (chuỗi ký tự, không có kiểu char riêng)
console.log(typeof 'c'); // string

// Không tồn tại literal cho ký tự đơn như trong C
// 'c' trong JS vẫn là string

// Unicode escape sequence
console.log("\u20AC"); // €

// String literal có thể dùng "" hoặc ''
console.log("This is a string");
console.log('This is also a string');
