const express = require("express");
const { initSchema, seedSampleData } = require("../controllers/setupController");

const router = express.Router();

router.post("/init-schema", initSchema);
router.post("/seed-sample", seedSampleData);

module.exports = router;
