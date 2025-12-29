const express = require("express");
const Teacher = require("../models/Teacher");
const router = express.Router();

router.post("/login", async (req, res) => {
  const { teacherId, password } = req.body;

  const teacher = await Teacher.findOne({ teacherId });

  if (!teacher) {
    return res.status(401).json({ message: "Invalid Teacher ID" });
  }

  if (teacher.password !== password) {
    return res.status(401).json({ message: "Invalid Password" });
  }

  res.json({
    role: "teacher",
    username: teacher.teacherId,
    name: teacher.name
  });
});

module.exports = router;
