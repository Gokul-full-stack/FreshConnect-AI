const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path=require("path");

const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Student Authentication API Running...");
});

// Routes
app.use("/api/auth", require("./routes/authRoutes"));

app.use("/uploads",
express.static(path.join(__dirname,"uploads")));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});