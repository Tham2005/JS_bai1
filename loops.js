// ===== JS-Core: Loops =====

// While loop
var x = 0;
while (x < 5) {
    x++;
}
document.write("While x: " + x);
document.write("<br>");

// Do...while loop
var x = 0;
do {
    x++;
} while (x < 5);
document.write("Do-while x: " + x);
document.write("<br>");

// For loop với nhiều biến
for (var i = 0, j = 100; i < 5; i++, j--) {
    document.write("i: " + i + " j: " + j + "<br>");
}

// For...in loop (duyệt mảng)
var foobar = ['foo', 'bar', 'something'];
for (var i in foobar) {
    document.write(foobar[i] + " ");
}
document.write("<br>");

// Outer / Inner loop với break và continue
outerloop:
for (var i = 0; i < 100; i++) {
    for (var j = 0; j < 100; j++) {
        document.write("i: " + i + " j: " + j + "<br>");

        if (j > 10) break;               // thoát inner loop
        if (j > 5) continue outerloop;   // quay lại vòng lặp ngoài
    }
}
