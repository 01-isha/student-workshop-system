
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  rollNo: {
    type: String,
    required: true,
    trim: true
  },
  registeredAt: {
    type: Date,
    default: Date.now
  }
});

const workshopSchema = new mongoose.Schema({
  workshopName: {
    type: String,
    required: true,
    trim: true
  },
  trainerName: {
    type: String,
    required: true,
    trim: true
  },
  date: {
    type: Date,
    required: true
  },
  totalSeats: {
    type: Number,
    required: true,
    min: 1
  },
  registeredStudents: [studentSchema]
});

module.exports = mongoose.model("Workshop", workshopSchema);
