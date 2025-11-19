// Import required packages
const express = require("express");
const cookieParser = require("cookie-parser");
const session = require("express-session");

// Create express app
const app = express();

// Middlewares
app.use(cookieParser());
app.use(session({
  secret: "mySecretKey",
  resave: false,
  saveUninitialized: true,
}));

// Routes
app.get("/", (req, res) => {
  res.send("Welcome to Cookie + Session Demo!");
});

// ---------------- Cookies ----------------
app.get("/set-cookie", (req, res) => {
  res.cookie("username", "Juhi", { maxAge: 60000 }); // 60 sec
  res.send("Cookie has been set!");
});

app.get("/get-cookie", (req, res) => {
  res.send(`Cookies: ${JSON.stringify(req.cookies)}`);
});

// ---------------- Sessions ----------------
app.get("/login", (req, res) => {
  req.session.username = "Juhi";
  res.send("Session started for Juhi!");
});

app.get("/profile", (req, res) => {
  res.send(`Logged in user: ${req.session.username}`);
});

// Start server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
