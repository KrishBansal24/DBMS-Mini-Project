const express = require("express");
const { assignFacultyToCourse, getTeachingAssignments } = require("../controllers/teachesController");

const router = express.Router();

router.get("/", getTeachingAssignments);
router.post("/assign", assignFacultyToCourse);

module.exports = router;
