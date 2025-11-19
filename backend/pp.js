const express = require("express");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const mongoose = require("mongoose");

const app = express();

// ------------------ MongoDB Connection ------------------
mongoose.connect("mongodb://127.0.0.1:27017/sessionDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// To read form data from POST requests
app.use(express.urlencoded({ extended: true }));

// ------------------ SESSION MIDDLEWARE ------------------
app.use(
  session({
    secret: "mySuperSecret123",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: "mongodb://127.0.0.1:27017/sessionDB",
      collectionName: "sessions" // store sessions here
    }),
    cookie: { maxAge: 1000 * 60 * 5 } // 5 minutes
  })
);

// ------------------ ROUTES ------------------

// Home page with login form
app.get("/", (req, res) => {
  res.send(`
        <h2>Login Page</h2>
        <form method="POST" action="/login">
            <input type="text" name="username" placeholder="Enter your name" required />
            <button type="submit">Login</button>
        </form>
    `);
});

// Login route (store session)
app.post("/login", (req, res) => {
  req.session.username = req.body.username;
  res.send(`
        <h3>Login Successful!</h3>
        <a href="/dashboard">Go to Dashboard</a>
    `);
});

// Protected dashboard route
app.get("/dashboard", (req, res) => {
  if (req.session.username) {
    res.send(`
            <h2>Welcome ${req.session.username}</h2>
            <p>This is your dashboard.</p>
            <a href="/logout">Logout</a>
        `);
  } else {
    res.send(`
            <h3>You are not logged in!</h3>
            <a href="/">Login Again</a>
        `);
  }
});

// Logout route
app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.send(`
            <h3>You have been logged out.</h3>
            <a href="/">Login Again</a>
        `);
  });
});

// ------------------ START SERVER ------------------
app.listen(3000, () =>
  console.log("Server running on http://localhost:3000")
);
