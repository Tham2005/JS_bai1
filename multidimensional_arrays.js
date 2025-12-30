//  JS-Core: Multidimensional Arrays 

var a = [
    [1, 2, 3],
    [1, 2, 3],
    [2, 3, 4]
];

for (var i = 0; i < 3; i++) {
    for (var j = 0; j < 3; j++) {
        document.write(a[i][j] + " ");
    }
    document.write("<br/>");
}
