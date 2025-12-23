const express = require("express");
const User = require("../models/User");
const router = express.Router();

/* REGISTER */
router.post("/register", async (req, res) => {
  try {
    await User.create(req.body);
    res.send("Registered");
  } catch {
    res.status(400).send("User already exists");
  }
});

/* LOGIN */
router.post("/login", async (req, res) => {
  const user = await User.findOne(req.body);
  if (!user) return res.status(401).send("Invalid");
  res.json(user);
});

module.exports = router;
