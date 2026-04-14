const express = require("express");
const {
  addStudent,
  getStudents,
  updateStudent,
  deleteStudent
} = require("../controllers/studentController");

const router = express.Router();

router.get("/", getStudents);
router.post("/", addStudent);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

module.exports = router;
