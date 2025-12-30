// ===== JS-Core: Control Structures =====

// If statement
var x = 3;
var y;

if (x !== y) {
    y = x;
} else {
    y = 2;
}

document.write("If result: " + y);
document.write("<br>");

// Switch statement (x có thể là number hoặc string)
switch (x) {
    case 3: {
        y = 5;
        break;
    }
    case 4: {
        y = 3;
        break;
    }
    default: {
        y = 0;
    }
}

document.write("Switch result: " + y);
