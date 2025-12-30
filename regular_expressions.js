// ===== JS-Core: Regular Expressions =====

// Regular expression trong JS tương tự như trong Perl

// Khai báo RegExp dưới dạng literal (bắt đầu và kết thúc bằng '/')
var regexp = /\(\d*\)/;

// Ví dụ sử dụng RegExp để kiểm tra chuỗi (validate string)
var text1 = "(123)";
var text2 = "abc";

console.log(regexp.test(text1)); // true
console.log(regexp.test(text2)); // false
