function formatBrief(rawBrief, confirmed, unclear) {
  return {
    title: rawBrief?.title || "Project Brief",
    confirmedRequirements: Array.isArray(rawBrief?.confirmedRequirements)
      ? rawBrief.confirmedRequirements
      : confirmed.map((c) => c.requirement),
    unresolvedItems: Array.isArray(rawBrief?.unresolvedItems)
      ? rawBrief.unresolvedItems
      : unclear.map((u) => u.requirement),
    checklist: Array.isArray(rawBrief?.checklist) ? rawBrief.checklist : [],
    clientQuestions: Array.isArray(rawBrief?.clientQuestions) ? rawBrief.clientQuestions : [],
  };
}

module.exports = { formatBrief };
