const Brief = require("../models/Brief");

async function getBriefs(req, res, next) {
  try {
    const briefs = await Brief.find().sort({ createdAt: -1 }).limit(50);
    res.json({ success: true, data: briefs });
  } catch (err) {
    next(err);
  }
}

async function createBrief(req, res, next) {
  try {
    const { projectName, clientName, projectRequest, analysis, brief } = req.body || {};
    if (!projectName || !projectRequest) {
      return res.status(400).json({
        success: false,
        error: "projectName and projectRequest are required.",
      });
    }

    const saved = await Brief.create({
      projectName,
      clientName: clientName || "Client",
      projectRequest,
      analysis: analysis || {},
      brief: brief || {},
    });

    res.status(201).json({ success: true, data: saved });
  } catch (err) {
    next(err);
  }
}

async function deleteBrief(req, res, next) {
  try {
    const deleted = await Brief.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: "Brief not found." });
    }
    res.json({ success: true, message: "Brief deleted." });
  } catch (err) {
    next(err);
  }
}

module.exports = { getBriefs, createBrief, deleteBrief };
