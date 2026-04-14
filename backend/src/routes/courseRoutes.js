const express = require("express");
const { addCourse, getCourses } = require("../controllers/courseController");

const router = express.Router();

router.get("/", getCourses);
router.post("/", addCourse);

module.exports = router;
