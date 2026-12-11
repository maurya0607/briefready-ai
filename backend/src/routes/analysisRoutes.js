const express = require("express");
const router = express.Router();
const { analyzeController } = require("../controllers/analysisController");

router.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

router.post("/analyze", analyzeController);

module.exports = router;
