# BriefReady AI

**Turn Unclear Client Requests into Clear, Evidence-Based Project Briefs.**

BriefReady AI is a full-stack intelligent project requirement analysis platform built by **Team ShadowCoder**. It takes unstructured, vague client messages and converts them into structured, editable project briefs while strictly separating **Confirmed**, **Unclear**, and **Missing** requirements—never presenting assumptions as facts.

---

## Key Features

- **Three-Level Requirement Classification:** Automatically separates requirements into **Confirmed**, **Unclear**, and **Missing**.
- **Original Phrase Evidence:** Every confirmed and unclear requirement is verified against the original client text (`sourceText`).
- **Assumption-Free Brief Generation:** Missing details are explicitly marked as `To be confirmed`.
- **Actionable Outputs:** Generates an editable Project Brief, Deliverables Checklist, and Prioritised Client Clarification Questions.
- **Guest & Demo Access:** Instant **Continue as Guest** mode alongside standard sign-in/sign-up.
- **MongoDB Persistence:** Save, view, and manage analyzed project briefs.

---

## Tech Stack

- **Frontend:** React.js, Vite, Tailwind CSS, React Router
- **Backend:** Node.js, Express.js, Mongoose (MongoDB)
- **AI Engine:** Groq API (`llama-3.3-70b-versatile`) with evidence validation & deterministic fallback

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Backend health check (`{ status: "ok" }`) |
| `POST` | `/api/analyze` | Analyze a `projectRequest` and return structured brief + evidence |
| `GET` | `/api/briefs` | Fetch saved briefs from MongoDB |
| `POST` | `/api/briefs` | Save an analyzed brief to MongoDB |
| `DELETE` | `/api/briefs/:id` | Delete a saved brief |

---

## Local Setup

### 1. Backend
```bash
cd backend
npm install
# Configure .env (PORT, CLIENT_URL, GROQ_API_KEY, MONGO_URI)
npm run dev
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
