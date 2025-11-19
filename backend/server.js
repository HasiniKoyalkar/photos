const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./database/db");
const bookRoutes = require("./routes/book-routes");

dotenv.config();
const app = express();



const cors = require("cors");
app.use(cors());


// ✅ Allow CORS for Live Server (5500)
app.use(cors({
  origin: ["http://127.0.0.1:5500", "http://localhost:5500"],
  methods: "GET,POST,PUT,DELETE",
  credentials: true
}));

// Body parser
app.use(express.json());

// Connect DB
connectDB();

// Static front-end
app.use(express.static(path.join(__dirname, "../frontend")));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API routes
app.use("/api/books", bookRoutes);

// Default route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend", "index.html"));
});

// Start server
const PORT = process.env.PORT || 3010;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
