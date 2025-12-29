const express = require("express");
const User = require("../models/User");
const router = express.Router();

/* ================= REGISTER ================= */
router.post("/register", async (req, res) => {
  console.log("REGISTER API HIT");
  console.log(req.body);
  try {
    let { username, password, role } = req.body;

    if (!username || !password || !role) {
      return res.status(400).send("All fields required");
    }

    // Disallow creating teacher accounts via public registration
    if (role === "teacher") {
      return res.status(403).send("Teacher accounts cannot be created via registration");
    }

    // 🔴 Student username always uppercase
    if (role === "student") {
      username = username.trim().toUpperCase();
    }

    const existing = await User.findOne({ username, role });
    if (existing) {
      return res.status(400).send("User already exists");
    }

    await User.create({ username, password, role });
    res.send("Registered Successfully");

  } catch (err) {
    console.error(err);
    res.status(500).send("Registration failed");
  }
});

/* ================= LOGIN ================= */
router.post("/login", async (req, res) => {
  let { username, password, role } = req.body;

  if (role === "student") {
    username = username.trim().toUpperCase();
  }

  const user = await User.findOne({ username, password, role });
  if (!user) {
    return res.status(401).send("Invalid credentials");
  }

  res.json({
    username: user.username,
    role: user.role
  });
});

module.exports = router;
