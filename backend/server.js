const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const studentRoutes = require("./routes/students");
const teacherAuth = require("./routes/teacherAuth");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentPerformance")
  .then(async () => {
    console.log('Connected to MongoDB');
    // seed a test student if no users exist so login can be tested
    try {
      const User = require('./models/User');
      const any = await User.findOne();
      if (!any) {
        await User.create({ username: 'TESTUSER', password: 'pwd123', role: 'student' });
        console.log('Seeded test user: username=TESTUSER password=pwd123 (student)');
      }
    } catch (e) {
      console.error('Seeding users failed', e);
    }
  })
  .catch(err => console.error('Mongo connection error', err));

app.use("/api/auth", authRoutes);      // student login/register
app.use("/api/students", studentRoutes);
app.use("/api/teacher", teacherAuth);  // teacher login only

app.listen(5001, () => {
  console.log("Server running on port 5001");
});
