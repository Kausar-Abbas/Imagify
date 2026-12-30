import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";

const PORT = process.env.PORT || 4000;
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Database Connection
await connectDB();

// API Routes
app.get("/", (req, res) => {
  res.send("API Working");
});

// Start Server
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
