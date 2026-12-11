const express = require("express");
const cors = require("cors");
require("dotenv").config();

const analysisRoutes = require("./routes/analysisRoutes");
const errorHandler = require("./middleware/errorHandler");
const connectDB = require("./config/db");

connectDB();

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.json({ message: "BriefReady API is running" });
});

app.use("/api", analysisRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`BriefReady server running on http://localhost:${PORT}`);
});
