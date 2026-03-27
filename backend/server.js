require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const postRoutes = require("./routes/posts");
 
const app = express();
const PORT = process.env.PORT || 5000;
 
// Connect to MongoDB
connectDB();
 
// Middleware
app.use(cors({ origin: "http://localhost:5173" })); // Allow React app
app.use(express.json());
 app.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.url}`);
  next();
});
// Routes
app.use("/api/posts", postRoutes);
 
// Health check
app.get("/", (req, res) => {
  res.json({ message: "🚀 Fullstack Blog API is running!" });
});
 
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});