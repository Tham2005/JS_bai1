// ===== JS-Core: Blocks, scopes of vars =====

// Block scope với var (phạm vi KHÔNG bị giới hạn trong block)
{
    var x = 10;
    document.write(x); // 10
}

// Biến x vẫn tồn tại ngoài block
document.write(x); // 10

document.write("<br>");

// Function scope (biến trong function là local)
function testScope() {
    var y = 20;
    document.write(y); // 20
}

testScope();

// document.write(y); // ❌ lỗi: y không tồn tại ngoài function

document.write("<br>");

// Biến khai báo KHÔNG dùng var -> global scope (KHÔNG khuyến khích)
function badPractice() {
    z = 30; // không có var
}

badPractice();
document.write(z); // 30

document.write("<br>");

// Khuyến nghị: luôn dùng var (hoặc let/const trong JS hiện đại)
