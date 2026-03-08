/**
 * Semantic Search Engine – Backend API Server
 *
 * Express.js server connecting to MongoDB and proxying
 * embedding requests to the Python AI microservice.
 */

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const mongoose = require("mongoose");

const documentRoutes = require("./routes/documents");
const searchRoutes = require("./routes/search");

const app = express();
const PORT = process.env.PORT || 3001;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/semantic_search";

// ── Middleware ───────────────────────────────────────────────────────────────

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));

// ── Routes ──────────────────────────────────────────────────────────────────

app.use("/api/documents", documentRoutes);
app.use("/api/search", searchRoutes);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({
    status: "healthy",
    service: "backend-api",
    mongodb: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

// ── MongoDB Connection & Server Start ───────────────────────────────────────

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("✅  Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`🚀  Backend API running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌  MongoDB connection error:", err.message);
    process.exit(1);
  });

module.exports = app;
