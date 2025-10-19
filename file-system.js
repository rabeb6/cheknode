// file-system.js
const fs = require("fs");

// 1️⃣ Create a file named "welcome.txt" with "Hello Node"
fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) throw err;
  console.log("File created: welcome.txt");

  // 2️⃣ Read and display its content
  fs.readFile("welcome.txt", "utf8", (err, data) => {
    if (err) throw err;
    console.log("File content:", data);
  });
});
