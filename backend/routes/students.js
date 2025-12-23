const express = require("express");
const Student = require("../models/Student");
const router = express.Router();

/* ADD STUDENT */
router.post("/", async (req, res) => {
  try {
    const data = {
      ...req.body,
      stdid: req.body.stdid.trim().toUpperCase(),

      attendance: Number(req.body.attendance),
      sem: Number(req.body.sem),
      cgpa: Number(req.body.cgpa),

      sub1: Number(req.body.sub1),
      sub2: Number(req.body.sub2),
      sub3: Number(req.body.sub3),
      sub4: Number(req.body.sub4),
      sub5: Number(req.body.sub5),
      sub6: Number(req.body.sub6),
      sub7: Number(req.body.sub7),
      sub8: Number(req.body.sub8),

      arrear: Number(req.body.arrear)
    };

    await Student.create(data);
    res.send("Student Added Successfully");

  } catch (err) {
    console.error(err); // 🔴 SEE ERROR IN TERMINAL

    if (err.code === 11000) {
      res.status(400).send("Student ID should be unique");
    } else {
      res.status(500).send("Error saving student");
    }
  }
});

/* GET ALL */
router.get("/", async (req, res) => {
  res.json(await Student.find());
});

/* GET ONE */
router.get("/:id", async (req, res) => {
  res.json(await Student.findOne({ stdid: req.params.id.toUpperCase() }));
});

module.exports = router;
