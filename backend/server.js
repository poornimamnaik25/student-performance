const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const studentRoutes = require("./routes/students");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentPerformance");

app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);

app.listen(5001, () => {
  console.log("Server running on port 5001");
});
