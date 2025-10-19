// password-generator.js
const generator = require("generate-password");

// Create a random password
const password = generator.generate({
  length: 12,
  numbers: true,
  symbols: true,
  uppercase: true,
  lowercase: true,
});

console.log("Generated password:", password);
