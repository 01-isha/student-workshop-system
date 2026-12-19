
const express = require("express");
const router = express.Router();
const Workshop = require("../models/Workshop");

// 1. Add a new workshop
router.post("/", async (req, res) => {
  try {
    const { workshopName, trainerName, date, totalSeats } = req.body;

    if (!workshopName || !trainerName || !date || !totalSeats) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    if (Number(totalSeats) < 1) {
      return res.status(400).json({
        message: "Available seats must be at least 1"
      });
    }

    const workshop = await Workshop.create({
      workshopName,
      trainerName,
      date,
      totalSeats: Number(totalSeats)
    });

    res.status(201).json({
      message: "Workshop created successfully!",
      workshop
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 2. Get all workshops
router.get("/", async (req, res) => {
  try {
    const workshops = await Workshop.find().sort({ date: 1 });

    res.status(200).json(workshops);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 3. Register a student
router.post("/:id/register", async (req, res) => {
  try {
    const { name, rollNo } = req.body;

    if (!name || !rollNo) {
      return res.status(400).json({
        message: "Name and roll number are required"
      });
    }

    const workshop = await Workshop.findById(req.params.id);

    if (!workshop) {
      return res.status(404).json({
        message: "Workshop not found"
      });
    }

    const duplicate = workshop.registeredStudents.some(
      student => student.rollNo.toLowerCase() === rollNo.trim().toLowerCase()
    );

    if (duplicate) {
      return res.status(400).json({
        message: "You are already registered for this workshop"
      });
    }

    if (workshop.registeredStudents.length >= workshop.totalSeats) {
      return res.status(400).json({
        message: "Sorry, no seats are available"
      });
    }

    workshop.registeredStudents.push({
      name: name.trim(),
      rollNo: rollNo.trim()
    });

    await workshop.save();

    res.status(200).json({
      message: "Student registered successfully!",
      workshop
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 4. Delete a workshop
router.delete("/:id", async (req, res) => {
  try {
    const workshop = await Workshop.findByIdAndDelete(req.params.id);

    if (!workshop) {
      return res.status(404).json({
        message: "Workshop not found"
      });
    }

    res.status(200).json({
      message: "Workshop deleted successfully!"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
