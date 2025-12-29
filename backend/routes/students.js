const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

/* ADD STUDENT */
router.post("/", async (req, res) => {
  try {
    const stdid = req.body.stdid.trim().toUpperCase();

    // 🔴 CHECK DUPLICATE BEFORE SAVE
    const existing = await Student.findOne({ stdid });
    if (existing) {
      return res.status(400).send("Student ID already exists");
    }

    const student = new Student({
      ...req.body,
      stdid
    });

    await student.save();

    res.send("Student added successfully");

  } catch (err) {
    console.error(err);
    res.status(500).send("Server error while saving student");
  }
});

/* GET ALL STUDENTS */
router.get("/", async (req, res) => {
  res.json(await Student.find());
});

/* GET ONE STUDENT */
router.get("/:id", async (req, res) => {
  res.json(await Student.findOne({ stdid: req.params.id.toUpperCase() }));
});

module.exports = router;
