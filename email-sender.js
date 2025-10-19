// email-sender.js
const nodemailer = require("nodemailer");

// ⚙️ Configure your email service
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your.actual.email@gmail.com", // ← Replace with your real Gmail
    pass: "your-16-digit-app-password",   // ← Replace with App Password (no spaces)
  },
});

// ✉️ Define email details
const mailOptions = {
  from: "your.actual.email@gmail.com",    // ← Replace with your real Gmail
  to: "your.actual.email@gmail.com",      // ← Replace with recipient email
  subject: "Hello from Node.js",
  text: "This is a test email sent using Node.js and Nodemailer!",
  html: "<h1>Hello from Node.js!</h1><p>This is a test email sent using Node.js and Nodemailer!</p>"
};

// 🚀 Send the email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log("Error:", error);
  } else {
    console.log("Email sent successfully!");
    console.log("Message ID:", info.messageId);
  }
});