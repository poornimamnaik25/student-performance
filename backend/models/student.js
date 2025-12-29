const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  stdid: {
    type: String,
    unique: true,   // 🔴 prevents duplicate stdid
    required: true
  },
  name: String,
  gender: String,
  department: String,
  attendance: Number,
  sem: Number,
  cgpa: Number,

  sub1: Number,
  sub2: Number,
  sub3: Number,
  sub4: Number,
  sub5: Number,
  sub6: Number,
  sub7: Number,
  sub8: Number,

  grade: String,
  talent: String,
  arrear: Number
});

module.exports = mongoose.model("Student", studentSchema);
