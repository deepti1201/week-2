const fs = require("fs");

const contents = fs.readFile("a.txt", "utf8"); 
console.log(contents);