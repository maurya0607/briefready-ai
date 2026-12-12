const express = require("express");
const router = express.Router();
const { analyzeController } = require("../controllers/analysisController");
const { getBriefs, createBrief, deleteBrief } = require("../controllers/briefController");

router.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

router.post("/analyze", analyzeController);

router.get("/briefs", getBriefs);
router.post("/briefs", createBrief);
router.delete("/briefs/:id", deleteBrief);

module.exports = router;
