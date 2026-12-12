const mongoose = require("mongoose");

const briefSchema = new mongoose.Schema(
  {
    projectName: { type: String, required: true, trim: true },
    clientName: { type: String, default: "Client", trim: true },
    projectRequest: { type: String, required: true },
    analysis: {
      confirmed: { type: Array, default: [] },
      unclear: { type: Array, default: [] },
      missing: { type: Array, default: [] },
    },
    brief: {
      title: { type: String, default: "Project Brief" },
      confirmedRequirements: { type: Array, default: [] },
      unresolvedItems: { type: Array, default: [] },
      checklist: { type: Array, default: [] },
      clientQuestions: { type: Array, default: [] },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Brief", briefSchema);
