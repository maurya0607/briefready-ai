const aiConfig = require("../config/aiConfig");

function buildPrompt(projectRequest) {
  return `You are BriefReady, an AI-powered project requirement analyzer.
Analyze the following client project request and return ONLY valid JSON (no markdown, no code fences).

Rules:
1. Read the complete client request.
2. Extract explicitly stated requirements into "confirmed".
3. Identify vague or ambiguous phrases into "unclear".
4. Identify important missing project details into "missing" (e.g., Target Audience, Budget, Timeline/Deadline, Tech Stack, Success Metrics).
5. Preserve exact source phrases from the client request as "sourceText" evidence for every confirmed and unclear item.
6. Generate a structured project brief.
7. Generate actionable clarification questions.
8. Return valid JSON only.
9. Never invent client requirements.
10. Never classify assumptions as confirmed facts.

Client Request:
"""
${projectRequest}
"""

Return JSON matching this exact schema:
{
  "analysis": {
    "confirmed": [
      { "requirement": "string", "sourceText": "exact quote from request" }
    ],
    "unclear": [
      { "requirement": "string", "reason": "why it is unclear", "sourceText": "exact quote from request" }
    ],
    "missing": [
      { "field": "string", "reason": "why this is needed", "status": "To be confirmed" }
    ]
  },
  "brief": {
    "title": "Project Brief",
    "confirmedRequirements": ["string"],
    "unresolvedItems": ["string"],
    "checklist": ["string"],
    "clientQuestions": ["string"]
  }
}`;
}

async function callGroq(prompt) {
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${aiConfig.groqApiKey}`,
    },
    body: JSON.stringify({
      model: aiConfig.groqModel,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.2,
      response_format: { type: "json_object" },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Groq API error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error("Empty response from Groq API");
  }
  return JSON.parse(content);
}

async function callGemini(prompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${aiConfig.geminiModel}:generateContent?key=${aiConfig.geminiApiKey}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json",
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const content = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!content) {
    throw new Error("Empty response from Gemini API");
  }
  return JSON.parse(content);
}

function fallbackAnalyze(projectRequest) {
  const sentences = projectRequest
    .split(/[.!?\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const vagueWords = ["modern", "quickly", "fast", "good", "nice", "simple", "best", "etc", "soon"];
  const confirmed = [];
  const unclear = [];

  for (const sentence of sentences) {
    const lower = sentence.toLowerCase();
    const matchedVague = vagueWords.filter((w) => lower.includes(w));
    if (matchedVague.length > 0) {
      unclear.push({
        requirement: sentence,
        reason: `Contains ambiguous terms (${matchedVague.join(", ")}) that need specific criteria.`,
        sourceText: sentence,
      });
    } else {
      confirmed.push({
        requirement: sentence,
        sourceText: sentence,
      });
    }
  }

  const lowerAll = projectRequest.toLowerCase();
  const missing = [];
  if (!lowerAll.includes("budget") && !lowerAll.includes("$") && !lowerAll.includes("cost")) {
    missing.push({ field: "Budget", reason: "No budget range specified.", status: "To be confirmed" });
  }
  if (!lowerAll.includes("deadline") && !lowerAll.includes("week") && !lowerAll.includes("month")) {
    missing.push({ field: "Timeline / Deadline", reason: "No target launch date specified.", status: "To be confirmed" });
  }
  if (!lowerAll.includes("user") && !lowerAll.includes("audience") && !lowerAll.includes("customer")) {
    missing.push({ field: "Target Audience", reason: "Target users are not clearly defined.", status: "To be confirmed" });
  }

  return {
    analysis: { confirmed, unclear, missing },
    brief: {
      title: "Project Brief",
      confirmedRequirements: confirmed.map((c) => c.requirement),
      unresolvedItems: unclear.map((u) => u.requirement),
      checklist: [
        ...confirmed.map((c) => `Confirm scope: ${c.requirement}`),
        ...missing.map((m) => `Clarify ${m.field}`),
      ],
      clientQuestions: [
        ...unclear.map((u) => `Could you clarify what you mean by "${u.sourceText}"?`),
        ...missing.map((m) => `What is your expected ${m.field.toLowerCase()}?`),
      ],
    },
  };
}

async function analyzeWithAI(projectRequest) {
  const prompt = buildPrompt(projectRequest);

  if (aiConfig.groqApiKey) {
    return await callGroq(prompt);
  }
  if (aiConfig.geminiApiKey) {
    return await callGemini(prompt);
  }

  return fallbackAnalyze(projectRequest);
}

module.exports = { analyzeWithAI };
