const { analyzeProjectRequest } = require("../services/analysisService");

async function analyzeController(req, res, next) {
  try {
    const { projectRequest } = req.body || {};

    if (!projectRequest || typeof projectRequest !== "string" || !projectRequest.trim()) {
      return res.status(400).json({
        success: false,
        error: "projectRequest is required and must be a non-empty string.",
      });
    }

    const trimmed = projectRequest.trim();
    if (trimmed.length < 10) {
      return res.status(400).json({
        success: false,
        error: "projectRequest is too short. Please provide at least 10 characters.",
      });
    }

    if (trimmed.length > 15000) {
      return res.status(400).json({
        success: false,
        error: "projectRequest is too long. Maximum 15,000 characters allowed.",
      });
    }

    const data = await analyzeProjectRequest(trimmed);

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { analyzeController };
