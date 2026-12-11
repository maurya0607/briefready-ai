const { analyzeWithAI } = require("./aiService");

function hasValidEvidence(sourceText, originalRequest) {
  if (!sourceText || typeof sourceText !== "string") return false;
  return originalRequest.toLowerCase().includes(sourceText.trim().toLowerCase());
}

function validateAndSanitizeResult(rawResult, originalRequest) {
  const analysis = rawResult?.analysis || {};
  const brief = rawResult?.brief || {};

  const confirmed = Array.isArray(analysis.confirmed)
    ? analysis.confirmed.filter((item) => item?.requirement && hasValidEvidence(item.sourceText, originalRequest))
    : [];

  const unclear = Array.isArray(analysis.unclear)
    ? analysis.unclear.filter((item) => item?.requirement && hasValidEvidence(item.sourceText, originalRequest))
    : [];

  const missing = Array.isArray(analysis.missing)
    ? analysis.missing
        .filter((item) => item?.field)
        .map((item) => ({
          field: item.field,
          reason: item.reason || "Not provided in the client request.",
          status: "To be confirmed",
        }))
    : [];

  return {
    analysis: { confirmed, unclear, missing },
    brief: {
      title: brief.title || "Project Brief",
      confirmedRequirements: Array.isArray(brief.confirmedRequirements)
        ? brief.confirmedRequirements
        : confirmed.map((c) => c.requirement),
      unresolvedItems: Array.isArray(brief.unresolvedItems)
        ? brief.unresolvedItems
        : unclear.map((u) => u.requirement),
      checklist: Array.isArray(brief.checklist) ? brief.checklist : [],
      clientQuestions: Array.isArray(brief.clientQuestions) ? brief.clientQuestions : [],
    },
  };
}

async function analyzeProjectRequest(projectRequest) {
  const rawResult = await analyzeWithAI(projectRequest);
  return validateAndSanitizeResult(rawResult, projectRequest);
}

module.exports = { analyzeProjectRequest };
