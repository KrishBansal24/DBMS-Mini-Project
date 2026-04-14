const express = require("express");
const { addDepartment, getDepartments } = require("../controllers/departmentController");

const router = express.Router();

router.get("/", getDepartments);
router.post("/", addDepartment);

module.exports = router;
