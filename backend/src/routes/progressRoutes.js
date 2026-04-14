const express = require("express");
const { addProgressReport, getProgressReports } = require("../controllers/progressController");

const router = express.Router();

router.get("/", getProgressReports);
router.post("/", addProgressReport);

module.exports = router;
