const express = require("express");
const { initSchema, seedSampleData, dropSchema } = require("../controllers/setupController");

const router = express.Router();

router.post("/init-schema", initSchema);
router.post("/seed-sample", seedSampleData);
router.delete("/drop-schema", dropSchema);

module.exports = router;
