const express = require("express");
const router = express.Router();

let students = [
  { id: 1, name: "Anu", dept: "ECE", place: "Tambaram", age: 18 },
  { id: 2, name: "Bala", dept: "ECE", place: "Tambaram", age: 18 },
  { id: 3, name: "Dhana", dept: "ECE", place: "Tambaram", age: 18 },
];

// GET all students
router.get("/", (req, res) => {
  res.json(students);
});

// UPDATE student by ID
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, dept, place, age } = req.body;

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  // Update only provided fields
  if (name) student.name = name;
  if (dept) student.dept = dept;
  if (place) student.place = place;
  if (age) student.age = age;

  res.json({
    message: "Student updated successfully",
    student,
  });
});

module.exports = router;
